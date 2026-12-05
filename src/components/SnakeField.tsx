import { useEffect, useRef } from 'react'

interface SnakeFieldProps {
  className?: string
  cell?: number
  /** Number of snakes crawling across the grid */
  count?: number
}

interface Point {
  x: number
  y: number
}

const DIRS: Point[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
]

/**
 * Background canvas: a faint dot grid with pixel snakes wandering across it —
 * a nod to the Python Snake game where this journey started.
 * Colours come from the current theme's foreground.
 */
export function SnakeField({ className, cell = 22, count = 3 }: SnakeFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0
    let rows = 0
    let raf = 0
    let last = 0
    let color = '255,255,255'

    const readColor = () => {
      const fg = getComputedStyle(document.body).color
      const nums = fg.match(/[\d.]+/g)
      if (fg.startsWith('rgb') && nums && nums.length >= 3) {
        color = `${nums[0]},${nums[1]},${nums[2]}`
      } else {
        color = document.documentElement.classList.contains('dark') ? '245,245,245' : '18,18,18'
      }
    }

    const snakes: { body: Point[]; dir: Point; len: number }[] = []

    const spawn = () => {
      const len = 6 + Math.floor(Math.random() * 10)
      const start = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) }
      return { body: [start], dir: DIRS[Math.floor(Math.random() * 4)], len }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / cell)
      rows = Math.ceil(height / cell)
      snakes.length = 0
      for (let i = 0; i < count; i++) snakes.push(spawn())
      readColor()
      draw()
    }

    const step = () => {
      for (const s of snakes) {
        if (Math.random() < 0.18) {
          const turn = Math.random() < 0.5 ? 1 : 3
          s.dir = DIRS[(DIRS.indexOf(s.dir) + turn) % 4]
        }
        const head = s.body[0]
        const next = {
          x: (head.x + s.dir.x + cols) % cols,
          y: (head.y + s.dir.y + rows) % rows,
        }
        s.body.unshift(next)
        if (s.body.length > s.len) s.body.pop()
      }
    }

    const draw = () => {
      const w = cols * cell
      const h = rows * cell
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = `rgba(${color},0.12)`
      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          ctx.fillRect(x * cell + cell / 2 - 0.75, y * cell + cell / 2 - 0.75, 1.5, 1.5)
        }
      }
      for (const s of snakes) {
        s.body.forEach((p, i) => {
          const alpha = 0.55 * (1 - i / s.body.length) + 0.05
          ctx.fillStyle = `rgba(${color},${alpha.toFixed(3)})`
          const pad = i === 0 ? 4 : 6
          ctx.fillRect(p.x * cell + pad, p.y * cell + pad, cell - pad * 2, cell - pad * 2)
        })
      }
    }

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
      if (time - last < 110) return
      last = time
      step()
      draw()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const mo = new MutationObserver(() => {
      readColor()
      draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (entry.isIntersecting && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      io.disconnect()
    }
  }, [cell, count])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}
