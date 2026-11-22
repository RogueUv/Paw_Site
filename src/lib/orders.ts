import type { CartItem } from '../context/CartContext'

export interface OrderCustomer {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pin: string
}

export type OrderPayment = 'cod' | 'online-demo'

export interface OrderItemRequest {
  productId: string
  qty: number
  color: string
  difficulty?: string
}

export interface OrderRequest {
  customer: OrderCustomer
  items: OrderItemRequest[]
  payment: OrderPayment
}

export interface OrderReceipt {
  orderId: string
  createdAt: string
  subtotal: number
  shipping: number
  total: number
  itemCount: number
}

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  payment: OrderPayment
  customer: OrderCustomer
}

const ORDERS_KEY = 'pawquest_orders_v1'

function readAll(): Record<string, Order> {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed as Record<string, Order>
  } catch {
    return {}
  }
}

function writeAll(orders: Record<string, Order>): void {
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // storage unavailable
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function getApiError(payload: unknown): string | undefined {
  if (isRecord(payload) && typeof payload.error === 'string') return payload.error
  return undefined
}

export function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  const random = Math.random().toString(36).slice(2)
  const time = Date.now().toString(36)
  return `${time}-${random}-${Math.random().toString(36).slice(2)}`
}

export async function submitOrder(request: OrderRequest, idempotencyKey?: string): Promise<OrderReceipt> {
  let response: Response
  try {
    response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      body: JSON.stringify(request),
    })
  } catch {
    throw new Error('The order service is unavailable. Please check your connection and try again.')
  }

  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new Error(getApiError(payload) ?? 'The order could not be placed. Please try again.')
  }

  if (!isRecord(payload) || !isRecord(payload.order)) {
    throw new Error('The order service returned an invalid response. Please try again.')
  }

  const order = payload.order
  if (
    typeof order.id !== 'string' ||
    typeof order.createdAt !== 'string' ||
    typeof order.subtotal !== 'number' ||
    typeof order.shipping !== 'number' ||
    typeof order.total !== 'number' ||
    typeof order.itemCount !== 'number'
  ) {
    throw new Error('The order service returned an invalid receipt. Please try again.')
  }

  return {
    orderId: order.id,
    createdAt: order.createdAt,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    itemCount: order.itemCount,
  }
}

export function saveOrder(order: Order): void {
  const orders = readAll()
  orders[order.id] = order
  writeAll(orders)
}

export function getOrder(id: string): Order | undefined {
  return readAll()[id]
}
