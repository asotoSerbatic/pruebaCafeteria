import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { CatalogProvider } from '../../state/catalogContext'
import { ProductForm } from '../ProductForm'

describe('ProductForm', () => {
  it('renders fields', () => {
    render(
      <CatalogProvider>
        <ProductForm />
      </CatalogProvider>
    )

    expect(screen.getByLabelText(/Nombre/i)).toBeTruthy()
    expect(screen.getByLabelText(/Categoría/i)).toBeTruthy()
  })
})
