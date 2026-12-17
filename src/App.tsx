import { useCallback, useEffect, useState } from 'react'

import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { useEffect as _ue, useState as _us } from 'react'
import { ArrowUp } from 'lucide-react'
import { EngineeringCursor, FloatingEngineeringLayer } from './components/FloatingEngineeringLayer'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-steel via-steel-2 to-ink" />
}

function BackToTop() {
  const [show, setShow] = _us(false)
  _ue(() => {
    const on = () => setShow(window.scrollY > 700)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          href="#home" aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="fixed bottom-6 right-6 z-[70] grid h-12 w-12 place-items-center bg-ink text-paper shadow-xl transition hover:bg-steel"
        >
          <ArrowUp size={19} />
        </motion.a>
      ) : null}
    </AnimatePresence>
  )
}

import Header from './components/Header'
import Footer from './components/Footer'
import ProjectDetail from './components/ProjectDetail'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import BimSection from './sections/BimSection'
import GallerySection from './sections/GallerySection'
import JourneySection from './sections/JourneySection'
import PersonalSection from './sections/PersonalSection'
import ContactSection from './sections/ContactSection'

function readProjectSlug() {
  return new URLSearchParams(window.location.search).get('project')
}

function syncProjectParam(slug: string | null) {
  const url = new URL(window.location.href)
  if (slug) url.searchParams.set('project', slug)
  else url.searchParams.delete('project')
  window.history.replaceState(null, '', url.toString())
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<string | null>(() => readProjectSlug())

  const openProject = useCallback((slug: string) => {
    setSelectedProject(slug)
    syncProjectParam(slug)
  }, [])

  const closeProject = useCallback(() => {
    setSelectedProject(null)
    syncProjectParam(null)
  }, [])

  useEffect(() => {
    const onPop = () => setSelectedProject(readProjectSlug())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-steel focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <FloatingEngineeringLayer />
      <EngineeringCursor />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onOpen={openProject} />
        <BimSection />
        <GallerySection />
        <JourneySection />
        <PersonalSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
      {selectedProject ? (
        <ProjectDetail slug={selectedProject} onClose={closeProject} />
      ) : null}
    </div>
  )
}
