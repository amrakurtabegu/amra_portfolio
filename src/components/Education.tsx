import { Award, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS, LANGUAGES } from '../data/content'
import { Reveal, Section } from './ui'

export default function Education() {
  return (
    <Section id="education" kicker="06 — Education & Credentials" title="Foundations and proof.">
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <article className="glass relative h-full overflow-hidden rounded-3xl p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/20 blur-3xl" aria-hidden="true" />
            <GraduationCap className="h-8 w-8 text-cyan" aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl font-bold">Selçuk University</h3>
            <p className="mt-1 text-violet">Bachelor&apos;s Degree — Computer Engineering</p>
            <div className="mt-8" aria-label="2023 to 2027">
              <div className="relative h-1 rounded-full bg-white/10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-electric via-violet to-cyan" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs text-mist">
                <span>2023</span>
                <span>2027</span>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
            <Award className="h-5 w-5 text-cyan" aria-hidden="true" /> Certifications
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title} className="glass rounded-2xl p-5 transition-colors hover:border-cyan/50">
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan">{c.date}</p>
                <p className="mt-2 font-medium leading-snug">{c.title}</p>
                {c.issuer && <p className="mt-1 text-sm text-mist">{c.issuer}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="mb-4 font-display text-lg font-semibold">Languages</h3>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {LANGUAGES.map((l) => (
            <li key={l.name} className="glass rounded-2xl p-5 text-center transition-transform hover:-translate-y-1">
              <p lang={l.lang} dir={l.rtl ? 'rtl' : 'ltr'} className="text-gradient font-display text-2xl font-bold">
                {l.hello}
              </p>
              <p className="mt-3 font-medium">{l.name}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mist">{l.level}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
