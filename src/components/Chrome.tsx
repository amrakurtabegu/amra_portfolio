import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../config'
import { useActiveSection } from '../lib/hooks'

const IDS = NAV.map((n) => n.id)

export function Loader({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-2xl font-bold tracking-[0.3em]">
            AMRA<span className="text-cyan"> K.</span>
          </p>
          <div className="relative mt-6 h-px w-48 overflow-hidden bg-white/10">
            <div className="shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan to-transparent" />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-mist">Initializing</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-electric focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="glass mx-auto mt-3 flex h-12 max-w-6xl items-center justify-between rounded-full px-5 sm:mx-8 md:mx-auto md:max-w-5xl">
        <a href="#top" className="font-display text-sm font-bold tracking-[0.25em]">
          AK<span className="text-cyan">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${active === n.id ? 'text-white' : 'text-mist hover:text-white'}`}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-electric via-violet to-cyan" aria-hidden="true" />
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass mx-5 mt-2 grid gap-1 rounded-2xl p-3 md:hidden"
          >
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm ${active === n.id ? 'bg-white/10 text-white' : 'text-mist'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Soft cursor glow — fine pointers only, never with reduced motion. */
export function CursorGlow() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 220, damping: 28 })
  const sy = useSpring(y, { stiffness: 220, damping: 28 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 150)
      y.set(e.clientY - 150)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, x, y])

  if (!enabled) return null
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.14),transparent_65%)]"
    />
  )
}
