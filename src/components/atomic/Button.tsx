import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button: React.FC<Props> = ({ className, children, disabled, type, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  const primary = 'bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm accent-glow'
  const ghost = 'bg-transparent text-foreground hover:bg-muted/10'
  const state = disabled ? 'opacity-60 cursor-not-allowed' : ''

  const classes = [base, disabled ? ghost : primary, state, className].filter(Boolean).join(' ')

  return (
    <button type={type ?? 'button'} {...props} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
