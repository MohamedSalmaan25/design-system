import { Container, Typography, Spinner } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const spinnerProps = [
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Spinner size' },
  { name: 'color', type: "'primary' | 'danger' | 'success' | 'warning' | 'muted'", default: 'primary', description: 'Spinner color' },
]

export function SpinnerDoc() {
  return (
    <Container>
      <Typography variant="h2">Spinner</Typography>
      <Typography variant="body1">Spinners indicate loading states.</Typography>
      <Typography variant="h3">Sizes</Typography>
      <ComponentPreview code={`<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`}>
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </ComponentPreview>
      <Typography variant="h3">Colors</Typography>
      <ComponentPreview code={`<Spinner color="primary" />
<Spinner color="danger" />
<Spinner color="success" />`}>
        <Spinner color="primary" />
        <Spinner color="danger" />
        <Spinner color="success" />
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={spinnerProps} />
    </Container>
  )
}