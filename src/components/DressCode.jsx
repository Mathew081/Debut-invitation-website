import { invitation } from '../data/invitation'
import Reveal from './Reveal'

const BLOB = '58% 42% 55% 45% / 48% 56% 44% 52%'

function Swatch({ name, hex, avoid = false }) {
  return (
    <li className="flex w-24 flex-col items-center gap-3 text-center sm:w-28">
      <span
        className="relative block h-20 w-20 border border-umber/20 sm:h-24 sm:w-24"
        style={{ backgroundColor: hex, borderRadius: BLOB }}
      >
        {avoid && (
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <line x1="20" y1="80" x2="80" y2="20" stroke="#78675E" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <span className="text-sm leading-snug">
        {avoid && <span className="sr-only">Avoid: </span>}
        {name}
      </span>
    </li>
  )
}

export default function DressCode() {
  const { style, preferred, avoid } = invitation.dressCode
  return (
    <section id="dress-code" className="bg-babyblue/30 px-6 py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl font-medium text-umber sm:text-5xl">Dress code</h2>
        <p className="mt-4 font-script text-4xl text-[#9A5F6B]">{style}</p>

        <h3 className="mt-12 font-serif text-2xl text-umber">Colors we'd love to see</h3>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-6">
          {preferred.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </ul>

        <h3 className="mt-14 font-serif text-2xl text-umber">Please avoid</h3>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-6">
          {avoid.map((c) => (
            <Swatch key={c.name} {...c} avoid />
          ))}
        </ul>
      </Reveal>
    </section>
  )
}