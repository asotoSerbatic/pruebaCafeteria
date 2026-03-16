import React from 'react'

type Props = React.SelectHTMLAttributes<HTMLSelectElement>

export const Select: React.FC<Props> = (props) => {
  return <select {...props} className={["border px-2 py-1 rounded", props.className].filter(Boolean).join(' ')} />
}
