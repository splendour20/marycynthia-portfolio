import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { skills } from '../data/skills'

export default function Skills() {
  const { certificate } = skills

  return (
    <section id="skills" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4">
        <Reveal>
          <SectionHeading eyebrow={skills.eyebrow} title={skills.title} />
        </Reveal>

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div className="flex flex-col gap-8">
            {skills.groups.map((group, index) => (
              <Reveal key={group.title} delay={index * 80}>
                <h3 className="mb-3 font-head text-xl font-semibold text-burgundy-800">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition duration-300 hover:border-gold-dark hover:text-burgundy-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <figure className="rounded-2xl border border-line bg-white p-5 shadow-sm md:sticky md:top-24">
              <img
                src={certificate.image}
                alt={certificate.alt}
                width={certificate.width}
                height={certificate.height}
                loading="lazy"
                className="mb-4 h-auto w-full rounded-lg"
              />
              <figcaption>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Certification
                </p>
                <p className="font-head text-xl font-semibold text-burgundy-800">
                  {certificate.title}
                </p>
                <p className="text-muted">
                  {certificate.issuer}, {certificate.year}
                </p>
                <p className="mt-1 text-sm text-muted">{certificate.note}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}