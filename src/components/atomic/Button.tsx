import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button: React.FC<Props> = ({ className, children, ...props }) => {
  const base = "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
  const variant = "bg-primary text-primary-foreground hover:opacity-95"
  return (
    <button {...props} className={[base, variant, className].filter(Boolean).join(' ')}>
      {children}
    </button>
  )
}
