import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { EXPERIENCE } from '../data/content'
import { Reveal, Section } from './ui'

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 26 })

  return (
    <Section id="experience" kicker="03 — Experience" title="Where I've put it to work.">
      <ol ref={ref} className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" aria-hidden="true">
          <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-gradient-to-b from-electric via-violet to-cyan" />
        </div>
        {EXPERIENCE.map((e, i) => {
          const left = i % 2 === 0
          return (
            <li key={e.company} className="relative mb-12 pl-12 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan bg-ink shadow-[0_0_16px_2px_rgba(34,211,238,0.7)] md:left-1/2" aria-hidden="true" />
              <Reveal className={left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
                <article className="glass rounded-2xl p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan">{e.period}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{e.company}</h3>
                  <p className="text-violet">{e.role}</p>
                  <ul className={`mt-4 space-y-2 text-sm text-mist ${left ? 'md:[&>li]:flex-row-reverse' : ''}`}>
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
