import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Code2, Globe } from 'lucide-react'
import { useMemo, useState, type PointerEvent } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { projects, type Project, type ProjectEra } from '@/data/projects'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal, SplitLines } from '../motion'
import { EASE, EASE_OUT } from '../easing'
import { ProjectCover } from '../ProjectCover'

type Filter = 'all' | ProjectEra

function EraBadge({ era }: { era: ProjectEra }) {
  return era === 'web-2026' ? (
    <Badge className="label-mono h-6 rounded-none px-2 text-[10px]">2026 · Web</Badge>
  ) : (
    <Badge variant="outline" className="label-mono h-6 rounded-none border-dashed px-2 text-[10px]">
      2025 · Foundation
    </Badge>
  )
}

function FloatingPreview({
  project,
  x,
  y,
}: {
  project: Project | null
  x: MotionValue<number>
  y: MotionValue<number>
}) {
  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block"
    >
      <AnimatePresence>
        {project && (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.85, clipPath: 'inset(50% 0 50% 0)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0 0% 0)' }}
            exit={{ opacity: 0, scale: 0.9, clipPath: 'inset(50% 0 50% 0)' }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <ProjectCover project={project} className="aspect-[16/10] w-[360px] shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function ProjectRow({
  project,
  onOpen,
  onHover,
}: {
  project: Project
  onOpen: (p: Project) => void
  onHover: (p: Project | null) => void
}) {
  const { lang, t } = useLanguage()
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="hairline border-b"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        onPointerEnter={() => onHover(project)}
        onPointerLeave={() => onHover(null)}
        onFocus={() => onHover(null)}
        data-cursor="view"
        data-cursor-label={t.work.open.split(' ')[0]}
        aria-haspopup="dialog"
        className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 gap-y-3 py-6 text-left md:grid-cols-[3rem_minmax(0,1.4fr)_minmax(0,1fr)_auto] md:gap-x-6 md:py-8"
      >
        <span className="label-mono self-start pt-2 text-muted-foreground md:pt-3">{project.index}</span>
        <span className="min-w-0">
          <span className="block text-[clamp(1.7rem,3.6vw,3.25rem)] leading-[0.95] font-extrabold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [font-family:var(--font-display)] [font-stretch:112%] group-hover:translate-x-3">
            {project.title}
          </span>
          <span className="mt-2 block text-sm text-muted-foreground">{project.kind[lang]}</span>
        </span>
        <span className="col-span-2 col-start-2 row-start-2 text-sm leading-relaxed text-foreground/70 md:col-span-1 md:col-start-3 md:row-start-1">
          {project.summary[lang]}
        </span>
        <span className="col-start-3 row-start-1 flex items-center gap-3 md:col-start-4">
          <span className="hidden sm:inline-flex">
            <EraBadge era={project.era} />
          </span>
          <span className="flex size-10 items-center justify-center border border-line transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </span>
      </button>
    </motion.li>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { lang, t } = useLanguage()
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="block max-h-[92svh] gap-0 overflow-y-auto rounded-none border border-line p-0 sm:max-w-4xl">
        {project && (
          <>
            <ProjectCover project={project} className="aspect-[16/9] w-full" />
            <div className="p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="label-mono text-muted-foreground">{project.index}</span>
                <EraBadge era={project.era} />
              </div>
              <DialogHeader className="mt-5 gap-3">
                <DialogTitle className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[0.9]">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="max-w-[65ch] text-base leading-relaxed text-foreground/75">
                  {project.description[lang]}
                </DialogDescription>
              </DialogHeader>

              <Separator className="my-8 bg-line" />

              <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
                <dl className="grid grid-cols-2 gap-6 md:grid-cols-1">
                  <div>
                    <dt className="label-mono text-muted-foreground">{t.work.year}</dt>
                    <dd className="mt-1 text-lg font-semibold">{project.year}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-muted-foreground">{t.work.role}</dt>
                    <dd className="mt-1 text-lg font-semibold">{t.work.roleValue}</dd>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <dt className="label-mono text-muted-foreground">{t.work.stack}</dt>
                    <dd className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <Badge key={s} variant="outline" className="h-6 rounded-none border-line px-2 font-mono text-[11px]">
                          {s}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div>
                  <p className="label-mono text-muted-foreground">{t.work.features}</p>
                  <ul className="mt-3">
                    {project.features[lang].map((f, i) => (
                      <li key={f} className="hairline flex gap-4 border-b py-3 text-sm leading-relaxed last:border-b-0">
                        <span className="label-mono pt-0.5 text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                {project.live ? (
                  <Button
                    size="lg"
                    className="h-11 rounded-none px-5"
                    render={<a href={project.live} target="_blank" rel="noreferrer" />}
                    nativeButton={false}
                  >
                    <Globe data-icon="inline-start" />
                    {t.work.live}
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                ) : (
                  <span className="label-mono text-muted-foreground">{t.work.noDemo}</span>
                )}
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-none bg-transparent px-5"
                  render={<a href={project.repo} target="_blank" rel="noreferrer" />}
                  nativeButton={false}
                >
                  <Code2 data-icon="inline-start" />
                  {t.work.code}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function Work() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<Project | null>(null)
  const [hovered, setHovered] = useState<Project | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.5 })
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.5 })

  const groups = useMemo(() => {
    const web = projects.filter((p) => p.era === 'web-2026')
    const py = projects.filter((p) => p.era === 'python-2025')
    return [
      { era: 'web-2026' as const, label: t.work.webGroup, note: '', items: web },
      { era: 'python-2025' as const, label: t.work.pythonGroup, note: t.work.pythonNote, items: py },
    ].filter((g) => filter === 'all' || g.era === filter)
  }, [filter, t])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    mx.set(e.clientX + 200)
    my.set(e.clientY)
  }

  const count = (f: Filter) => (f === 'all' ? projects.length : projects.filter((p) => p.era === f).length)

  return (
    <section id="work" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 pt-28 pb-24 md:px-12 md:pt-40 md:pb-32">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <Reveal y={10}>
            <p className="label-mono text-muted-foreground">{t.work.eyebrow}</p>
          </Reveal>
          <h2 className="mt-5">
            <SplitLines lines={t.work.title.split(' ')} className="font-display text-[clamp(2.25rem,9vw,8rem)]" />
          </h2>
        </div>
        <Reveal className="md:col-span-5" delay={0.1}>
          <p className="max-w-[44ch] leading-relaxed text-foreground/75">{t.work.lead}</p>
        </Reveal>
      </div>

      <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-4" delay={0.1}>
        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList variant="line" className="h-auto gap-6 p-0">
            {(
              [
                ['all', t.work.filterAll],
                ['web-2026', t.work.filterWeb],
                ['python-2025', t.work.filterPython],
              ] as const
            ).map(([value, label]) => (
              <TabsTrigger
                key={value}
                value={value}
                className="label-mono h-9 flex-none px-0 text-muted-foreground data-active:text-foreground"
              >
                {label}
                <sup className="ml-0.5 text-[9px] text-muted-foreground">{String(count(value)).padStart(2, '0')}</sup>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <span className="label-mono hidden text-muted-foreground md:inline">
          {String(groups.reduce((n, g) => n + g.items.length, 0)).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </Reveal>

      <div className="mt-6" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
        <AnimatePresence mode="popLayout" initial={false}>
          {groups.map((g) => (
            <motion.div
              key={g.era}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-10 first:mt-4"
            >
              <div
                className={cn(
                  'flex flex-wrap items-baseline justify-between gap-2 border-b pb-3',
                  g.era === 'python-2025' ? 'border-dashed border-muted-foreground/50' : 'hairline',
                )}
              >
                <p className="label-mono flex items-center gap-2">
                  <span className={cn('size-1.5', g.era === 'web-2026' ? 'bg-foreground' : 'border border-foreground')} />
                  {g.label}
                </p>
                {g.note && <p className="text-sm text-muted-foreground">{g.note}</p>}
              </div>
              <ul>
                <AnimatePresence initial={false}>
                  {g.items.map((p) => (
                    <ProjectRow key={p.id} project={p} onOpen={setActive} onHover={setHovered} />
                  ))}
                </AnimatePresence>
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <FloatingPreview project={hovered} x={x} y={y} />
      <ProjectDialog project={active} onClose={() => setActive(null)} />
    </section>
  )
}
