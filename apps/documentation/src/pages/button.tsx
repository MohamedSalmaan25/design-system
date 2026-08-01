import { Box, Typography, Button } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const variantsCode = `<Button variant="solid" color="primary">Solid</Button>
<Button variant="outline" color="primary">Outline</Button>
<Button variant="ghost" color="primary">Ghost</Button>
<Button variant="link" color="primary">Link</Button>`

const colorsCode = `<Button variant="solid" color="primary">Primary</Button>
<Button variant="solid" color="danger">Danger</Button>
<Button variant="solid" color="success">Success</Button>
<Button variant="solid" color="warning">Warning</Button>`

const sizesCode = `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`

const extrasCode = `<Button loading>Loading</Button>
<Button fullWidth>Full Width</Button>`

const buttonProps = [
  { name: 'variant', type: 'ButtonVariant', default: 'solid', description: 'The visual style of the button' },
  { name: 'color', type: 'ButtonColor', default: 'primary', description: 'The color scheme' },
  { name: 'size', type: 'ButtonSize', default: 'md', description: 'The size of the button' },
  { name: 'loading', type: 'boolean', default: 'false', description: 'Show a loading spinner' },
  { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Expand to full width' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the button' },
  { name: 'href', type: 'string', default: undefined, description: 'Render as an anchor element' },
]

export function ButtonDoc() {
  return (
    <Box>
      <Typography variant="h2">Button</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Buttons allow users to trigger actions.
      </Typography>

      <ComponentPreview code={variantsCode}>
        <Button variant="solid" color="primary">Solid</Button>
        <Button variant="outline" color="primary">Outline</Button>
        <Button variant="ghost" color="primary">Ghost</Button>
        <Button variant="link" color="primary">Link</Button>
      </ComponentPreview>

      <ComponentPreview code={colorsCode}>
        <Button variant="solid" color="primary">Primary</Button>
        <Button variant="solid" color="danger">Danger</Button>
        <Button variant="solid" color="success">Success</Button>
        <Button variant="solid" color="warning">Warning</Button>
      </ComponentPreview>

      <ComponentPreview code={sizesCode}>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </ComponentPreview>

      <ComponentPreview code={extrasCode}>
        <Button loading>Loading</Button>
        <Button fullWidth>Full Width</Button>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={buttonProps} />
    </Box>
  )
}
