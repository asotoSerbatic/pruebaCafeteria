import React, { createContext, useContext, useEffect, useState } from 'react'
import { Product } from '../types'
import { loadCatalog, saveCatalog } from '../lib/storage'
import { v4 as uuid } from 'uuid'

type CatalogContextValue = {
  products: Product[]
  addProduct: (p: Omit<Product, 'id'>) => Product
  updateProduct: (id: string, next: Partial<Product>) => void
  removeProduct: (id: string) => void
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined)

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => loadCatalog())

  useEffect(() => {
    saveCatalog(products)
  }, [products])

  function addProduct(p: Omit<Product, 'id'>) {
    const newProduct: Product = { ...p, id: uuid() }
    setProducts((s) => [newProduct, ...s])
    return newProduct
  }

  function updateProduct(id: string, next: Partial<Product>) {
    setProducts((s) => s.map((it) => (it.id === id ? { ...it, ...next } : it)))
  }

  function removeProduct(id: string) {
    setProducts((s) => s.filter((it) => it.id !== id))
  }

  return (
    <CatalogContext.Provider value={{ products, addProduct, updateProduct, removeProduct }}>
      {children}
    </CatalogContext.Provider>
  )
}

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider')
  return ctx
}
