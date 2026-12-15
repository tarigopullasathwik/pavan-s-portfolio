import { GraduationCap, Award, Presentation, Building2, Briefcase, Trophy } from 'lucide-react'
import { journeyEntries } from '../data/journey'
import { siteConfig } from '../data/site'
import { Reveal, SectionHead } from '../components/ui'

const kindIcons: Record<string, typeof GraduationCap> = {
  Education: GraduationCap,
  Certifications: Award,
  Workshops: Presentation,
  Internships: Building2,
  Experience: Briefcase,
  Achievements: Trophy,
}

export default function JourneySection() {
  const s = siteConfig.journeySection
  return (
    <section id="journey" className="bg-paper py-24 md:py-32 lg:py-40" aria-labelledby="journey-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} note={s.emptyNote} />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {journeyEntries.map((entry, i) => {
            const Icon = kindIcons[entry.kind] ?? GraduationCap
            return (
              <Reveal key={entry.id} delay={i * 0.05}>
                <article className="card-lift h-full border border-line bg-white/60 p-6 hover:border-steel">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center bg-steel/10 text-steel"><Icon size={20} /></span>
                    {entry.placeholder ? <span className="bg-navy px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-paper">To be added</span> : null}
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-steel">{entry.kind}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{entry.title}</h3>
                  <p className="mt-1 text-sm font-medium text-graphite/80">{entry.organisation}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-concrete">{entry.period}</p>
                  <p className="mt-3 text-sm leading-relaxed text-graphite/75">{entry.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
