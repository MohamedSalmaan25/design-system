import { Container, Typography, LinearProgress } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const linearProgressProps = [
  { name: 'value', type: 'number', default: '-', description: 'Progress value (0-100)' },
  { name: 'color', type: "'primary' | 'danger' | 'success' | 'warning'", default: 'primary', description: 'Bar color' },
]

export function LinearProgressDoc() {
  return (
    <Container>
      <Typography variant="h2">Linear Progress</Typography>
      <Typography variant="body1">Linear progress bars show progress.</Typography>
      <Typography variant="h3">Determinate & Indeterminate</Typography>
      <ComponentPreview code={`<LinearProgress value={60} />
<LinearProgress />`}>
        <LinearProgress value={60} />
        <LinearProgress />
      </ComponentPreview>
      <Typography variant="h3">Colors</Typography>
      <ComponentPreview code={`<LinearProgress value={40} color="primary" />
<LinearProgress value={60} color="success" />
<LinearProgress value={80} color="danger" />
<LinearProgress value={30} color="warning" />`}>
        <LinearProgress value={40} color="primary" />
        <LinearProgress value={60} color="success" />
        <LinearProgress value={80} color="danger" />
        <LinearProgress value={30} color="warning" />
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={linearProgressProps} />
    </Container>
  )
}