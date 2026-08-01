import { Box, Typography, Button, Tooltip } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const basicCode = `<Tooltip title="Tooltip text">
  <Button>Hover me</Button>
</Tooltip>`

const positionsCode = `<Tooltip title="Top" placement="top">
  <Button>Top</Button>
</Tooltip>
<Tooltip title="Bottom" placement="bottom">
  <Button>Bottom</Button>
</Tooltip>
<Tooltip title="Left" placement="left">
  <Button>Left</Button>
</Tooltip>
<Tooltip title="Right" placement="right">
  <Button>Right</Button>
</Tooltip>`

const tooltipProps = [
  { name: 'title', type: 'string', default: undefined, description: 'Tooltip text' },
  { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: 'top', description: 'Tooltip position' },
  { name: 'children', type: 'ReactElement', default: undefined, description: 'Element to attach tooltip to' },
]

export function TooltipDoc() {
  return (
    <Box>
      <Typography variant="h2">Tooltip</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Tooltips display informative text on hover.
      </Typography>

      <ComponentPreview code={basicCode}>
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>
      </ComponentPreview>

      <ComponentPreview code={positionsCode}>
        <Tooltip title="Top" placement="top">
          <Button>Top</Button>
        </Tooltip>
        <Tooltip title="Bottom" placement="bottom">
          <Button>Bottom</Button>
        </Tooltip>
        <Tooltip title="Left" placement="left">
          <Button>Left</Button>
        </Tooltip>
        <Tooltip title="Right" placement="right">
          <Button>Right</Button>
        </Tooltip>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={tooltipProps} />
    </Box>
  )
}
