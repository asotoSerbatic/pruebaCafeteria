import React, { useState } from 'react'
import { useCatalog } from '../state/catalogContext'
import { ProductForm } from './ProductForm'
import { ProductItem } from './molecules/ProductItem'

export const ProductList: React.FC = () => {
  const { products, removeProduct } = useCatalog()
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {editingId && (
        <div>
          <h3>Editando</h3>
          <ProductForm existing={products.find((p) => p.id === editingId)} onDone={() => setEditingId(null)} />
        </div>
      )}

      <ul className="space-y-2">
        {products.map((p) => (
          <ProductItem key={p.id} product={p} onEdit={(id) => setEditingId(id)} onDelete={(id) => removeProduct(id)} />
        ))}
      </ul>
    </div>
  )
}
