import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const Input: React.FC<Props> = ({ className, ...props }) => {
  const base = "w-full rounded-md border px-3 py-2 text-sm bg-input text-foreground placeholder:opacity-60 focus:outline-none focus:ring-2"
  return <input {...props} className={[base, className].filter(Boolean).join(' ')} />
}
