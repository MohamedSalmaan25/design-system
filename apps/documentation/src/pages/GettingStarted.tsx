import { Box, Container, Typography, Paper, Button } from '@liteui/core'
import { CodeBlock } from '../components/CodeBlock'

export function GettingStarted() {
  return (
    <Container>
      <Typography variant="h2">Getting Started</Typography>
      <Box className="doc-step">
        <Box className="doc-step__number">1</Box>
        <Box className="doc-step__content">
          <Typography variant="h3">Install</Typography>
          <Typography variant="body1">
            Install the package via npm or pnpm.
          </Typography>
          <CodeBlock code="npm install @liteui/core" language="bash" />
          <CodeBlock code="pnpm add @liteui/core" language="bash" />
        </Box>
      </Box>
      <Box className="doc-step">
        <Box className="doc-step__number">2</Box>
        <Box className="doc-step__content">
          <Typography variant="h3">Import Styles</Typography>
          <Typography variant="body1">
            Import the core stylesheet in your entry file.
          </Typography>
          <CodeBlock code="import '@liteui/core/styles.css'" />
        </Box>
      </Box>
      <Box className="doc-step">
        <Box className="doc-step__number">3</Box>
        <Box className="doc-step__content">
          <Typography variant="h3">Wrap with ThemeProvider</Typography>
          <Typography variant="body1">
            Wrap your application with ThemeProvider to enable theming.
          </Typography>
          <CodeBlock code={"import { ThemeProvider } from '@liteui/core'\nimport '@liteui/core/styles.css'\n\nfunction App() {\n  return (\n    <ThemeProvider>\n      {/* Your app */}\n    </ThemeProvider>\n  )\n}"} />
        </Box>
      </Box>
      <Box className="doc-step">
        <Box className="doc-step__number">4</Box>
        <Box className="doc-step__content">
          <Typography variant="h3">Use Components</Typography>
          <Typography variant="body1">
            Import and use any component in your app.
          </Typography>
          <CodeBlock code={"import { Button } from '@liteui/core'\n\nfunction MyComponent() {\n  return (\n    <Button variant=\"solid\" color=\"primary\">\n      Click Me\n    </Button>\n  )\n}"} />
        </Box>
      </Box>
    </Container>
  )
}
