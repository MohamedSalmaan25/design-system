import { Container, Typography, Slider } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const sliderProps = [
  { name: 'value', type: 'number', default: '-', description: 'Controlled value' },
  { name: 'defaultValue', type: 'number', default: '-', description: 'Default value' },
  { name: 'onChange', type: 'function', default: '-', description: 'Change handler' },
  { name: 'min', type: 'number', default: '0', description: 'Minimum value' },
  { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
  { name: 'step', type: 'number', default: '1', description: 'Step increment' },
  { name: 'marks', type: 'boolean | Mark[]', default: 'false', description: 'Show marks' },
  { name: 'showValue', type: "'off' | 'on' | 'auto'", default: 'off', description: 'Show value tooltip' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the slider' },
]

export function SliderDoc() {
  return (
    <Container>
      <Typography variant="h2">Slider</Typography>
      <Typography variant="body1">Sliders allow users to select a value from a range.</Typography>
      <Typography variant="h3">Default</Typography>
      <ComponentPreview code={`<Slider defaultValue={50} />`}>
        <Slider defaultValue={50} />
      </ComponentPreview>
      <Typography variant="h3">With Marks & Value</Typography>
      <ComponentPreview code={`<Slider defaultValue={60} marks showValue="on" />`}>
        <Slider defaultValue={60} marks showValue="on" />
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={sliderProps} />
    </Container>
  )
}