import React from 'react'

type Props = React.SelectHTMLAttributes<HTMLSelectElement>

export const Select: React.FC<Props> = ({ className, children, ...props }) => {
  const base = "rounded-md px-3 py-2 text-sm bg-input text-foreground border border-border focus:outline-none focus:ring-2"
  return (
    <select {...props} className={[base, className].filter(Boolean).join(' ')}>
      {children}
    </select>
  )
}
