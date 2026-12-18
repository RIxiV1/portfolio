'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { FadeUp } from '@/components/ui/fade-up'
import { ProjectsGrid } from '@/components/ui/work-stack-link'
import { cn } from '@/lib/utils'

const hasDigitalClinic = siteConfig.projects.some(
  (p) => p.slug === 'digital-clinic',
)
const AI_CATEGORY = hasDigitalClinic ? 'AI & Healthcare' : 'AI'

const CATEGORIES = [
  'All',
  AI_CATEGORY,
  'Extensions & Web',
  'FinTech & Security',
] as const
type Category = (typeof CATEGORIES)[number]

function getProjectCategory(slug: string): Category {
  switch (slug) {
    case 'digital-clinic':
    case 'caliber':
      return AI_CATEGORY
    case 'infoblend':
      return 'Extensions & Web'
    case 'subsentry':
      return 'FinTech & Security'
    default:
      return 'All'
  }
}

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')

  const filteredProjects = siteConfig.projects.filter((p) => {
    if (selectedCategory === 'All') return true
    return getProjectCategory(p.slug) === selectedCategory
  })

  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        {/* Navigation Breadcrumb */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Overview
        </Link>

        {/* Page Header */}
        <FadeUp>
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                01 / Directory
              </span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Projects
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
              Projects &amp; Builds
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Tools, browser extensions, and full-stack apps I&apos;ve designed
              and shipped—along with what actually broke while building them.
            </p>
          </div>
        </FadeUp>

        {/* Interactive Filter Pills */}
        <FadeUp delay={0.05}>
          <div className="flex flex-wrap items-center gap-2 pt-10 pb-6 border-b border-border/60">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat
              const count =
                cat === 'All'
                  ? siteConfig.projects.length
                  : siteConfig.projects.filter(
                      (p) => getProjectCategory(p.slug) === cat,
                    ).length

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs transition-colors duration-200',
                    isSelected
                      ? 'bg-foreground text-background font-semibold shadow-sm'
                      : 'border border-border/80 bg-elevated/70 text-muted-foreground hover:bg-elevated hover:text-foreground',
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      'text-[10px] tabular-nums',
                      isSelected ? 'opacity-80' : 'text-subtle-foreground',
                    )}
                  >
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>
        </FadeUp>

        {/* Projects Grid */}
        <ProjectsGrid
          projects={filteredProjects}
          headingAs="h2"
          ctaLabel="Read Case Study"
          clampDescription={false}
          animate
          className="pt-10"
        />
      </div>
    </main>
  )
}
