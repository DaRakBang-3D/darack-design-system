import type { ThemeTokens } from './types'

const TOKEN_TO_CSS_VAR: Record<keyof ThemeTokens, string> = {
  background: 'background',
  foreground: 'foreground',
  card: 'card',
  cardForeground: 'card-foreground',
  popover: 'popover',
  popoverForeground: 'popover-foreground',
  primary: 'primary',
  primaryForeground: 'primary-foreground',
  secondary: 'secondary',
  secondaryForeground: 'secondary-foreground',
  muted: 'muted',
  mutedForeground: 'muted-foreground',
  accent: 'accent',
  accentForeground: 'accent-foreground',
  destructive: 'destructive',
  border: 'border',
  input: 'input',
  ring: 'ring',
  radius: 'radius',
  chart1: 'chart-1',
  chart2: 'chart-2',
  chart3: 'chart-3',
  chart4: 'chart-4',
  chart5: 'chart-5',
  sidebar: 'sidebar',
  sidebarForeground: 'sidebar-foreground',
  sidebarPrimary: 'sidebar-primary',
  sidebarPrimaryForeground: 'sidebar-primary-foreground',
  sidebarAccent: 'sidebar-accent',
  sidebarAccentForeground: 'sidebar-accent-foreground',
  sidebarBorder: 'sidebar-border',
  sidebarRing: 'sidebar-ring',
}

export function createThemeCSS(name: string, tokens: Partial<ThemeTokens>): string {
  const selector =
    name === 'light' ? `:root, [data-theme="light"]` : `[data-theme="${name}"]`

  const vars = (Object.entries(tokens) as [keyof ThemeTokens, string][])
    .map(([key, val]) => `  --${TOKEN_TO_CSS_VAR[key]}: ${val};`)
    .join('\n')

  return `${selector} {\n${vars}\n}`
}
