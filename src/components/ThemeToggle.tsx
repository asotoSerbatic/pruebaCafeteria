import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Sun, Moon, Check } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

const ThemeToggle: React.FC = () => {
  const { theme, setTheme, clearPreference, isAuto } = useTheme()
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [coords, setCoords] = useState<{ top: number; left: number; width: number; height: number } | null>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        wrapperRef.current && wrapperRef.current.contains(target)
      ) {
        return
      }
      if (menuRef.current && menuRef.current.contains(target)) return
      setOpen(false)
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

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setCoords({ top: rect.bottom, left: rect.right, width: rect.width, height: rect.height })
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (open && buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect()
        setCoords({ top: rect.bottom, left: rect.right, width: rect.width, height: rect.height })
      }
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize)
    }
  }, [open])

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
    <div ref={wrapperRef} className="relative">
      <button
        ref={buttonRef}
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

      {open && coords && createPortal(
        <div
          ref={menuRef}
          style={{ position: 'fixed', top: coords.top + 8, left: coords.left - 160, width: 160 }}
          className="bg-popover text-popover-foreground rounded-md shadow-2xl border border-border overflow-hidden"
        >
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
        </div>,
        document.body
      )}
    </div>
  )
}

export default ThemeToggle
