import { Container, Typography, Badge, Avatar } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const badgeProps = [
  { name: 'badgeContent', type: 'ReactNode', default: '-', description: 'Content to show in badge' },
  { name: 'color', type: 'BadgeColor', default: 'primary', description: 'Badge color' },
  { name: 'max', type: 'number', default: '99', description: 'Max value for numeric badge' },
  { name: 'dot', type: 'boolean', default: 'false', description: 'Show as a small dot' },
]

export function BadgeDoc() {
  return (
    <Container>
      <Typography variant="h2">Badge</Typography>
      <Typography variant="body1">Badge generates a small badge at the corner of its child.</Typography>
      <Typography variant="h3">With Avatar</Typography>
      <ComponentPreview code={`<Badge badgeContent={4} color="primary">
  <Avatar>A</Avatar>
</Badge>`}>
        <Badge badgeContent={4} color="primary">
          <Avatar>A</Avatar>
        </Badge>
      </ComponentPreview>
      <Typography variant="h3">Colors</Typography>
      <ComponentPreview code={`<Badge badgeContent={3} color="primary"><Avatar>A</Avatar></Badge>
<Badge badgeContent={3} color="danger"><Avatar>B</Avatar></Badge>
<Badge badgeContent={3} color="success"><Avatar>C</Avatar></Badge>
<Badge badgeContent={3} color="warning"><Avatar>D</Avatar></Badge>`}>
        <Badge badgeContent={3} color="primary"><Avatar>A</Avatar></Badge>
        <Badge badgeContent={3} color="danger"><Avatar>B</Avatar></Badge>
        <Badge badgeContent={3} color="success"><Avatar>C</Avatar></Badge>
        <Badge badgeContent={3} color="warning"><Avatar>D</Avatar></Badge>
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={badgeProps} />
    </Container>
  )
}