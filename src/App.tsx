import React, { useState } from 'react'
import './App.css'
import { CatalogProvider } from './state/catalogContext'
import { OrdersProvider } from './state/ordersContext'
import { CatalogPage } from './pages/Catalog'
import { OrdersPage } from './pages/Orders'
import ThemeToggle from './components/ThemeToggle'
import Header from './components/ui/Header'

function App() {
  const [view, setView] = useState<'catalog' | 'orders'>('catalog')

  return (
    <CatalogProvider>
      <OrdersProvider>
        <div className="app-root min-h-screen bg-background text-foreground">
          <Header view={view} setView={setView} />

          <main className="p-4 max-w-7xl mx-auto">
            {view === 'catalog' && <CatalogPage />}
            {view === 'orders' && <OrdersPage />}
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
