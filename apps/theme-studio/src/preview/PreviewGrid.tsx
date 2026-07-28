import { useState } from 'react'
import {
  Button,
  Typography,
  Card,
  TextField,
  Select,
  Checkbox,
  Switch,
  Radio,
  RadioGroup,
  Alert,
  Chip,
  Badge,
  Avatar,
  Slider,
  LinearProgress,
  Spinner,
  Divider,
  Paper,
  Rating,
  ToggleButton,
  ToggleButtonGroup,
  Link,
} from '@liteui/core'
import './PreviewGrid.css'

export function PreviewGrid() {
  const [radioVal, setRadioVal] = useState('option1')
  const [toggleVal, setToggleVal] = useState<string | string[]>(['bold'])

  return (
    <div className="ts-preview">
      <div className="ts-preview__header">
        <Typography variant="h5">Live Preview</Typography>
        <Typography variant="body2" color="muted">All components update in real time as you tweak the controls</Typography>
      </div>

      <div className="ts-preview__grid">

        {/* Buttons */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Buttons</Typography>
          <div className="ts-preview__row">
            <Button variant="solid" color="primary">Solid</Button>
            <Button variant="outline" color="primary">Outline</Button>
            <Button variant="ghost" color="primary">Ghost</Button>
            <Button variant="link" color="primary">Link</Button>
          </div>
          <div className="ts-preview__row" style={{ marginTop: 8 }}>
            <Button variant="solid" color="danger">Danger</Button>
            <Button variant="solid" color="success">Success</Button>
            <Button variant="solid" color="warning">Warning</Button>
            <Button variant="solid" color="neutral">Neutral</Button>
          </div>
          <div className="ts-preview__row" style={{ marginTop: 8 }}>
            <Button variant="solid" color="primary" size="sm">Small</Button>
            <Button variant="solid" color="primary" size="md">Medium</Button>
            <Button variant="solid" color="primary" size="lg">Large</Button>
          </div>
        </Paper>

        {/* Typography */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Typography</Typography>
          <Typography variant="h1">h1. Heading</Typography>
          <Typography variant="h2">h2. Heading</Typography>
          <Typography variant="h3">h3. Heading</Typography>
          <Typography variant="h4">h4. Heading</Typography>
          <Typography variant="body1">Body 1 — The quick brown fox jumps over the lazy dog.</Typography>
          <Typography variant="body2" color="muted">Body 2 muted — The quick brown fox jumps over the lazy dog.</Typography>
          <Typography variant="caption">Caption text</Typography>
          <Typography variant="overline">Overline text</Typography>
        </Paper>

        {/* Card */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Card</Typography>
          <Card variant="elevation" style={{ maxWidth: 280 }}>
            <Card.Media>
              <div style={{ height: 120, background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h5" style={{ color: 'var(--color-primary)' }}>Image</Typography>
              </div>
            </Card.Media>
            <Card.Content>
              <Typography variant="h6">Card Title</Typography>
              <Typography variant="body2" color="muted">This is a sample card with media, content, and actions.</Typography>
            </Card.Content>
            <Card.Actions>
              <Button variant="ghost" color="primary">Action</Button>
              <Button variant="ghost" color="primary">Link</Button>
            </Card.Actions>
          </Card>
        </Paper>

        {/* Form Controls */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Form Controls</Typography>
          <TextField label="Username" placeholder="Enter your name" fullWidth />
          <div style={{ height: 12 }} />
          <Select
            label="Country"
            fullWidth
            options={[
              { value: 'us', label: 'United States' },
              { value: 'in', label: 'India' },
              { value: 'uk', label: 'United Kingdom' },
            ]}
          />
          <div style={{ height: 12 }} />
          <div className="ts-preview__row">
            <Checkbox label="Accept terms" />
            <Switch />
          </div>
          <div style={{ height: 8 }} />
          <RadioGroup name="options" value={radioVal} onChange={(v) => setRadioVal(v as string)} row>
            <Radio value="option1" label="Option 1" />
            <Radio value="option2" label="Option 2" />
            <Radio value="option3" label="Option 3" />
          </RadioGroup>
        </Paper>

        {/* Toggle Buttons & Rating */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Toggle Buttons</Typography>
          <ToggleButtonGroup
            value={toggleVal}
            onChange={(v) => setToggleVal(v)}
            exclusive={false}
          >
            <ToggleButton value="bold">B</ToggleButton>
            <ToggleButton value="italic">I</ToggleButton>
            <ToggleButton value="underline">U</ToggleButton>
          </ToggleButtonGroup>
          <div style={{ height: 12 }} />
          <Typography variant="overline" className="ts-preview__block-title">Rating</Typography>
          <Rating value={3.5} />
        </Paper>

        {/* Alerts */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Alerts</Typography>
          <Alert severity="success" title="Success">Operation completed</Alert>
          <div style={{ height: 8 }} />
          <Alert severity="info" title="Info">New update available</Alert>
          <div style={{ height: 8 }} />
          <Alert severity="warning" title="Warning">Check your input</Alert>
          <div style={{ height: 8 }} />
          <Alert severity="error" title="Error">Something went wrong</Alert>
        </Paper>

        {/* Chips & Badges */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Chips & Badges</Typography>
          <div className="ts-preview__row">
            <Chip>Chip Default</Chip>
            <Chip color="primary">Chip Primary</Chip>
            <Chip color="danger">Chip Danger</Chip>
            <Chip color="success">Chip Success</Chip>
          </div>
          <div className="ts-preview__row" style={{ marginTop: 12 }}>
            <Badge badgeContent={4} color="primary">
              <Avatar>A</Avatar>
            </Badge>
            <Badge badgeContent={2} color="danger">
              <Avatar>U</Avatar>
            </Badge>
          </div>
        </Paper>

        {/* Progress & Loading */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Progress & Loading</Typography>
          <LinearProgress value={60} color="primary" />
          <div style={{ height: 8 }} />
          <LinearProgress value={30} color="danger" />
          <div style={{ height: 8 }} />
          <LinearProgress color="success" />
          <div className="ts-preview__row" style={{ marginTop: 12 }}>
            <Spinner size="sm" />
            <Spinner size="md" color="primary" />
            <Spinner size="lg" color="danger" />
          </div>
        </Paper>

        {/* Slider & Divider */}
        <Paper className="ts-preview__block" variant="outlined">
          <Typography variant="overline" className="ts-preview__block-title">Slider</Typography>
          <Slider defaultValue={40} />
          <div style={{ height: 12 }} />
          <Divider />
          <div style={{ height: 12 }} />
          <Typography variant="overline" className="ts-preview__block-title">Links</Typography>
          <div className="ts-preview__row">
            <Link href="#">Default Link</Link>
            <Link href="#" color="primary">Primary Link</Link>
            <Link href="#" color="muted">Muted Link</Link>
          </div>
        </Paper>

      </div>
    </div>
  )
}
