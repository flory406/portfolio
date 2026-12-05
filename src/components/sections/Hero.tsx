import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { CV_URL } from '@/data/contacts'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal, SplitLines } from '../motion'
import { EASE_OUT } from '../easing'
import { SnakeField } from '../SnakeField'

export function Hero() {
  const { t, lang } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%'])
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative">
      <motion.div style={{ opacity: fieldOpacity }} className="absolute inset-0 -z-0">
        <SnakeField className="h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      </motion.div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-28 pb-8 md:px-12 md:pt-36 md:pb-10">
        <div>
          <Reveal y={12}>
            <p className="label-mono text-muted-foreground">{t.hero.eyebrow}</p>
          </Reveal>

          <motion.h1 style={{ y: titleY }} className="mt-6 md:mt-8">
            <SplitLines
              key={lang}
              immediate
              lines={[t.hero.titleTop, t.hero.titleBottom]}
              className="font-display text-[clamp(2.75rem,8.8vw,9.5rem)]"
            />
          </motion.h1>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <motion.a
            href="#work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="group hidden items-center gap-3 text-sm md:col-span-3 md:flex"
          >
            <motion.span
              animate={reduce ? undefined : { y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="size-4" />
            </motion.span>
            <span className="group-hover:underline group-hover:underline-offset-4">{t.hero.scrollCue}</span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: EASE_OUT }}
            className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8"
          >
            <p className="max-w-[46ch] text-base leading-relaxed text-foreground/80 md:text-[17px]">
              {t.hero.intro}
            </p>
            <p className="label-mono mt-6 text-muted-foreground">{t.hero.focus}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-11 rounded-none px-5"
                render={<a href="#contact" />}
                nativeButton={false}
              >
                {t.nav.contact}
                <ArrowUpRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-none bg-transparent px-5"
                render={<a href={CV_URL} target="_blank" rel="noreferrer" />}
                nativeButton={false}
              >
                {t.hero.cv}
              </Button>
              <span className="label-mono ml-1 flex items-center gap-2 text-muted-foreground">
                <span className="size-1.5 animate-[blink_1.6s_steps(1)_infinite] bg-foreground" />
                {t.hero.location}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
