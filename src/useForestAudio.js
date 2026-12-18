import { useEffect, useRef, useState } from 'react'

export function useForestAudio() {
  const player = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const audio = new Audio()
    player.current = audio
    audio.preload = 'none'
    audio.loop = true
    audio.src = import.meta.env.BASE_URL + 'forest.mp3'
    audio.onplaying = () => setEnabled(true)
    audio.onpause = () => setEnabled(false)
    function visibility() {
      if (document.hidden) audio.pause()
    }
    document.addEventListener('visibilitychange', visibility)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      audio.onpause = audio.onplaying = null
      audio.pause()
      player.current = null
    }
  }, [])

  function toggle() {
    const audio = player.current
    if (audio.paused) audio.play().catch(() => setEnabled(false))
    else audio.pause()
  }

  return { enabled, toggle }
}
