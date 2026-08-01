import { NavLink } from 'react-router-dom'
import { Box, Container, Button, Typography } from '@liteui/core'

export function Navbar() {
  return (
    <Box className="doc-navbar">
      <Box className="doc-navbar__inner">
        <NavLink to="/" className="doc-navbar__brand">
          <img src="/logo.png" alt="Lite UI Logo" style={{ height: '40px', width: 'auto' }} />
        </NavLink>
        <Box className="doc-navbar__nav">
          <NavLink to="/getting-started" className={({ isActive }) => `doc-navbar__link${isActive ? ' doc-navbar__link--active' : ''}`}>
            Getting Started
          </NavLink>
          <NavLink to="/components" end className={({ isActive }) => `doc-navbar__link${isActive ? ' doc-navbar__link--active' : ''}`}>
            Components
          </NavLink>
          <NavLink to="/theming" className={({ isActive }) => `doc-navbar__link${isActive ? ' doc-navbar__link--active' : ''}`}>
            Theming
          </NavLink>
        </Box>
      </Box>
    </Box>
  )
}