import React from 'react'
import { OrderBuilder } from '../components/OrderBuilder'
import { OrdersList } from '../components/molecules/OrdersList'

export const OrdersPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Comandas</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <OrderBuilder />
        <OrdersList />
      </div>
    </div>
  )
}
