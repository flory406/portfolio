import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/providers/preferences-context'

interface ChapterEndProps {
  index: number
  total: number
  nextLabel: string
  nextHref: string
}

/**
 * "End of stream · 01/05 — Next → WORK." transition between chapters.
 * The square travels along the line as the block scrolls through the viewport.
 */
export function ChapterEnd({ index, total, nextLabel, nextHref }: ChapterEndProps) {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const left = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%'])
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div ref={ref} className="mx-auto w-full max-w-[1440px] px-5 md:px-12">
      <div className="hairline border-t pt-6">
        <p className="label-mono text-muted-foreground">
          {t.chapters.end} · {pad(index)}/{pad(total)}
        </p>
        <a
          href={nextHref}
          className="group mt-10 flex flex-col gap-6 md:flex-row md:items-center md:gap-10"
          data-cursor="link"
        >
          <span className="flex flex-col gap-3">
            <span className="label-mono text-muted-foreground">{t.chapters.next} →</span>
            <span className="font-display text-[clamp(2.1rem,8vw,6.5rem)] text-faint transition-colors duration-500 group-hover:text-foreground">
              {nextLabel}
            </span>
          </span>
          <span className="relative hidden h-px flex-1 bg-line md:block">
            <motion.span
              style={{ left }}
              className="absolute top-1/2 size-2 -translate-y-1/2 bg-foreground"
            />
            <span className="absolute top-1/2 right-0 -translate-y-1/2 border-y-[5px] border-l-[8px] border-y-transparent border-l-muted-foreground" />
          </span>
        </a>
      </div>
    </div>
  )
}
