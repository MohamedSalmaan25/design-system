import { useState } from 'react'
import { Box, Typography, Button, Snackbar } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const basicCode = `const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Show Snackbar</Button>
<Snackbar
  open={open}
  message="This is a snackbar message."
  severity="info"
  onClose={() => setOpen(false)}
/>`

const snackbarProps = [
  { name: 'open', type: 'boolean', default: undefined, description: 'Control visibility' },
  { name: 'onClose', type: 'function', default: undefined, description: 'Close handler' },
  { name: 'autoHideDuration', type: 'number', default: '4000', description: 'Auto-hide duration (ms)' },
  { name: 'children', type: 'ReactNode', default: undefined, description: 'Content (usually Alert)' },
]

export function SnackbarDoc() {
  const [open, setOpen] = useState(false)

  return (
    <Box>
      <Typography variant="h2">Snackbar</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Snackbars provide brief messages.
      </Typography>

      <ComponentPreview code={basicCode}>
        <Button onClick={() => setOpen(true)}>Show Snackbar</Button>
        <Snackbar
          open={open}
          message="This is a snackbar message."
          severity="info"
          onClose={() => setOpen(false)}
        />
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={snackbarProps} />
    </Box>
  )
}
