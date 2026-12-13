import { ArrowUp } from 'lucide-react'
import { invitation } from '../data/invitation'

export default function Footer() {
  const { celebrant, date } = invitation
  return (
    <footer className="bg-[#CBDDC8] px-6 pb-10 pt-4 text-center text-[#5C4E47]">
      <p className="font-script text-3xl">{celebrant.full}</p>
      <p className="mt-2 text-sm">
        {date.display}, {date.time}
      </p>
      <a
        href="#top"
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C4E47]"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
        Back to top
      </a>
    </footer>
  )
}