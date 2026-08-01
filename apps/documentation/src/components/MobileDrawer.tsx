import { NavLink } from 'react-router-dom'
import { Box, Typography } from '@liteui/core'

const components = [
  'button', 'typography', 'card', 'text-field', 'select', 'checkbox', 'switch',
  'radio', 'alert', 'chip', 'badge', 'avatar', 'rating', 'slider',
  'linear-progress', 'spinner', 'snackbar', 'dialog', 'tabs', 'tooltip', 'accordion',
]

interface MobileDrawerProps {
  open: boolean
  onClose: () => void
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  return (
    <>
      <Box
        className={`doc-drawer__backdrop${open ? ' doc-drawer__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <Box className={`doc-drawer${open ? ' doc-drawer--open' : ''}`}>
        <Box className="doc-drawer__header">
          <Typography variant="overline" className="doc-drawer__title">Navigation</Typography>
          <button type="button" className="doc-drawer__close" onClick={onClose} aria-label="Close menu">
            &times;
          </button>
        </Box>
        <Box className="doc-drawer__body">
          <Box className="doc-sidebar__section">
            <Typography variant="overline" className="doc-sidebar__heading">Docs</Typography>
            <NavLink to="/getting-started" className="doc-sidebar__item">
              Getting Started
            </NavLink>
            <NavLink to="/theming" className="doc-sidebar__item">
              Theming
            </NavLink>
            <NavLink to="/components" className="doc-sidebar__item">
              All Components
            </NavLink>
          </Box>
          <Box className="doc-sidebar__section">
            <Typography variant="overline" className="doc-sidebar__heading">Components</Typography>
            {components.map(name => (
              <NavLink
                key={name}
                to={`/components/${name}`}
                className={({ isActive }) => `doc-sidebar__item${isActive ? ' doc-sidebar__item--active' : ''}`}
                onClick={onClose}
              >
                {name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </NavLink>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  )
}
