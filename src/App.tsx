import React, { useState } from 'react'
import './App.css'
import { CatalogProvider } from './state/catalogContext'
import { OrdersProvider } from './state/ordersContext'
import { CatalogPage } from './pages/Catalog'
import { OrdersPage } from './pages/Orders'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [view, setView] = useState<'catalog' | 'orders'>('catalog')

  return (
    <CatalogProvider>
      <OrdersProvider>
        <div className="app-root">
          <header className="p-4 border-b flex gap-4">
            <button onClick={() => setView('catalog')} className={view === 'catalog' ? 'font-bold' : ''}>Catálogo</button>
            <button onClick={() => setView('orders')} className={view === 'orders' ? 'font-bold' : ''}>Comandas</button>
          </header>

          <main>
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
