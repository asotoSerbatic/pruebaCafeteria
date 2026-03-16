import jsPDF from 'jspdf'
import type { Order } from '../types'

export function generateOrderPdf(order: Order, format: 'A4' | 'ticket' = 'A4') {
  const doc = new jsPDF({ unit: 'mm', format: format === 'A4' ? 'a4' : [80, 200] })
  doc.setFontSize(12)
  doc.text(`Comanda - ${new Date(order.createdAt).toLocaleString()}`, 10, 15)

  let y = 25
  order.items.forEach((it, idx) => {
    const line = `${it.quantity}x ${it.name}` + (it.milk ? ` • leche: ${it.milk}` : '') + (it.caffeine ? ` • ${it.caffeine}` : '') + (it.ice ? ' • con hielo' : '')
    doc.text(line, 10, y)
    y += 7
    if (y > (format === 'A4' ? 280 : 190)) {
      doc.addPage()
      y = 20
    }
  })

  return doc.output('blob')
}
