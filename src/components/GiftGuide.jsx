import { motion } from 'motion/react'
import { Cookie, Flower2, Gem, Heart, Shirt, Sparkles, Wallet } from 'lucide-react'
import { invitation } from '../data/invitation'
import Reveal from './Reveal'

const ICONS = {
  clothing: Shirt,
  accessories: Gem,
  plushies: Heart,
  perfumes: Flower2,
  beauty: Sparkles,
  food: Cookie,
  money: Wallet,
}
const TINTS = ['bg-blush/60', 'bg-babyblue/70', 'bg-lavender/70', 'bg-sage/70']

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const card = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ItemList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it.name}>
          <p className="font-medium leading-snug text-umber">{it.name}</p>
          {it.details && (
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm leading-snug marker:text-dusty">
              {it.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}

function Group({ grp }) {
  return (
    <>
      <h4 className="mb-3 font-serif text-xl text-[#9A5F6B]">{grp.title}</h4>
      <ItemList items={grp.items} />
    </>
  )
}

export default function GiftGuide() {
  return (
    <section id="gifts" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl font-medium text-umber sm:text-5xl">Gift ideas</h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed">
            Your presence is the real gift. If you'd like to bring something, here are a few ideas.
          </p>
        </Reveal>

        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {invitation.gifts.map((g, i) => {
            const Icon = ICONS[g.id]
            const wide = g.groups && g.groups.length > 1
            return (
              <motion.li
                key={g.id}
                variants={card}
                className={`flex flex-col rounded-3xl p-6 sm:p-8 ${TINTS[i % TINTS.length]} ${wide ? 'md:col-span-2' : ''}`}
              >
                <header className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory">
                    <Icon className="h-5 w-5 text-[#9A5F6B]" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-2xl font-medium leading-tight text-umber sm:text-3xl">{g.title}</h3>
                </header>

                {g.note && <p className="mt-5 text-sm leading-relaxed">{g.note}</p>}
                {g.items && (
                  <div className="mt-5">
                    <ItemList items={g.items} />
                  </div>
                )}
                {g.groups && !wide && (
                  <div className="mt-5 space-y-6">
                    {g.groups.map((grp) => (
                      <Group key={grp.title} grp={grp} />
                    ))}
                  </div>
                )}
                {wide && (
                  // Two independent columns (even / odd groups) so a short group never leaves a gap
                  // under it. On phones the wrappers disappear and `order` keeps the original sequence.
                  <div className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2 md:items-start">
                    {[0, 1].map((c) => (
                      <div key={c} className="contents md:flex md:flex-col md:gap-6">
                        {g.groups.map((grp, i) =>
                          i % 2 === c ? (
                            <div key={grp.title} style={{ order: i }}>
                              <Group grp={grp} />
                            </div>
                          ) : null,
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}