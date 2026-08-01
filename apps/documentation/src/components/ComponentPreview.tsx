import { useState, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  code: string
  column?: boolean
}

export function ComponentPreview({ children, code, column }: Props) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview')

  return (
    <div className="doc-preview">
      <div className={`doc-preview__demo${column ? ' doc-preview__demo--column' : ''}`}>
        {children}
      </div>
      <div className="doc-preview__toolbar">
        <button
          className={`doc-preview__code-btn${tab === 'preview' ? ' doc-preview__code-btn--active' : ''}`}
          onClick={() => setTab('preview')}
        >
          Preview
        </button>
        <button
          className={`doc-preview__code-btn${tab === 'code' ? ' doc-preview__code-btn--active' : ''}`}
          onClick={() => setTab('code')}
        >
          Code
        </button>
      </div>
      {tab === 'code' && (
        <pre className="doc-preview__code">{code}</pre>
      )}
    </div>
  )
}