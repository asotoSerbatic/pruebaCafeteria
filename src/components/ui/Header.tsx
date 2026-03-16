import React from 'react'
import ThemeToggle from '../ThemeToggle'
import { User } from 'lucide-react'

const Header: React.FC<{ view: 'catalog' | 'orders'; setView: (v: 'catalog' | 'orders') => void }> = ({ view, setView }) => {
  return (
    <header className="w-full bg-transparent border-b border-border/40 p-4">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <h1 className="text-lg font-bold tracking-wide">LA CAFETERÍA</h1>

        <nav className="ml-6 flex gap-2">
          <button
            onClick={() => setView('catalog')}
            className={[
              'px-3 py-1 rounded-full text-sm transition-colors',
              view === 'catalog' ? 'bg-accent text-accent-foreground shadow-md' : 'text-muted-foreground hover:bg-muted/10',
            ].join(' ')}
          >
            Catálogo
          </button>

          <button
            onClick={() => setView('orders')}
            className={[
              'px-3 py-1 rounded-full text-sm transition-colors',
              view === 'orders' ? 'bg-accent text-accent-foreground shadow-md' : 'text-muted-foreground hover:bg-muted/10',
            ].join(' ')}
          >
            Comandas
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {/* small avatar placeholder */}
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
            <User className="w-4 h-4" />
          </div>

          {/* keep a small indicator (non-interactive) of theme here */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
