import { Container, Typography, Radio, RadioGroup } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const radioGroupCode = `<RadioGroup name="options" defaultValue="option1" row>
  <Radio value="option1" label="Option 1" />
  <Radio value="option2" label="Option 2" />
  <Radio value="option3" label="Option 3" disabled />
</RadioGroup>`

const radioProps = [
  { name: 'value', type: 'string', description: 'The value of the radio button' },
  { name: 'label', type: 'string', description: 'Label text' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the radio' },
]

const radioGroupProps = [
  { name: 'name', type: 'string', description: 'Name attribute for the group' },
  { name: 'value', type: 'string', description: 'Controlled value' },
  { name: 'defaultValue', type: 'string', description: 'Default value' },
  { name: 'onChange', type: 'function', description: 'Change handler' },
  { name: 'row', type: 'boolean', default: 'false', description: 'Display in a row' },
]

export function RadioDoc() {
  return (
    <Container>
      <Typography variant="h2">Radio</Typography>
      <Typography variant="body1">
        Radio buttons let users select one option from a set.
      </Typography>
      <ComponentPreview code={radioGroupCode}>
        <RadioGroup name="options" defaultValue="option1" row>
          <Radio value="option1" label="Option 1" />
          <Radio value="option2" label="Option 2" />
          <Radio value="option3" label="Option 3" disabled />
        </RadioGroup>
      </ComponentPreview>
      <Typography variant="h3">Radio Props</Typography>
      <PropsTable props={radioProps} />
      <Typography variant="h3">RadioGroup Props</Typography>
      <PropsTable props={radioGroupProps} />
    </Container>
  )
}
