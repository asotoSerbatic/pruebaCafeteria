import React from 'react'
import { OrderBuilder } from '../components/OrderBuilder'
import { OrdersList } from '../components/molecules/OrdersList'
import Card from '../components/ui/Card'

export const OrdersPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Comandas</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Crear comanda</h2>
            <OrderBuilder />
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Comanda actual</h2>
            <p className="text-sm text-muted-foreground">Comanda en curso sin referencia a mesa.</p>
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Historial</h2>
            <OrdersList />
          </Card>
        </div>
      </div>
    </div>
  )
}
