import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import EventDetails from './components/EventDetails'
import DressCode from './components/DressCode'
import GiftGuide from './components/GiftGuide'
import Traditions from './components/Traditions'
import ClosingMessage from './components/ClosingMessage'
import Footer from './components/Footer'

export default function App() {
  const [opened, setOpened] = useState(false)
  const handleOpen = useCallback(() => setOpened(true), [])

  // Lock page scroll while the envelope is showing
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!opened && <Envelope key="envelope" onOpen={handleOpen} />}
      </AnimatePresence>
      {opened && (
        <>
          <main>
            <Hero />
            <EventDetails />
            <DressCode />
            <GiftGuide />
            <Traditions />
            <ClosingMessage />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}