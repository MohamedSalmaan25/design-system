import { Container, Typography, Select } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

const props = [
  { name: 'options', type: 'SelectOption[]', description: 'Array of {value, label} options' },
  { name: 'value', type: 'string', description: 'Controlled value' },
  { name: 'defaultValue', type: 'string', description: 'Default value' },
  { name: 'onChange', type: 'function', description: 'Change handler' },
  { name: 'label', type: 'string', description: 'Label text' },
  { name: 'placeholder', type: 'string', description: 'Placeholder when no value' },
  { name: 'error', type: 'boolean', default: 'false', description: 'Show error state' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the select' },
  { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Expand to full width' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Select size' },
]

export function SelectDoc() {
  return (
    <Container>
      <Typography variant="h2">Select</Typography>
      <Typography variant="body1">
        Select lets users choose an option from a list.
      </Typography>
      <ComponentPreview
        code={`<Select
  label="Choose an option"
  placeholder="Select..."
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ]}
/>`}
      >
        <Select
          label="Choose an option"
          placeholder="Select..."
          options={options}
        />
      </ComponentPreview>
      <ComponentPreview
        code={`<Select
  label="With error"
  placeholder="Select..."
  error
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ]}
/>`}
      >
        <Select
          label="With error"
          placeholder="Select..."
          error
          options={options}
        />
      </ComponentPreview>
      <PropsTable props={props} />
    </Container>
  )
}
