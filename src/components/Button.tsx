import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = {
  children: ReactNode
  to?: string
  variant?: 'solid' | 'ghost' | 'light'
  type?: 'button' | 'submit'
  onClick?: () => void
}

export function Button({ children, to, variant = 'solid', type = 'button', onClick }: Props) {
  const className = variant === 'solid' ? 'btn' : `btn btn--${variant}`
  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    )
  }
  return (
    <button className={className} type={type} onClick={onClick}>
      {children}
    </button>
  )
}
