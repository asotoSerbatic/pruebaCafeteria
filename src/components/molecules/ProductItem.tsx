import React from 'react'
import { Product } from '../../types'
import Badge from '../ui/Badge'

const ProductItem: React.FC<{
  product: Product
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}> = ({ product, onEdit, onDelete }) => {
  return (
    <tr className="bg-card">
      <td className="px-3 py-3">{product.name}</td>
      <td className="px-3 py-3">{product.category}</td>
      <td className="px-3 py-3">
        {product.hasCaffeineOption && <Badge>Cafeína</Badge>}
        {product.hasMilk && <Badge className="ml-2">Leche</Badge>}
        {product.canHaveIce && <Badge className="ml-2">Hielo</Badge>}
      </td>
      <td className="px-3 py-3 text-right">
        <button onClick={() => onEdit(product.id)} className="mr-2 text-sm px-2 py-1 rounded-md hover:bg-muted/10">Editar</button>
        <button onClick={() => onDelete(product.id)} className="text-sm px-2 py-1 rounded-md text-destructive hover:bg-destructive/10">Eliminar</button>
      </td>
    </tr>
  )
}

export default ProductItem
