import { ArrowUp } from 'lucide-react'
import { contacts } from '@/data/contacts'
import { useLanguage } from '@/providers/preferences-context'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  const links = contacts.filter((c) => c.id === 'github' || c.id === 'linkedin' || c.id === 'telegram' || c.id === 'email')

  return (
    <footer className="hairline border-t">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-12">
        <div className="label-mono flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
          <span>© {YEAR} {t.footer.rights}</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 bg-foreground" />
            {t.footer.signal}
          </span>
          <span className="hidden lg:inline">{t.footer.built}</span>
        </div>
        <div className="label-mono flex flex-wrap items-center gap-x-6 gap-y-2">
          {links.map((c) => (
            <a
              key={c.id}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noreferrer' : undefined}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {c.label} ↗
            </a>
          ))}
          <a href="#top" className="group flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            {t.footer.backToTop}
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
