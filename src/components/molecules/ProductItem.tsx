import React from 'react'
import { Product } from '../../types'
import { Button } from '../atomic/Button'

export const ProductItem: React.FC<{
  product: Product
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}> = ({ product, onEdit, onDelete }) => {
  return (
    <li className="p-2 border rounded flex justify-between items-center">
      <div>
        <div className="font-semibold">{product.name}</div>
        <div className="text-xs">{product.category} {product.hasMilk ? '· leche' : ''} {product.hasCaffeineOption ? '· cafeína' : ''} {product.canHaveIce ? '· hielo' : ''}</div>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => onEdit(product.id)}>Editar</Button>
        <Button onClick={() => onDelete(product.id)}>Eliminar</Button>
      </div>
    </li>
  )
}
