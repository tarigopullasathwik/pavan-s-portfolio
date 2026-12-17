import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Construction,
  DraftingCompass,
  HardHat,
  Ruler,
} from 'lucide-react'

const motifs = [
  { Icon: Construction, className: 'engineering-float engineering-float--bridge', label: 'Bridge construction motif' },
  { Icon: Ruler, className: 'engineering-float engineering-float--ruler', label: 'Floating engineering ruler' },
  { Icon: DraftingCompass, className: 'engineering-float engineering-float--compass', label: 'Floating drafting compass' },
  { Icon: HardHat, className: 'engineering-float engineering-float--helmet', label: 'Floating hard hat' },
]

export function FloatingEngineeringLayer() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const firstY = useTransform(scrollY, [0, 2400], [0, -105])
  const secondY = useTransform(scrollY, [0, 2400], [0, 150])
  const thirdY = useTransform(scrollY, [0, 2400], [0, -185])
  const fourthY = useTransform(scrollY, [0, 2400], [0, 115])
  const drift = [firstY, secondY, thirdY, fourthY]

  return (
    <div aria-hidden="true" className="engineering-layer">
      {motifs.map(({ Icon, className }, index) => (
        <motion.div
          key={className}
          className={className}
          style={{ y: reduceMotion ? 0 : drift[index] }}
          animate={reduceMotion ? undefined : {
            rotate: index % 2 ? [4, -5, 4] : [-5, 5, -5],
            x: index % 2 ? [0, 12, 0] : [0, -10, 0],
          }}
          transition={reduceMotion ? undefined : {
            duration: 8 + index * 1.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.45,
          }}
        >
          {index === 0 ? (
            <svg className="engineering-bridge" viewBox="0 0 180 72" fill="none">
              <path d="M8 58H172M24 58V34C24 19 37 8 52 8S80 19 80 34V58M100 58V34C100 19 113 8 128 8S156 19 156 34V58" />
              <path d="M24 38H156M40 38V58M64 38V58M92 38V58M116 38V58M140 38V58" />
              <circle cx="24" cy="58" r="3" /><circle cx="80" cy="58" r="3" /><circle cx="100" cy="58" r="3" /><circle cx="156" cy="58" r="3" />
            </svg>
          ) : (
            <Icon strokeWidth={1.35} />
          )}
          <span className="engineering-float-label">{index === 0 ? 'SPAN / 042' : `FIELD TOOL / 0${index}`}</span>
        </motion.div>
      ))}
    </div>
  )
}

export function EngineeringCursor() {
  const reduceMotion = useReducedMotion()
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const x = useSpring(cursorX, { stiffness: 180, damping: 24, mass: 0.35 })
  const y = useSpring(cursorY, { stiffness: 180, damping: 24, mass: 0.35 })

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return

    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [cursorX, cursorY, reduceMotion])

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="engineering-cursor"
      style={{ x, y }}
    >
      <span className="engineering-cursor-ring" />
      <span className="engineering-cursor-cross engineering-cursor-cross--horizontal" />
      <span className="engineering-cursor-cross engineering-cursor-cross--vertical" />
      <span className="engineering-cursor-core" />
    </motion.div>
  )
}
