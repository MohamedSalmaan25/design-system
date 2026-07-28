import { Box, Container, Typography, Paper, List } from '@liteui/core'

export function AboutPage() {
  return (
    <Box className="ts-page">
      <Container maxWidth="md">
        <Box className="ts-page__header">
          <Typography variant="h3">About Theme Studio</Typography>
          <Typography variant="body1" color="muted">
            A visual tool for the <strong>@liteui/core</strong>
          </Typography>
        </Box>

        <Paper variant="outlined" className="ts-about__section">
          <Typography variant="h6">What is it?</Typography>
          <Typography variant="body2" color="muted">
            Theme Studio is a live theming environment built on top of the design system's CSS variable architecture.
            Unlike traditional UI kits that require JavaScript theme objects, this design system uses pure CSS custom
            properties — making runtime theme switching instant and lightweight.
          </Typography>
        </Paper>

        <Paper variant="outlined" className="ts-about__section">
          <Typography variant="h6">How it works</Typography>
          <List>
            <List.Item>
              <Typography variant="body2" color="muted">
                <strong>1.</strong> Use the control panel to pick colors, fonts, sizes, and shadows
              </Typography>
            </List.Item>
            <List.Item>
              <Typography variant="body2" color="muted">
                <strong>2.</strong> Watch every component in the preview update in real time via CSS cascading
              </Typography>
            </List.Item>
            <List.Item>
              <Typography variant="body2" color="muted">
                <strong>3.</strong> Export only the variables you changed as a ready-to-use <code>my-theme.css</code> file
              </Typography>
            </List.Item>
          </List>
        </Paper>

        <Paper variant="outlined" className="ts-about__section">
          <Typography variant="h6">What you can customize</Typography>
          <Typography variant="body2" color="muted">
            36 CSS variables across 8 groups: primary/danger/success/warning/neutral colors, background, text,
            border, typography, spacing, border radius, and shadows.
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}
