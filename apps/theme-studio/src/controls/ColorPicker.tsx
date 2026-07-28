import { useThemeStore } from '../utils/themeStore'
import type { ThemeVariableKey } from '../types'

interface ColorPickerProps {
  label: string
  variable: ThemeVariableKey
}

export function ColorPicker({ label, variable }: ColorPickerProps) {
  const { vars, setVar } = useThemeStore()
  return (
    <label className="ts-control ts-control--color">
      <span className="ts-control__label">{label}</span>
      <span className="ts-control__color-row">
        <input
          type="color"
          value={vars[variable]}
          onChange={e => setVar(variable, e.target.value)}
          className="ts-control__color-input"
        />
        <input
          type="text"
          value={vars[variable]}
          onChange={e => setVar(variable, e.target.value)}
          className="ts-control__text-input"
        />
      </span>
    </label>
  )
}
