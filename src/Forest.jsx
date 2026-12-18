import Reflections from './Reflections.jsx'
import { useEffect, useRef } from 'react'

export default function Forest() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const lights = Array.from({ length: 54 }, () => ({
      x: Math.random(), y: .32 + Math.random() * .5,
      depth: .35 + Math.random() ** 3, phase: Math.random() * 50,
    }))
    let frame, width, height
    let targetX = 0, targetY = 0, x = 0, y = 0

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.scale(ratio, ratio)
    }

    function point(event) {
      targetX = event.clientX / width - .5
      targetY = event.clientY / height - .5
    }

    function draw(time) {
      const t = time / 1000
      x += (targetX - x) * .04
      y += (targetY - y) * .04
      ctx.clearRect(0, 0, width, height)
      for (const { x: u, y: v, depth, phase } of lights) {
        const a = t * .47 + phase
        const px = width * u + depth * (34 * Math.sin(a) - x * 65)
        const py = height * v + depth * (22 * Math.cos(a * 1.4) - y * 45)
        ctx.globalAlpha = .12 + .85 * (.5 + .5 * Math.sin(a * 2.3)) ** 2
        ctx.fillStyle = '#ffe89a'
        ctx.shadowColor = '#ffaf26'
        ctx.shadowBlur = 9 * depth
        ctx.beginPath()
        ctx.arc(px, py, 1.7 * depth, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    function reset() {
      cancelAnimationFrame(frame)
      resize()
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(draw)
    }
    reset()
    window.addEventListener('resize', reset)
    window.addEventListener('pointermove', point)
    motion.addEventListener('change', reset)
    document.addEventListener('visibilitychange', reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', reset)
      window.removeEventListener('pointermove', point)
      motion.removeEventListener('change', reset)
      document.removeEventListener('visibilitychange', reset)
    }
  }, [])

  return (
    <div className="forest" aria-hidden="true">
      <div className="painting">
        <img src={import.meta.env.BASE_URL + 'forest.png'} alt="" />
        <Reflections />
      </div>
      <canvas ref={ref} />
    </div>
  )
}
