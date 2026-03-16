import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'

type Toast = { id: string; message: string; duration?: number }

type ToastContextValue = {
  showToast: (message: string, duration?: number) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((message: string, duration = 3000) => {
    const id = Math.random().toString(36).slice(2, 9)
    setToasts((s) => [...s, { id, message, duration }])
    setTimeout(() => {
      setToasts((s) => s.filter((t) => t.id !== id))
    }, duration + 50)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {typeof document !== 'undefined' && createPortal(
        <div className="fixed top-4 right-4 z-60 flex flex-col gap-2">
          {toasts.map((t) => (
            <div key={t.id} className="bg-popover text-popover-foreground border border-border px-4 py-2 rounded shadow-md">{t.message}</div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
