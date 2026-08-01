import { useState } from 'react'

interface Props {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'tsx' }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="doc-code-block">
      <div className="doc-code-block__header">
        <span className="doc-code-block__lang">{language}</span>
        <button className="doc-code-block__copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="doc-code-block__content">{code}</pre>
    </div>
  )
}