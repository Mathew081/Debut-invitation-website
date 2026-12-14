import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { invitation } from '../data/invitation'
import { Bloom, Butterfly } from './Botanicals'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const BLOOMS = [
  { pos: '-left-[6%] top-[8%] w-[clamp(5rem,20vw,12rem)]', petal: '#F3DADD', accent: '#C9959C', delay: '0s' },
  { pos: '-right-[5%] top-[14%] w-[clamp(4.5rem,17vw,10rem)]', petal: '#E7DFF0', accent: '#B3A0C8', delay: '1.5s' },
  { pos: '-left-[4%] bottom-[6%] w-[clamp(4.5rem,16vw,10rem)]', petal: '#DCEAF2', accent: '#9DBBD0', delay: '2.5s' },
  { pos: '-right-[6%] bottom-[8%] w-[clamp(5rem,21vw,13rem)]', petal: '#F3DADD', accent: '#C9959C', delay: '0.8s' },
]

const BUTTERFLIES = [
  { cls: 'left-[14%] top-[24%] w-9 sm:w-12', color: '#E9B7BE', tip: '#F3DADD', x: [0, 40, 10], y: [0, -30, 20], dur: 22 },
  { cls: 'right-[16%] top-[40%] w-8 sm:w-11', color: '#B9D3E3', tip: '#DCEAF2', x: [0, -50, -10], y: [0, 25, -20], dur: 26 },
  { cls: 'left-[30%] bottom-[18%] w-7 sm:w-10', color: '#CDBFE0', tip: '#E7DFF0', x: [0, 30, -20], y: [0, -20, 10], dur: 30 },
]

export default function Hero() {
  const { title, tagline, celebrant, date } = invitation
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 80])
  // the scroll cue fades out as soon as the guest starts scrolling
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="garden-wash relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      <div className="paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <motion.div style={{ y: decorY }} className="pointer-events-none absolute inset-0" aria-hidden="true">
        {BLOOMS.map((b) => (
          <Bloom key={b.pos} {...b} />
        ))}
        {BUTTERFLIES.map((b) => (
          <motion.div
            key={b.cls}
            className={`absolute ${b.cls}`}
            animate={{ x: b.x, y: b.y }}
            transition={{ duration: b.dur, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          >
            <Butterfly color={b.color} tip={b.tip} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 mx-auto max-w-2xl">
        <motion.h1
          variants={item}
          className="font-serif text-5xl font-medium leading-[1.05] text-umber sm:text-7xl md:text-8xl"
        >
          {title}
        </motion.h1>
        <motion.p variants={item} className="mt-6 font-script text-4xl text-[#9A5F6B] sm:text-5xl">
          {celebrant.full}
        </motion.p>
        <motion.p variants={item} className="mx-auto mt-6 max-w-md text-base leading-relaxed sm:text-lg">
          {tagline}
        </motion.p>
        <motion.div variants={item} className="mx-auto mt-8 h-px w-24 bg-dusty/60" />
        <motion.p variants={item} className="mt-8 font-serif text-2xl text-umber sm:text-3xl">
          {date.display}
        </motion.p>
        <motion.p variants={item} className="mt-1 text-sm tracking-wide">
          {date.time}
        </motion.p>
      </motion.div>
      <motion.div
        style={{ opacity: cueOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center"
      >
        <motion.a
          href="#details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="pointer-events-auto flex min-h-11 flex-col items-center gap-1 px-4 text-sm tracking-wide text-umber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber"
        >
          Scroll down to see more
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-5 w-5 text-[#9A5F6B]" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  )
}