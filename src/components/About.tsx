import { Briefcase, Brain, Cpu, Database, Globe2, Plane, Leaf } from 'lucide-react'
import type { ReactNode } from 'react'
import { PROJECTS, LANGUAGES, EXPERIENCE } from '../data/content'
import { Reveal, Section } from './ui'

const HIGHLIGHTS: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <Briefcase />, title: 'Industry internships', text: 'Database & software and web development internships in Albania.' },
  { icon: <Brain />, title: 'AI & computer vision', text: 'YOLO-based detection, image processing and machine learning projects.' },
  { icon: <Plane />, title: 'TEKNOFEST finalist', text: 'Team Captain in the Aviation and UAV Competition (Bug Buster).' },
  { icon: <Leaf />, title: 'TÜBİTAK 2209', text: 'University research project: a carbon-footprint tracking app concept.' },
  { icon: <Database />, title: 'Databases & backend', text: 'Oracle, PL/SQL, MySQL, FastAPI, Flask and PHP.' },
  { icon: <Cpu />, title: 'Embedded systems', text: 'STM32 (HAL) and Arduino: GPIO, UART, ADC and timers.' },
  { icon: <Globe2 />, title: 'Multilingual', text: 'Albanian, Turkish and English, plus beginner Italian and Arabic.' },
]

export default function About() {
  const stats = [
    { n: PROJECTS.length, label: 'Projects' },
    { n: EXPERIENCE.length, label: 'Roles' },
    { n: LANGUAGES.length, label: 'Languages' },
  ]
  return (
    <Section id="about" kicker="01 — About" title="An engineer across the whole stack.">
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-white/90">
            I&apos;m an ambitious Computer Engineering student at Selçuk University with practical experience across software
            development, artificial intelligence, databases, computer vision, and embedded systems.
          </p>
          <p className="mt-4 leading-relaxed text-mist">
            From training YOLO-based detection models for a UAV competition to designing relational databases at a telecom
            operator, I enjoy turning complex problems into dependable, well-built systems — and presenting them in ways people
            actually want to use.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <p className="text-gradient font-display text-3xl font-bold">{s.n}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mist">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06} className={i === 0 ? 'sm:col-span-2' : ''}>
              <div className="glass group h-full rounded-2xl p-5 transition-colors hover:border-electric/60">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric/30 to-violet/30 text-cyan [&_svg]:h-5 [&_svg]:w-5">
                  {h.icon}
                </div>
                <h3 className="font-display text-lg font-semibold">{h.title}</h3>
                <p className="mt-1 text-sm text-mist">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
