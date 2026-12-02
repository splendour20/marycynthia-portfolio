import Reveal from '../components/Reveal'
import { about } from '../data/about'

export default function About() {
  return (
    <section id="about" className="bg-cream py-16 md:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-4 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            {about.eyebrow}
          </p>
          <h2 className="mb-6 font-head text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.1] text-burgundy-800">
            {about.title}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-lg leading-relaxed text-ink/90">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <ol className="flex flex-col gap-4">
          {about.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 150}>
                <div className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="font-head text-3xl leading-none text-gold-dark">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-head text-xl font-semibold text-burgundy-800">
                      {step.title}
                    </h3>
                    <p className="text-base text-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}