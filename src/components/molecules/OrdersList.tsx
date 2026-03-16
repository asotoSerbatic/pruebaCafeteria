import React from 'react'
import { useOrders } from '../../state/ordersContext'
import { generateOrderPdf } from '../../lib/pdf'
import { Button } from '../atomic/Button'

export const OrdersList: React.FC = () => {
  const { orders, removeOrder } = useOrders()

  function download(orderId: string) {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return
    const blob = generateOrderPdf(order, 'A4')
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `comanda-${order.id}.pdf`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-2 border rounded">
      <h3 className="font-semibold">Historial de comandas</h3>
      <ul className="space-y-2 mt-2">
        {orders.map((o) => (
          <li key={o.id} className="p-2 border rounded">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm font-medium">Comanda {o.id}</div>
                <div className="text-xs text-muted">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => download(o.id)}>Descargar</Button>
                <Button onClick={() => { if (confirm('Eliminar comanda?')) removeOrder(o.id) }}>Eliminar</Button>
              </div>
            </div>
            <ul className="mt-2 text-sm">
              {o.items.map((it) => (
                <li key={it.id}>{it.quantity}x {it.name} {it.milk ? `• ${it.milk}` : ''} {it.caffeine ? `• ${it.caffeine}` : ''} {it.ice ? '• con hielo' : ''}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
