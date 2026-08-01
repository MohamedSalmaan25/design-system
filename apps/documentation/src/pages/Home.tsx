import { useNavigate } from 'react-router-dom'
import { Box, Container, Typography, Button, Paper } from '@liteui/core'

const features = [
  { icon: '🧩', title: '40+ Components', description: 'Buttons, dialogs, tables, autocomplete, and more' },
  { icon: '🌙', title: 'Dark Mode', description: 'Built-in ThemeProvider with useTheme hook' },
  { icon: '⚡', title: 'Zero Runtime', description: 'CSS variables + plain CSS, no CSS-in-JS' },
  { icon: '🔷', title: 'TypeScript', description: 'Full type safety with autocomplete' },
  { icon: '🎨', title: 'Customizable', description: 'Override any token via CSS custom properties' },
  { icon: '♿', title: 'Accessible', description: 'ARIA attributes and keyboard navigation' },
]

export function Home() {
  const navigate = useNavigate()

  return (
    <Box className="doc-home">
      <Box className="doc-hero">
        <Box className="doc-hero__bg" />
        <Box className="doc-hero__content">
          <Box className="doc-hero__badge">v0.2.0 — Just Published</Box>
          <Typography variant="h2" as="h1">LiteUI</Typography>
          <Typography variant="h2">React Components. Zero Runtime.</Typography>
          <Typography variant="body1">
            A modern, lightweight React component library with 40+ components, built-in dark mode, and pure CSS variable theming.
          </Typography>
          <Box className="doc-hero__actions">
            <Button variant="solid" color="primary" onClick={() => navigate('/getting-started')}>
              Get Started
            </Button>
            <Button variant="outline" color="primary" onClick={() => navigate('/components')}>
              View Components
            </Button>
          </Box>
        </Box>
      </Box>
      <Box className="doc-features">
        {features.map(f => (
          <Paper key={f.title} variant="outlined" className="doc-feature-card">
            <Box className="doc-feature-card__icon">{f.icon}</Box>
            <Typography variant="h6">{f.title}</Typography>
            <Typography variant="body2">{f.description}</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  )
}
