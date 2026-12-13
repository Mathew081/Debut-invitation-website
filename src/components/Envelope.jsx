import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { invitation } from '../data/invitation'
import { Bloom } from './Botanicals'

const EASE = [0.22, 1, 0.36, 1]

// Opening timeline (seconds). Change these to speed up or slow down the sequence.
const SEAL_FADE = 0.5 // wax seal fades away
const FLAP_DELAY = 0.4 // flap starts as the seal is fading
const FLAP_DUR = 1.0 // flap opens
const CARD_DELAY = FLAP_DELAY + FLAP_DUR // letter starts rising once the flap is open
const CARD_DUR = 1.5 // letter rises for 1.5s
const HOLD = 2.0 // letter stays in view for 2s, then the website opens
const FLAP_BEHIND_AT = (FLAP_DELAY + FLAP_DUR / 2) * 1000 // flap passes vertical
const SITE_OPENS_AT = (CARD_DELAY + CARD_DUR + HOLD) * 1000

/* Decorative blooms placed around the envelope (percentages of the envelope box) */
const BLOOMS = [
  { pos: '-left-[14%] -top-[30%] w-[34%]', petal: '#F3DADD', accent: '#C9959C', delay: '0s' },
  { pos: '-right-[12%] -top-[24%] w-[28%]', petal: '#E7DFF0', accent: '#B3A0C8', delay: '1.2s' },
  { pos: 'left-[40%] -top-[34%] w-[18%]', petal: '#DCEAF2', accent: '#9DBBD0', delay: '2.4s' },
  { pos: '-left-[10%] -bottom-[24%] w-[30%]', petal: '#DCEAF2', accent: '#9DBBD0', delay: '2s', front: true },
  { pos: '-right-[14%] -bottom-[26%] w-[36%]', petal: '#F3DADD', accent: '#C9959C', delay: '0.6s', front: true },
]

/* Slightly irregular wax edge, generated once */
const SEAL_PATH = (() => {
  const pts = Array.from({ length: 90 }, (_, i) => {
    const a = (i / 90) * Math.PI * 2
    const r = 44 + 2.4 * Math.sin(a * 5 + 1) + 1.6 * Math.sin(a * 11)
    return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`
  })
  return `M${pts.join('L')}Z`
})()

function WaxSeal() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="h-full w-full drop-shadow-[0_5px_6px_rgba(120,103,94,0.4)]"
    >
      <defs>
        <radialGradient id="seal-fill" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#DDAEB4" />
          <stop offset="60%" stopColor="#C9959C" />
          <stop offset="100%" stopColor="#A8707A" />
        </radialGradient>
      </defs>
      <path d={SEAL_PATH} fill="url(#seal-fill)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#A8707A" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="51" cy="51" r="33" fill="none" stroke="#E6BFC4" strokeOpacity="0.45" strokeWidth="1" />
      {[
        { dx: 1.2, dy: 1.2, fill: '#8E5A64', o: 0.55 },
        { dx: -0.9, dy: -0.9, fill: '#EFCDD1', o: 0.8 },
        { dx: 0, dy: 0, fill: '#CF9DA4', o: 1 },
      ].map((l, i) => (
        <text
          key={i}
          x={50 + l.dx}
          y={63 + l.dy}
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="42"
          fontWeight="600"
          fill={l.fill}
          opacity={l.o}
        >
          {invitation.celebrant.initial}
        </text>
      ))}
    </svg>
  )
}

/* Front of the envelope: two side folds and the bottom fold */
function Pocket() {
  const edge = { stroke: '#C9959C', strokeOpacity: 0.3, strokeWidth: 1, vectorEffect: 'non-scaling-stroke' }
  return (
    <svg viewBox="0 0 300 200" aria-hidden="true" className="absolute inset-0 z-20 h-full w-full">
      <defs>
        <linearGradient id="fold-side" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#F3DADD" />
          <stop offset="1" stopColor="#FBEAE8" />
        </linearGradient>
        <linearGradient id="fold-bottom" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFAF5" />
          <stop offset="1" stopColor="#F7E3E2" />
        </linearGradient>
      </defs>
      <polygon points="0,0 150,106 0,200" fill="url(#fold-side)" {...edge} />
      <polygon points="300,0 150,106 300,200" fill="url(#fold-side)" {...edge} />
      <polygon points="0,200 150,98 300,200" fill="url(#fold-bottom)" {...edge} />
    </svg>
  )
}

const faceStyle = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }

function InvitationCard() {
  const { celebrant, date } = invitation
  return (
    <div className="h-full w-full rounded-[3px] bg-ivory p-[4%] shadow-[0_10px_28px_-10px_rgba(120,103,94,0.5)]">
      <div className="flex h-full flex-col items-center gap-[3%] rounded-[2px] border border-dusty/40 px-[6%] pt-[9%] text-center">
        <p className="font-script text-[clamp(1rem,4.6vw,1.5rem)] leading-none text-dusty">
          You're invited to
        </p>
        <h2 className="font-serif text-[clamp(1.15rem,5.4vw,1.9rem)] font-medium leading-[1.05] text-umber">
          {celebrant.first} {celebrant.middle}
          <br />
          {celebrant.last}
        </h2>
        <div className="h-px w-[28%] bg-dusty/50" />
        <p className="font-serif text-[clamp(0.8rem,3.4vw,1.1rem)] text-umber">{date.display}</p>
      </div>
    </div>
  )
}

export default function Envelope({ onOpen, onSealTap }) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [flapBehind, setFlapBehind] = useState(false)
  const locked = useRef(false)

  const handleSeal = () => {
    if (locked.current) return // opens once; ignore repeat taps
    locked.current = true
    onSealTap?.() // starts the background music (needs this tap)
    setOpen(true)
  }

  // Seal fades, flap opens, letter rises (1.5s), holds (2s), then hands off to the website
  useEffect(() => {
    if (!open) return
    const t1 = setTimeout(() => setFlapBehind(true), reduce ? 0 : FLAP_BEHIND_AT)
    const t2 = setTimeout(onOpen, reduce ? 700 : SITE_OPENS_AT)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [open, reduce, onOpen])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Invitation envelope"
      className="garden-wash fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
      exit={{
        opacity: 0,
        scale: reduce ? 1 : 1.04,
        transition: { duration: reduce ? 0.4 : 0.9, ease: 'easeInOut' },
      }}
    >
      <div className="paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <motion.div
        className="relative w-[min(88vw,34rem,62dvh)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {BLOOMS.filter((b) => !b.front).map((b) => (
          <Bloom key={b.pos} {...b} />
        ))}

        <div className="relative z-[5] aspect-[3/2] w-full" style={{ perspective: 1400 }}>
          {/* inside of the envelope */}
          <div className="absolute inset-0 rounded-[4px] bg-[#EBCFD3] shadow-[0_30px_60px_-24px_rgba(120,103,94,0.55)]" />

          {/* invitation card, tucked inside until the flap opens */}
          <motion.div
            className="absolute inset-x-[6%] top-[8%] z-10 h-[92%]"
            initial={false}
            animate={open ? { y: '-52%', scale: 1.05 } : { y: '0%', scale: 1 }}
            transition={{ duration: reduce ? 0.01 : CARD_DUR, delay: reduce ? 0.2 : CARD_DELAY, ease: 'easeInOut' }}
          >
            <InvitationCard />
          </motion.div>

          <Pocket />

          {/* flap: hinged at the top edge, rotates up in 3D */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%]"
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d', zIndex: flapBehind ? 5 : 30 }}
            initial={false}
            animate={open ? (reduce ? { opacity: 0 } : { rotateX: 180 }) : { rotateX: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0.2 : FLAP_DUR, delay: reduce ? 0 : FLAP_DELAY, ease: [0.4, 0, 0.2, 1] }}
          >
            <svg viewBox="0 0 300 116" aria-hidden="true" className="absolute inset-0 h-full w-full" style={faceStyle}>
              <defs>
                <linearGradient id="flap-out" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFAF5" />
                  <stop offset="1" stopColor="#F3DADD" />
                </linearGradient>
              </defs>
              <polygon points="0,0 300,0 150,116" fill="url(#flap-out)" stroke="#C9959C" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg
              viewBox="0 0 300 116"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              style={{ ...faceStyle, transform: 'rotateX(180deg)' }}
            >
              <polygon points="0,0 300,0 150,116" fill="#E7C9CF" stroke="#C9959C" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <polygon points="30,0 270,0 150,92" fill="#E7DFF0" opacity="0.55" />
            </svg>
          </motion.div>

          {/* wax seal: the only control */}
          <div className="absolute left-1/2 top-[58%] z-40 w-[22%] min-w-[72px] -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              aria-label="Open the invitation"
              onClick={handleSeal}
              disabled={open}
              className="relative block aspect-square w-full cursor-pointer rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-umber"
              style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
              initial={false}
              animate={open ? { scale: 0.55, opacity: 0 } : { scale: 1, opacity: 1 }}
              whileHover={open ? undefined : { scale: 1.06 }}
              whileTap={open ? undefined : { scale: 0.93 }}
              transition={{ duration: reduce ? 0.2 : SEAL_FADE, ease: 'easeIn' }}
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full border border-dusty/70" aria-hidden="true" />
              <WaxSeal />
            </motion.button>
          </div>
        </div>

        {BLOOMS.filter((b) => b.front).map((b) => (
          <Bloom key={b.pos} {...b} />
        ))}
      </motion.div>

      <motion.p
        className="relative mt-14 max-w-xs text-balance text-center font-serif text-[1.05rem] italic tracking-wide text-umber/80"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        Tap the seal to open your invitation.
      </motion.p>
    </motion.div>
  )
}