import { useState } from 'react'
import { Box, Typography, Tabs, Tab, TabPanel } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const basicCode = `const [value, setValue] = useState(0)

<Tabs value={value} onChange={(v) => setValue(v)}>
  <Tab value={0} label="Tab 1" />
  <Tab value={1} label="Tab 2" />
  <Tab value={2} label="Tab 3" />
  <TabPanel value={0}>Content 1</TabPanel>
  <TabPanel value={1}>Content 2</TabPanel>
  <TabPanel value={2}>Content 3</TabPanel>
</Tabs>`

const tabsProps = [
  { name: 'value', type: 'number', default: undefined, description: 'Active tab index' },
  { name: 'onChange', type: 'function', default: undefined, description: 'Tab change handler' },
  { name: 'children', type: 'Tab[]', default: undefined, description: 'Tab elements' },
  { name: 'orientation', type: "'horizontal' | 'vertical'", default: 'horizontal', description: 'Tab orientation' },
]

export function TabsDoc() {
  const [value, setValue] = useState(0)

  return (
    <Box>
      <Typography variant="h2">Tabs</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Tabs organize content into separate views.
      </Typography>

      <ComponentPreview code={basicCode}>
        <Tabs value={value} onChange={(v) => setValue(v as number)}>
          <Tab value={0} label="Tab 1" />
          <Tab value={1} label="Tab 2" />
          <Tab value={2} label="Tab 3" />
          <TabPanel value={0}>Content 1</TabPanel>
          <TabPanel value={1}>Content 2</TabPanel>
          <TabPanel value={2}>Content 3</TabPanel>
        </Tabs>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={tabsProps} />
    </Box>
  )
}
