import { Container, Typography, Alert } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const alertProps = [
  { name: 'severity', type: "'success' | 'info' | 'warning' | 'error'", default: 'info', description: 'Alert severity' },
  { name: 'title', type: 'string', default: '-', description: 'Optional title' },
  { name: 'onClose', type: 'function', default: '-', description: 'Show close button' },
  { name: 'children', type: 'ReactNode', default: '-', description: 'Alert message' },
]

export function AlertDoc() {
  return (
    <Container>
      <Typography variant="h2">Alert</Typography>
      <Typography variant="body1">Alerts show brief messages.</Typography>
      <Typography variant="h3">Severity</Typography>
      <ComponentPreview code={`<Alert severity="success" title="Success">Operation completed.</Alert>
<Alert severity="info" title="Info">More information.</Alert>
<Alert severity="warning" title="Warning">Check your input.</Alert>
<Alert severity="error" title="Error">Something went wrong.</Alert>`}>
        <Alert severity="success" title="Success">Operation completed.</Alert>
        <Alert severity="info" title="Info">More information.</Alert>
        <Alert severity="warning" title="Warning">Check your input.</Alert>
        <Alert severity="error" title="Error">Something went wrong.</Alert>
      </ComponentPreview>
      <Typography variant="h3">Dismissible</Typography>
      <ComponentPreview code={`<Alert severity="info" onClose={() => alert('Closed')}>
  This alert can be dismissed.
</Alert>`}>
        <Alert severity="info" onClose={() => alert('Closed')}>
          This alert can be dismissed.
        </Alert>
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={alertProps} />
    </Container>
  )
}