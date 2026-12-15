import { useState } from 'react'
import { siteConfig } from '../data/site'
import { Reveal, SectionHead } from '../components/ui'
import { motion } from 'framer-motion'
import { CheckCircle, FileText, Link2, Mail, Phone, Send } from 'lucide-react'

export default function ContactSection() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const c = siteConfig.contact

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const key = import.meta.env.VITE_W3FORMS_KEY as string | undefined
    if (!key) {
      // No service configured — open the visitor's mail app with a pre-filled message.
      const data = new FormData(form)
      const subject = encodeURIComponent('Portfolio enquiry from ' + String(data.get('name') || ''))
      const body = encodeURIComponent(String(data.get('message') || ''))
      window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`
      return
    }
    setFormStatus('sending')
    try {
      const formData = new FormData(form)
      formData.append('access_key', key)
      formData.append('from_name', 'Pavan Portfolio')
      formData.append('subject', 'New portfolio enquiry')
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: formData })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setFormStatus('sent'); form.reset()
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <section id="contact" className="blueprint-grid-dark bg-navy py-24 md:py-32" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow={c.eyebrow} title={c.title} intro={c.intro} dark />
          <Reveal delay={0.1}>
            <p className="mt-10 font-display text-3xl font-bold leading-tight text-paper md:text-4xl">“{c.statement}”</p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-3">
              <li><a href={`mailto:${c.email}`} className="flex items-center gap-3 border border-line-dark bg-navy-2 p-4 transition hover:border-steel-2"><Mail className="text-steel-2" size={18} /><span><span className="block font-mono text-[9px] uppercase tracking-widest text-paper/50">Email</span><span className="text-sm text-paper">{c.email}</span></span><span className="ml-auto font-mono text-[9px] uppercase text-steel-2">Email me</span></a></li>
              <li><a href={c.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 border border-line-dark bg-navy-2 p-4 transition hover:border-steel-2"><Link2 className="text-steel-2" size={18} /><span><span className="block font-mono text-[9px] uppercase tracking-widest text-paper/50">LinkedIn</span><span className="text-sm text-paper">{c.linkedinLabel}</span></span><span className="ml-auto font-mono text-[9px] uppercase text-steel-2">View profile</span></a></li>
              <li><a href={c.phoneHref} className="flex items-center gap-3 border border-line-dark bg-navy-2 p-4 transition hover:border-steel-2"><Phone className="text-steel-2" size={18} /><span><span className="block font-mono text-[9px] uppercase tracking-widest text-paper/50">Phone</span><span className="text-sm text-paper">{c.phone}</span></span><span className="ml-auto font-mono text-[9px] uppercase text-steel-2">{c.phoneNote}</span></a></li>
              <li><a href={siteConfig.seo.url ? '/resume/pavan-resume.pdf' : '#'} download className="flex items-center gap-3 border border-steel bg-steel p-4 text-white transition hover:bg-ink"><FileText size={18} /><span className="font-mono text-[11px] uppercase tracking-widest">Download resume</span><span className="ml-auto font-mono text-[9px] uppercase">PDF Portfolio</span></a></li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <form onSubmit={onSubmit} className="dark-field border border-line-dark bg-navy-2 p-6 md:p-8" noValidate={false}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-steel-2">Contact form</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div><label htmlFor="cf-name">Name *</label><input id="cf-name" name="name" required autoComplete="name" placeholder="Your name" /></div>
              <div><label htmlFor="cf-email">Email *</label><input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></div>
            </div>
            <div className="mt-6"><label htmlFor="cf-subject">Subject</label><input id="cf-subject" name="subject" placeholder="Internship / graduate role / project enquiry" /></div>
            <div className="mt-6"><label htmlFor="cf-message">Message *</label><textarea id="cf-message" name="message" required rows={5} placeholder="Tell me about the opportunity or project…" /></div>
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type="submit" disabled={formStatus === 'sending'} className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-steel px-6 py-4 font-mono text-xs uppercase tracking-widest text-white transition hover:bg-paper hover:text-navy disabled:opacity-60 sm:w-auto">
              <Send size={15} />{formStatus === 'sending' ? 'Sending…' : 'Send message'}
            </motion.button>
            {formStatus === 'sent' && <p role="status" className="mt-4 flex items-center gap-2 text-sm text-steel-2"><CheckCircle size={16} />Message sent. Thank you — I will reply as soon as I can.</p>}
            {formStatus === 'error' && <p role="alert" className="mt-4 text-sm text-red-300">The message could not be sent. Please email me directly at {c.email}.</p>}
            <p className="mt-4 font-mono text-[10px] leading-relaxed text-paper/45">No key configured: the form opens your email app. Add VITE_W3FORMS_KEY to enable direct delivery.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
