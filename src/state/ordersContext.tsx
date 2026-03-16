import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Order } from '../types'
import { loadOrders, saveOrders } from '../lib/storage'
import { v4 as uuid } from 'uuid'

type OrdersValue = {
  orders: Order[]
  addOrder: (o: Omit<Order, 'id' | 'createdAt'>) => Order
}

const OrdersContext = createContext<OrdersValue | undefined>(undefined)

export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => loadOrders())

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

  return <OrdersContext.Provider value={{ orders, addOrder, removeOrder }}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider')
  return ctx
}
