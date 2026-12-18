import { useEffect, useRef, useState } from 'react'

function createForestAudio() {
  const ctx = new AudioContext()
  const output = ctx.createGain()
  output.gain.value = 0
  output.connect(ctx.destination)

  const buffer = ctx.createBuffer(2, ctx.sampleRate * 8, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const samples = buffer.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  }

  // Slowly shifting bands of wind and running water.
  function layer(frequency, drift, speed, volume) {
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency
    const breeze = ctx.createOscillator()
    breeze.frequency.value = speed
    const depth = ctx.createGain()
    depth.gain.value = drift
    breeze.connect(depth).connect(filter.frequency)
    const gain = ctx.createGain()
    gain.gain.value = volume
    source.connect(filter).connect(gain).connect(output)
    breeze.start()
    source.start(0, Math.random() * 8)
  }
  layer(390, 155, .071, .11)
  layer(2100, 310, .113, .024)

  function tone(start, end, duration, volume, delay = 0) {
    const time = ctx.currentTime + delay
    const voice = ctx.createOscillator()
    const envelope = ctx.createGain()
    voice.frequency.setValueAtTime(start, time)
    voice.frequency.exponentialRampToValueAtTime(end, time + duration * .65)
    envelope.gain.setValueAtTime(0, time)
    envelope.gain.linearRampToValueAtTime(volume, time + .025)
    envelope.gain.exponentialRampToValueAtTime(.00001, time + duration)
    voice.connect(envelope).connect(output)
    voice.start(time)
    voice.stop(time + duration)
  }

  let timer
  function birds() {
    const pitch = 1550 + Math.random() * 650
    tone(pitch, pitch * 1.45, .21, .008)
    tone(pitch * 1.2, pitch * .88, .32, .006, .22)
    timer = setTimeout(birds, 9000 + Math.random() * 14000)
  }
  timer = setTimeout(birds, 3600)

  return {
    async start() {
      await ctx.resume()
      output.gain.setTargetAtTime(1, ctx.currentTime, .18)
      tone(660, 660, .85, .045)
      tone(990, 990, .9, .024, .12)
    },
    chime() {
      tone(880, 880, .55, .028)
      tone(1320, 1320, .38, .009, .055)
    },
    stop() {
      clearTimeout(timer)
      output.gain.setTargetAtTime(0, ctx.currentTime, .025)
      setTimeout(() => ctx.close(), 160)
    },
  }
}

export function useForestAudio() {
  const audio = useRef(null)
  const [enabled, setEnabled] = useState(false)

  function mute() {
    audio.current?.stop()
    audio.current = null
    setEnabled(false)
  }

  useEffect(() => {
    function visibility() {
      if (document.hidden) mute()
    }
    document.addEventListener('visibilitychange', visibility)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      audio.current?.stop()
      audio.current = null
    }
  }, [])

  async function toggle() {
    if (audio.current) return mute()
    const player = createForestAudio()
    audio.current = player
    try {
      await player.start()
      if (audio.current === player) setEnabled(true)
    } catch {
      if (audio.current === player) mute()
    }
  }

  return { enabled, toggle, chime: () => audio.current?.chime() }
}
