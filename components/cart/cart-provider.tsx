"use client"

import * as React from "react"

export type CartItem = {
  productId: string
  name: string
  image: string
  price: number
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = React.createContext<CartContextValue | null>(null)
const STORAGE_KEY = "pizzahub-cart-v1"
const EMPTY: CartItem[] = []

const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cachedItems: CartItem[] = EMPTY

function parseItems(raw: string | null): CartItem[] {
  if (!raw) {
    return EMPTY
  }
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return EMPTY
    }
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CartItem).productId === "string" &&
        typeof (item as CartItem).name === "string" &&
        typeof (item as CartItem).price === "number" &&
        Number.isInteger((item as CartItem).quantity)
    )
  } catch {
    return EMPTY
  }
}

function getSnapshot(): CartItem[] {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedItems = parseItems(raw)
  }
  return cachedItems
}

function getServerSnapshot(): CartItem[] {
  return EMPTY
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

function writeItems(items: CartItem[]) {
  const raw = items.length > 0 ? JSON.stringify(items) : null
  if (raw === null) {
    window.localStorage.removeItem(STORAGE_KEY)
  } else {
    window.localStorage.setItem(STORAGE_KEY, raw)
  }
  cachedRaw = raw
  cachedItems = items
  listeners.forEach((listener) => listener())
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  const value = React.useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )

    return {
      items,
      count,
      subtotal,
      addItem(item) {
        const existing = items.find((i) => i.productId === item.productId)
        const next = existing
          ? items.map((i) =>
              i.productId === item.productId
                ? { ...i, quantity: Math.min(i.quantity + 1, 20) }
                : i
            )
          : [...items, { ...item, quantity: 1 }]
        writeItems(next)
      },
      removeItem(productId) {
        writeItems(items.filter((i) => i.productId !== productId))
      },
      setQuantity(productId, quantity) {
        if (quantity <= 0) {
          writeItems(items.filter((i) => i.productId !== productId))
          return
        }
        writeItems(
          items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(quantity, 20) }
              : i
          )
        )
      },
      clearCart() {
        writeItems([])
      },
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
