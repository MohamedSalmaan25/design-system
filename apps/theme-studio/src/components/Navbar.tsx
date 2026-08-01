import { NavLink } from 'react-router-dom'
import { Box, Container, Button, Typography } from '@liteui/core'

export function Navbar() {
  const linkStyle = (isActive: boolean): React.CSSProperties => ({
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '0.875rem',
    color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
    transition: 'color 0.2s',
  })

  return (
    <Box className="ts-navbar">
      <Container maxWidth="lg">
        <Box className="ts-navbar__inner">
          <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/logo.png" alt="Lite UI Logo" style={{ height: '40px', width: 'auto' }} />
            <Typography variant="h6" style={{ margin: 0, fontWeight: 600 }}>Theme Studio</Typography>
          </NavLink>
          <Box className="ts-navbar__nav">
            <NavLink to="/" end style={({ isActive }) => linkStyle(isActive)}>Home</NavLink>
            <NavLink to="/theme-studio" style={({ isActive }) => linkStyle(isActive)}>Theme Studio</NavLink>
            <NavLink to="/usage-guide" style={({ isActive }) => linkStyle(isActive)}>Usage Guide</NavLink>
            <NavLink to="/about" style={({ isActive }) => linkStyle(isActive)}>About</NavLink>
            <NavLink to="/contact" style={({ isActive }) => linkStyle(isActive)}>Contact</NavLink>
          </Box>
          <Box className="ts-navbar__actions">
            <Button variant="outline" color="primary" size="sm" onClick={() => window.location.href = '/theme-studio'}>
              Launch Studio
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
