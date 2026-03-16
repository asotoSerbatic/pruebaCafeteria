import React, { useMemo, useState } from 'react'
import { useCatalog } from '../state/catalogContext'
import ProductItem from './molecules/ProductItem'
import Card from './ui/Card'

export const ProductList: React.FC = () => {
  const { products, removeProduct } = useCatalog()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products])

  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (category ? p.category === category : true)), [products, q, category])

  return (
    <Card className="space-y-4">
      <div className="flex gap-2 items-center">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar productos..." className="w-full rounded-md px-3 py-2 bg-input text-foreground" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md px-2 py-2 bg-input text-foreground">
          <option value="">Todas</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="overflow-hidden rounded-md">
        <table className="w-full product-table">
          <thead className="bg-transparent">
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="bg-card">
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>
                  {p.hasCaffeineOption && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Cafeína</span>}
                  {p.hasMilk && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Leche</span>}
                  {p.canHaveIce && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Hielo</span>}
                </td>
                <td className="text-right">
                  <button onClick={() => setEditingId(p.id)} className="mr-2 text-sm px-2 py-1 rounded-md hover:bg-muted/10">Editar</button>
                  <button onClick={() => removeProduct(p.id)} className="text-sm px-2 py-1 rounded-md text-destructive hover:bg-destructive/10">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
