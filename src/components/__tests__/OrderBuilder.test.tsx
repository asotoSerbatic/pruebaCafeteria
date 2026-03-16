import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { CatalogProvider } from '../../state/catalogContext'
import { OrdersProvider } from '../../state/ordersContext'
import { OrderBuilder } from '../OrderBuilder'
import { OrdersList } from '../molecules/OrdersList'

describe('OrderBuilder', () => {
  it('adds item and checkout stores order', () => {
    render(
      <CatalogProvider>
        <OrdersProvider>
          <div>
            <OrderBuilder />
            <OrdersList />
          </div>
        </OrdersProvider>
      </CatalogProvider>
    )

    // select product (uses default seeded products)
    const select = screen.getByLabelText(/Producto/i)
    fireEvent.change(select, { target: { value: 'p-coffee-solo' } })

    const qty = screen.getByLabelText(/Cantidad/i)
    fireEvent.change(qty, { target: { value: '2' } })

    const addBtn = screen.getByText(/Añadir a comanda/i)
    fireEvent.click(addBtn)

    const genBtn = screen.getByText(/Generar PDF A4/i)
    fireEvent.click(genBtn)

    // order should appear in history
    expect(screen.getByText(/Historial de comandas/i)).toBeTruthy()
    expect(screen.getAllByText(/Café solo/i).length).toBeGreaterThan(0)
  })
})
