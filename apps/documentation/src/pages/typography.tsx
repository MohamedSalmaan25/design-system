import { Box, Typography } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const variantsCode = `<Typography variant="h1">Heading 1</Typography>
<Typography variant="h2">Heading 2</Typography>
<Typography variant="h3">Heading 3</Typography>
<Typography variant="h4">Heading 4</Typography>
<Typography variant="h5">Heading 5</Typography>
<Typography variant="h6">Heading 6</Typography>
<Typography variant="body1">Body 1</Typography>
<Typography variant="body2">Body 2</Typography>
<Typography variant="caption">Caption</Typography>
<Typography variant="overline">Overline</Typography>`

const colorsCode = `<Typography color="default">Default</Typography>
<Typography color="muted">Muted</Typography>
<Typography color="subtle">Subtle</Typography>
<Typography color="inverse">Inverse</Typography>`

const typographyProps = [
  { name: 'variant', type: 'TypographyVariant', default: 'body1', description: 'The typography variant' },
  { name: 'color', type: 'TypographyColor', default: 'default', description: 'The text color' },
  { name: 'align', type: "'left' | 'center' | 'right'", default: undefined, description: 'Text alignment' },
  { name: 'weight', type: "'normal' | 'medium' | 'semibold' | 'bold'", default: undefined, description: 'Font weight' },
  { name: 'truncate', type: 'boolean', default: 'false', description: 'Truncate with ellipsis' },
  { name: 'as', type: 'ElementType', default: undefined, description: 'The HTML element to render' },
]

export function TypographyDoc() {
  return (
    <Box>
      <Typography variant="h2">Typography</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Typography presents text in a structured hierarchy.
      </Typography>

      <ComponentPreview code={variantsCode} column>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="h3">Heading 3</Typography>
        <Typography variant="h4">Heading 4</Typography>
        <Typography variant="h5">Heading 5</Typography>
        <Typography variant="h6">Heading 6</Typography>
        <Typography variant="body1">Body 1</Typography>
        <Typography variant="body2">Body 2</Typography>
        <Typography variant="caption">Caption</Typography>
        <Typography variant="overline">Overline</Typography>
      </ComponentPreview>

      <ComponentPreview code={colorsCode}>
        <Typography color="default">Default</Typography>
        <Typography color="muted">Muted</Typography>
        <Typography color="subtle">Subtle</Typography>
        <Box style={{ background: '#333', padding: 8 }}>
          <Typography color="inverse">Inverse</Typography>
        </Box>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={typographyProps} />
    </Box>
  )
}
