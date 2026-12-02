import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { motion } from '../data/motion'

export default function Motion() {
  return (
    <section id="motion" className="bg-burgundy-800 py-16 text-cream md:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-4 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <Reveal>
          <SectionHeading eyebrow={motion.eyebrow} title={motion.title} light />
          <p className="mb-4 font-head text-xl italic text-gold">{motion.subtitle}</p>
          <p className="mb-8 text-lg leading-relaxed text-cream/85">{motion.text}</p>

          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            What I create
          </h3>
          <ul className="mb-6 flex flex-wrap gap-2">
            {motion.creates.map((item) => (
              <li
                key={item}
                className="rounded-full border border-gold/40 px-3.5 py-1.5 text-sm text-gold"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="mb-8 text-sm text-cream/70">{motion.featured}</p>

          <a
            href={motion.reelLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-gold px-6 py-3 font-semibold text-burgundy-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
          >
            Watch the reel →
          </a>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {motion.frames.map((frame, index) => (
            <Reveal key={frame.alt} delay={index * 120}>
              <img
                src={frame.src}
                alt={frame.alt}
                loading="lazy"
                className={`aspect-[9/16] w-full rounded-xl object-cover shadow-lg shadow-black/30 ${
                  index % 2 === 1 ? 'sm:mt-8' : ''
                }`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}