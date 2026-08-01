import { Box, Typography, Divider } from '@liteui/core'

export function Footer() {
  return (
    <Box className="doc-footer">
      <Divider />
      <Box style={{ padding: '24px 0', textAlign: 'center' }}>
        <Typography variant="body2" color="muted">
          Built with LiteUI
        </Typography>
        <Typography variant="caption" color="subtle">
          &copy; {new Date().getFullYear()} LiteUI. All rights reserved.
        </Typography>
      </Box>
    </Box>
  )
}