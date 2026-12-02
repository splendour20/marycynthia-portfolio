import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4">
        <Reveal>
          <SectionHeading eyebrow="Services" title="What I can do for you" />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 100} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-cream p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="mb-4 font-head text-sm tracking-widest text-gold-dark">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mb-3 font-head text-2xl font-semibold text-burgundy-800">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-muted">{service.text}</p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={services.length * 100} className="h-full">
            <article className="flex h-full flex-col rounded-2xl bg-burgundy-800 p-7 text-cream">
              <p className="mb-4 font-head text-sm tracking-widest text-gold">Let’s talk</p>
              <h3 className="mb-3 font-head text-2xl font-semibold">Have a project in mind?</h3>
              <p className="mb-6 text-base leading-relaxed text-cream/80">
                Tell me what you need. I’ll reply with a clear plan and timeline.
              </p>
              <a
                href="#contact"
                className="mt-auto self-start rounded-full bg-gold px-6 py-3 font-semibold text-burgundy-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
              >
                Get in touch
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}