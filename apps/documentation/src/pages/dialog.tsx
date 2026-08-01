import { useState } from 'react'
import { Box, Typography, Button, Dialog } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const basicCode = `const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Open Dialog</Button>
<Dialog open={open} onClose={() => setOpen(false)}>
  <Dialog.Title>Confirm</Dialog.Title>
  <Dialog.Content>Are you sure you want to proceed?</Dialog.Content>
  <Dialog.Actions>
    <Button onClick={() => setOpen(false)}>Cancel</Button>
    <Button onClick={() => setOpen(false)}>Confirm</Button>
  </Dialog.Actions>
</Dialog>`

const dialogProps = [
  { name: 'open', type: 'boolean', default: undefined, description: 'Control visibility' },
  { name: 'onClose', type: 'function', default: undefined, description: 'Close handler' },
  { name: 'title', type: 'string', default: undefined, description: 'Dialog title' },
  { name: 'children', type: 'ReactNode', default: undefined, description: 'Dialog content' },
  { name: 'actions', type: 'ReactNode', default: undefined, description: 'Action buttons' },
]

export function DialogDoc() {
  const [open, setOpen] = useState(false)

  return (
    <Box>
      <Typography variant="h2">Dialog</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Dialogs display important information.
      </Typography>

      <ComponentPreview code={basicCode}>
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>
        <Dialog open={open} onClose={() => setOpen(false)}>
          <Dialog.Title>Confirm</Dialog.Title>
          <Dialog.Content>Are you sure you want to proceed?</Dialog.Content>
          <Dialog.Actions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </Dialog.Actions>
        </Dialog>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={dialogProps} />
    </Box>
  )
}
