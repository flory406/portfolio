import { useReducedMotion } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { marqueeItems, stackGroups } from '@/data/stack'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal, SplitLines } from '../motion'

function Marquee() {
  const reduce = useReducedMotion()
  const row = [...marqueeItems, ...marqueeItems]
  return (
    <div className="hairline relative overflow-hidden border-y py-6 md:py-8">
      <div
        className="flex w-max gap-10 md:gap-16"
        style={{ animation: reduce ? undefined : 'marquee 38s linear infinite' }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 md:gap-16">
            <span className="font-display text-[clamp(2.2rem,5.5vw,4.75rem)] leading-none text-faint transition-colors duration-300 hover:text-foreground">
              {item}
            </span>
            <span className="size-2 bg-foreground" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Stack() {
  const { t, lang } = useLanguage()

  return (
    <section id="stack" className="scroll-mt-20 pt-28 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal y={10}>
              <p className="label-mono text-muted-foreground">{t.stack.eyebrow}</p>
            </Reveal>
            <h2 className="mt-5">
              <SplitLines lines={[t.stack.title]} className="font-display text-[clamp(2.25rem,9vw,8rem)]" />
            </h2>
          </div>
          <Reveal className="md:col-span-5" delay={0.1}>
            <p className="max-w-[44ch] leading-relaxed text-foreground/75">{t.stack.lead}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16">
        <p className="label-mono mx-auto mb-4 max-w-[1440px] px-5 text-muted-foreground md:px-12">
          {t.stack.marqueeLabel}
        </p>
        <Marquee />
      </div>

      <div className="mx-auto mt-4 max-w-[1440px] px-5 md:px-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5">
          {stackGroups.map((group, gi) => (
            <Reveal
              key={group.id}
              delay={gi * 0.06}
              className="hairline border-b py-8 sm:pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold tracking-tight">{group.title[lang]}</h3>
                <span className="label-mono text-muted-foreground">{group.index}</span>
              </div>
              <ul className="mt-6 flex flex-col">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <button
                            type="button"
                            className="group flex w-full items-center justify-between gap-3 py-1.5 text-left text-[15px] text-foreground/80 transition-colors hover:text-foreground"
                          />
                        }
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-1.5">{item.name}</span>
                        <span className="h-px w-0 bg-foreground transition-all duration-500 group-hover:w-6" />
                      </TooltipTrigger>
                      <TooltipContent side="right" className="rounded-none font-mono text-[11px]">
                        {item.note[lang]}
                      </TooltipContent>
                    </Tooltip>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
