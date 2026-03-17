import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Order, OrderItem } from '../types'
import { loadOrders, saveOrders } from '../lib/storage'
import { v4 as uuid } from 'uuid'

type OrdersValue = {
  orders: Order[]
  addOrder: (o: Omit<Order, 'id' | 'createdAt'>) => Order
  removeOrder: (id: string) => void
  draftItems: OrderItem[]
  addDraftItem: (it: OrderItem) => void
  removeDraftItem: (id: string) => void
  updateDraftItemQuantity: (id: string, qty: number) => void
  clearDraft: () => void
}

const OrdersContext = createContext<OrdersValue | undefined>(undefined)

export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => loadOrders())
  const [draftItems, setDraftItems] = useState<OrderItem[]>([])

  useEffect(() => {
    saveOrders(orders)
  }, [orders])

  function addOrder(o: Omit<Order, 'id' | 'createdAt'>) {
    const newOrder: Order = { ...o, id: uuid(), createdAt: new Date().toISOString() }
    setOrders((s) => [newOrder, ...s])
    return newOrder
  }

  function removeOrder(id: string) {
    setOrders((s) => s.filter((o) => o.id !== id))
  }

  function addDraftItem(it: OrderItem) {
    setDraftItems((s) => {
      // Create a normalized options key to reliably compare items
      const optionsKey = (item: OrderItem) => {
        const milk = item.milk ?? ''
        const caffeine = item.caffeine ?? ''
        const ice = item.ice ? '1' : '0'
        const temperature = item.temperature ?? ''
        return `${milk}|${caffeine}|${ice}|${temperature}`
      }

      const existingIndex = s.findIndex((existing) => existing.productId === it.productId && optionsKey(existing) === optionsKey(it))

      if (existingIndex >= 0) {
        return s.map((item, idx) => idx === existingIndex ? { ...item, quantity: item.quantity + it.quantity } : item)
      }

      return [it, ...s]
    })
  }

  function removeDraftItem(id: string) {
    setDraftItems((s) => s.filter((it) => it.id !== id))
  }

  function updateDraftItemQuantity(id: string, qty: number) {
    setDraftItems((s) => s.map((it) => (it.id === id ? { ...it, quantity: Math.max(1, Math.trunc(qty)) } : it)))
  }

  function clearDraft() {
    setDraftItems([])
  }

  return (
    <OrdersContext.Provider value={{ orders, addOrder, removeOrder, draftItems, addDraftItem, removeDraftItem, updateDraftItemQuantity, clearDraft }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider')
  return ctx
}
