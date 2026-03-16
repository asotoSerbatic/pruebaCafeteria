import React from 'react'
import { ProductForm } from '../components/ProductForm'
import { ProductList } from '../components/ProductList'

export const CatalogPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Catálogo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <h2 className="font-semibold">Añadir / Editar</h2>
          <ProductForm />
        </div>
        <div>
          <h2 className="font-semibold">Productos</h2>
          <ProductList />
        </div>
      </div>
    </div>
  )
}
