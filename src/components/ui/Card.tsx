import React from 'react'

const Card: React.FC<{ className?: string }> = ({ children, className }) => {
  const classes = [
    'bg-card text-card-foreground border border-border rounded-lg p-4 shadow-md backdrop-blur-sm bg-opacity-30',
    className,
  ].filter(Boolean).join(' ')

  return <div className={classes}>{children}</div>
}

export default Card
