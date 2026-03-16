import React from 'react'

type Props = {
  open: boolean
  onClose: () => void
  children: React.ReactNode
}

const Modal: React.FC<Props> = ({ open, onClose, children }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md p-4">
        <div className="glass-card">{children}</div>
      </div>
    </div>
  )
}

export default Modal
