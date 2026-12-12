import { useState, type FormEvent } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { SITE } from '../config'
import { GithubIcon, LinkedinIcon, Reveal, Section } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')

    if (SITE.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(SITE.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error('bad response')
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }
    // No backend configured: open the visitor's email client instead of pretending to send.
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
  }

  const field =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-mist/60 focus:border-cyan focus:outline-none'

  return (
    <Section id="contact" kicker="07 — Contact" title="Have an interesting project or opportunity in mind?" className="pb-16">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="max-w-md text-lg text-mist">
            I&apos;m always interested in connecting with people, exploring innovative technologies, and contributing to meaningful
            projects.
          </p>
          <div className="mt-8 space-y-3">
            <div className="glass flex items-center justify-between gap-3 rounded-2xl p-4">
              <a href={`mailto:${SITE.email}`} className="flex min-w-0 items-center gap-3 hover:text-cyan">
                <Mail className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="truncate">{SITE.email}</span>
              </a>
              <button type="button" onClick={copy} aria-label="Copy email address" className="rounded-full border border-white/10 p-2 text-mist hover:text-white">
                {copied ? <Check className="h-4 w-4 text-cyan" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-3 rounded-2xl p-4 hover:text-cyan">
              <GithubIcon className="h-5 w-5 text-cyan" /> github.com/amrakurtabegu
            </a>
            {SITE.linkedin ? (
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-3 rounded-2xl p-4 hover:text-cyan">
                <LinkedinIcon className="h-5 w-5 text-cyan" /> LinkedIn
              </a>
            ) : (
              import.meta.env.DEV && (
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-white/20 p-4 text-sm text-mist">
                  <LinkedinIcon className="h-5 w-5" /> LinkedIn placeholder — set <code className="font-mono">linkedin</code> in src/config.ts (hidden in production until set)
                </div>
              )
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-mist">Name</label>
              <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-mist">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-mist">Message</label>
              <textarea id="message" name="message" required rows={5} className={field} placeholder="Tell me about your project or opportunity" />
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-full bg-gradient-to-r from-electric to-violet px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : SITE.formEndpoint ? 'Send message' : 'Open in my email app'}
            </button>
            <p className="text-xs text-mist" role="status" aria-live="polite">
              {status === 'sent' && 'Thanks — your message was sent.'}
              {status === 'error' && 'Something went wrong. Please email me directly instead.'}
              {status === 'idle' && !SITE.formEndpoint && 'This form opens your email app with the message pre-filled; nothing is sent from this site.'}
            </p>
          </form>
        </Reveal>
      </div>

      <footer className="mt-24 border-t border-white/10 pt-8 text-center text-sm text-mist">
        © {new Date().getFullYear()} Amra Kurtabegu · Built with React, Three.js &amp; Tailwind CSS
      </footer>
    </Section>
  )
}
