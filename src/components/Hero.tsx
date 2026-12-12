import { lazy, Suspense, useEffect, useMemo, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Download } from 'lucide-react'
import { SITE } from '../config'
import { hasWebGL, useCvAvailable } from '../lib/hooks'
import { GithubIcon, LinkedinIcon } from './ui'

gsap.registerPlugin(ScrollTrigger)

const HeroScene = lazy(() => import('./HeroScene'))

function Orb() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8b5cf6,#3b6bff_55%,transparent_72%)] opacity-70 blur-[2px] md:ml-[40%]" />
    </div>
  )
}

export default function Hero({ ready, onSceneReady }: { ready: boolean; onSceneReady: () => void }) {
  const root = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const reduced = !!useReducedMotion()
  const webgl = useMemo(() => hasWebGL(), [])
  const cvOk = useCvAvailable(SITE.cvFile)

  useEffect(() => {
    if (!webgl) onSceneReady()
  }, [webgl, onSceneReady])

  useEffect(() => {
    if (!ready || reduced || !root.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-in', { y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' })
      gsap.to(scene.current, {
        opacity: 0.15,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [ready, reduced])

  const btn =
    'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5'

  return (
    <section ref={root} id="top" className="relative flex min-h-svh items-end overflow-hidden px-5 sm:px-8 md:items-center" aria-label="Introduction">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div ref={scene} className="absolute inset-0">
        {webgl ? (
          <Suspense fallback={<Orb />}>
            <HeroScene onReady={onSceneReady} reduced={reduced} />
          </Suspense>
        ) : (
          <Orb />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_15%,rgba(5,6,13,0.85)_50%,#05060d_75%)] md:bg-[linear-gradient(90deg,#05060d_12%,rgba(5,6,13,0.4)_48%,transparent_72%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-6xl pb-24 pt-28">
        <p className="hero-in mb-5 font-mono text-xs uppercase tracking-[0.3em] text-cyan">Portfolio · 2026</p>
        <h1 className="hero-in font-display text-[clamp(2.6rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-tight">
          <span className="block">AMRA</span>
          <span className="text-gradient block">KURTABEGU</span>
        </h1>
        <p className="hero-in mt-6 max-w-xl font-display text-base font-medium text-white sm:text-lg">
          Computer Engineering Student <span className="text-violet">|</span> AI &amp; Computer Vision{' '}
          <span className="text-violet">|</span> Software Development
        </p>
        <p className="hero-in mt-4 max-w-lg text-mist">
          Building intelligent systems, exploring computer vision, and transforming ideas into interactive digital experiences.
        </p>

        <div className="hero-in pointer-events-auto mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" className={`${btn} bg-gradient-to-r from-electric to-violet text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.9)]`}>
            Explore My Work <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          {cvOk ? (
            <a href={SITE.cvFile} download className={`${btn} glass text-white`}>
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
          ) : (
            <span
              role="link"
              aria-disabled="true"
              title={`CV not added yet — place a PDF at public${SITE.cvFile}`}
              className={`${btn} glass cursor-not-allowed text-mist/70 hover:translate-y-0`}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> CV coming soon
            </span>
          )}
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={`${btn} glass px-4 text-white`}>
            <GithubIcon />
          </a>
          {SITE.linkedin && (
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={`${btn} glass px-4 text-white`}>
              <LinkedinIcon />
            </a>
          )}
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-cyan" />
        </span>
      </a>
    </section>
  )
}
