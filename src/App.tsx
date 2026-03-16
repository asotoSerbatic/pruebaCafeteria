import React, { useState } from 'react'
import './App.css'
import { CatalogProvider } from './state/catalogContext'
import { OrdersProvider } from './state/ordersContext'
import Dashboard from './pages/Dashboard'
import ThemeToggle from './components/ThemeToggle'
import Header from './components/ui/Header'

function App() {
  const [view, setView] = useState<'catalog' | 'orders'>('catalog')

  const scrollTo = (v: 'catalog' | 'orders') => {
    setView(v)
    const id = v === 'catalog' ? 'catalog' : 'create-order'
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <CatalogProvider>
      <OrdersProvider>
        <div className="app-root min-h-screen bg-background text-foreground">
          <Header view={view} setView={(v) => scrollTo(v)} />

          <main className="p-4 max-w-7xl mx-auto">
            <Dashboard />
          </main>

          <div className="fixed bottom-4 right-4 z-50">
            <ThemeToggle />
          </div>
        </div>
      </OrdersProvider>
    </CatalogProvider>
  )
}


export default App
