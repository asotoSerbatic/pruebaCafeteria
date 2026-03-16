import React, { useEffect, useRef, useState } from 'react'
import { Sun, Moon, Check } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

const ThemeToggle: React.FC = () => {
  const { theme, setTheme, clearPreference, isAuto } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const currentLabel = isAuto ? 'Automático' : theme === 'dark' ? 'Oscuro' : 'Claro'

  const selectAuto = () => {
    clearPreference()
    setOpen(false)
  }
  const selectLight = () => {
    setTheme('light')
    setOpen(false)
  }
  const selectDark = () => {
    setTheme('dark')
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tema: ${currentLabel}`}
        title={`Tema: ${currentLabel}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-muted/10 hover:bg-muted/20 shadow-md transition-colors"
      >
        {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        <span className="ml-2 text-sm hidden md:inline">{currentLabel}</span>
      </button>

      {open && (
        <div className="absolute right-0 mb-12 w-40 bg-popover text-popover-foreground rounded-md shadow-md border border-border overflow-hidden z-50">
          <button
            className="w-full text-left px-3 py-2 hover:bg-muted/20 flex items-center justify-between"
            onClick={selectAuto}
            aria-pressed={isAuto}
          >
            <span className="flex items-center gap-2">
              <span className="text-sm">Automático</span>
            </span>
            {isAuto && <Check className="w-4 h-4" />}
          </button>

          <button
            className="w-full text-left px-3 py-2 hover:bg-muted/20 flex items-center justify-between"
            onClick={selectLight}
            aria-pressed={theme === 'light' && !isAuto}
          >
            <span className="flex items-center gap-2">
              <Sun className="w-4 h-4" />
              <span className="text-sm">Claro</span>
            </span>
            {theme === 'light' && !isAuto && <Check className="w-4 h-4" />}
          </button>

          <button
            className="w-full text-left px-3 py-2 hover:bg-muted/20 flex items-center justify-between"
            onClick={selectDark}
            aria-pressed={theme === 'dark' && !isAuto}
          >
            <span className="flex items-center gap-2">
              <Moon className="w-4 h-4" />
              <span className="text-sm">Oscuro</span>
            </span>
            {theme === 'dark' && !isAuto && <Check className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  )
}

export default ThemeToggle
