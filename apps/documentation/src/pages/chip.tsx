import { Container, Typography, Chip } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const chipProps = [
  { name: 'variant', type: "'filled' | 'outlined'", default: 'filled', description: 'Chip style' },
  { name: 'color', type: 'ChipColor', default: 'default', description: 'Color scheme' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Chip size' },
  { name: 'onDelete', type: 'function', default: '-', description: 'Show delete icon' },
  { name: 'avatar', type: 'ReactNode', default: '-', description: 'Avatar element' },
  { name: 'icon', type: 'ReactNode', default: '-', description: 'Icon element' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the chip' },
]

export function ChipDoc() {
  return (
    <Container>
      <Typography variant="h2">Chip</Typography>
      <Typography variant="body1">Chips represent small pieces of information.</Typography>
      <Typography variant="h3">Default & Colored</Typography>
      <ComponentPreview code={`<Chip>Default</Chip>
<Chip color="primary">Primary</Chip>
<Chip color="danger">Danger</Chip>
<Chip color="success">Success</Chip>`}>
        <Chip>Default</Chip>
        <Chip color="primary">Primary</Chip>
        <Chip color="danger">Danger</Chip>
        <Chip color="success">Success</Chip>
      </ComponentPreview>
      <Typography variant="h3">Deletable</Typography>
      <ComponentPreview code={`<Chip onDelete={() => alert('Deleted')}>Remove me</Chip>
<Chip color="primary" onDelete={() => alert('Deleted')}>Primary</Chip>`}>
        <Chip onDelete={() => alert('Deleted')}>Remove me</Chip>
        <Chip color="primary" onDelete={() => alert('Deleted')}>Primary</Chip>
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={chipProps} />
    </Container>
  )
}