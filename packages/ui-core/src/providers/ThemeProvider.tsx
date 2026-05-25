import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { ThemeTokens } from '@darack/tokens'
import { createThemeCSS } from '@darack/tokens'

interface CustomTheme {
  name: string
  tokens: Partial<ThemeTokens>
}

export interface ThemeContextValue {
  theme: string
  setTheme: (theme: string) => void
  themes: string[]
  registerTheme: (name: string, tokens: Partial<ThemeTokens>) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: string
  storageKey?: string
  themes?: CustomTheme[]
}

const BUILTIN_THEMES = ['light', 'dark']

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'darack-theme',
  themes: initialThemes = [],
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(storageKey) ?? defaultTheme
    }
    return defaultTheme
  })

  const [customThemes, setCustomThemes] = useState<CustomTheme[]>(initialThemes)
  const styleElRef = useRef<HTMLStyleElement | null>(null)

  useEffect(() => {
    const id = 'darack-custom-themes'
    let el = document.getElementById(id) as HTMLStyleElement | null
    if (!el) {
      el = document.createElement('style')
      el.id = id
      document.head.appendChild(el)
    }
    styleElRef.current = el
  }, [])

  useEffect(() => {
    if (!styleElRef.current) return
    styleElRef.current.textContent = customThemes
      .map(({ name, tokens }) => createThemeCSS(name, tokens))
      .join('\n')
  }, [customThemes])

  const setTheme = useCallback(
    (next: string) => {
      setThemeState(next)
      if (typeof window !== 'undefined') {
        localStorage.setItem(storageKey, next)
      }
    },
    [storageKey],
  )

  const registerTheme = useCallback((name: string, tokens: Partial<ThemeTokens>) => {
    setCustomThemes((prev) => {
      const rest = prev.filter((t) => t.name !== name)
      return [...rest, { name, tokens }]
    })
  }, [])

  const allThemes = [...BUILTIN_THEMES, ...customThemes.map((t) => t.name)]

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: allThemes, registerTheme }}>
      {/* display:contents removes the div from the visual box model
          while keeping data-theme on a real DOM node for CSS selectors */}
      <div data-theme={theme} style={{ display: 'contents' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>')
  return ctx
}
