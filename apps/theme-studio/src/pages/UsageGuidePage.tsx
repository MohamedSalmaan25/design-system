import { Box, Container, Typography, Paper } from '@liteui/core'

const optionOneCode = `// src/main.tsx or src/index.tsx
import '@liteui/core/styles.css'
import './theme/my-theme.css' // your exported theme`

const optionTwoCode = `/* src/styles.css — paste the exported :root block */
:root {
  --color-primary: #7c3aed;
  --color-primary-hover: #6d28d9;
  /* ...all your customized variables... */
}`

const scopedCode = `/* Apply the theme only to a section of your app */
.dashboard {
  --color-primary: #7c3aed;
  --radius-md: 12px;
}`

function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <Box className="ts-page__code">
      <Box className="ts-page__code-label">{language}</Box>
      <pre><code>{code}</code></pre>
    </Box>
  )
}

export function UsageGuidePage() {
  return (
    <Box className="ts-page">
      <Container maxWidth="md">
        <Box className="ts-page__header">
          <Typography variant="h3">How to Use Your Theme</Typography>
          <Typography variant="body1" color="muted">
            Applying the exported <code>my-theme.css</code> to your app
          </Typography>
        </Box>

        <Paper variant="outlined" className="ts-page__section">
          <Typography variant="h6">What the exported file contains</Typography>
          <Typography variant="body2" color="muted">
            Theme Studio only exports the variables you changed — no boilerplate. The result is a
            plain CSS file with a <code>:root</code> block of custom properties that override LiteUI's
            defaults. There are two ways to apply it.
          </Typography>
        </Paper>

        <Paper variant="outlined" className="ts-page__section">
          <Typography variant="h6">Option 1 — Import the exported file (recommended)</Typography>
          <Typography variant="body2" color="muted">
            Keep your theme as a separate file so it's easy to regenerate from Theme Studio later.
          </Typography>
          <Box as="ol" className="ts-page__steps">
            <li>Click <strong>Export Theme CSS</strong> in Theme Studio to download <code>my-theme.css</code>.</li>
            <li>Move the file into your project, e.g. <code>src/theme/my-theme.css</code>.</li>
            <li>Import it in your app entry, <strong>after</strong> the library stylesheet so the overrides win.</li>
          </Box>
          <CodeBlock code={optionOneCode} language="tsx" />
        </Paper>

        <Paper variant="outlined" className="ts-page__section">
          <Typography variant="h6">Option 2 — Copy the variables into your global CSS</Typography>
          <Typography variant="body2" color="muted">
            If you prefer to keep a single stylesheet, copy the entire <code>:root {`{ ... }`}</code> block
            from the exported file into your existing global CSS.
          </Typography>
          <Box as="ol" className="ts-page__steps">
            <li>Open the downloaded <code>my-theme.css</code> and copy the whole block.</li>
            <li>Paste it into <code>index.css</code>, <code>App.css</code>, or any global stylesheet.</li>
            <li>Make sure it loads after <code>@liteui/core/styles.css</code>.</li>
          </Box>
          <CodeBlock code={optionTwoCode} language="css" />
        </Paper>

        <Paper variant="outlined" className="ts-page__section">
          <Typography variant="h6">Bonus — Scope a theme to part of your app</Typography>
          <Typography variant="body2" color="muted">
            Because these are plain CSS custom properties, you can apply a theme to a subtree instead of
            the whole page by declaring the variables on any container element. Great for brandable areas
            or live previews.
          </Typography>
          <CodeBlock code={scopedCode} language="css" />
        </Paper>

        <Paper variant="outlined" className="ts-page__section">
          <Typography variant="h6">Pro tips</Typography>
          <Typography variant="body2" color="muted">
            <strong>Regeneration:</strong> keep the exported file untouched and re-run Theme Studio anytime
            you want to tweak it — only changed variables are written, so diffs stay small.
          </Typography>
          <Typography variant="body2" color="muted" style={{ marginTop: 8 }}>
            <strong>Order matters:</strong> CSS custom properties cascade, so your theme file must always
            be imported after <code>@liteui/core/styles.css</code>.
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}
