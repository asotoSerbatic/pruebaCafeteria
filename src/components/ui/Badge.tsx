import React from 'react'

const Badge: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <span className={["inline-flex items-center gap-2 text-xs rounded-full px-2 py-1 bg-muted/20 text-muted-foreground border border-border", className].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}

export default Badge
