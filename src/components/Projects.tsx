import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SITE } from '../config'
import { CATEGORIES, PROJECTS, type Project, type ProjectCategory } from '../data/content'
import { ProjectArt } from './ProjectArt'
import QuakeGlobe from './QuakeGlobe'
import { GithubIcon, Section, Tag } from './ui'

function Card({ p }: { p: Project }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })
  const href = p.repo ?? SITE.github

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className={p.featured ? 'md:col-span-2' : ''}
      style={{ perspective: 900 }}
    >
      <motion.article
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`glass group flex h-full overflow-hidden rounded-3xl transition-colors hover:border-electric/60 ${p.featured ? 'flex-col md:flex-row' : 'flex-col'}`}
      >
        <div className={`relative overflow-hidden bg-panel/80 ${p.featured ? 'h-64 md:h-auto md:w-1/2' : 'h-40'}`}>
          {p.featured ? <QuakeGlobe /> : <ProjectArt motif={p.motif} />}
          {p.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-electric to-violet px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
              Featured
            </span>
          )}
        </div>
        <div className={`flex flex-1 flex-col p-6 ${p.featured ? 'md:w-1/2 md:p-8' : ''}`}>
          <h3 className={`font-display font-semibold ${p.featured ? 'text-2xl' : 'text-lg'}`}>{p.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-3">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition-colors hover:border-cyan hover:text-cyan"
            >
              <GithubIcon className="h-4 w-4" />
              {p.repo ? 'View source' : 'GitHub profile'}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span className="text-right font-mono text-[10px] uppercase leading-tight tracking-wider text-mist/70">
              {p.repo ? 'Source on GitHub' : 'Repo link to be added'}
              <br />
              No live demo
            </span>
          </div>
        </div>
      </motion.article>
    </motion.li>
  )
}

export default function Projects() {
  const [cat, setCat] = useState<'All' | ProjectCategory>('All')
  const shown = PROJECTS.filter((p) => cat === 'All' || p.categories.includes(cat))

  return (
    <Section
      id="projects"
      kicker="04 — Projects"
      title="Featured work."
      sub="Every card links to its real source code on GitHub. None of these are presented as live deployments."
    >
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === c ? 'border-transparent bg-white text-ink' : 'border-white/10 text-mist hover:text-white'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  )
}
