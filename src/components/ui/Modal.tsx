import React from 'react'
import { createPortal } from 'react-dom'

type Props = {
  open: boolean
  onClose: () => void
  children: React.ReactNode
}

const ModalContent: React.FC<Props> = ({ onClose, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-20 w-full max-w-md p-4">
        <div className="modal-card">{children}</div>
      </div>
    </div>
  )
}

const Modal: React.FC<Props> = ({ open, onClose, children }) => {
  if (!open) return null
  if (typeof document === 'undefined') return null
  return createPortal(<ModalContent open={open} onClose={onClose}>{children}</ModalContent>, document.body)
}

export default Modal
