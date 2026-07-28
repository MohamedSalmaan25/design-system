import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { ThemeVariables, ThemeVariableKey } from '../types'
import { defaultTheme } from './themeDefaults'

interface ThemeContextValue {
  vars: ThemeVariables
  setVar: (key: ThemeVariableKey, value: string) => void
  resetAll: () => void
}

const ThemeCtx = createContext<ThemeContextValue | null>(null)

export function useThemeStore(): ThemeContextValue {
  const ctx = useContext(ThemeCtx)
  if (!ctx) throw new Error('useThemeStore must be used within ThemeStoreProvider')
  return ctx
}

export function ThemeStoreProvider({ children }: { children: ReactNode }) {
  const [vars, setVars] = useState<ThemeVariables>({ ...defaultTheme })

  const setVar = useCallback((key: ThemeVariableKey, value: string) => {
    setVars(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetAll = useCallback(() => {
    setVars({ ...defaultTheme })
  }, [])

  return (
    <ThemeCtx.Provider value={{ vars, setVar, resetAll }}>
      {children}
    </ThemeCtx.Provider>
  )
}
