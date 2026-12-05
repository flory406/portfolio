import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

/** Visual for a project: a real screenshot, or a generated cover for the Python games. */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.cover === 'snake') {
    const cells = Array.from({ length: 12 * 8 }, (_, i) => i)
    const snake = new Set([26, 27, 28, 29, 41, 53, 54, 55, 56, 57, 69])
    return (
      <div className={cn('relative grid grid-cols-12 gap-1 bg-neutral-950 p-5', className)}>
        {cells.map((c) => (
          <span
            key={c}
            className={cn(
              'aspect-square',
              snake.has(c) ? 'bg-neutral-100' : c === 75 ? 'bg-neutral-400' : 'bg-neutral-800/70',
              c === 69 && 'bg-white',
            )}
          />
        ))}
        <span className="label-mono absolute right-4 bottom-3 text-[10px] text-neutral-400">SCORE 0011</span>
      </div>
    )
  }

  if (project.cover === 'platformer') {
    return (
      <div className={cn('relative overflow-hidden bg-neutral-900', className)}>
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <img
          src="/projects/player.png"
          alt=""
          loading="lazy"
          className="absolute bottom-[18%] left-[22%] w-[14%] [image-rendering:pixelated]"
        />
        <span className="label-mono absolute top-3 left-4 text-[10px] text-white/80 mix-blend-difference">
          FUEL ████░░ · COINS 07
        </span>
      </div>
    )
  }

  return (
    <div className={cn('overflow-hidden bg-muted', className)}>
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    </div>
  )
}
