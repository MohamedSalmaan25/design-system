import { Container, Typography, Avatar } from '@liteui/core'
import { ComponentPreview } from '../components/ComponentPreview'
import { PropsTable } from '../components/PropsTable'

const avatarProps = [
  { name: 'src', type: 'string', default: '-', description: 'Image source URL' },
  { name: 'alt', type: 'string', default: '-', description: 'Alt text for image' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: 'md', description: 'Avatar size' },
  { name: 'color', type: 'AvatarColor', default: 'primary', description: 'Background color for letter avatars' },
]

export function AvatarDoc() {
  return (
    <Container>
      <Typography variant="h2">Avatar</Typography>
      <Typography variant="body1">Avatars represent users.</Typography>
      <Typography variant="h3">Letter Avatars</Typography>
      <ComponentPreview code={`<Avatar>A</Avatar>
<Avatar>B</Avatar>
<Avatar>C</Avatar>`}>
        <Avatar>A</Avatar>
        <Avatar>B</Avatar>
        <Avatar>C</Avatar>
      </ComponentPreview>
      <Typography variant="h3">Sizes</Typography>
      <ComponentPreview code={`<Avatar size="sm">S</Avatar>
<Avatar size="md">M</Avatar>
<Avatar size="lg">L</Avatar>`}>
        <Avatar size="sm">S</Avatar>
        <Avatar size="md">M</Avatar>
        <Avatar size="lg">L</Avatar>
      </ComponentPreview>
      <Typography variant="h3">Props</Typography>
      <PropsTable props={avatarProps} />
    </Container>
  )
}