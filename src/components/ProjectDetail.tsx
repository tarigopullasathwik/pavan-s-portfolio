import { useEffect } from 'react'
import { X, Wrench, User, AlertTriangle, Lightbulb } from 'lucide-react'
import { getProjectBySlug } from '../data/projects'
import { motion } from 'framer-motion'
import { SmartImg } from './ui'

export default function ProjectDetail({ slug, onClose }: { slug: string; onClose: () => void }) {
  const project = getProjectBySlug(slug)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  if (!project) return null

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-navy/70 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={onClose}>
      <motion.div initial={{ opacity: 0, y: 48, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mx-auto my-6 w-[min(1100px,calc(100%-24px))] bg-paper shadow-2xl md:my-10" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-4 backdrop-blur md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-concrete">{project.categoryName} · {project.isConcept ? 'Concept study' : 'Project'}</p>
          <button type="button" onClick={onClose} aria-label="Close project detail" className="grid h-10 w-10 place-items-center border border-line transition hover:border-steel hover:text-steel"><X size={19} /></button>
        </div>
        <div className="relative">
          <SmartImg src={project.image} alt={project.imageAlt} className="aspect-[16/8] w-full object-cover" />
          <span className="absolute left-4 top-4 bg-navy px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-paper">{project.isConcept ? 'Concept demonstration — not completed work' : 'Verified project'}</span>
        </div>
        <div className="px-5 py-8 md:px-10 md:py-10">
          <h2 id="project-title" className="font-display text-4xl font-bold tracking-tight md:text-5xl">{project.title}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-graphite/80">{project.shortDescription}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tools.map((t) => <span key={t} className="inline-flex items-center gap-1.5 border border-line bg-white/60 px-3 py-1.5 font-mono text-[11px]"><Wrench size={12} className="text-steel" />{t}</span>)}
            <span className="inline-flex items-center gap-1.5 border border-steel/30 bg-steel/5 px-3 py-1.5 font-mono text-[11px] text-steel"><User size={12} />{project.role}</span>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <section><h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">01 · Overview</h3><p className="mt-3 leading-relaxed text-graphite/80">{project.overview}</p></section>
            <section><h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">02 · Structural concept</h3><p className="mt-3 leading-relaxed text-graphite/80">{project.structuralConcept}</p></section>
            <section><h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">03 · Modeling methodology</h3><p className="mt-3 leading-relaxed text-graphite/80">{project.modelingMethodology}</p></section>
            <section><h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">04 · BIM workflow</h3><p className="mt-3 leading-relaxed text-graphite/80">{project.bimWorkflow}</p></section>
          </div>
          <section className="mt-12">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">05 · Design objectives</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">{project.objectives.map((o, i) => <li key={o} className="border border-line bg-white/60 p-4 text-sm leading-relaxed"><span className="mr-2 font-mono text-[10px] text-steel">O{i + 1}</span>{o}</li>)}</ul>
          </section>
          <section className="mt-12">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-steel">06 · Visuals</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-3">
              {project.visuals.map((v) => (
                <figure key={v.src + v.caption} className="border border-line bg-white/60">
                  <SmartImg src={v.src} alt={v.alt} className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="p-4 text-xs leading-relaxed text-graphite/75"><span className="mb-2 inline-block bg-navy px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-paper">{v.kind}</span><br />{v.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="border border-line bg-paper-2/60 p-6"><h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-steel"><AlertTriangle size={15} />Challenges</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-graphite/80">{project.challenges.map((c) => <li key={c} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" />{c}</li>)}</ul></section>
            <section className="border border-line bg-paper-2/60 p-6"><h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-steel"><Lightbulb size={15} />Learning outcomes</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-graphite/80">{project.learningOutcomes.map((c) => <li key={c} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" />{c}</li>)}</ul></section>
          </div>
          {project.isConcept ? <p className="mt-10 border-l-4 border-steel bg-steel/5 p-4 font-mono text-[11px] leading-relaxed text-steel">This is a conceptual demonstration study. It does not claim completed client work, calculations, approvals, or construction suitability.</p> : null}
        </div>
      </motion.div>
    </div>
  )
}
