import { Reveal, Section } from './ui'

function Hud() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hud-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#fbbf24" strokeOpacity="0.12" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#hud-grid)" />
      <path d="M0 140 L90 120 L160 130 L240 100 L320 110 V180 H0Z" fill="#fbbf24" opacity="0.08" />
      {/* detection boxes */}
      <g fill="none" stroke="#fbbf24" strokeWidth="1.5">
        <rect x="70" y="86" width="52" height="34" />
        <rect x="200" y="64" width="40" height="28" strokeDasharray="4 3" />
      </g>
      <text x="70" y="82" fontSize="8" fill="#fbbf24" fontFamily="monospace">TARGET</text>
      <text x="200" y="60" fontSize="8" fill="#fbbf24" fontFamily="monospace">OBJECT</text>
      {/* reticle */}
      <g stroke="#fde68a" strokeWidth="1" fill="none" className="float-y">
        <circle cx="160" cy="90" r="26" />
        <path d="M160 52 v18 M160 110 v18 M122 90 h18 M180 90 h18" />
      </g>
      <path d="M20 160 C90 120 130 170 300 40" stroke="#fbbf24" strokeWidth="1.2" fill="none" className="dash-move" />
    </svg>
  )
}

function Leaf() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx="160" cy="90" r={20 + i * 18} fill="none" stroke="#34d399" strokeOpacity={0.5 - i * 0.08} strokeDasharray="2 6" />
      ))}
      <path d="M160 130 C110 120 110 60 160 44 C210 60 210 120 160 130Z" fill="#34d399" fillOpacity="0.18" stroke="#34d399" strokeWidth="1.5" />
      <path d="M160 130 V56 M160 96 l-20 -16 M160 108 l22 -18" stroke="#6ee7b7" strokeWidth="1.2" fill="none" />
      <g className="float-y" fill="none" stroke="#6ee7b7" strokeWidth="1.2">
        <rect x="236" y="48" width="38" height="68" rx="7" />
        <path d="M244 100 l8 -14 l8 8 l8 -18" />
      </g>
    </svg>
  )
}

export default function Research() {
  return (
    <Section
      id="research"
      kicker="05 — Competitions & Research"
      title="Under pressure, in the field."
      className="bg-[linear-gradient(180deg,transparent,rgba(251,191,36,0.04),transparent)]"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <article className="relative h-full overflow-hidden rounded-3xl border border-amber-300/25 bg-[#0c0a06]">
            <div className="h-48 border-b border-amber-300/15 bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.14),transparent_65%)]">
              <Hud />
            </div>
            <div className="p-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300">Competition · Finalist</p>
              <h3 className="mt-2 font-display text-2xl font-bold">TEKNOFEST</h3>
              <p className="text-amber-100/80">Aviation and UAV Competition — Bug Buster</p>
              <ul className="mt-5 space-y-3 text-sm text-amber-50/75">
                {[
                  'Team Captain.',
                  'Advanced through simulation and elimination stages to the final.',
                  'Worked on deep learning model training and optimization based on YOLO.',
                  'Focused on real-time object detection and position estimation.',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-amber-300" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="relative h-full overflow-hidden rounded-3xl border border-emerald-300/25 bg-[#050d0a]">
            <div className="h-48 border-b border-emerald-300/15 bg-[radial-gradient(circle_at_50%_40%,rgba(52,211,153,0.14),transparent_65%)]">
              <Leaf />
            </div>
            <div className="p-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-300">Research project</p>
              <h3 className="mt-2 font-display text-2xl font-bold">TÜBİTAK 2209</h3>
              <p className="text-emerald-100/80">University Student Research Project</p>
              <ul className="mt-5 space-y-3 text-sm text-emerald-50/75">
                {[
                  'Led interface and system design using Flutter.',
                  'Developed a mobile application concept for calculating and tracking individual carbon footprints.',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}
