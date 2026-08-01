import { Box, Container, Typography, Paper } from '@liteui/core'
import { CodeBlock } from '../components/CodeBlock'
import { PropsTable } from '../components/PropsTable'

const themingProps = [
  { name: '--color-primary', type: 'color', default: '#6366f1', description: 'Primary brand color' },
  { name: '--color-danger', type: 'color', default: '#ef4444', description: 'Danger/error color' },
  { name: '--color-success', type: 'color', default: '#22c55e', description: 'Success color' },
  { name: '--color-warning', type: 'color', default: '#eab308', description: 'Warning color' },
  { name: '--color-bg', type: 'color', default: '#ffffff', description: 'Page background' },
  { name: '--color-text', type: 'color', default: '#0f172a', description: 'Primary text color' },
  { name: '--font-family-sans', type: 'string', default: "'Inter', system-ui, sans-serif", description: 'Base font family' },
  { name: '--font-size-base', type: 'length', default: '16px', description: 'Base font size' },
  { name: '--radius-md', type: 'length', default: '8px', description: 'Medium border radius' },
  { name: '--shadow-sm', type: 'shadow', default: '0 1px 2px rgba(0,0,0,0.05)', description: 'Small shadow' },
]

export function Theming() {
  return (
    <Container>
      <Typography variant="h2">Theming</Typography>
      <Typography variant="body1">
        LiteUI uses CSS custom properties (variables) for all theme tokens. You can customize the entire look and feel by overriding these variables at the <code>:root</code> level or within any scoped container.
      </Typography>
      <Typography variant="h3">Overriding Variables</Typography>
      <Typography variant="body1">
        To customize the theme, simply redeclare any variable in your own CSS. No JavaScript configuration required.
      </Typography>
      <CodeBlock code={":root {\n  --color-primary: #6366f1;\n  --color-primary-hover: #4f46e5;\n  --color-primary-light: #eef2ff;\n  --color-danger: #ef4444;\n  --color-success: #22c55e;\n  --color-warning: #eab308;\n  --color-bg: #ffffff;\n  --color-text: #0f172a;\n  --font-family-sans: 'Inter', system-ui, sans-serif;\n  --radius-md: 8px;\n}"} language="css" />
      <Typography variant="h3">Available Variables</Typography>
      <Typography variant="body1">
        Below is a reference of all theming variables available in LiteUI.
      </Typography>
      <PropsTable props={themingProps} />
    </Container>
  )
}
