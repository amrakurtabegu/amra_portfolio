import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Decorative marker positions [lat, lon] in degrees — illustrative only, not real data.
const MARKERS: [number, number][] = [
  [38, 35], [36, 28], [35, 139], [-33, -71], [19, -99], [37, -122], [-6, 106], [28, 84], [38, 23], [-41, 174], [61, -150], [14, 121],
]

const RAD = Math.PI / 180

export default function QuakeGlobe() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let rot = 0.6
    let target = 0.004
    let speed = 0.004
    let visible = true
    let w = 0
    let h = 0

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce) draw(0)
    }

    const project = (lat: number, lon: number, R: number) => {
      const la = lat * RAD
      const lo = lon * RAD + rot
      return { x: w / 2 + R * Math.cos(la) * Math.sin(lo), y: h / 2 - R * Math.sin(la), z: Math.cos(la) * Math.cos(lo) }
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h)
      const R = Math.min(w, h) * 0.42
      const g = ctx!.createRadialGradient(w / 2 - R * 0.3, h / 2 - R * 0.3, R * 0.1, w / 2, h / 2, R)
      g.addColorStop(0, 'rgba(59,107,255,0.28)')
      g.addColorStop(1, 'rgba(10,12,30,0.9)')
      ctx!.beginPath()
      ctx!.arc(w / 2, h / 2, R, 0, Math.PI * 2)
      ctx!.fillStyle = g
      ctx!.fill()
      ctx!.strokeStyle = 'rgba(122,162,255,0.55)'
      ctx!.lineWidth = 1
      ctx!.stroke()

      ctx!.strokeStyle = 'rgba(122,162,255,0.28)'
      const line = (pts: { x: number; y: number; z: number }[]) => {
        ctx!.beginPath()
        let pen = false
        for (const p of pts) {
          if (p.z > 0) {
            if (!pen) ctx!.moveTo(p.x, p.y)
            else ctx!.lineTo(p.x, p.y)
            pen = true
          } else pen = false
        }
        ctx!.stroke()
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts = []
        for (let lon = -180; lon <= 180; lon += 6) pts.push(project(lat, lon, R))
        line(pts)
      }
      for (let lon = -180; lon < 180; lon += 30) {
        const pts = []
        for (let lat = -90; lat <= 90; lat += 6) pts.push(project(lat, lon, R))
        line(pts)
      }

      MARKERS.forEach(([lat, lon], i) => {
        const p = project(lat, lon, R)
        if (p.z <= 0.05) return
        const phase = ((t * 0.0006 + i * 0.37) % 1)
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, 3 + phase * 14, 0, Math.PI * 2)
        ctx!.strokeStyle = `rgba(192,132,252,${(1 - phase) * 0.8})`
        ctx!.stroke()
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, 2.6, 0, Math.PI * 2)
        ctx!.fillStyle = '#22d3ee'
        ctx!.fill()
      })
    }

    const loop = (t: number) => {
      if (visible) {
        speed += (target - speed) * 0.06
        rot += speed
        draw(t)
      }
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target = ((e.clientX - r.left) / r.width - 0.5) * 0.05
    }
    const onLeave = () => (target = 0.004)

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (!reduce) {
      raf = requestAnimationFrame(loop)
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])

  return (
    <canvas
      ref={ref}
      className="h-full w-full cursor-grab"
      role="img"
      aria-label="Decorative rotating globe with pulsing markers. Move the pointer across it to steer the rotation. Illustrative only, not real earthquake data."
    />
  )
}
