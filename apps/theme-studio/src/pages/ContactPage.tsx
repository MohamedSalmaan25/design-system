import { useState } from 'react'
import { Box, Container, Typography, Paper, TextField, Button } from '@liteui/core'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Box className="ts-page">
      <Container maxWidth="sm">
        <Box className="ts-page__header">
          <Typography variant="h3">Get in Touch</Typography>
          <Typography variant="body1" color="muted">
            Have questions or feedback about Theme Studio?
          </Typography>
        </Box>

        <Paper variant="outlined" className="ts-contact__form">
          {submitted ? (
            <Box style={{ textAlign: 'center', padding: '32px 0' }}>
              <Typography variant="h6">Thank you!</Typography>
              <Typography variant="body2" color="muted" style={{ marginTop: 8 }}>
                We'll get back to you soon.
              </Typography>
              <Button variant="outline" color="primary" size="sm" style={{ marginTop: 16 }} onClick={() => setSubmitted(false)}>
                Send another
              </Button>
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Box style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <Box>
                  <Typography variant="body2" weight="medium" style={{ marginBottom: 6, color: 'var(--color-text)' }}>Name</Typography>
                  <TextField placeholder="Your name" required fullWidth />
                </Box>
                <Box>
                  <Typography variant="body2" weight="medium" style={{ marginBottom: 6, color: 'var(--color-text)' }}>Email</Typography>
                  <TextField type="email" placeholder="you@example.com" required fullWidth />
                </Box>
                <Box>
                  <Typography variant="body2" weight="medium" style={{ marginBottom: 6, color: 'var(--color-text)' }}>Message</Typography>
                  <TextField placeholder="Tell us what's on your mind..." required fullWidth multiline rows={4} />
                </Box>
                <Button variant="solid" color="primary" type="submit" fullWidth>
                  Send Message
                </Button>
              </Box>
            </form>
          )}
        </Paper>
      </Container>
    </Box>
  )
}
