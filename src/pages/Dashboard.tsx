import React from 'react'
import { ProductForm } from '../components/ProductForm'
import ProductList from '../components/ProductList'
import { OrderBuilder } from '../components/OrderBuilder'
import { OrdersList } from '../components/molecules/OrdersList'
import Card from '../components/ui/Card'
import CurrentOrder from '../components/molecules/CurrentOrder'

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">La Cafetería</h1>

      {/* Top row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div id="add-edit">
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Añadir / Editar producto</h2>
            <ProductForm />
          </Card>
        </div>

        <div id="catalog" className="lg:col-span-2">
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Catálogo de productos</h2>
            <ProductList />
          </Card>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div id="create-order">
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Crear comanda</h2>
            <OrderBuilder />
          </Card>
        </div>

        <div id="current-order">
          <Card className="relative z-20">
            <h2 className="font-semibold text-sm mb-2 uppercase">Comanda actual</h2>
            <CurrentOrder />
          </Card>
        </div>

        <div id="history">
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Historial de comandas</h2>
            <OrdersList />
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
