"use client"

import { createContext, useContext, useMemo, useState } from "react"

export type CartItem = {
  id: string
  name: string
  image: string
  price: number
  qty: number
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void
  removeItem: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((acc, i) => acc + i.qty, 0)
    const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0)

    const addItem: CartContextValue["addItem"] = (item, qty = 1) => {
      const q = Number.isFinite(qty) ? Math.max(1, Math.floor(qty)) : 1
      setItems((prev) => {
        const idx = prev.findIndex((p) => p.id === item.id)
        if (idx === -1) return [...prev, { ...item, qty: q }]
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + q }
        return next
      })
    }

    const removeItem: CartContextValue["removeItem"] = (id) => setItems((prev) => prev.filter((p) => p.id !== id))

    const setQty: CartContextValue["setQty"] = (id, qty) => {
      const q = Number.isFinite(qty) ? Math.max(0, Math.floor(qty)) : 0
      setItems((prev) => {
        if (q === 0) return prev.filter((p) => p.id !== id)
        return prev.map((p) => (p.id === id ? { ...p, qty: q } : p))
      })
    }

    const clear = () => setItems([])

    return { items, count, subtotal, addItem, removeItem, setQty, clear }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}

