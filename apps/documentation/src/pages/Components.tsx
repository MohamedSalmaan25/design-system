import { useNavigate } from 'react-router-dom'
import { Box, Container, Typography, Paper, Button } from '@liteui/core'

const componentList = [
  { name: 'Button', description: 'Buttons with various variants and colors' },
  { name: 'Typography', description: 'Text components with consistent typography' },
  { name: 'Card', description: 'Content container with elevation and borders' },
  { name: 'TextField', description: 'Text input with label and validation' },
  { name: 'Select', description: 'Dropdown select with options' },
  { name: 'Checkbox', description: 'Checkbox input with indeterminate state' },
  { name: 'Switch', description: 'Toggle switch component' },
  { name: 'Radio', description: 'Radio button group' },
  { name: 'Alert', description: 'Alert banners for feedback messages' },
  { name: 'Chip', description: 'Compact chip/tag elements' },
  { name: 'Badge', description: 'Badge for notifications and counts' },
  { name: 'Avatar', description: 'User avatar with initials and images' },
  { name: 'Rating', description: 'Star rating component' },
  { name: 'Slider', description: 'Range slider input' },
  { name: 'LinearProgress', description: 'Linear progress indicator' },
  { name: 'Spinner', description: 'Loading spinner' },
  { name: 'Snackbar', description: 'Toast notification component' },
  { name: 'Dialog', description: 'Modal dialog overlay' },
  { name: 'Tabs', description: 'Tab navigation component' },
  { name: 'Tooltip', description: 'Tooltip on hover' },
  { name: 'Accordion', description: 'Expandable accordion panels' },
]

export function Components() {
  const navigate = useNavigate()

  return (
    <Container>
      <Typography variant="h2">Components</Typography>
      <Typography variant="body1">
        Explore all available components in LiteUI.
      </Typography>
      <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
        {componentList.map(c => (
          <Paper key={c.name} variant="outlined" style={{ padding: '24px', textAlign: 'center' }}>
            <Typography variant="h6">{c.name}</Typography>
            <Typography variant="body2" style={{ marginBottom: '16px' }}>{c.description}</Typography>
            <Button variant="outline" size="sm" onClick={() => navigate(`/components/${c.name.toLowerCase()}`)}>
              View Docs
            </Button>
          </Paper>
        ))}
      </Box>
    </Container>
  )
}
