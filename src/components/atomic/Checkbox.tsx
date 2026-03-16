import React from 'react'
import { Check } from 'lucide-react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const Checkbox: React.FC<Props> = ({ className, ...props }) => {
  return (
    <span className={["relative inline-flex items-center", className].filter(Boolean).join(' ')}>
      <input {...props} type="checkbox" className="absolute inset-0 w-full h-full opacity-0 z-10 peer cursor-pointer" />
      <span className="h-7 w-7 rounded-lg border-2 border-border bg-transparent flex items-center justify-center transition-colors peer-checked:bg-accent peer-checked:border-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring shadow-sm">
        <Check className="w-4 h-4 text-accent-foreground opacity-0 peer-checked:opacity-100" />
      </span>
    </span>
  )
}
