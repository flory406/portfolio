import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'

const TICKS = [0.18, 0.38, 0.6, 0.8]

/** Fixed vertical progress rail with a 000 → 100 counter (desktop only). */
export function ScrollRail() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const top = useTransform(smooth, [0, 1], ['0%', '100%'])
  const [value, setValue] = useState('000')

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setValue(String(Math.round(v * 100)).padStart(3, '0'))
  })

  return (
    <div aria-hidden className="pointer-events-none fixed top-0 bottom-0 left-0 z-40 hidden w-12 lg:block">
      <span className="label-mono absolute top-[84px] left-3 text-[10px] text-muted-foreground tabular-nums">
        {value}
      </span>
      <div className="absolute top-[108px] bottom-10 left-5 w-px bg-line">
        {TICKS.map((tick) => (
          <span
            key={tick}
            className="absolute -left-1 h-px w-[9px] bg-muted-foreground/60"
            style={{ top: `${tick * 100}%` }}
          />
        ))}
        <motion.span
          style={{ top }}
          className="absolute -left-[3px] size-[7px] -translate-y-1/2 bg-foreground"
        />
      </div>
    </div>
  )
}
