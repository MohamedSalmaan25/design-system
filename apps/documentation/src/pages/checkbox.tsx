import { Container, Typography, Checkbox } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const props = [
  { name: 'label', type: 'string', description: 'Label text' },
  { name: 'checked', type: 'boolean', description: 'Controlled checked state' },
  { name: 'defaultChecked', type: 'boolean', description: 'Default checked state' },
  { name: 'onChange', type: 'function', description: 'Change handler' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the checkbox' },
]

export function CheckboxDoc() {
  return (
    <Container>
      <Typography variant="h2">Checkbox</Typography>
      <Typography variant="body1">
        Checkboxes let users select one or more items.
      </Typography>
      <ComponentPreview
        code={`<div style={{ display: 'flex', gap: '16px' }}>
  <Checkbox label="Unchecked" />
  <Checkbox label="Checked" defaultChecked />
  <Checkbox label="Disabled" disabled />
</div>`}
      >
        <div style={{ display: 'flex', gap: '16px' }}>
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
        </div>
      </ComponentPreview>
      <PropsTable props={props} />
    </Container>
  )
}
