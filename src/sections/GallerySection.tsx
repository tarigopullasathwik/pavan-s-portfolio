import { useMemo, useState } from 'react'
import { galleryItems, galleryCategories } from '../data/gallery'
import { siteConfig } from '../data/site'
import Lightbox, { type LightboxItem } from '../components/Lightbox'
import { Reveal, SectionHead, SmartImg } from '../components/ui'

export default function GallerySection() {
  const [cat, setCat] = useState<'all' | string>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const filtered = useMemo(
    () => (cat === 'all' ? galleryItems : galleryItems.filter((i) => i.category === cat)),
    [cat],
  )
  const lightboxItems: LightboxItem[] = filtered.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.note,
    kindLabel: item.categoryLabel,
  }))

  return (
    <section id="gallery" className="py-24 md:py-32 lg:py-40 bg-paper" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead eyebrow={siteConfig.gallerySection.eyebrow} title={siteConfig.gallerySection.title} intro={siteConfig.gallerySection.intro} note={siteConfig.gallerySection.disclosure} />
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {galleryCategories.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => { setCat(c.id); setOpenIndex(null) }} className={`rounded-md border px-4 py-2.5 text-[11px] uppercase tracking-wider transition-colors ${cat === c.id ? 'border-steel bg-steel text-white' : 'border-concrete text-concrete hover:text-steel hover:border-steel'}`}>{c.label}</button>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item, idx) => (
            <Reveal key={item.id}>
              <article className="card-lift group overflow-hidden rounded-xl border border-line bg-white shadow-sm">
                <button type="button" onClick={() => setOpenIndex(idx)} className="relative block w-full text-left" aria-label={`View larger: ${item.title}`}>
                  <SmartImg src={item.src} alt={item.alt} className="h-48 w-full object-cover transition-opacity duration-300 group-hover:opacity-85" loading="lazy" />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-center opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-sm font-medium text-white">{item.categoryLabel} — view larger</span>
                  </span>
                </button>
                <div className="p-4">
                  <p className="line-clamp-1 text-[12px] uppercase tracking-wider text-steel">{item.title}</p>
                  <p className="mt-1 text-xs text-concrete/80">{item.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {filtered.length === 0 ? <p className="mt-8 text-concrete">No images in this category.</p> : null}
      </div>
      {openIndex !== null ? (
        <Lightbox items={lightboxItems} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
      ) : null}
    </section>
  )
}
