import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import EventDetails from './components/EventDetails'
import DressCode from './components/DressCode'
import GiftGuide from './components/GiftGuide'
import Traditions from './components/Traditions'
import ClosingMessage from './components/ClosingMessage'
import Footer from './components/Footer'
import MusicPlayer from './components/MusicPlayer'

// Audio file lives at public/audio/INTRO.m4a (keep the name and capitalization exactly the same)
const MUSIC_SRC = '/audio/INTRO.m4a'

export default function App() {
  const [opened, setOpened] = useState(false)
  const audioRef = useRef(null)
  const handleOpen = useCallback(() => setOpened(true), [])

  // Browsers only allow sound after a tap, so the seal tap starts the music.
  const startMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.5
    audio.play().catch(() => {})
  }, [])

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
        {!opened && <Envelope key="envelope" onOpen={handleOpen} onSealTap={startMusic} />}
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
      <MusicPlayer audioRef={audioRef} src={MUSIC_SRC} visible={opened} />
    </MotionConfig>
  )
}