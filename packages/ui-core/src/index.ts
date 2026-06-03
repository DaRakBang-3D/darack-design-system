// Components — exports from custom/ (re-exports shadcn + any overrides)
// New components added via `npm run add` are automatically included.
export * from './custom'

// Theme
export { ThemeProvider, ThemeContext } from './providers/ThemeProvider'
export { useTheme } from './hooks/useTheme'
export type { ThemeContextValue, ThemeProviderProps } from './providers/ThemeProvider'

// Utils
export { cn } from './lib/utils'
