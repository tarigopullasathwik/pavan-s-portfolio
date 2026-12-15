import { personalPhotos, personalIntro } from '../data/personal'
import { siteConfig } from '../data/site'
import { Reveal, SectionHead, SmartImg } from '../components/ui'

export default function PersonalSection() {
  const s = siteConfig.personalSection
  return (
    <section id="personal" className="bg-navy-2 py-24 md:py-32 lg:py-40" aria-labelledby="personal-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} dark note={s.note} />
        <Reveal delay={0.08}>
          <div className="mt-10 max-w-3xl">
            <p className="font-display text-2xl font-bold leading-snug text-paper md:text-3xl">{personalIntro.heading}</p>
            <p className="mt-3 leading-relaxed text-paper/70">{personalIntro.body}</p>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {personalPhotos.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <figure className="group overflow-hidden border border-line-dark bg-navy">
                <div className="relative overflow-hidden">
                  <SmartImg src={p.src} alt={p.alt} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  <span className="absolute left-3 top-3 bg-navy/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-steel-2">
                    {p.status === 'placeholder' ? 'Placeholder photo' : 'Reference photo'}
                  </span>
                </div>
                <figcaption className="p-5">
                  <span className="block font-display text-lg font-bold text-paper">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-paper/65">{p.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
