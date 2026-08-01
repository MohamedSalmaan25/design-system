import { Box, Typography, Accordion } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const basicCode = `<Accordion>
  <Accordion.Item value="item1">
    <Accordion.Summary>Section 1</Accordion.Summary>
    <Accordion.Details>Content for section 1.</Accordion.Details>
  </Accordion.Item>
  <Accordion.Item value="item2">
    <Accordion.Summary>Section 2</Accordion.Summary>
    <Accordion.Details>Content for section 2.</Accordion.Details>
  </Accordion.Item>
  <Accordion.Item value="item3">
    <Accordion.Summary>Section 3</Accordion.Summary>
    <Accordion.Details>Content for section 3.</Accordion.Details>
  </Accordion.Item>
</Accordion>`

const accordionProps = [
  { name: 'defaultExpanded', type: 'boolean', default: 'false', description: 'Expanded by default' },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the accordion' },
]

export function AccordionDoc() {
  return (
    <Box>
      <Typography variant="h2">Accordion</Typography>
      <Typography variant="body1" style={{ marginBottom: 24 }}>
        Accordions let users expand and collapse sections.
      </Typography>

      <ComponentPreview code={basicCode} column>
        <Accordion>
          <Accordion.Item value="item1">
            <Accordion.Summary>Section 1</Accordion.Summary>
            <Accordion.Details>Content for section 1.</Accordion.Details>
          </Accordion.Item>
          <Accordion.Item value="item2">
            <Accordion.Summary>Section 2</Accordion.Summary>
            <Accordion.Details>Content for section 2.</Accordion.Details>
          </Accordion.Item>
          <Accordion.Item value="item3">
            <Accordion.Summary>Section 3</Accordion.Summary>
            <Accordion.Details>Content for section 3.</Accordion.Details>
          </Accordion.Item>
        </Accordion>
      </ComponentPreview>

      <Typography variant="h3">Props</Typography>
      <PropsTable props={accordionProps} />
    </Box>
  )
}
