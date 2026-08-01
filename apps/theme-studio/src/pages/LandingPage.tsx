import { useNavigate } from 'react-router-dom'
import { Box, Container, Typography, Button } from '@liteui/core'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <Box className="ts-landing">
      <Box className="ts-hero__bg" />
      <Container maxWidth="md">
        <Box className="ts-hero">
          <Typography variant="h2" className="ts-hero__title">
            Design your <Box as="span" className="ts-hero__accent">Theme</Box>
          </Typography>
          <Typography variant="h2" className="ts-hero__title">
            in Real Time
          </Typography>
          <Typography variant="body1" color="muted" className="ts-hero__subtitle">
            A visual playground for <strong>@liteui/core</strong>. Tweak colors, typography,
            spacing, and shadows — see every component update instantly. Export your theme as CSS and drop it into any project.
          </Typography>
          <Box className="ts-hero__actions">
            <Button variant="solid" color="primary" size="lg" onClick={() => navigate('/theme-studio')}>
              Start Building
            </Button>
            <Button variant="outline" color="primary" size="lg" onClick={() => navigate('/usage-guide')}>
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
