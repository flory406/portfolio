import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { Lang } from '@/i18n/dictionary'
import { cn } from '@/lib/utils'
import { useLanguage, useTheme } from '@/providers/preferences-context'
import { EASE, EASE_OUT } from './easing'

function useClock(): string {
  const [time, setTime] = useState(() => formatTime())
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime()), 30_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

function formatTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Kyiv',
  }).format(new Date())
}

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            onClick={onClick}
            aria-label={t.nav.switchTheme}
            className="label-mono flex h-8 items-center gap-2 text-foreground/80 transition-colors hover:text-foreground"
          />
        }
      >
        <span className="relative inline-flex size-3.5 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute"
            >
              {theme === 'dark' ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
            </motion.span>
          </AnimatePresence>
        </span>
        {!compact && <span>{theme === 'dark' ? t.nav.themeDark : t.nav.themeLight}</span>}
      </TooltipTrigger>
      <TooltipContent side="bottom">{t.nav.switchTheme}</TooltipContent>
    </Tooltip>
  )
}

function LangToggle() {
  const { lang, setLang, t } = useLanguage()
  const options: Lang[] = ['en', 'ua']
  return (
    <div role="group" aria-label={t.nav.switchLang} className="label-mono flex items-center gap-1">
      {options.map((option, i) => (
        <span key={option} className="flex items-center gap-1">
          {i > 0 && <span className="text-muted-foreground">/</span>}
          <button
            type="button"
            onClick={() => setLang(option)}
            aria-pressed={lang === option}
            className={cn(
              'relative h-8 px-0.5 transition-colors',
              lang === option ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.toUpperCase()}
            {lang === option && (
              <motion.span
                layoutId="lang-underline"
                className="absolute inset-x-0 bottom-1 h-px bg-foreground"
                transition={{ duration: 0.4, ease: EASE }}
              />
            )}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const time = useClock()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 240 && y > prev && !open)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#stack', label: t.nav.stack },
    { href: '#education', label: t.nav.education },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500',
          scrolled && !open
            ? 'hairline border-b bg-background/75 backdrop-blur-md'
            : 'border-b border-transparent',
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-12">
          <a href="#top" className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight" data-cursor="link">
            Andrew M.
            <span className="size-1.5 bg-foreground" />
            <span className="label-mono hidden text-muted-foreground sm:inline">flory406</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
            <span className="h-4 w-px bg-line" />
            <span className="label-mono text-muted-foreground tabular-nums">LVIV {time}</span>
            <LangToggle />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <LangToggle />
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label-mono flex h-8 items-center gap-2"
            >
              {open ? t.nav.close : t.nav.menu}
              <span className="relative block h-2 w-4">
                <span
                  className={cn(
                    'absolute left-0 h-px w-4 bg-foreground transition-transform duration-300',
                    open ? 'top-1 rotate-45' : 'top-0',
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0 h-px w-4 bg-foreground transition-transform duration-300',
                    open ? 'top-1 -rotate-45' : 'top-2',
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-5 pt-24 pb-8 md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l, i) => (
                <li key={l.href} className="hairline overflow-hidden border-b">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 + i * 0.06 }}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-5xl">{l.label}</span>
                    <span className="label-mono text-muted-foreground">0{i + 2}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="label-mono text-muted-foreground">LVIV · {time}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
