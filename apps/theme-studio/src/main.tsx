import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from '@liteui/core'
import '@liteui/core/styles.css'
import { App } from './App'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
