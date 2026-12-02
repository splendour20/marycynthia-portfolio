import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { contact } from '../data/contact'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const details = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: contact.phoneHref },
    { label: "Location", value: contact.location },
    { label: "LinkedIn", value: contact.linkedin.label, href: contact.linkedin.href, external: true },
  ]

  return (
    <section id="contact" className="bg-burgundy-900 py-16 text-cream md:py-24">
      <div className="mx-auto max-w-[1120px] px-4">
        <Reveal>
          <SectionHeading eyebrow={contact.eyebrow} title={contact.title} light />
          <p className="mb-10 max-w-[60ch] text-lg leading-relaxed text-cream/85">
            {contact.text}
          </p>

          <div className="mb-12 flex flex-wrap items-center gap-3">
            <a
  href={`https://mail.google.com/mail/?view=cm&to=${contact.email}&su=${encodeURIComponent('Project enquiry')}`}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-gold px-7 py-3.5 font-semibold text-burgundy-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
>
  Email me
</a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-full border-2 border-gold px-7 py-3 font-semibold text-cream transition duration-300 hover:bg-gold hover:text-burgundy-900"
            >
              {copied ? 'Copied!' : 'Copy email'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </Reveal>

        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map((item, index) => (
            <Reveal key={item.label} delay={index * 100}>
              <div className="h-full rounded-2xl border border-gold/20 bg-white/5 p-6">
                <dt className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {item.label}
                </dt>
                <dd className="break-words text-lg">
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="underline-offset-4 transition-colors hover:text-gold hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}