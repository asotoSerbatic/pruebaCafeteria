import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, vi, expect, beforeEach, afterEach } from 'vitest'
import { OrdersProvider } from '../../state/ordersContext'
import { OrdersList } from '../molecules/OrdersList'

const ORDERS_KEY = 'cafeteria:orders:v1'

const sampleOrder = {
  id: 'o-download-1',
  createdAt: new Date().toISOString(),
  items: [{ id: 'i1', productId: 'p-coffee', name: 'Café', quantity: 1 }]
}

describe('OrdersList actions (download / delete)', () => {
  beforeEach(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([sampleOrder]))
    // mock PDF generator if used by component
    vi.mock('../../lib/pdf', () => ({
      generateOrderPdf: () => new Blob(['pdf'], { type: 'application/pdf' })
    }))
  })

  afterEach(() => {
    localStorage.removeItem(ORDERS_KEY)
    vi.resetAllMocks()
  })

  it('calls URL.createObjectURL and triggers download when clicking descargar', () => {
    const createObjectURL = vi.fn(() => 'blob:fake')
    const revokeObjectURL = vi.fn()
    ;(global as any).URL = { createObjectURL, revokeObjectURL }

    // spy on anchor click
    const clickSpy = vi.fn()
    const origCreateElement = document.createElement.bind(document)
    const createElSpy = vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'a') {
        return { href: '', download: '', click: clickSpy } as any
      }
      return origCreateElement(tagName)
    })

    render(
      <OrdersProvider>
        <OrdersList />
      </OrdersProvider>
    )

    const btn = screen.getByRole('button', { name: /descargar/i })
    fireEvent.click(btn)

    expect(createObjectURL).toHaveBeenCalled()
    expect(clickSpy).toHaveBeenCalled()

    // restore document.createElement
    createElSpy.mockRestore()
    delete (global as any).URL
  })

  it('removes order from list and localStorage when confirming delete', () => {
    // mock confirm to accept
    const confirmSpy = vi.spyOn(window, 'confirm').mockImplementation(() => true)

    render(
      <OrdersProvider>
        <OrdersList />
      </OrdersProvider>
    )

    const delBtn = screen.getByRole('button', { name: /eliminar|borrar|quitar/i })
    fireEvent.click(delBtn)

    // order should be gone from DOM
    expect(screen.queryByText(/Café/)).toBeNull()
    const stored = JSON.parse(localStorage.getItem(ORDERS_KEY) || 'null')
    expect(stored).toEqual([])

    confirmSpy.mockRestore()
  })
})
