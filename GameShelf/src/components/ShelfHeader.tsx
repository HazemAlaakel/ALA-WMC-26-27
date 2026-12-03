import type { ReactNode } from 'react'
import './ShelfHeader.css'

interface ShelfHeaderProps {
  title: string
  subtitle: string
  children?: ReactNode
}

function ShelfHeader({ title, subtitle, children }: ShelfHeaderProps) {
  return (
    <header className="shelf-header">
      <h1>{title}</h1>
      <p className="shelf-subtitle">{subtitle}</p>
      {children != null && <div className="shelf-description">{children}</div>}
    </header>
  )
}

export default ShelfHeader
