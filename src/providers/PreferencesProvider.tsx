import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { dictionaries, type Lang } from '@/i18n/dictionary'
import { LanguageContext, ThemeContext, type Theme } from './preferences-context'

const THEME_KEY = 'theme'
const LANG_KEY = 'lang'

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* storage unavailable */
  }
  return 'dark'
}

function readLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'en' || stored === 'ua') return stored
  } catch {
    /* storage unavailable */
  }
  return navigator.language.toLowerCase().startsWith('uk') ? 'ua' : 'en'
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#f4f4f4')
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [lang, setLangState] = useState<Lang>(readLang)

  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'ua' ? 'uk' : 'en'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next = (current: Theme): Theme => (current === 'dark' ? 'light' : 'dark')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) {
      setTheme(next)
      return
    }
    const root = document.documentElement
    root.style.setProperty('--vt-x', `${origin?.x ?? window.innerWidth}px`)
    root.style.setProperty('--vt-y', `${origin?.y ?? 0}px`)
    document.startViewTransition(() => {
      flushSync(() => setTheme(next))
    })
  }, [])

  const setLang = useCallback((value: Lang) => setLangState(value), [])
  const toggleLang = useCallback(() => setLangState((l) => (l === 'en' ? 'ua' : 'en')), [])

  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])
  const langValue = useMemo(
    () => ({ lang, t: dictionaries[lang], setLang, toggleLang }),
    [lang, setLang, toggleLang],
  )

  return (
    <ThemeContext.Provider value={themeValue}>
      <LanguageContext.Provider value={langValue}>{children}</LanguageContext.Provider>
    </ThemeContext.Provider>
  )
}
