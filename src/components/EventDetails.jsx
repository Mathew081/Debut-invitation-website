import { Clock, ExternalLink, MapPin } from 'lucide-react'
import { invitation } from '../data/invitation'
import Reveal from './Reveal'

export default function EventDetails() {
  const { date, venue, earlyBirdNote } = invitation
  return (
    <section id="details" className="px-6 py-24">
      <Reveal className="mx-auto max-w-4xl">
        <h2 className="text-center font-serif text-4xl font-medium text-umber sm:text-5xl">Save the date</h2>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="mx-auto flex w-52 flex-col items-center rounded-[2rem_2rem_6rem_6rem] border border-dusty/40 bg-blush/50 px-6 pb-12 pt-8 text-center">
            <span className="font-serif text-xl italic">{date.weekday}</span>
            <span className="font-serif text-8xl font-medium leading-none text-[#9A5F6B]">{date.day}</span>
            <span className="font-serif text-xl">{date.monthYear}</span>
          </div>

          <div>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Clock className="mt-1.5 h-5 w-5 shrink-0 text-[#9A5F6B]" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-umber">{date.time}</p>
                  <p className="mt-2 max-w-sm font-serif text-lg italic leading-snug text-[#9A5F6B]">{earlyBirdNote}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1.5 h-5 w-5 shrink-0 text-[#9A5F6B]" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-umber">{venue.name}</p>
                  <p className="mt-1 leading-relaxed">{venue.address}</p>
                </div>
              </li>
            </ul>
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#9A5F6B] px-6 text-ivory transition-colors hover:bg-umber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-umber"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              View location
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}