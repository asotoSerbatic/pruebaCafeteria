import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { CatalogProvider } from '../../state/catalogContext'
import { ProductList } from '../ProductList'

describe('ProductList', () => {
  it('shows seeded products', () => {
    render(
      <CatalogProvider>
        <ProductList />
      </CatalogProvider>
    )

    // default products seeded in storage
    expect(screen.getByText(/Café solo/i)).toBeTruthy()
    expect(screen.getAllByText(/Tostada con tomate/i).length).toBeGreaterThan(0)
  })
})
