import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { GithubIcon } from '../GithubIcon'
import { LinkedinIcon } from '../LinkedinIcon'
import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { contacts, type ContactLink } from '@/data/contacts'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal, SplitLines } from '../motion'

const ICONS: Record<ContactLink['id'], ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  telegram: Send,
  email: Mail,
  phone: Phone,
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = async () => {
    if (await copyText(value)) {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            onClick={onClick}
            aria-label={`${t.contact.copy} ${label}`}
            className="flex size-11 items-center justify-center border border-line transition-colors hover:bg-foreground hover:text-background"
          />
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'ok' : 'copy'}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </TooltipTrigger>
      <TooltipContent className="rounded-none font-mono text-[11px]">
        {copied ? t.contact.copied : t.contact.copy}
      </TooltipContent>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t.contact.copied : ''}
      </span>
    </Tooltip>
  )
}

export function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 pt-28 pb-24 md:px-12 md:pt-40 md:pb-32">
      <Reveal y={10}>
        <p className="label-mono flex items-center gap-3 text-muted-foreground">
          {t.contact.eyebrow}
          <span className="flex items-center gap-2 text-foreground">
            <span className="size-1.5 animate-[blink_1.6s_steps(1)_infinite] bg-foreground" />
            {t.contact.status}
          </span>
        </p>
      </Reveal>
      <h2 className="mt-6">
        <SplitLines
          lines={[t.contact.titleTop, t.contact.titleBottom]}
          className="font-display text-[clamp(2.1rem,10vw,10rem)]"
        />
      </h2>
      <Reveal className="mt-10 max-w-[52ch]" delay={0.1}>
        <p className="leading-relaxed text-foreground/75">{t.contact.lead}</p>
      </Reveal>

      <ul className="mt-16">
        {contacts.map((c, i) => {
          const Icon = ICONS[c.id]
          return (
            <Reveal
              as="li"
              key={c.id}
              delay={i * 0.06}
              className="hairline group flex items-center gap-4 border-b py-5 first:border-t md:gap-8 md:py-7"
            >
              <span className="label-mono hidden w-10 text-muted-foreground md:block">{String(i + 1).padStart(2, '0')}</span>
              <span className="label-mono hidden w-28 items-center gap-2 text-muted-foreground sm:flex">
                <Icon className="size-3.5" />
                {c.label}
              </span>
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
                className="min-w-0 flex-1"
                data-cursor="link"
              >
                <span className="label-mono mb-1 flex items-center gap-2 text-muted-foreground sm:hidden">
                  <Icon className="size-3.5" />
                  {c.label}
                </span>
                <span className="block truncate text-[clamp(1.25rem,3.6vw,3rem)] leading-tight font-extrabold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [font-family:var(--font-display)] [font-stretch:108%] group-hover:translate-x-2">
                  {c.value}
                </span>
              </a>
              <div className="flex shrink-0 items-center gap-2">
                <CopyButton value={c.copy} label={c.label} />
                <a
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                  aria-label={`${t.contact.open} ${c.label}`}
                  className="hidden size-11 items-center justify-center border border-line transition-colors hover:bg-foreground hover:text-background sm:flex"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
