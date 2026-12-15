import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SmartImg } from './ui'

export type LightboxItem = {
  src: string
  alt: string
  title: string
  caption?: string
  kindLabel?: string
}

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[]
  index: number
  onClose: () => void
  onNavigate: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const count = items.length

  const next = useCallback(() => onNavigate((index + 1) % count), [index, count, onNavigate])
  const prev = useCallback(() => onNavigate((index - 1 + count) % count), [index, count, onNavigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, next, prev])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-navy/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.title}`}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
        <p className="font-mono text-[10px] uppercase tracking-widest text-paper/70">
          {index + 1} / {count}
          {item.kindLabel ? <span className="ml-3 text-steel-2">{item.kindLabel}</span> : null}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="grid h-10 w-10 place-items-center border border-line-dark text-paper transition hover:border-steel-2 hover:text-steel-2"
        >
          <X size={19} />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 md:px-20"
        onClick={(e) => e.stopPropagation()}
      >
        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-line-dark bg-navy/80 text-paper transition hover:border-steel-2 hover:text-steel-2 md:left-4"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-line-dark bg-navy/80 text-paper transition hover:border-steel-2 hover:text-steel-2 md:right-4"
            >
              <ChevronRight size={22} />
            </button>
          </>
        ) : null}
        <figure className="max-h-full max-w-5xl">
          <SmartImg
            key={item.src}
            src={item.src}
            alt={item.alt}
            eager
            className="max-h-[68vh] w-auto max-w-full object-contain shadow-2xl"
          />
          <figcaption className="mt-4 text-center">
            <span className="block font-display text-lg font-bold text-paper">{item.title}</span>
            {item.caption ? (
              <span className="mt-1 block text-sm leading-relaxed text-paper/65">{item.caption}</span>
            ) : null}
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
