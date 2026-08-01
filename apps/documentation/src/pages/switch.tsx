import { Container, Typography, Switch } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const props = [
  { name: 'label', type: 'string', description: 'Label text' },
  { name: 'checked', type: 'boolean', description: 'Controlled checked state' },
  { name: 'defaultChecked', type: 'boolean', description: 'Default checked state' },
  { name: 'onChange', type: 'function', description: 'Change handler' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the switch' },
]

export function SwitchDoc() {
  return (
    <Container>
      <Typography variant="h2">Switch</Typography>
      <Typography variant="body1">
        Switches toggle the state of a setting.
      </Typography>
      <ComponentPreview
        code={`<div style={{ display: 'flex', gap: '16px' }}>
  <Switch label="Off" />
  <Switch label="On" defaultChecked />
  <Switch label="Disabled" disabled />
</div>`}
      >
        <div style={{ display: 'flex', gap: '16px' }}>
          <Switch label="Off" />
          <Switch label="On" defaultChecked />
          <Switch label="Disabled" disabled />
        </div>
      </ComponentPreview>
      <PropsTable props={props} />
    </Container>
  )
}
