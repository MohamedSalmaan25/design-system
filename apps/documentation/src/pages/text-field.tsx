import { Box, Container, Typography, TextField } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const props = [
  { name: 'label', type: 'string', description: 'The label text' },
  { name: 'placeholder', type: 'string', description: 'Placeholder text' },
  { name: 'error', type: 'boolean', default: 'false', description: 'Show error state' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the input' },
  { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Expand to full width' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Input size' },
  { name: 'multiline', type: 'boolean', default: 'false', description: 'Render as textarea' },
  { name: 'helperText', type: 'string', description: 'Helper text below the input' },
]

export function TextFieldDoc() {
  return (
    <Container>
      <Typography variant="h2">Text Field</Typography>
      <Typography variant="body1">
        Text fields let users enter and edit text.
      </Typography>
      <ComponentPreview
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <TextField label="Default" placeholder="Enter text" />
  <TextField label="Error" placeholder="Invalid input" error helperText="This field has an error" />
  <TextField label="Disabled" placeholder="Cannot edit" disabled />
</div>`}
      >
        <Box style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Default" placeholder="Enter text" />
          <TextField label="Error" placeholder="Invalid input" error helperText="This field has an error" />
          <TextField label="Disabled" placeholder="Cannot edit" disabled />
        </Box>
      </ComponentPreview>
      <ComponentPreview
        code={`<div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
  <TextField label="Small" size="sm" placeholder="sm" />
  <TextField label="Medium" size="md" placeholder="md" />
  <TextField label="Large" size="lg" placeholder="lg" />
</div>`}
      >
        <Box style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <TextField label="Small" size="sm" placeholder="sm" />
          <TextField label="Medium" size="md" placeholder="md" />
          <TextField label="Large" size="lg" placeholder="lg" />
        </Box>
      </ComponentPreview>
      <PropsTable props={props} />
    </Container>
  )
}
