import { useState, type ReactNode } from 'react'

interface SectionProps {
  title: string
  defaultOpen?: boolean
  children: ReactNode
}

export function Section({ title, defaultOpen = true, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="ts-section">
      <button
        type="button"
        className="ts-section__header"
        onClick={() => setOpen(o => !o)}
      >
        <span className={`ts-section__arrow ${open ? 'ts-section__arrow--open' : ''}`}>&#9660;</span>
        {title}
      </button>
      {open && <div className="ts-section__body">{children}</div>}
    </div>
  )
}
