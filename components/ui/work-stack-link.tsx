import { ArrowUpRight, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { FadeUp } from '@/components/ui/fade-up'
import { cn } from '@/lib/utils'

export type Project = {
  title: string
  year: string
  slug: string
  description: string
  status?: string
  builtBecause?: string
  tech: string[]
  href: string
  liveUrl?: string
  image?: string
  imagePosition?: string
  caseStudy?: unknown
}

export function ProjectCard({
  project: p,
  headingAs = 'h3',
  ctaLabel = 'Read Story',
  clampDescription = true,
  compact = false,
}: {
  project: Project
  headingAs?: 'h2' | 'h3'
  ctaLabel?: string
  clampDescription?: boolean
  compact?: boolean
}) {
  const Heading = headingAs

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-elevated/50 backdrop-blur-md transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 hover:shadow-2xl shadow-[var(--card-shadow)]',
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6',
      )}
    >
      {/* Top Media & Content */}
      <div className={compact ? 'space-y-3' : 'space-y-4'}>
        {/* Image Preview Window */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/60 bg-muted/40 group/media">
          {p.image && (
            <Image
              src={p.image}
              alt={`${p.title} preview`}
              fill
              sizes={
                compact
                  ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                  : '(max-width: 768px) 100vw, 50vw'
              }
              style={{ objectPosition: p.imagePosition ?? 'center' }}
              className="object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.04]"
            />
          )}
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/5" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-60" />

          {/* Hover Overlay Button */}
          <Link
            href={`/projects/${p.slug}`}
            className="absolute inset-0 z-10 flex items-center justify-center bg-background/20 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/media:opacity-100"
          >
            <span className="flex items-center gap-1.5 rounded-full border border-border/80 bg-elevated/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-foreground shadow-xl">
              Case Study <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Metadata Header */}
        <div className="flex items-center justify-between pt-0.5">
          <span className="font-mono text-xs tracking-wider text-muted-foreground">
            {p.year}
          </span>
          {p.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-positive/30 bg-positive/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-positive font-semibold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-positive/60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-positive" />
              </span>
              {p.status}
            </span>
          )}
        </div>

        {/* Title & Narrative */}
        <div className="space-y-1.5">
          <Heading
            className={cn(
              'font-display font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent',
              compact ? 'text-xl' : 'text-2xl',
            )}
          >
            {p.title}
          </Heading>
          <p
            className={cn(
              'leading-relaxed text-muted-foreground',
              compact ? 'text-[13px]' : 'text-sm',
              clampDescription && 'line-clamp-3',
            )}
          >
            {p.builtBecause ? p.builtBecause : p.description}
          </p>
        </div>
      </div>

      {/* Footer: Tech Stack & Action Links */}
      <div
        className={cn(
          'border-t border-border/50',
          compact ? 'mt-4 space-y-3 pt-3' : 'mt-6 space-y-4 pt-4',
        )}
      >
        <div className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span
              key={t}
              className={cn(
                'rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-muted-foreground',
                compact ? 'text-[10px]' : 'text-[11px]',
              )}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <Link
            href={`/projects/${p.slug}`}
            className="group/link inline-flex items-center gap-1 py-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            {ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-md px-2 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                Live <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-2 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
            >
              Code
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectsGrid({
  projects,
  headingAs = 'h3',
  ctaLabel = 'Read Story',
  clampDescription = true,
  animate = false,
  className,
}: {
  projects: Project[]
  headingAs?: 'h2' | 'h3'
  ctaLabel?: string
  clampDescription?: boolean
  animate?: boolean
  className?: string
}) {
  const isTwoCol = projects.length === 2 || projects.length === 4

  return (
    <div
      className={cn(
        'grid grid-cols-1',
        isTwoCol
          ? 'md:grid-cols-2 gap-6 lg:gap-8'
          : 'sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6',
        className ?? 'pt-4',
      )}
    >
      {projects.map((p, i) => {
        const card = (
          <ProjectCard
            key={p.slug}
            project={p}
            headingAs={headingAs}
            ctaLabel={ctaLabel}
            clampDescription={clampDescription}
            compact={!isTwoCol}
          />
        )

        return animate ? (
          <FadeUp key={p.slug} delay={i * 0.06}>
            {card}
          </FadeUp>
        ) : (
          card
        )
      })}
    </div>
  )
}
