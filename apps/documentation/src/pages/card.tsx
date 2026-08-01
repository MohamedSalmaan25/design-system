import { Box, Typography, Card, Button } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const defaultCode = `<Card variant="elevation" style={{ maxWidth: 320 }}>
  <Card.Media>
    <div style={{ height: 120, background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Typography variant="h5" style={{ color: 'var(--color-primary)' }}>Image</Typography>
    </div>
  </Card.Media>
  <Card.Content>
    <Typography variant="h6">Card Title</Typography>
    <Typography variant="body2" color="muted">This is a sample card with media, content, and actions.</Typography>
  </Card.Content>
  <Card.Actions>
    <Button variant="ghost" color="primary">Action</Button>
    <Button variant="ghost" color="primary">Link</Button>
  </Card.Actions>
</Card>`

const variantsCode = `<Card variant="elevation" style={{ maxWidth: 320 }}>
  <Card.Content>
    <Typography variant="body1">Elevation card with shadow</Typography>
  </Card.Content>
</Card>
<Card variant="outlined" style={{ maxWidth: 320 }}>
  <Card.Content>
    <Typography variant="body1">Outlined card with border</Typography>
  </Card.Content>
</Card>`

const cardProps = [
  { name: 'variant', type: "'elevation' | 'outlined'", default: 'elevation', description: 'Card visual style' },
  { name: 'elevation', type: '0 | 1 | 2 | 3 | 4', default: '1', description: 'Shadow depth' },
]

export function CardDoc() {
  return (
    <Box>
      <Typography variant="h2">Card</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Cards display content in a contained surface.
      </Typography>

      <ComponentPreview code={defaultCode}>
        <Card variant="elevation" style={{ maxWidth: 320 }}>
          <Card.Media>
            <div style={{ height: 120, background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="h5" style={{ color: 'var(--color-primary)' }}>Image</Typography>
            </div>
          </Card.Media>
          <Card.Content>
            <Typography variant="h6">Card Title</Typography>
            <Typography variant="body2" color="muted">This is a sample card with media, content, and actions.</Typography>
          </Card.Content>
          <Card.Actions>
            <Button variant="ghost" color="primary">Action</Button>
            <Button variant="ghost" color="primary">Link</Button>
          </Card.Actions>
        </Card>
      </ComponentPreview>

      <ComponentPreview code={variantsCode}>
        <Card variant="elevation" style={{ maxWidth: 320 }}>
          <Card.Content>
            <Typography variant="body1">Elevation card with shadow</Typography>
          </Card.Content>
        </Card>
        <Card variant="outlined" style={{ maxWidth: 320 }}>
          <Card.Content>
            <Typography variant="body1">Outlined card with border</Typography>
          </Card.Content>
        </Card>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={cardProps} />
    </Box>
  )
}
