import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

type CursorMode = 'default' | 'link' | 'view'

/** Square reticle cursor for fine pointers. Native cursor stays visible for usability. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-cursor], a, button') : null
      const kind = target?.dataset.cursor
      if (kind === 'view') {
        setMode('view')
        setLabel(target?.dataset.cursorLabel ?? '')
      } else if (target) {
        setMode('link')
        setLabel('')
      } else {
        setMode('default')
        setLabel('')
      }
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null

  const size = mode === 'view' ? 88 : mode === 'link' ? 34 : 14

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
    >
      <motion.div
        animate={{ width: size, height: size, rotate: mode === 'link' ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white"
        style={{ backgroundColor: mode === 'view' ? 'white' : 'transparent' }}
      >
        {mode === 'view' && <span className="label-mono text-[10px] text-black">{label}</span>}
      </motion.div>
    </motion.div>
  )
}
