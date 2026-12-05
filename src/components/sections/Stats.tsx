import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal } from '../motion'

/** Counts up the leading integer of a value like "2–4h" or "6". */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : value
  const numeric = match !== null
  const start = target > 1000 ? target - 25 : 0
  const [display, setDisplay] = useState(match ? String(reduce ? target : start) : value)

  useEffect(() => {
    if (!numeric || !inView || reduce) return
    const controls = animate(start, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    })
    return () => controls.stop()
  }, [inView, numeric, reduce, start, target])

  return (
    <span ref={ref} className="tabular-nums">
      {numeric ? `${display}${suffix}` : value}
    </span>
  )
}

export function Stats() {
  const { t } = useLanguage()
  return (
    <section aria-label="Stats" className="mx-auto max-w-[1440px] px-5 md:px-12">
      <div className="hairline grid grid-cols-2 border-t lg:grid-cols-4">
        {t.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="hairline border-b py-8 pr-4 odd:border-r odd:pl-0 even:pl-5 md:py-12 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
          >
            <p className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">
              <CountUp value={s.value} />
            </p>
            <p className="label-mono mt-4 text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
