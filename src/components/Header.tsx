import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, resumeHref, siteConfig } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return (
    <motion.header initial={{ y: -72 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className={`fixed inset-x-0 top-0 z-50 border-b transition ${scrolled ? 'border-line bg-paper/95 shadow-[0_10px_40px_rgba(20,24,29,0.08)] backdrop-blur' : 'border-transparent bg-paper/85 backdrop-blur'}`}>
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-4 px-5 md:px-10">
        <a href="#home" className="flex items-center gap-3" aria-label={`${siteConfig.fullName} home`}>
          <span className="grid h-10 w-10 place-items-center bg-ink font-display text-lg font-bold text-paper">{siteConfig.initials}</span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-bold tracking-wide">{siteConfig.name}</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">BIM · Revit · Tekla · Civil 3D</span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map(l => <a key={l.href} href={l.href} className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-graphite transition hover:text-steel after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-steel after:transition-all hover:after:w-full">{l.label}</a>)}
          <a href={resumeHref} download className="ml-2 inline-flex items-center gap-2 bg-steel px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-white transition hover:bg-ink"><Download size={14}/>Resume</a>
        </nav>
        <button type="button" className="grid h-11 w-11 place-items-center border border-line lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
      <AnimatePresence initial={false}>
      {open && (
        <motion.nav aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-line bg-paper px-5 py-4 lg:hidden">
          {navLinks.map((l, i) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line/70 py-3 last:border-0"><span className="font-mono text-[10px] text-steel">0{i+1}</span><span className="font-display text-lg font-semibold">{l.label}</span></a>)}
          <a href={resumeHref} download className="mt-4 flex items-center justify-center gap-2 bg-steel px-4 py-3 font-mono text-xs uppercase tracking-wider text-white"><Download size={15}/>Download resume</a>
        </motion.nav>
      )}
      </AnimatePresence>
    </motion.header>
  )
}
