import React from 'react'
import { Product } from '../../types'
import Badge from '../ui/Badge'
import IconButton from '../atomic/IconButton'
import { Edit3, Trash2 } from 'lucide-react'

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
        <IconButton title="Editar" onClick={() => onEdit(product.id)}>
          <Edit3 className="w-4 h-4" />
        </IconButton>
        <IconButton title="Eliminar" onClick={() => onDelete(product.id)}>
          <Trash2 className="w-4 h-4 text-destructive" />
        </IconButton>
      </td>
    </tr>
  )
}

export default ProductItem
