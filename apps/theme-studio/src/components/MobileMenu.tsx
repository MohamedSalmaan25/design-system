import { NavLink } from 'react-router-dom'
import { Box, Typography } from '@liteui/core'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <>
      <Box
        className={`ts-drawer__backdrop${open ? ' ts-drawer__backdrop--open' : ''}`}
        onClick={onClose}
      />
      <Box className={`ts-drawer${open ? ' ts-drawer--open' : ''}`}>
        <Box className="ts-drawer__header">
          <Typography variant="overline" className="ts-drawer__title">Menu</Typography>
          <button type="button" className="ts-drawer__close" onClick={onClose} aria-label="Close menu">
            &times;
          </button>
        </Box>
        <Box className="ts-drawer__body">
          <NavLink to="/" end className={({ isActive }) => `ts-drawer__item${isActive ? ' ts-drawer__item--active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/theme-studio" className={({ isActive }) => `ts-drawer__item${isActive ? ' ts-drawer__item--active' : ''}`}>
            Theme Studio
          </NavLink>
          <NavLink to="/usage-guide" className={({ isActive }) => `ts-drawer__item${isActive ? ' ts-drawer__item--active' : ''}`}>
            Usage Guide
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `ts-drawer__item${isActive ? ' ts-drawer__item--active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `ts-drawer__item${isActive ? ' ts-drawer__item--active' : ''}`}>
            Contact
          </NavLink>
        </Box>
      </Box>
    </>
  )
}
