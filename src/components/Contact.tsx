import { FormEvent, useState } from 'react'
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { contact } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(form.get('inquiry') ?? 'Portfolio inquiry'))
    const body = encodeURIComponent(
      `Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`,
    )
    setSubmitted(true)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-cream-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something intelligent and useful."
              description="For senior engineering roles, AI product collaborations, or technical consulting, send a message and I’ll respond promptly."
            />

            <div className="mt-10 space-y-5">
              <a href={`mailto:${contact.email}`} className="flex items-start gap-4 text-slate-700 hover:text-teal-700">
                <Mail className="mt-0.5 text-teal-700" size={20} />
                <span>
                  <strong className="block text-sm text-ink">Email</strong>
                  {contact.email}
                </span>
              </a>
              <a
                href={`https://wa.me/${contact.phones[0].replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 text-slate-700 hover:text-teal-700"
              >
                <MessageCircle className="mt-0.5 text-teal-700" size={20} />
                <span>
                  <strong className="block text-sm text-ink">Phone / WhatsApp</strong>
                  {contact.phones.join(' | ')}
                </span>
              </a>
              <div className="flex items-start gap-4 text-slate-700">
                <MapPin className="mt-0.5 text-teal-700" size={20} />
                <span>
                  <strong className="block text-sm text-ink">Location</strong>
                  {contact.location}
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-cream p-6 shadow-soft sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-ink">
                Name
                <input
                  required
                  name="name"
                  type="text"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  placeholder="Your name"
                />
              </label>
              <label className="text-sm font-bold text-ink">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-5 block text-sm font-bold text-ink">
              Project / Role Inquiry
              <input
                required
                name="inquiry"
                type="text"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                placeholder="Senior AI Engineer role, RAG platform, consulting..."
              />
            </label>
            <label className="mt-5 block text-sm font-bold text-ink">
              Message
              <textarea
                required
                name="message"
                rows={5}
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                placeholder="Tell me about the challenge, goals, and timeline."
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700"
            >
              Send Inquiry <Send size={16} />
            </button>
            {submitted && (
              <p role="status" className="mt-4 text-sm font-semibold text-teal-700">
                Your email application is ready with the inquiry details.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
