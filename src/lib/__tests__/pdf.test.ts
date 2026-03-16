import { describe, it, expect } from 'vitest'
import { generateOrderPdf } from '../pdf'

const order = {
  id: 'o-1',
  createdAt: new Date().toISOString(),
  items: [{ id: 'i-1', productId: 'p-coffee-solo', name: 'Café solo', quantity: 1 }]
}

describe('generateOrderPdf', () => {
  it('returns a blob-like object', () => {
    const blob = generateOrderPdf(order as any, 'A4')
    expect(blob).toBeTruthy()
    if (typeof (blob as any).size === 'number') {
      expect((blob as any).size).toBeGreaterThan(0)
    }
  })
})