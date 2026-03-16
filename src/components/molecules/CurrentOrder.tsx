import React from 'react'
import { useOrders } from '../../state/ordersContext'
import { Button } from '../atomic/Button'
import { generateOrderPdf } from '../../lib/pdf'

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
            <div key={it.id} className="p-3 bg-card border border-border rounded flex justify-between items-start">
              <div>
                <div className="font-semibold flex items-center gap-2">
                  <input aria-label={`Cantidad ${it.name}`} type="number" min={1} value={it.quantity} onChange={(e) => updateDraftItemQuantity(it.id, Number(e.target.value) || 1)} className="w-16 px-2 py-1 rounded border bg-input text-foreground text-sm" />
                  <span>{it.name}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {it.milk && <div>Leche: {it.milk}</div>}
                  {it.caffeine && <div>Cafeína: {it.caffeine}</div>}
                  {it.ice && <div>Con hielo</div>}
                  {it.temperature && <div>Temperatura: {it.temperature}</div>}
                </div>
              </div>
              <div>
                <Button onClick={() => removeDraftItem(it.id)} className="px-3 py-2 text-sm">Eliminar</Button>
              </div>
            </div>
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
