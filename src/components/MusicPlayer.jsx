import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

// Renders the <audio> element (so App can start it from the seal tap)
// and a small mute / unmute button once the site is open.
export default function MusicPlayer({ audioRef, src, visible }) {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {visible && !failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Mute background music' : 'Play background music'}
          aria-pressed={playing}
          className="fixed bottom-4 right-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-dusty/40 bg-ivory/95 text-[#9A5F6B] shadow-[0_6px_18px_-8px_rgba(120,103,94,0.6)] transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber"
        >
          {playing ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
        </button>
      )}
    </>
  )
}