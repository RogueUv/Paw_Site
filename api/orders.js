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
const orders = new Map()

function setCommonHeaders(response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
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

  if (customer.name.length < 2) throw new Error('Please enter the customer name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email)) throw new Error('Please enter a valid email address.')
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) throw new Error('Please enter a valid 10-digit mobile number.')
  if (customer.address.length < 8) throw new Error('Please enter the complete shipping address.')
  if (customer.city.length < 2) throw new Error('Please enter the city.')
  if (!customer.state) throw new Error('Please select the state or union territory.')
  if (!/^\d{6}$/.test(customer.pin)) throw new Error('Please enter a valid 6-digit PIN code.')

  return { ...customer, phone: normalizedPhone }
}

function validateItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) throw new Error('Please add at least one product to the order.')
  if (rawItems.length > 20) throw new Error('An order can contain at most 20 product lines.')

  return rawItems.map((rawItem) => {
    if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) throw new Error('The order contains an invalid product.')
    const productId = cleanString(rawItem.productId, 80)
    const product = Object.hasOwn(CATALOG, productId) ? CATALOG[productId] : undefined
    if (!product) throw new Error('The order contains an unavailable product.')
    const qty = Number(rawItem.qty)
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) throw new Error('Product quantities must be between 1 and 20.')
    const color = cleanString(rawItem.color, 40) || 'Standard'
    const difficulty = cleanString(rawItem.difficulty, 20)
    if (difficulty && !DIFFICULTIES.has(difficulty)) throw new Error('The order contains an invalid difficulty level.')
    return { productId, name: product.name, qty, color, difficulty: difficulty || undefined }
  })
}

function createOrderId() {
  const now = new Date()
  const pad = (value) => String(value).padStart(2, '0')
  const stamp = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  let id
  do {
    id = `PQ${stamp}-${Math.floor(1000 + Math.random() * 9000)}`
  } while (orders.has(id))
  return id
}

export default async function handler(request, response) {
  if (request.method === 'OPTIONS') {
    setCommonHeaders(response)
    response.statusCode = 204
    response.end()
    return
  }

  if (request.method === 'GET') {
    sendJson(response, 200, {
      ok: true,
      service: 'PawQuest demo order endpoint',
      status: 'ready',
      orderCount: orders.size,
    })
    return
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST, OPTIONS')
    sendJson(response, 405, { ok: false, error: 'Method not allowed.' })
    return
  }

  try {
    const payload = parseBody(request)
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      sendJson(response, 400, { ok: false, error: 'A JSON order payload is required.' })
      return
    }

    const customer = validateCustomer(payload.customer)
    const items = validateItems(payload.items)
    const payment = cleanString(payload.payment, 30)
    if (!PAYMENT_METHODS.has(payment)) throw new Error('Please choose a valid payment method.')

    const subtotal = items.reduce((sum, item) => sum + CATALOG[item.productId].price * item.qty, 0)
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    const total = subtotal + shipping
    const createdAt = new Date().toISOString()
    const id = createOrderId()
    const order = { id, createdAt, customer, items, subtotal, shipping, total, payment, status: 'confirmed-demo' }
    orders.set(id, order)

    sendJson(response, 201, {
      ok: true,
      order: {
        id,
        createdAt,
        subtotal,
        shipping,
        total,
        payment,
        itemCount: items.reduce((sum, item) => sum + item.qty, 0),
        status: order.status,
      },
    })
  } catch (error) {
    const message = error instanceof SyntaxError ? 'The order payload is not valid JSON.' : error instanceof Error ? error.message : 'The order could not be processed.'
    sendJson(response, 400, { ok: false, error: message })
  }
}
