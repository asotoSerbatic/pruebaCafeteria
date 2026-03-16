import React from 'react'
import { Check } from 'lucide-react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const Checkbox: React.FC<Props> = ({ className, ...props }) => {
  return (
    <span className={["inline-flex items-center", className].filter(Boolean).join(' ')}>
      <input {...props} type="checkbox" className="sr-only peer" />
      <span className="h-5 w-5 rounded-md border border-border bg-card flex items-center justify-center transition-colors peer-checked:bg-primary peer-checked:border-primary peer-focus:ring-2 peer-focus:ring-ring">
        <Check className="w-3 h-3 text-primary-foreground opacity-0 peer-checked:opacity-100" />
      </span>
    </span>
  )
}
