import { useState } from 'react'
import client from '../api/client.js'
import { MailIcon, PhoneIcon, MapPinIcon, ClockIcon, CheckIcon, ArrowRightIcon } from '../components/icons.jsx'

const details = [
  { icon: MailIcon, label: 'Email', value: 'hello@nightfold.com' },
  { icon: PhoneIcon, label: 'Phone', value: '+252 61 000 0000' },
  { icon: MapPinIcon, label: 'Location', value: 'Makka Al-Mukarama Rd, Mogadishu' },
  { icon: ClockIcon, label: 'Hours', value: 'Sat–Thu · 9:00 – 18:00' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await client.post('/contact', form)
      setDone(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send your message. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-x py-12">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs tracking-tight text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> We'd love to hear from you
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tightest sm:text-5xl">Get in touch</h1>
        <p className="mt-4 text-white/50">
          Questions about an order, a product, or anything else? Send us a note and
          our team will reply shortly.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Contact details */}
        <div className="space-y-4">
          {details.map((d) => (
            <div key={d.label} className="card flex items-center gap-4 p-5">
              <div className="rounded-xl bg-gold-500/10 p-3 text-gold-400">
                <d.icon size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">{d.label}</p>
                <p className="mt-0.5 text-sm text-white/90">{d.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="card p-6 sm:p-8">
          {done ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
                <CheckIcon size={26} />
              </div>
              <h2 className="mt-5 text-xl font-semibold tracking-tight">Message sent</h2>
              <p className="mt-2 max-w-xs text-sm text-white/50">
                Thanks for reaching out. We'll get back to you by email soon.
              </p>
              <button onClick={() => setDone(false)} className="btn-ghost mt-6">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label">Name</label>
                  <input name="name" value={form.name} onChange={update} required className="field" placeholder="Your name" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input name="email" type="email" value={form.email} onChange={update} required className="field" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="label">Subject</label>
                <input name="subject" value={form.subject} onChange={update} className="field" placeholder="How can we help?" />
              </div>
              <div>
                <label className="label">Message</label>
                <textarea name="message" value={form.message} onChange={update} required rows={5} className="field resize-none" placeholder="Write your message…" />
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button type="submit" disabled={submitting} className="btn-gold w-full">
                {submitting ? 'Sending…' : 'Send message'}
                {!submitting && <ArrowRightIcon size={18} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
