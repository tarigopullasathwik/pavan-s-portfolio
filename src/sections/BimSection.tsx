import { useMemo, useState } from 'react'
import { bimItems, bimCategories, bimProcess } from '../data/bim'
import { siteConfig } from '../data/site'
import Lightbox, { type LightboxItem } from '../components/Lightbox'
import { Reveal, SectionHead, SmartImg } from '../components/ui'

export default function BimSection() {
  const [cat, setCat] = useState<'all' | string>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const filtered = useMemo(
    () => (cat === 'all' ? bimItems : bimItems.filter((i) => i.category === cat)),
    [cat],
  )
  const lightboxItems: LightboxItem[] = filtered.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.description,
    kindLabel: item.kind,
  }))

  return (
    <section id="bim" className="bg-navy blueprint-grid-dark py-24 md:py-32" aria-labelledby="bim-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead eyebrow={siteConfig.bimSection.eyebrow} title={siteConfig.bimSection.title} intro={siteConfig.bimSection.intro} dark note={siteConfig.bimSection.disclosure} />
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="BIM visuals filter">
          {bimCategories.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => { setCat(c.id); setOpenIndex(null) }} className={`border px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider transition ${cat === c.id ? 'border-steel-2 bg-steel-2 text-navy' : 'border-line-dark text-paper/70 hover:border-steel-2 hover:text-paper'}`}>{c.label}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => (
            <Reveal key={item.id}>
              <article className="card-lift group overflow-hidden border border-line-dark bg-navy-2 hover:border-steel-2">
                <button type="button" className="block w-full text-left" aria-label={`View larger: ${item.title}`} onClick={() => setOpenIndex(idx)}>
                  <div className="relative overflow-hidden">
                    <SmartImg src={item.src} alt={item.alt} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 bg-navy/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-steel-2">{item.kind}</span>
                  </div>
                </button>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-steel-2">{item.categoryLabel}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-paper">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/65">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {filtered.length === 0 ? <p className="mt-8 text-paper/60">No visuals in this category.</p> : null}
        <div className="mt-12 grid gap-px border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {bimProcess.map((s) => (
            <div key={s.step} className="bg-navy-2 p-6">
              <p className="font-mono text-xs text-steel-2">{s.step}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
      {openIndex !== null ? (
        <Lightbox items={lightboxItems} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
      ) : null}
    </section>
  )
}
