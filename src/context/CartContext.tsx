import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, type VisualId } from '../data/products'

export interface CartItem {
  key: string
  productId: string
  name: string
  shortName: string
  price: number
  visual: VisualId
  color: string
  difficulty?: string
  qty: number
}

export interface AddToCartInput {
  productId: string
  name: string
  shortName: string
  price: number
  visual: VisualId
  color: string
  difficulty?: string
}

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  shipping: number
  total: number
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  addItem: (input: AddToCartInput, qty?: number) => void
  setQuantity: (key: string, qty: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
}

const STORAGE_KEY = 'pawquest_cart_v1'

const CartContext = createContext<CartContextValue | null>(null)

function makeKey(input: AddToCartInput): string {
  return [input.productId, input.color, input.difficulty ?? ''].join('|')
}

function loadItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof (item as CartItem).key === 'string' &&
        typeof (item as CartItem).productId === 'string' &&
        typeof (item as CartItem).name === 'string' &&
        typeof (item as CartItem).price === 'number' &&
        typeof (item as CartItem).qty === 'number',
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadItems())
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage unavailable — cart still works for this session
    }
  }, [items])

  useEffect(() => {
    if (!isDrawerOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isDrawerOpen])

  const addItem = useCallback((input: AddToCartInput, qty = 1) => {
    const key = makeKey(input)
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: Math.min(item.qty + qty, 20) } : item))
      }
      return [...prev, { ...input, key, qty }]
    })
    setIsDrawerOpen(true)
  }, [])

  const setQuantity = useCallback((key: string, qty: number) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((item) => item.key !== key)
      return prev.map((item) => (item.key === key ? { ...item, qty: Math.min(qty, 20) } : item))
    })
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
    const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    return {
      items,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }
  }, [items, isDrawerOpen, addItem, setQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
