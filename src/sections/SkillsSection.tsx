import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Boxes, DraftingCompass, Eye, Landmark } from 'lucide-react'
import { skillGroups, toolStack, skillsNotice, type SkillGroupId } from '../data/skills'
import { siteConfig } from '../data/site'
import { Reveal, SectionHead } from '../components/ui'

const icons: Record<SkillGroupId, typeof Boxes> = { bim: Boxes, structural: Landmark, drafting: DraftingCompass, visualization: Eye }

export default function SkillsSection() {
  const [active, setActive] = useState<SkillGroupId>('bim')
  const group = skillGroups.find(g => g.id === active) ?? skillGroups[0]
  const Icon = icons[group.id]
  return (
    <section id="skills" className="py-24 md:py-32" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between">
          <SectionHead eyebrow={siteConfig.skills.eyebrow} title={siteConfig.skills.title} intro={siteConfig.skills.intro} note={skillsNotice} />
          <Reveal><p className="font-mono text-[10px] uppercase tracking-widest text-concrete">10 software skills from my portfolio PDF</p></Reveal>
        </div>
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Technical expertise">
          {skillGroups.map((g) => {
            const isActive = g.id === active
            return (
              <button key={g.id} role="tab" aria-selected={isActive} aria-controls={`panel-${g.id}`} id={`tab-${g.id}`} onClick={() => setActive(g.id)} className={`relative flex items-center gap-2.5 border px-4 py-3 font-mono text-[11px] uppercase tracking-wider transition-colors ${isActive ? 'border-steel text-white' : 'border-line text-concrete hover:border-steel hover:text-steel'}`}>
                {isActive ? <motion.span layoutId="skills-pill" className="absolute inset-0 bg-steel" transition={{ type: 'spring', stiffness: 420, damping: 34 }} /> : null}
                <span className={`relative z-10 ${isActive ? 'text-steel-2' : 'text-steel'}`}>...</span><span className="relative z-10">{g.shortTitle}</span>
              </button>
            )
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={group.id} id={`panel-${group.id}`} role="tabpanel" aria-labelledby={`tab-${group.id}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="mt-4 grid gap-10 border border-line bg-paper p-6 md:p-10 lg:grid-cols-[0.5fr_1fr]">
            <div>
              <span className="grid h-14 w-14 place-items-center bg-steel text-white"><Icon size={26} /></span>
              <h3 className="mt-5 font-display text-3xl font-bold">{group.title}</h3>
              <p className="mt-3 leading-relaxed text-graphite/80">{group.summary}</p>
              <p className="mt-6 border-l-2 border-steel pl-4 text-sm font-medium text-ink">{group.outcome}</p>
              <a href="#projects" className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-steel hover:text-ink">See related studies <ArrowRight size={14} /></a>
            </div>
            <ul className="grid content-start gap-px border border-line bg-line sm:grid-cols-2">
              {group.items.map((item, i) => (
                <li key={item} className="group bg-paper p-5 transition hover:bg-paper-2/70">
                  <span className="font-mono text-[10px] text-steel">{group.code}.{i + 1}</span>
                  <p className="mt-2 font-display text-lg font-semibold leading-snug group-hover:text-steel">{item}</p>
                  <span className="mt-4 block h-px w-8 bg-line transition group-hover:w-full group-hover:bg-steel" />
                </li>
              ))}
            </ul>
          </motion.article>
        </AnimatePresence>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-concrete">Software skills</span>
            {toolStack.map((t, i) => <motion.span key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -3 }} className="cursor-default border border-steel/20 bg-paper px-3 py-1.5 font-mono text-[11px] text-graphite transition hover:border-steel hover:bg-steel hover:text-white">{t}</motion.span>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
