import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  title: string
  children: React.ReactNode
}

export const IconButton: React.FC<Props> = ({ title, children, className, ...props }) => {
  return (
    <button {...props} title={title} className={["inline-flex items-center justify-center p-2 rounded-md text-sm transition-colors hover:bg-muted/10 focus:outline-none focus:ring-2 focus:ring-ring", className].filter(Boolean).join(' ')}>
      {children}
      <span className="sr-only">{title}</span>
    </button>
  )
}

export default IconButton
