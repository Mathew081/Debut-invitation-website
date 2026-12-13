import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { invitation } from '../data/invitation'
import { Bloom, Butterfly } from './Botanicals'

const BLOOMS = [
  { pos: 'left-[3%] bottom-[10%] w-[clamp(3.5rem,10vw,7rem)]', petal: '#F3DADD', accent: '#C9959C', delay: '0s' },
  { pos: 'left-[17%] bottom-[2%] w-[clamp(3rem,7vw,5rem)]', petal: '#E7DFF0', accent: '#B3A0C8', delay: '1.4s' },
  { pos: 'left-[38%] bottom-[4%] w-[clamp(3rem,8vw,5.5rem)]', petal: '#DCEAF2', accent: '#9DBBD0', delay: '0.7s' },
  { pos: 'right-[34%] bottom-[1%] w-[clamp(3rem,7vw,5rem)]', petal: '#F3DADD', accent: '#C9959C', delay: '2.1s' },
  { pos: 'right-[14%] bottom-[3%] w-[clamp(3.5rem,9vw,6.5rem)]', petal: '#E7DFF0', accent: '#B3A0C8', delay: '1s' },
  { pos: 'right-[2%] bottom-[10%] w-[clamp(4rem,11vw,7.5rem)]', petal: '#DCEAF2', accent: '#9DBBD0', delay: '0.4s' },
]

const group = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const word = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

export default function ClosingMessage() {
  const reduce = useReducedMotion()
  const { closingMessage, celebrant } = invitation
  const nickname = celebrant.first.split(' ')[0]

  return (
    <section id="closing" className="garden-wash relative overflow-hidden px-6 pb-64 pt-28 text-center sm:pb-80">
      <div className="paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-2xl">
        {reduce ? (
          <p className="font-serif text-3xl italic leading-snug text-umber sm:text-4xl">{closingMessage}</p>
        ) : (
          <motion.p
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="font-serif text-3xl italic leading-snug text-umber sm:text-4xl"
          >
            <span className="sr-only">{closingMessage}</span>
            {closingMessage.split(' ').map((w, i) => (
              <Fragment key={i}>
                <motion.span variants={word} aria-hidden="true" className="inline-block">
                  {w}
                </motion.span>{' '}
              </Fragment>
            ))}
          </motion.p>
        )}
        <p className="mt-10 font-script text-4xl text-[#9A5F6B] sm:text-5xl">With love, {nickname}</p>
      </div>

      {/* final garden scene */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 sm:h-72" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 h-44 w-44 -translate-x-1/2 rounded-full sm:h-60 sm:w-60"
          style={{ background: 'radial-gradient(circle, #F7EDB8 0%, transparent 70%)' }}
        />
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 120C240 40 480 60 720 110S1200 150 1440 80V300H0Z" fill="#E7DFF0" opacity="0.7" />
          <path d="M0 170C300 100 560 150 800 170S1250 120 1440 150V300H0Z" fill="#DDE8DC" />
          <path d="M0 230C260 190 520 220 760 232S1220 200 1440 222V300H0Z" fill="#CBDDC8" />
        </svg>
        {BLOOMS.map((b) => (
          <Bloom key={b.pos} {...b} />
        ))}
        <motion.div
          className="absolute left-[24%] top-[30%] w-8 sm:w-11"
          animate={{ x: [0, 40, 10], y: [0, -24, 12] }}
          transition={{ duration: 24, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <Butterfly color="#E9B7BE" tip="#F3DADD" />
        </motion.div>
        <motion.div
          className="absolute right-[22%] top-[40%] w-7 sm:w-10"
          animate={{ x: [0, -36, -8], y: [0, 20, -14] }}
          transition={{ duration: 28, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <Butterfly color="#B9D3E3" tip="#DCEAF2" />
        </motion.div>
      </div>
    </section>
  )
}