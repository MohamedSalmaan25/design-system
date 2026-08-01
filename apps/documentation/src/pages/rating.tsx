import { Container, Typography, Rating } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const ratingProps = [
  { name: 'value', type: 'number', default: '-', description: 'Controlled value' },
  { name: 'defaultValue', type: 'number', default: '-', description: 'Default value' },
  { name: 'onChange', type: 'function', default: '-', description: 'Change handler' },
  { name: 'max', type: 'number', default: '5', description: 'Maximum rating' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Icon size' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable interaction' },
]

export function RatingDoc() {
  return (
    <Container>
      <Typography variant="h2">Rating</Typography>
      <Typography variant="body1">Ratings provide insight about others' opinions.</Typography>
      <Typography variant="h3">Default</Typography>
      <ComponentPreview code={`<Rating value={3} />`}>
        <Rating value={3} />
      </ComponentPreview>
      <Typography variant="h3">Custom Max & Size</Typography>
      <ComponentPreview code={`<Rating defaultValue={4} max={10} size="sm" />
<Rating defaultValue={4} max={10} size="md" />
<Rating defaultValue={4} max={10} size="lg" />`}>
        <Rating defaultValue={4} max={10} size="sm" />
        <Rating defaultValue={4} max={10} size="md" />
        <Rating defaultValue={4} max={10} size="lg" />
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={ratingProps} />
    </Container>
  )
}