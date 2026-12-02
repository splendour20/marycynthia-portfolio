export default function SectionHeading({ eyebrow, title, light = false }) {
  return (
    <div className="mb-10 md:mb-12">
      <p
        className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
          light ? 'text-gold' : 'text-gold-dark'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-head text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.1] ${
          light ? 'text-cream' : 'text-burgundy-800'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}