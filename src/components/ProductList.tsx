import React, { useMemo, useState } from 'react'
import { useCatalog } from '../state/catalogContext'
import ProductItem from './molecules/ProductItem'
import Card from './ui/Card'
import { Button } from './atomic/Button'
import { useOrders } from '../state/ordersContext'
import { v4 as uuid } from 'uuid'
import Modal from './ui/Modal'
import { Select } from './atomic/Select'
import { Input } from './atomic/Input'
import { Checkbox } from './atomic/Checkbox'
import { ProductForm } from './ProductForm'
import { useToast } from '../state/toastContext'
import { useCatalog } from '../state/catalogContext'
const ProductList: React.FC = () => {
  const { products, removeProduct } = useCatalog()
  const { addDraftItem } = useOrders()
  const { showToast } = useToast()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  const [optionsOpenFor, setOptionsOpenFor] = useState<string | null>(null)
  const [optQty, setOptQty] = useState(1)
  const [optMilk, setOptMilk] = useState('normal')
  const [optCaffeine, setOptCaffeine] = useState('regular')
  const [optIce, setOptIce] = useState(false)
  const [optTemperature, setOptTemperature] = useState<'caliente' | 'frio'>('caliente')

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products])

  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (category ? p.category === category : true)), [products, q, category])

  function openOptions(p: any) {
    setOptionsOpenFor(p.id)
    setOptQty(1)
    setOptMilk('normal')
    setOptCaffeine('regular')
    setOptIce(false)
  }

  function confirmAdd(p: any) {
    const it: any = {
      id: uuid(),
      productId: p.id,
      name: p.name,
      quantity: optQty,
    }
    if (p.category === 'comida') {
      it.temperature = optTemperature
    } else {
      if (p.hasMilk) it.milk = optMilk
      if (p.hasCaffeineOption) it.caffeine = optCaffeine
      if (p.canHaveIce) it.ice = optIce
    }
    addDraftItem(it)
    setOptionsOpenFor(null)
    try { showToast && showToast('Añadido a la comanda') } catch(e) {}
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
              <Button onClick={() => openOptions(p)} className="bg-accent text-accent-foreground hover:bg-accent/90 accent-glow">Añadir</Button>
              <div className="flex gap-2">
                <button onClick={() => setEditingId(p.id)} className="text-sm px-2 py-1 rounded-md hover:bg-muted/10">Editar</button>
                <button onClick={() => removeProduct(p.id)} className="text-sm px-2 py-1 rounded-md text-destructive hover:bg-destructive/10">Eliminar</button>
              </div>
            </div>

            {optionsOpenFor === p.id && (
              <Modal open={true} onClose={() => setOptionsOpenFor(null)}>
                <h3 className="text-lg font-semibold mb-2">Opciones — {p.name}</h3>
                <div className="grid gap-3">
                  <div>
                    <label className="block text-sm">Cantidad</label>
                    <Input type="number" value={optQty} min={1} onChange={(e) => setOptQty(Number(e.target.value) || 1)} />
                  </div>

                  {p.category === 'comida' ? (
                    <div>
                      <label className="block text-sm">Temperatura</label>
                      <Select value={optTemperature} onChange={(e) => setOptTemperature(e.target.value as any)}>
                        <option value="caliente">Caliente</option>
                        <option value="frio">Frío</option>
                      </Select>
                    </div>
                  ) : (
                    <>
                      {p.hasMilk && (
                        <div>
                          <label className="block text-sm">Leche</label>
                          <Select value={optMilk} onChange={(e) => setOptMilk(e.target.value)}>
                            <option value="normal">Normal</option>
                            <option value="sin-lactosa">Sin lactosa</option>
                            <option value="vegetal">Vegetal</option>
                          </Select>
                        </div>
                      )}

                      {p.hasCaffeineOption && (
                        <div>
                          <label className="block text-sm">Cafeína</label>
                          <Select value={optCaffeine} onChange={(e) => setOptCaffeine(e.target.value)}>
                            <option value="regular">Regular</option>
                            <option value="descafeinado">Descafeinado</option>
                          </Select>
                        </div>
                      )}

                      {p.canHaveIce && (
                        <div className="flex items-center">
                          <Checkbox checked={optIce} onChange={(e) => setOptIce(e.target.checked)} /> <span className="ml-2">Con hielo</span>
                        </div>
                      )}
                    </>
                  )}

                  <div className="flex gap-2 justify-end mt-2">
                    <Button onClick={() => setOptionsOpenFor(null)} className="bg-muted/10 text-muted-foreground">Cancelar</Button>
                    <Button onClick={() => confirmAdd(p)} className="bg-accent text-accent-foreground">Añadir a comanda</Button>
                  </div>
                </div>
              </Modal>
            )}

            {/* edit product modal */}
            {editingId === p.id && (() => {
              const prod = products.find(x => x.id === editingId)
              if (!prod) return null
              return (
                <Modal open={true} onClose={() => setEditingId(null)}>
                  <h3 className="text-lg font-semibold mb-2">Editar producto — {prod.name}</h3>
                  <ProductForm existing={prod} onDone={() => setEditingId(null)} />
                </Modal>
              )
            })()}

          </Card>
        ))}
      </div>
    </Card>
  )
}

export default ProductList
export { ProductList }
