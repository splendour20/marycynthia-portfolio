import Reveal from './Reveal'

export default function ProjectCard({ project, index }) {
  const imageOnRight = index % 2 === 0

  return (
    <Reveal>
      <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className={imageOnRight ? 'md:order-last' : ''}>
          <div className="overflow-hidden rounded-2xl shadow-xl shadow-burgundy-800/15">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Project {String(index + 1).padStart(2, '0')}
            {project.concept && ' · Concept'}
          </p>
          <h3 className="mb-1 font-head text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight text-burgundy-800">
            {project.title}
          </h3>
          <p className="mb-6 text-muted">{project.subtitle}</p>

          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            The brief
          </h4>
          <p className="mb-6 leading-relaxed">{project.brief}</p>

          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            What I delivered
          </h4>
          <ul className="mb-6 flex flex-wrap gap-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-full bg-[#f0e4d4] px-3.5 py-1.5 text-sm font-medium text-burgundy-800"
              >
                {item}
              </li>
            ))}
          </ul>

          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Outcome
          </h4>
          <p className="mb-8 leading-relaxed">{project.outcome}</p>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-burgundy-800 px-6 py-3 font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-burgundy-700 hover:shadow-lg"
          >
            View full project →
          </a>
        </div>
      </article>
    </Reveal>
  )
}