import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Building2, Box, Cpu, Layers } from 'lucide-react'
import { resumeHref, siteConfig } from '../data/site'
import { Counter, EASE, Magnetic, SmartImg } from '../components/ui'

const labelPos: Record<string, string> = {
  'top-left': 'left-[4%] top-[18%]',
  'top-right': 'right-[4%] top-[22%]',
  'mid-left': 'left-[6%] top-[52%]',
  'bottom-right': 'bottom-[20%] right-[5%]',
}

const floatingIcon: Record<string, any> = {
  'Structural Design': Building2,
  'BIM Modeling': Box,
  'Revit': Cpu,
  'Digital Construction': Layers,
}

const stats = [
  { value: 11, suffix: '', label: 'Portfolio chapters' },
  { value: 10, suffix: '', label: 'Software skills' },
  { value: 15, suffix: '+', label: 'Building floors modelled' },
]

export default function HeroSection() {
  const h = siteConfig.hero
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const bgX = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0.25])

  // Mouse tilt on the portrait card
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 160, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 160, damping: 18 })

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  // Rotating role text
  const [roleIdx, setRoleIdx] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % siteConfig.roleParts.length), 2400)
    return () => clearInterval(id)
  }, [reduce])

  // Headline words rise in one by one
  const headlineWords = h.headline.split(' ')

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="blueprint-grid relative overflow-hidden bg-paper pt-[72px]"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, x: bgX, opacity: fade }}
        className="pointer-events-none absolute -right-10 top-24 hidden select-none font-display text-[22vw] font-black leading-none text-stroke opacity-40 lg:block"
      >
        BIM
      </motion.div>
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="none" viewBox="0 0 1440 800">
        <g fill="none" stroke="#2f6483" strokeWidth="1.5">
          <path className="wire-anim" d="M80 650 L420 650 L520 380 L900 380 L1040 650 L1360 650" />
          <path d="M520 380 L1040 650 M900 380 L420 650" strokeDasharray="6 8" />
          <circle cx="520" cy="380" r="7" fill="#2f6483" /><circle cx="900" cy="380" r="7" fill="#2f6483" />
          <path d="M120 180 H1320 M120 180 V700 M1320 180 V700" strokeDasharray="3 10" />
        </g>
      </svg>

      {h.floatingLabels.map((l, i) => {
        const Icon = floatingIcon[l.label] ?? Box
        return (
        <motion.span
          key={l.label}
          initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.7 + i * 0.12, duration: 0.55, ease: EASE }}
          className={`absolute z-20 hidden md:block ${labelPos[l.position] ?? ''}`}
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={reduce ? undefined : { duration: 3.6 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            className="flex items-center gap-2.5 rounded-full border border-white/50 bg-white/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink shadow-[0_8px_24px_-12px_rgba(13,26,36,0.4)] backdrop-blur-md"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-steel to-steel-2 text-white shadow-sm">
              <Icon size={11} />
            </span>
            {l.label}
          </motion.span>
        </motion.span>
        )
      })}

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-10 px-5 pb-16 pt-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-16">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-steel"
          >
            <motion.span className="h-px bg-steel" initial={{ width: 0 }} animate={{ width: 40 }} transition={{ duration: 0.8, ease: EASE }} />
            {h.eyebrow}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(3.4rem,9vw,7.5rem)] font-black leading-[0.9] tracking-tight text-ink">
            {headlineWords.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                <motion.span className="inline-block" initial={reduce ? false : { y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.85, delay: 0.15 + i * 0.12, ease: EASE }}>
                  {w}{i < headlineWords.length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            ))}
            <motion.span initial={reduce ? false : { scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.15 + headlineWords.length * 0.12, type: 'spring', stiffness: 300, damping: 12 }} className="inline-block text-steel">.</motion.span>
          </h1>

          {/* Rotating role line */}
          <div className="mt-5 flex h-9 items-center overflow-hidden font-display text-xl font-bold uppercase tracking-wide text-graphite md:text-2xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={roleIdx}
                initial={reduce ? { opacity: 0 } : { y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: -26, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="gradient-text"
              >
                {siteConfig.roleParts[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.65, ease: EASE }} className="mt-5 max-w-xl text-[17px] leading-relaxed text-graphite/80">
            {h.intro}
          </motion.p>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }} className="mt-4 font-mono text-[11px] uppercase tracking-widest text-concrete">
            {h.secondaryNote}
          </motion.p>

          <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.6, ease: EASE }} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <motion.a
                href="#projects"
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:bg-steel"
              >
                Explore Projects <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href={resumeHref}
                download
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-mono text-xs uppercase tracking-widest transition hover:border-steel hover:text-steel"
              >
                <Download size={16} />Download Resume
              </motion.a>
            </Magnetic>
          </motion.div>

          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-concrete">
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-600" />
            {siteConfig.availability} - {siteConfig.portfolioLabel}
          </motion.p>

          {/* Animated counters */}
          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6, ease: EASE }}
            className="mt-10 grid max-w-md grid-cols-3 gap-px border border-line bg-line"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-paper/90 p-4">
                <dd className="font-display text-3xl font-black text-ink"><Counter to={s.value} suffix={s.suffix} /></dd>
                <dt className="mt-1 font-mono text-[9px] uppercase tracking-widest text-concrete">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait / cover render with mouse tilt + scroll parallax */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          style={reduce ? { y: portraitY } : { y: portraitY, rotateX, rotateY, transformPerspective: 1000 }}
          className="relative order-1 mx-auto w-full max-w-[520px] lg:order-2"
        >
          <div className="img-corners relative bg-paper-2 p-2 shadow-[24px_24px_0_#d8d4c8]">
            <span className="corner-b" aria-hidden="true" />
            <div className="group relative overflow-hidden">
              <SmartImg src="/images/pdf/hero-portrait.jpg" alt="Portrait photo of Pavan Kumar Vinjamara" eager className="aspect-[4/5] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
              <span className="shine" aria-hidden="true" />
              <span className="absolute left-3 top-3 bg-paper/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-graphite">Pavan Kumar · BIM Civil Engineer</span>
            </div>
            <div className="flex items-end justify-between px-2 pb-2 pt-3">
              <div>
                <p className="font-display text-lg font-bold leading-none">{h.captionName}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{h.captionRole}</p>
              </div>
              <p className="font-mono text-[10px] text-steel">FIG. 01</p>
            </div>
          </div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={reduce ? undefined : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -left-3 hidden bg-steel px-4 py-3 text-paper shadow-lg md:block"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest">Hyderabad, Telangana</p>
            <p className="text-xs opacity-80">BIM Civil Engineer · Fresher</p>
          </motion.div>
        </motion.div>
      </div>

      
      <div className="relative mx-auto flex max-w-[1500px] items-center justify-between px-5 pb-8 md:px-10">
        <a href="#about" className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-concrete transition hover:text-steel">
          Scroll <span className="animate-scrollcue inline-flex"><ArrowDown size={15} /></span>
        </a>
        <p className="hidden font-mono text-[10px] uppercase tracking-widest text-concrete md:block">Revit · Tekla · Civil 3D · Navisworks · Dynamo</p>
      </div>

      <div className="relative overflow-hidden border-y border-line bg-ink py-3" aria-hidden="true">
        <div className="animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {siteConfig.marquee.map((m) => (
                <span key={m} className="mx-5 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/80">
                  {m}<span className="h-1.5 w-1.5 rotate-45 bg-steel-2" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      {/* --- Floating civil engineering elements (refined) --- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Refined Warren truss with gradient stroke */}
        <svg className="truss-float left-[1%] top-[10%] h-28 w-64" viewBox="0 0 256 112" fill="none">
          <defs>
            <linearGradient id="trussGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2f6483" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7fb5d4" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <g stroke="url(#trussGrad)" strokeWidth="1.6" strokeLinecap="round">
            <path d="M6 96 H250" />
            <path d="M6 96 L40 20 H120 L152 96" />
            <path d="M40 20 L92 96 M92 20 L120 96 M120 20 L170 96 M170 20 L224 96" />
          </g>
          <g fill="#2f6483">
            <circle cx="40" cy="20" r="3" />
            <circle cx="120" cy="20" r="3" />
            <circle cx="6" cy="96" r="3" />
            <circle cx="152" cy="96" r="3" />
            <circle cx="250" cy="96" r="3" />
            <circle cx="92" cy="96" r="2.5" fill="#7fb5d4" />
            <circle cx="170" cy="96" r="2.5" fill="#7fb5d4" />
          </g>
        </svg>

        {/* Refined rebar cage with gradient */}
        <svg className="rebar-float right-[5%] top-[55%] h-24 w-24" viewBox="0 0 96 96" fill="none">
          <defs>
            <radialGradient id="rebarGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7fb5d4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2f6483" stopOpacity="0.4" />
            </radialGradient>
          </defs>
          <g stroke="url(#rebarGrad)" strokeWidth="1.8">
            <circle cx="20" cy="20" r="10" />
            <circle cx="48" cy="20" r="10" />
            <circle cx="76" cy="20" r="10" />
            <circle cx="20" cy="48" r="10" />
            <circle cx="48" cy="48" r="10" />
            <circle cx="76" cy="48" r="10" />
            <circle cx="20" cy="76" r="10" />
            <circle cx="48" cy="76" r="10" />
            <circle cx="76" cy="76" r="10" />
          </g>
          <g stroke="#2f6483" strokeWidth="1" strokeDasharray="2 3" opacity="0.6">
            <path d="M20 30 V38 M48 30 V38 M76 30 V38" />
            <path d="M20 58 V66 M48 58 V66 M76 58 V66" />
          </g>
        </svg>

        {/* Refined I-beam cross-section */}
        <svg className="beam-float left-[36%] top-[75%] h-16 w-16" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fb5d4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2f6483" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <g stroke="url(#beamGrad)" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M10 10 H54 M10 54 H54 M10 10 V54 M54 10 V54" />
            <path d="M24 24 H40 V40 H24 Z" />
            <path d="M10 32 H24 M40 32 H54" />
          </g>
        </svg>

        {/* Coordinate axis (advanced) */}
        <svg className="coord-float right-[14%] top-[20%] h-20 w-20" viewBox="0 0 80 80" fill="none">
          <defs>
            <linearGradient id="coordGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2f6483" />
              <stop offset="100%" stopColor="#7fb5d4" />
            </linearGradient>
          </defs>
          <g stroke="url(#coordGrad)" strokeWidth="2" strokeLinecap="round">
            <path d="M12 68 L12 12" />
            <path d="M12 68 L68 68" />
            <path d="M12 68 L52 28" />
          </g>
          <g fill="#2f6483">
            <polygon points="12,8 9,16 15,16" />
            <polygon points="72,68 64,65 64,71" />
            <polygon points="56,24 48,26 50,32" />
          </g>
          <text x="6" y="10" fontSize="8" fill="#2f6483" fontFamily="monospace">Z</text>
          <text x="70" y="72" fontSize="8" fill="#2f6483" fontFamily="monospace">X</text>
          <text x="54" y="22" fontSize="8" fill="#2f6483" fontFamily="monospace">Y</text>
        </svg>

        <div className="detail-line left-[8%] top-[28%] h-px w-48 bg-gradient-to-r from-steel to-transparent" />
        <div className="detail-line right-[10%] top-[22%] h-px w-36 bg-gradient-to-l from-steel-2 to-transparent" />
        <div className="detail-line left-[40%] bottom-[18%] h-px w-28 bg-gradient-to-r from-steel-2 to-transparent" />
        <div className="grid-flow" />
      </div>
    </section>
  )
}