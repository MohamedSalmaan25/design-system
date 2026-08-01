import { useState } from 'react'
import { ThemeStoreProvider, useThemeStore } from '../utils/themeStore'
import { downloadCss } from '../utils/exportCss'
import { defaultTheme } from '../utils/themeDefaults'
import { ColorPicker } from '../controls/ColorPicker'
import { Section } from '../controls/Section'
import { PreviewGrid } from '../preview/PreviewGrid'

function ThemeVarsInjector() {
  const { vars } = useThemeStore()
  const cssVars = Object.entries(vars)
    .map(([key, value]) => `${key}: ${value};`)
    .join('\n')
  return <style>{`:root { ${cssVars} }`}</style>
}

function ControlPanel() {
  const { vars, setVar, resetAll } = useThemeStore()

  return (
    <div className="ts-control-panel">
      <div className="ts-control-panel__header">
        <div className="ts-control-panel__header-top">
          <a href="/" className="ts-back-btn">&larr; Back</a>
        </div>
        <h1 className="ts-control-panel__title">Theme Studio</h1>
        <p className="ts-control-panel__subtitle">@liteui/core</p>
      </div>

      <div className="ts-control-panel__actions">
        <button className="ts-btn-export" onClick={() => downloadCss(vars)}>
          Export Theme CSS
        </button>
        <button className="ts-btn-reset" onClick={resetAll}>
          Reset
        </button>
      </div>

      <Section title="Primary Color">
        <ColorPicker label="Primary" variable="--color-primary" />
        <ColorPicker label="Hover" variable="--color-primary-hover" />
        <ColorPicker label="Light" variable="--color-primary-light" />
      </Section>

      <Section title="Danger Color">
        <ColorPicker label="Danger" variable="--color-danger" />
        <ColorPicker label="Hover" variable="--color-danger-hover" />
        <ColorPicker label="Light" variable="--color-danger-light" />
      </Section>

      <Section title="Success Color">
        <ColorPicker label="Success" variable="--color-success" />
        <ColorPicker label="Hover" variable="--color-success-hover" />
        <ColorPicker label="Light" variable="--color-success-light" />
      </Section>

      <Section title="Warning Color">
        <ColorPicker label="Warning" variable="--color-warning" />
        <ColorPicker label="Hover" variable="--color-warning-hover" />
        <ColorPicker label="Light" variable="--color-warning-light" />
      </Section>

      <Section title="Neutral Color">
        <ColorPicker label="Neutral" variable="--color-neutral" />
        <ColorPicker label="Hover" variable="--color-neutral-hover" />
        <ColorPicker label="Light" variable="--color-neutral-light" />
      </Section>

      <Section title="Background" defaultOpen={false}>
        <ColorPicker label="Surface" variable="--color-bg-surface" />
        <ColorPicker label="Subtle" variable="--color-bg-subtle" />
        <ColorPicker label="Muted" variable="--color-bg-muted" />
        <ColorPicker label="Canvas" variable="--color-bg" />
      </Section>

      <Section title="Text" defaultOpen={false}>
        <ColorPicker label="Primary" variable="--color-text" />
        <ColorPicker label="Muted" variable="--color-text-muted" />
        <ColorPicker label="Subtle" variable="--color-text-subtle" />
        <ColorPicker label="Inverse" variable="--color-text-inverse" />
      </Section>

      <Section title="Border" defaultOpen={false}>
        <ColorPicker label="Default" variable="--color-border" />
        <ColorPicker label="Hover" variable="--color-border-hover" />
        <ColorPicker label="Light" variable="--color-border-light" />
      </Section>

      <Section title="Typography" defaultOpen={false}>
        <div className="ts-control">
          <label className="ts-control__label">Font Family</label>
          <select
            className="ts-control__select"
            value={vars['--font-family-sans']}
            onChange={e => setVar('--font-family-sans', e.target.value)}
          >
            <option value="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif">System UI</option>
            <option value="'Inter', system-ui, sans-serif">Inter</option>
            <option value="'Roboto', sans-serif">Roboto</option>
            <option value="'Poppins', sans-serif">Poppins</option>
            <option value="'Nunito', sans-serif">Nunito</option>
            <option value="'Playfair Display', serif">Playfair Display</option>
          </select>
        </div>
        <div className="ts-control">
          <label className="ts-control__label">Base Font Size</label>
          <div className="ts-control__row">
            <input
              type="range"
              min="12"
              max="20"
              step="1"
              value={parseInt(vars['--font-size-base'])}
              onChange={e => setVar('--font-size-base', `${e.target.value}px`)}
              className="ts-control__range"
            />
            <span className="ts-control__value">{vars['--font-size-base']}</span>
          </div>
        </div>
      </Section>

      <Section title="Spacing Base" defaultOpen={false}>
        <div className="ts-control">
          <label className="ts-control__label">Base Unit (space-1)</label>
          <div className="ts-control__row">
            <input
              type="range"
              min="2"
              max="12"
              step="1"
              value={parseInt(vars['--space-1'])}
              onChange={e => setVar('--space-1', `${e.target.value}px`)}
              className="ts-control__range"
            />
            <span className="ts-control__value">{vars['--space-1']}</span>
          </div>
        </div>
      </Section>

      <Section title="Border Radius" defaultOpen={false}>
        <ColorPicker label="Small" variable="--radius-sm" />
        <ColorPicker label="Medium" variable="--radius-md" />
        <ColorPicker label="Large" variable="--radius-lg" />
      </Section>

      <Section title="Shadows" defaultOpen={false}>
        <div className="ts-control">
          <label className="ts-control__label">Shadow SM</label>
          <input
            type="text"
            value={vars['--shadow-sm']}
            onChange={e => setVar('--shadow-sm', e.target.value)}
            className="ts-control__text-input"
          />
        </div>
        <div className="ts-control">
          <label className="ts-control__label">Shadow MD</label>
          <input
            type="text"
            value={vars['--shadow-md']}
            onChange={e => setVar('--shadow-md', e.target.value)}
            className="ts-control__text-input"
          />
        </div>
        <div className="ts-control">
          <label className="ts-control__label">Shadow LG</label>
          <input
            type="text"
            value={vars['--shadow-lg']}
            onChange={e => setVar('--shadow-lg', e.target.value)}
            className="ts-control__text-input"
          />
        </div>
      </Section>
    </div>
  )
}

export function ThemeStudioPage() {
  const [mobileView, setMobileView] = useState<'controls' | 'preview'>('controls')

  return (
    <ThemeStoreProvider>
      <ThemeVarsInjector />
      <div className="ts-mobile-tabs">
        <button
          type="button"
          className={`ts-mobile-tabs__btn${mobileView === 'controls' ? ' ts-mobile-tabs__btn--active' : ''}`}
          onClick={() => setMobileView('controls')}
        >
          Controls
        </button>
        <button
          type="button"
          className={`ts-mobile-tabs__btn${mobileView === 'preview' ? ' ts-mobile-tabs__btn--active' : ''}`}
          onClick={() => setMobileView('preview')}
        >
          Preview
        </button>
      </div>
      <div className={`ts-layout${mobileView === 'preview' ? ' ts-layout--preview' : ''}`}>
        <ControlPanel />
        <PreviewGrid />
      </div>
    </ThemeStoreProvider>
  )
}
