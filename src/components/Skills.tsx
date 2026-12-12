import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SKILL_GROUPS } from '../data/content'
import { Section } from './ui'

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id)
  const [hover, setHover] = useState<string | null>(null)
  const group = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0]
  const n = group.items.length

  return (
    <Section
      id="skills"
      kicker="02 — Skills"
      title="Technology constellation."
      sub="Pick a domain to explore the tools I work with. No ratings — just what I build with."
      className="bg-[radial-gradient(ellipse_at_top,rgba(59,107,255,0.08),transparent_60%)]"
    >
      <div role="tablist" aria-label="Skill categories" className="mb-10 flex flex-wrap gap-2">
        {SKILL_GROUPS.map((g) => {
          const on = g.id === activeId
          return (
            <button
              key={g.id}
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={on}
              aria-controls="skills-panel"
              type="button"
              onClick={() => setActiveId(g.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${on ? 'border-transparent text-ink' : 'border-white/10 text-mist hover:text-white'}`}
              style={on ? { background: g.color } : undefined}
            >
              {g.title}
            </button>
          )
        })}
      </div>

      <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${group.id}`}>
        {/* Radial constellation (md and up) */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[640px] md:block">
          <AnimatePresence mode="wait">
            <motion.div key={group.id} className="absolute inset-0" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.35 }}>
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="50" cy="50" r="36" fill="none" stroke={group.color} strokeOpacity="0.12" vectorEffect="non-scaling-stroke" strokeDasharray="3 6" />
                <circle cx="50" cy="50" r="46" fill="none" stroke={group.color} strokeOpacity="0.08" vectorEffect="non-scaling-stroke" />
                {group.items.map((item, i) => {
                  const a = (i / n) * Math.PI * 2 - Math.PI / 2
                  const r = n > 6 && i % 2 ? 46 : 36
                  return (
                    <line
                      key={item}
                      x1="50"
                      y1="50"
                      x2={50 + r * Math.cos(a)}
                      y2={50 + r * Math.sin(a)}
                      stroke={group.color}
                      strokeOpacity={hover === item ? 0.9 : 0.22}
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
              </svg>
              <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/10 bg-panel text-center shadow-[0_0_60px_-10px] " style={{ boxShadow: `0 0 60px -10px ${group.color}` }}>
                <span className="px-3 font-display text-sm font-semibold leading-tight">{group.title}</span>
                <span className="mt-1 font-mono text-[10px] text-mist">{n} technologies</span>
              </div>
              {group.items.map((item, i) => {
                const a = (i / n) * Math.PI * 2 - Math.PI / 2
                const r = n > 6 && i % 2 ? 46 : 36
                return (
                  <motion.button
                    key={item}
                    type="button"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * i, type: 'spring', stiffness: 260, damping: 20 }}
                    onMouseEnter={() => setHover(item)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(item)}
                    onBlur={() => setHover(null)}
                    className="glass absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-shadow"
                    style={{
                      left: `${50 + r * Math.cos(a)}%`,
                      top: `${50 + r * Math.sin(a)}%`,
                      boxShadow: hover === item ? `0 0 24px -2px ${group.color}` : undefined,
                      borderColor: hover === item ? group.color : undefined,
                    }}
                  >
                    {item}
                  </motion.button>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compact chip layout (mobile) */}
        <ul className="flex flex-wrap gap-2 md:hidden">
          {group.items.map((item) => (
            <li key={item} className="glass rounded-full px-3.5 py-1.5 text-sm" style={{ borderColor: `${group.color}55` }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
