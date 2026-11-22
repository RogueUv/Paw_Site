const CATALOG = Object.freeze({
  'pawquest-station': { name: 'PawQuest Interactive Enrichment Station', price: 2499 },
  'pawquest-snack-blend': { name: 'PawQuest Snack Blend — Refill Pouch', price: 349 },
  'pawquest-spare-tray': { name: 'PawQuest Washable Spare Tray', price: 499 },
  'pawquest-duo-bundle': { name: 'PawQuest Duo Bundle', price: 4799 },
})

const DIFFICULTIES = new Set(['Beginner', 'Explorer', 'Expert'])
const PAYMENT_METHODS = new Set(['cod', 'online-demo'])
const FREE_SHIPPING_THRESHOLD = 2000
const SHIPPING_FEE = 99
const MAX_BODY_BYTES = 64 * 1024
const MAX_IDEMPOTENCY_KEY = 128
const IDEMPOTENCY_TTL_SECONDS = 60 * 60 * 24 * 30
const ORDER_TTL_SECONDS = 60 * 60 * 24 * 90

class ValidationError extends Error {}

function createMemoryStorage() {
  const orders = new Map()
  const idempotency = new Map()
  return {
    mode: 'memory',
    async getOrder(id) {
      return orders.get(id) ?? null
    },
    async saveOrder(order) {
      orders.set(order.id, order)
    },
    async findOrderIdByIdempotencyKey(key) {
      return idempotency.get(key) ?? null
    },
    async saveIdempotency(key, orderId) {
      idempotency.set(key, orderId)
    },
    async count() {
      return orders.size
    },
  }
}

function createKvStorage(baseUrl, token) {
  async function command(args) {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(args),
    })
    if (!response.ok) throw new Error(`Storage request failed with status ${response.status}.`)
    const payload = await response.json()
    return Array.isArray(payload) ? payload[0] : payload?.result ?? null
  }

  const encode = (value) => JSON.stringify(value)
  const decode = (raw) => {
    if (typeof raw !== 'string' || !raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return null
    }
  }

  return {
    mode: 'kv',
    async getOrder(id) {
      return decode(await command(['GET', `pawquest:order:${id}`]))
    },
    async saveOrder(order) {
      await command(['SET', `pawquest:order:${order.id}`, encode(order), 'EX', ORDER_TTL_SECONDS])
    },
    async findOrderIdByIdempotencyKey(key) {
      const orderId = await command(['GET', `pawquest:idem:${key}`])
      return typeof orderId === 'string' && orderId ? orderId : null
    },
    async saveIdempotency(key, orderId) {
      await command(['SET', `pawquest:idem:${key}`, orderId, 'NX', 'EX', IDEMPOTENCY_TTL_SECONDS])
    },
    async count() {
      const result = await command(['DBSIZE'])
      return Number.isFinite(Number(result)) ? Number(result) : 0
    },
  }
}

function resolveStorage() {
  const baseUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (baseUrl && token) return createKvStorage(baseUrl, token)
  return createMemoryStorage()
}

const storage = resolveStorage()

function setCommonHeaders(response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Idempotency-Key')
}

function sendJson(response, status, payload) {
  setCommonHeaders(response)
  response.statusCode = status
  response.end(JSON.stringify(payload))
}

function parseBody(request) {
  if (request.body && typeof request.body === 'object') return request.body
  if (typeof request.body === 'string' && request.body.trim()) return JSON.parse(request.body)
  return null
}

function readIdempotencyKey(request, payload) {
  const headerValue = request.headers?.['idempotency-key'] ?? request.headers?.['Idempotency-Key']
  const raw = typeof headerValue === 'string' ? headerValue : payload?.idempotencyKey
  if (typeof raw !== 'string') return null
  const key = raw.trim().slice(0, MAX_IDEMPOTENCY_KEY)
  if (!key || !/^[A-Za-z0-9._:-]+$/.test(key)) {
    throw new ValidationError('The idempotency key contains unsupported characters.')
  }
  return key
}

function cleanString(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function validateCustomer(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const customer = {
    name: cleanString(raw.name, 100),
    email: cleanString(raw.email, 160).toLowerCase(),
    phone: cleanString(raw.phone, 24),
    address: cleanString(raw.address, 300),
    city: cleanString(raw.city, 100),
    state: cleanString(raw.state, 100),
    pin: cleanString(raw.pin, 6),
  }
  const digits = customer.phone.replace(/\D/g, '')
  const normalizedPhone = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits

  if (customer.name.length < 2) throw new ValidationError('Please enter the customer name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email)) throw new ValidationError('Please enter a valid email address.')
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) throw new ValidationError('Please enter a valid 10-digit mobile number.')
  if (customer.address.length < 8) throw new ValidationError('Please enter the complete shipping address.')
  if (customer.city.length < 2) throw new ValidationError('Please enter the city.')
  if (!customer.state) throw new ValidationError('Please select the state or union territory.')
  if (!/^\d{6}$/.test(customer.pin)) throw new ValidationError('Please enter a valid 6-digit PIN code.')

  return { ...customer, phone: normalizedPhone }
}

function validateItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) throw new ValidationError('Please add at least one product to the order.')
  if (rawItems.length > 20) throw new ValidationError('An order can contain at most 20 product lines.')

  return rawItems.map((rawItem) => {
    if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) throw new ValidationError('The order contains an invalid product.')
    const productId = cleanString(rawItem.productId, 80)
    const product = Object.hasOwn(CATALOG, productId) ? CATALOG[productId] : undefined
    if (!product) throw new ValidationError('The order contains an unavailable product.')
    const qty = Number(rawItem.qty)
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) throw new ValidationError('Product quantities must be between 1 and 20.')
    const color = cleanString(rawItem.color, 40) || 'Standard'
    const difficulty = cleanString(rawItem.difficulty, 20)
    if (difficulty && !DIFFICULTIES.has(difficulty)) throw new ValidationError('The order contains an invalid difficulty level.')
    return { productId, name: product.name, qty, color, difficulty: difficulty || undefined }
  })
}

async function createOrderId() {
  const now = new Date()
  const pad = (value) => String(value).padStart(2, '0')
  const stamp = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const id = `PQ${stamp}-${Math.floor(1000 + Math.random() * 9000)}`
    if (!(await storage.getOrder(id))) return id
  }
  throw new Error('Could not allocate a unique order id.')
}

function receiptFor(order) {
  return {
    id: order.id,
    createdAt: order.createdAt,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    payment: order.payment,
    itemCount: order.items.reduce((sum, item) => sum + item.qty, 0),
    status: order.status,
  }
}

export default async function handler(request, response) {
  if (request.method === 'OPTIONS') {
    setCommonHeaders(response)
    response.statusCode = 204
    response.end()
    return
  }

  if (request.method === 'GET') {
    let orderCount = 0
    try {
      orderCount = await storage.count()
    } catch {
      orderCount = -1
    }
    sendJson(response, 200, {
      ok: true,
      service: 'PawQuest demo order endpoint',
      status: 'ready',
      storage: storage.mode,
      orderCount,
    })
    return
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST, OPTIONS')
    sendJson(response, 405, { ok: false, error: 'Method not allowed.' })
    return
  }

  const contentLength = Number(request.headers?.['content-length'] ?? 0)
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    sendJson(response, 413, { ok: false, error: 'The order payload is too large.' })
    return
  }

  try {
    const payload = parseBody(request)
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      sendJson(response, 400, { ok: false, error: 'A JSON order payload is required.' })
      return
    }

    const idempotencyKey = readIdempotencyKey(request, payload)

    if (idempotencyKey) {
      const existingId = await storage.findOrderIdByIdempotencyKey(idempotencyKey)
      if (existingId) {
        const existingOrder = await storage.getOrder(existingId)
        if (existingOrder) {
          sendJson(response, 200, { ok: true, duplicate: true, order: receiptFor(existingOrder) })
          return
        }
      }
    }

    const customer = validateCustomer(payload.customer)
    const items = validateItems(payload.items)
    const payment = cleanString(payload.payment, 30)
    if (!PAYMENT_METHODS.has(payment)) throw new ValidationError('Please choose a valid payment method.')

    const subtotal = items.reduce((sum, item) => sum + CATALOG[item.productId].price * item.qty, 0)
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    const total = subtotal + shipping
    const createdAt = new Date().toISOString()
    const id = await createOrderId()
    const order = { id, createdAt, customer, items, subtotal, shipping, total, payment, status: 'confirmed-demo' }

    await storage.saveOrder(order)
    if (idempotencyKey) await storage.saveIdempotency(idempotencyKey, id)

    sendJson(response, 201, { ok: true, order: receiptFor(order) })
  } catch (error) {
    if (error instanceof ValidationError) {
      sendJson(response, 400, { ok: false, error: error.message })
      return
    }
    if (error instanceof SyntaxError) {
      sendJson(response, 400, { ok: false, error: 'The order payload is not valid JSON.' })
      return
    }
    console.error('order handler failed:', error)
    sendJson(response, 500, { ok: false, error: 'The order could not be processed. Please try again.' })
  }
}
