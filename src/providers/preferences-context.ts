import { createContext, useContext } from 'react'
import type { Dictionary, Lang } from '@/i18n/dictionary'

export type Theme = 'light' | 'dark'

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: (origin?: { x: number; y: number }) => void
}

export interface LanguageContextValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <PreferencesProvider>')
  return ctx
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <PreferencesProvider>')
  return ctx
}
