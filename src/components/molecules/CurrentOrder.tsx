import React, { useState, useEffect, useRef } from 'react'
import { useOrders } from '../../state/ordersContext'
import { Button } from '../atomic/Button'
import Modal from '../ui/Modal'
import { generateOrderPdf } from '../../lib/pdf'

const OrderItemRow: React.FC<{ it: any; onRemove: (id: string) => void; onUpdateQty: (id: string, qty: number) => void }> = ({ it, onRemove, onUpdateQty }) => {
  const [localQty, setLocalQty] = useState<number>(it.quantity)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const timerRef = useRef<number | null>(null)

  // Sync localQty when the incoming prop changes (e.g., merged quantity updates)
  useEffect(() => {
    setLocalQty(it.quantity)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [it.quantity])

  useEffect(() => {
    // debounce updates when typing
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      onUpdateQty(it.id, Math.max(1, Math.trunc(localQty)))
      timerRef.current = null
    }, 500)
    return () => { if (timerRef.current) window.clearTimeout(timerRef.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localQty])

  function changeBy(delta: number) {
    const next = Math.max(1, localQty + delta)
    setLocalQty(next)
    // apply immediately for +/-
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    onUpdateQty(it.id, next)
  }

  return (
    <>
      <div className="p-3 bg-card border border-border rounded flex justify-between items-start">
        <div className="flex items-start gap-4 w-full">
          <div className="flex-none inline-flex items-center border rounded overflow-hidden">
            <button type="button" onClick={() => changeBy(-1)} className="px-2 py-1 bg-muted/10 hover:bg-muted/20">−</button>
            <input aria-label={`Cantidad ${it.name}`} type="number" min={1} value={localQty} onChange={(e) => setLocalQty(Number(e.target.value) || 1)} className="w-12 text-center px-2 py-1 bg-input text-foreground text-sm" />
            <button type="button" onClick={() => changeBy(1)} className="px-2 py-1 bg-muted/10 hover:bg-muted/20">+</button>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{it.name}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {it.milk && <div>Leche: {it.milk}</div>}
              {it.caffeine && <div>Cafeína: {it.caffeine}</div>}
              {it.ice && <div>Con hielo</div>}
              {it.temperature && <div>Temperatura: {it.temperature}</div>}
            </div>

            <div className="mt-3 flex justify-end">
              <Button onClick={() => setConfirmOpen(true)} className="px-3 py-2 text-sm">Eliminar</Button>
            </div>
          </div>
        </div>
      </div>

      {confirmOpen && (
        <Modal open={true} onClose={() => setConfirmOpen(false)}>
          <h3 className="text-lg font-semibold mb-2">Confirmar eliminación</h3>
          <p className="text-sm text-muted-foreground mb-4">¿Estás seguro de que deseas eliminar "{it.name}" de la comanda?</p>
          <div className="flex gap-2 justify-end">
            <Button type="button" onClick={() => setConfirmOpen(false)} className="bg-muted/10">Cancelar</Button>
            <Button type="button" onClick={() => { onRemove(it.id); setConfirmOpen(false) }} className="bg-destructive text-destructive-foreground">Eliminar</Button>
          </div>
        </Modal>
      )}
    </>
  )
}

const CurrentOrder: React.FC = () => {
  const { draftItems, removeDraftItem, addOrder, clearDraft, updateDraftItemQuantity } = useOrders()

  function checkout(format: 'A4' | 'ticket' = 'A4') {
    if (draftItems.length === 0) return
    const order = addOrder({ items: draftItems })
    const blob = generateOrderPdf(order, format)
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
    <div>
      {draftItems.length === 0 ? (
        <p className="text-sm text-muted-foreground">No hay items en la comanda.</p>
      ) : (
        <div className="space-y-3">
          {draftItems.map((it) => (
            <OrderItemRow key={it.id} it={it} onRemove={removeDraftItem} onUpdateQty={updateDraftItemQuantity} />
          ))}

          <div className="flex gap-2">
            <Button onClick={() => checkout('A4')} className="pdf-button">Generar PDF A4</Button>
            <Button onClick={() => checkout('ticket')} className="pdf-button">Generar PDF ticket</Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CurrentOrder
