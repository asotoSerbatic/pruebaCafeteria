import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { OrdersProvider } from '../../state/ordersContext'
import { OrdersList } from '../molecules/OrdersList'

const sampleOrder = [{
  id: 'o-1',
  createdAt: new Date().toISOString(),
  items: [{ id: 'i-1', productId: 'p-coffee-solo', name: 'Café solo', quantity: 1 }]
}]

describe('OrdersList', () => {
  beforeEach(() => {
    localStorage.setItem('cafeteria:orders:v1', JSON.stringify(sampleOrder))
  })

  it('renders orders from localStorage', () => {
    render(
      <OrdersProvider>
        <OrdersList />
      </OrdersProvider>
    )

    expect(screen.getByText(/Comanda o-1/i)).toBeTruthy()
    expect(screen.getByText(/Café solo/i)).toBeTruthy()
  })
})
