import React, { useMemo, useState } from 'react'
import { useCatalog } from '../state/catalogContext'
import ProductItem from './molecules/ProductItem'
import Card from './ui/Card'
import { Button } from './atomic/Button'
import { useOrders } from '../state/ordersContext'
import { v4 as uuid } from 'uuid'

export const ProductList: React.FC = () => {
  const { products, removeProduct } = useCatalog()
  const { addDraftItem } = useOrders()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products])

  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (category ? p.category === category : true)), [products, q, category])

  function handleAdd(p: any) {
    const it = {
      id: uuid(),
      productId: p.id,
      name: p.name,
      quantity: 1,
      milk: p.hasMilk ? 'normal' : undefined,
      caffeine: p.hasCaffeineOption ? 'regular' : undefined,
      ice: false,
    }
    addDraftItem(it)
  }

  return (
    <Card className="space-y-4" id="catalog">
      <div className="flex gap-2 items-center">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar productos..." className="w-full rounded-md px-3 py-2 bg-input text-foreground" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md px-2 py-2 bg-input text-foreground">
          <option value="">Todas</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Card key={p.id} className="glass-card flex flex-col justify-between product-card">
            <div>
              <div className="text-sm text-muted-foreground">{p.category}</div>
              <div className="text-lg font-semibold">{p.name}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.hasCaffeineOption && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Cafeína</span>}
                {p.hasMilk && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Leche</span>}
                {p.canHaveIce && <span className="inline-block mr-2 px-2 py-1 rounded-full bg-muted/20 text-muted-foreground text-xs">Hielo</span>}
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <Button onClick={() => handleAdd(p)} className="bg-accent text-accent-foreground hover:bg-accent/90 accent-glow">Añadir</Button>
              <div className="flex gap-2">
                <button onClick={() => setEditingId(p.id)} className="text-sm px-2 py-1 rounded-md hover:bg-muted/10">Editar</button>
                <button onClick={() => removeProduct(p.id)} className="text-sm px-2 py-1 rounded-md text-destructive hover:bg-destructive/10">Eliminar</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  )
}
