export interface ThemeVariables {
  '--color-primary': string
  '--color-primary-hover': string
  '--color-primary-light': string
  '--color-danger': string
  '--color-danger-hover': string
  '--color-danger-light': string
  '--color-success': string
  '--color-success-hover': string
  '--color-success-light': string
  '--color-warning': string
  '--color-warning-hover': string
  '--color-warning-light': string
  '--color-neutral': string
  '--color-neutral-hover': string
  '--color-neutral-light': string
  '--color-bg': string
  '--color-bg-subtle': string
  '--color-bg-muted': string
  '--color-bg-surface': string
  '--color-text': string
  '--color-text-muted': string
  '--color-text-subtle': string
  '--color-text-inverse': string
  '--color-border': string
  '--color-border-hover': string
  '--color-border-light': string
  '--font-family-sans': string
  '--font-size-base': string
  '--space-1': string
  '--radius-sm': string
  '--radius-md': string
  '--radius-lg': string
  '--shadow-sm': string
  '--shadow-md': string
  '--shadow-lg': string
}

export type ThemeVariableKey = keyof ThemeVariables

export interface ThemeVariableGroup {
  label: string
  keys: ThemeVariableKey[]
}
