import { motion } from 'framer-motion'
import { Compass, GraduationCap, Target } from 'lucide-react'
import { assets } from '../data/assets'
import { siteConfig } from '../data/site'
import { Reveal, SectionHead, SmartImg } from '../components/ui'

export default function AboutSection() {
  const a = siteConfig.about
  return (
    <section id="about" className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28" aria-labelledby="about-title">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <Reveal>
            <div className="relative overflow-hidden">
              <SmartImg src={assets.about.drafting} alt={assets.about.draftingAlt} className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]" />
              <span className="absolute left-3 top-3 bg-paper/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-graphite">Placeholder photo</span>
            </div>
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-concrete">{a.imageCaption}</figcaption>
          </Reveal>
          <Reveal delay={0.12} className="absolute -bottom-8 -right-2 hidden w-56 border-4 border-paper shadow-xl sm:block lg:-right-8">
            <SmartImg src={assets.about.detail} alt={assets.about.detailAlt} className="aspect-square w-full object-cover" />
          </Reveal>
        </div>
        <div>
          <SectionHead eyebrow={a.eyebrow} title={a.title} intro={a.lead} />
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-4 text-[16px] leading-relaxed text-graphite/80">
              {a.paragraphs.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-3">
              {a.facts.map((f, i) => (
                <div key={f.label} className="bg-paper p-4">
                  <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-concrete">{i === 0 ? <GraduationCap size={14} className="text-steel" /> : i === 1 ? <Compass size={14} className="text-steel" /> : <Target size={14} className="text-steel" />}{f.label}</dt>
                  <dd className="mt-2 text-sm font-medium leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">Professional interests</p>
            <ul className="mt-3 flex flex-wrap gap-2">{a.interests.map(x => <motion.li key={x} whileHover={{ y: -3, scale: 1.04 }} className="cursor-default border border-line bg-white/50 px-3 py-1.5 text-xs font-medium text-graphite transition hover:border-steel hover:bg-steel hover:text-white">{x}</motion.li>)}</ul>
          </Reveal>
          <Reveal delay={0.22}>
            <blockquote className="mt-9 border-l-4 border-steel bg-paper-2/70 p-6">
              <p className="font-display text-xl font-semibold leading-snug text-ink">“{a.philosophy.quote}”</p>
              <footer className="mt-3 font-mono text-[10px] uppercase tracking-widest text-concrete">{a.philosophy.note}</footer>
            </blockquote>
            <p className="mt-6 leading-relaxed text-graphite/80"><strong className="text-ink">Career aspiration. </strong>{a.aspirations}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
