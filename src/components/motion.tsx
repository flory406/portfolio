import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

import { EASE_OUT } from './easing'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'section' | 'p' | 'span'
}

/** Fades and lifts content into view once. */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Comp>
  )
}

const lineVariants: Variants = {
  hidden: { y: '105%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 1.1, ease: EASE_OUT, delay: 0.08 * i },
  }),
}

interface SplitLinesProps {
  lines: string[]
  className?: string
  lineClassName?: string
  /** Animate on mount instead of when scrolled into view */
  immediate?: boolean
}

/** Masked line-by-line reveal for display headings. */
export function SplitLines({ lines, className, lineClassName, immediate = false }: SplitLinesProps) {
  const reduce = useReducedMotion()
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show' }
  return (
    <motion.span
      key={lines.join('|')}
      className={cn('block', className)}
      initial={reduce ? 'show' : 'hidden'}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      {...trigger}
    >
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em]">
          <motion.span className={cn('block', lineClassName)} variants={lineVariants} custom={i}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
