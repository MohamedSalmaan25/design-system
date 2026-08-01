import { NavLink } from 'react-router-dom'
import { Box, Typography } from '@liteui/core'

const components = [
  'button', 'typography', 'card', 'text-field', 'select', 'checkbox', 'switch',
  'radio', 'alert', 'chip', 'badge', 'avatar', 'rating', 'slider',
  'linear-progress', 'spinner', 'snackbar', 'dialog', 'tabs', 'tooltip', 'accordion',
]

export function Sidebar() {
  return (
    <Box className="doc-sidebar">
      <Box className="doc-sidebar__section">
        <Typography variant="overline" className="doc-sidebar__heading" style={{ padding: '0 20px', marginBottom: 8 }}>Getting Started</Typography>
        <NavLink to="/getting-started" end className={({ isActive }) => `doc-sidebar__item${isActive ? ' doc-sidebar__item--active' : ''}`}>
          Installation
        </NavLink>
      </Box>
      <Box className="doc-sidebar__section">
        <Typography variant="overline" className="doc-sidebar__heading" style={{ padding: '0 20px', marginBottom: 8 }}>Components</Typography>
        {components.map(name => (
          <NavLink
            key={name}
            to={`/components/${name}`}
            className={({ isActive }) => `doc-sidebar__item${isActive ? ' doc-sidebar__item--active' : ''}`}
          >
            {name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </NavLink>
        ))}
      </Box>
    </Box>
  )
}