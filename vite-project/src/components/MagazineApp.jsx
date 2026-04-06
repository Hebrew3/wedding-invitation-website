import React, { useState, useEffect, useRef } from 'react'
import Cover from './Cover'
import Sections from './Sections'
import '../styles/magazine.css'

export default function MagazineApp() {
  const [open, setOpen] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      if (musicOn) audioRef.current.play().catch(() => {})
      else audioRef.current.pause()
    }
  }, [musicOn])

  useEffect(() => {
    const root = document.querySelector('.magazine-root')
    if (!root) return
    if (open) root.classList.add('opened')
    else root.classList.remove('opened')
  }, [open])

  return (
    <div className="magazine-root">
      <audio ref={audioRef} loop src="/music.mp3" />

      <div className="music-toggle">
        <button onClick={() => setMusicOn((s) => !s)} aria-pressed={musicOn}>
          {musicOn ? 'Pause Music' : 'Play Music'}
        </button>
      </div>

      {!open ? (
        <div key="cover" className="cover-wrapper fade-in">
          <Cover onOpen={() => setOpen(true)} />
        </div>
      ) : (
        <div key="magazine" className="magazine-wrapper fade-in">
          <Sections />
        </div>
      )}
    </div>
  )
}
