import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, projectCategories } from '../data/projects'
import { siteConfig } from '../data/site'
import { EASE, SectionHead, SmartImg, TiltCard } from '../components/ui'

export default function ProjectsSection({ onOpen }: { onOpen: (slug: string) => void }) {
  const [cat, setCat] = useState<'all' | string>('all')
  const filtered = useMemo(
    () => (cat === 'all' ? projects : projects.filter((p) => p.category === cat)),
    [cat],
  )

  return (
    <section id="projects" className="bg-paper py-24 md:py-32 lg:py-40" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHead eyebrow={siteConfig.projectsSection.eyebrow} title={siteConfig.projectsSection.title} intro={siteConfig.projectsSection.intro} note={siteConfig.projectsSection.disclosure} />

        {/* Filter pills with sliding active background */}
        <div className="mt-10 flex flex-wrap gap-2 md:gap-3" role="tablist" aria-label="Project categories">
          {projectCategories.map((c) => {
            const active = cat === c.id
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c.id)}
                className={`relative rounded-md border px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${active ? 'border-steel text-white' : 'border-concrete text-concrete hover:border-steel hover:text-steel'}`}
              >
                {active ? (
                  <motion.span layoutId="project-filter-pill" className="absolute inset-0 rounded-md bg-steel" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                ) : null}
                <span className="relative z-10">{c.shortLabel}</span>
              </button>
            )
          })}
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-concrete" role="status">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={filtered.length}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="inline-block"
            >
              {filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown · from my BIM portfolio PDF
            </motion.span>
          </AnimatePresence>
        </p>

        {/* Animated grid: cards spring in/out as the filter changes */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const catItem = projectCategories.find((c) => c.id === p.category)
              const catLabel = catItem ? catItem.shortLabel : p.category
              return (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 24 }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3), ease: EASE }}
                >
                  <TiltCard className="h-full">
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_24px_50px_-16px_rgba(13,26,36,0.35)]">
                      <a
                        href={`?project=${p.slug}`}
                        aria-label={`View project: ${p.title}`}
                        className="relative block overflow-hidden"
                        onClick={(e) => { e.preventDefault(); onOpen(p.slug) }}
                      >
                        <SmartImg src={p.image} alt={p.imageAlt} className="h-52 w-full object-cover object-top transition duration-700 group-hover:scale-110" loading="lazy" />
                        <span className="shine" aria-hidden="true" />
                        <span className="absolute left-3 top-3 bg-navy/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-paper">Portfolio project</span>
                        <span className="absolute inset-0 flex translate-y-3 items-end justify-center bg-gradient-to-t from-black/70 via-black/25 to-transparent pb-4 text-center opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <span className="font-medium text-white">{catLabel} — open case study</span>
                        </span>
                        <span style={{ transform: 'translateZ(30px)' }} className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
                          <ArrowUpRight size={17} />
                        </span>
                      </a>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="mb-1 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-steel">{p.title}</h3>
                        <p className="line-clamp-3 text-[13px] leading-relaxed text-concrete/90">{p.shortDescription}</p>
                        <div className="mt-3 flex flex-wrap gap-1 text-xs text-steel">
                          {p.tools.map((t) => (
                            <span key={t} className="rounded border border-line/50 bg-paper/70 px-2 py-0.5 transition hover:border-steel">{t}</span>
                          ))}
                        </div>
                        <p className="mt-3 text-[10px] uppercase tracking-wider text-steel">{p.role}</p>
                        <button
                          type="button"
                          onClick={() => onOpen(p.slug)}
                          className="group/btn mt-4 inline-flex items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-widest text-steel transition hover:text-ink"
                          aria-label={`Open case study: ${p.title}`}
                        >
                          Open case study
                          <ArrowUpRight size={14} className="transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          <span className="absolute" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? <p className="mt-8 text-concrete">No projects in this category yet.</p> : null}
      </div>
    </section>
  )
}
