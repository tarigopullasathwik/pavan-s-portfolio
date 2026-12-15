import { useRef } from 'react'
import { motion, useReducedMotion, useSpring, useTransform, useMotionValue, useInView } from 'framer-motion'
import { useEffect, useState, type ReactNode, type MouseEvent } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Springy scroll reveal: rise + blur + slight scale, once. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36, scale: 0.98, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Word-by-word animated heading. */
export function AnimatedWords({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
          >
            {w}{i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function SectionHead({ eyebrow, title, intro, dark = false, note }: { eyebrow: string; title: string; intro?: string; dark?: boolean; note?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <motion.p
        className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] ${dark ? 'text-steel-2' : 'text-steel'}`}
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <motion.span
          className={`h-px ${dark ? 'bg-steel-2' : 'bg-steel'}`}
          initial={{ width: 0 }}
          whileInView={{ width: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        {eyebrow}
      </motion.p>
      <h2 className={`mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-5xl ${dark ? 'text-paper' : 'text-ink'}`}>
        <AnimatedWords text={title} />
      </h2>
      {intro ? <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: EASE }} className={`mt-4 text-[16px] leading-relaxed ${dark ? 'text-paper/70' : 'text-graphite/75'}`}>{intro}</motion.p> : null}
      {note ? <p className={`mt-3 border-l-2 pl-3 font-mono text-[11px] leading-relaxed ${dark ? 'border-steel-2 text-steel-2' : 'border-steel text-steel'}`}>{note}</p> : null}
    </Reveal>
  )
}

/** 3D tilt card: follows the mouse with a spring. */
export function TiltCard({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 18, mass: 0.4 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18, mass: 0.4 })

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * max * 2)
    rx.set(-py * max * 2)
  }
  function onLeave() { rx.set(0); ry.set(0) }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d', transformPerspective: 900 }}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {children}
    </motion.div>
  )
}

/** Button/link wrapper that gently follows the cursor (magnetic effect). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.3 })
  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  function onLeave() { x.set(0); y.set(0) }
  return (
    <motion.div className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave} style={reduce ? undefined : { x: sx, y: sy }}>
      {children}
    </motion.div>
  )
}

/** Animated number counter that runs when scrolled into view. */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setVal(to); return }
    const start = performance.now()
    const dur = 1300
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(to * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, reduce])
  return <span ref={ref}>{val}{suffix}</span>
}

export function SmartImg({ src, alt, className, eager = false, loading }: { src: string; alt: string; className?: string; eager?: boolean; loading?: 'lazy' | 'eager' }) {
  return <img src={src} alt={alt} className={className} loading={loading ?? (eager ? 'eager' : 'lazy')} decoding="async" onError={(e) => { const el = e.currentTarget; el.src = '/images/gallery/skyline-hero.webp' }} />
}

export function CornerFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`img-corners relative ${className}`}>{children}<span className="corner-b" aria-hidden="true" /></div>
}

/** useTransform re-export helper so sections don't import framer twice. */
export { useTransform }
