import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const Checkbox: React.FC<Props> = ({ className, ...props }) => {
  const base = "h-4 w-4 rounded border bg-card text-foreground focus:ring-2"
  return <input {...props} type="checkbox" className={[base, className].filter(Boolean).join(' ')} />
}
