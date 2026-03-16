import React, { useMemo, useState } from 'react'
import { useCatalog } from '../state/catalogContext'
import type { OrderItem, MilkOption, CaffeineOption, Order } from '../types'
import { v4 as uuid } from 'uuid'
import { generateOrderPdf } from '../lib/pdf'
import { Select } from './atomic/Select'
import { Input } from './atomic/Input'
import { Checkbox } from './atomic/Checkbox'
import { Button } from './atomic/Button'
import { useOrders } from '../state/ordersContext'

export const OrderBuilder: React.FC = () => {
  const { products } = useCatalog()
  const { addOrder, draftItems, addDraftItem, removeDraftItem, clearDraft } = useOrders()
  const [selectedProductId, setSelectedProductId] = useState<string | ''>('')
  const [qty, setQty] = useState(1)
  const [milk, setMilk] = useState<MilkOption>('normal')
  const [caffeine, setCaffeine] = useState<CaffeineOption>('regular')
  const [ice, setIce] = useState(false)

  const selected = useMemo(() => products.find((p) => p.id === selectedProductId), [products, selectedProductId])

  function addItem() {
    if (!selected) return
    const it: OrderItem = {
      id: uuid(),
      productId: selected.id,
      name: selected.name,
      quantity: qty,
      milk: selected.hasMilk ? milk : undefined,
      caffeine: selected.hasCaffeineOption ? caffeine : undefined,
      ice: selected.canHaveIce ? ice : undefined,
    }
    addDraftItem(it)
  }

  function removeItem(id: string) {
    removeDraftItem(id)
  }

  function checkout(format: 'A4' | 'ticket' = 'A4') {
    const order = addOrder({ items: draftItems })
    const blob = generateOrderPdf(order, format)
    // Guardar descarga solo si la API existe (no disponible en jsdom tests)
    if (typeof URL !== 'undefined' && typeof (URL as any).createObjectURL === 'function') {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `comanda-${order.id}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    }
    clearDraft()
  }

  return (
    <div className="p-4">
      <h2 className="text-lg">Crear comanda</h2>
      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="product-select">Producto</label>
          <Select id="product-select" value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)}>
            <option value="">— Seleccionar —</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
            ))}
          </Select>

          <div className="mt-2">
            <label htmlFor="order-qty">Cantidad</label>
            <Input id="order-qty" type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value) || 1)} />
          </div>

          {selected?.hasMilk && (
            <div className="mt-2">
              <label>Leche</label>
              <Select value={milk} onChange={(e) => setMilk(e.target.value as MilkOption)}>
                <option value="normal">Normal</option>
                <option value="sin-lactosa">Sin lactosa</option>
                <option value="vegetal">Vegetal</option>
              </Select>
            </div>
          )}

          {selected?.hasCaffeineOption && (
            <div className="mt-2">
              <label>Cafeína</label>
              <Select value={caffeine} onChange={(e) => setCaffeine(e.target.value as CaffeineOption)}>
                <option value="regular">Regular</option>
                <option value="descafeinado">Descafeinado</option>
              </Select>
            </div>
          )}

          {selected?.canHaveIce && (
            <div className="mt-2">
              <label>
                <Checkbox checked={ice} onChange={(e) => setIce(e.target.checked)} /> Con hielo
              </label>
            </div>
          )}

          <div className="mt-2">
            <Button onClick={addItem} disabled={!selected}>Añadir a comanda</Button>
          </div>
        </div>

        <div>
          <h3>Items</h3>
          <ul className="space-y-2">
            {draftItems.map((it) => (
              <li key={it.id} className="p-2 border rounded flex justify-between">
                <div>
                  <div className="font-semibold">{it.quantity}x {it.name}</div>
                  <div className="text-xs">{it.milk ? `Leche: ${it.milk}` : ''} {it.caffeine ? ` • ${it.caffeine}` : ''} {it.ice ? ' • con hielo' : ''}</div>
                </div>
                <div>
                  <Button onClick={() => removeItem(it.id)}>Eliminar</Button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex gap-2">
            <Button onClick={() => checkout('A4')} disabled={draftItems.length === 0} className="px-3 py-2 text-sm rounded-md bg-muted/10 border border-border text-muted-foreground">Generar PDF A4</Button>
            <Button onClick={() => checkout('ticket')} disabled={draftItems.length === 0} className="px-3 py-2 text-sm rounded-md bg-muted/10 border border-border text-muted-foreground">Generar PDF ticket</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
