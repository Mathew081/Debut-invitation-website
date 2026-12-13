import { motion } from 'motion/react'
import { Banknote, Flower2, Mail } from 'lucide-react'
import { traditions } from '../data/participants'
import Reveal from './Reveal'

const META = {
  'letters-gifts': { Icon: Mail, tint: 'bg-lavender/50' },
  roses: { Icon: Flower2, tint: 'bg-blush/50'  },
  'blue-bills': { Icon: Banknote, tint: 'bg-babyblue/50' },
}

const list = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } }
const row = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Traditions() {
  return (
    <section id="traditions" className="bg-sage/25 pb-24">
      <nav aria-label="Debut traditions" className="sticky top-0 z-20 border-b border-dusty/20 bg-ivory py-3">
        <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2 px-4 sm:gap-3">
          {traditions.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-dusty/40 px-4 text-sm text-umber transition-colors hover:bg-blush/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber"
              >
                {t.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-6 pt-20">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl font-medium text-umber sm:text-5xl">Debut traditions</h2>
        </Reveal>

        <div className="mt-14 space-y-10">
          {traditions.map((t) => {
            const { Icon, tint } = META[t.id]
            return (
              <article key={t.id} id={t.id} className={`scroll-mt-20 rounded-[2rem] p-6 sm:p-10 ${tint}`}>
                <header className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory">
                    <Icon className="h-5 w-5 text-[#9A5F6B]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl font-medium leading-none text-umber">{t.title}</h3>
                    
                  </div>
                </header>

                <motion.ol
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  className="mt-8 columns-1 gap-x-10 pl-7 marker:font-serif marker:text-[#9A5F6B] sm:columns-2 lg:columns-3"
                >
                  {t.names.map((name, i) => (
                    <motion.li
                      key={`${t.id}-${i}`}
                      variants={row}
                      className="break-inside-avoid py-1.5 font-serif text-lg leading-snug text-umber"
                    >
                      {name}
                    </motion.li>
                  ))}
                </motion.ol>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}