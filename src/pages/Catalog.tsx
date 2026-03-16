import React from 'react'
import { ProductForm } from '../components/ProductForm'
import { ProductList } from '../components/ProductList'
import { OrderBuilder } from '../components/OrderBuilder'
import { OrdersList } from '../components/molecules/OrdersList'
import Card from '../components/ui/Card'

export const CatalogPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Catálogo</h1>

      {/* Top row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Añadir / Editar producto</h2>
            <ProductForm />
          </Card>
        </div>

        <div className="lg:col-span-1 lg:col-start-2">
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Catálogo de productos</h2>
            <ProductList />
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Panel</h2>
            <p className="text-sm text-muted-foreground">Historial breve y accesos rápidos</p>
          </Card>
        </div>
      </div>

      {/* Bottom row */}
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
            {/* OrderBuilder already shows items; the UI here can be the same or a summarized view */}
            <p className="text-sm text-muted-foreground">Aquí se muestran los items añadidos en la comanda actual.</p>
          </Card>
        </div>

        <div>
          <Card>
            <h2 className="font-semibold text-sm mb-2 uppercase">Historial de comandas</h2>
            <OrdersList />
          </Card>
        </div>
      </div>
    </div>
  )
}
