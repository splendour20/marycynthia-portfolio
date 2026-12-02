import headshot from '../assets/images/profile/headshot.jpg'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="overflow-hidden bg-[linear-gradient(135deg,var(--color-burgundy-800),var(--color-burgundy-700)_60%,var(--color-burgundy-900))] pt-12 text-cream md:pt-0"
    >
      <div className="mx-auto grid max-w-[1120px] items-end gap-8 px-4 md:min-h-[620px] md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="md:py-16">
          <p className="animate-fade-up mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Portfolio · 2026
          </p>

          <h1 className="mb-4 font-head text-[clamp(2.5rem,9vw,4.5rem)] font-semibold leading-[1.1]">
            {profile.name.map((part, index) => (
              <span
                key={part}
                className="animate-fade-up block"
                style={{ animationDelay: `${150 + index * 120}ms` }}
              >
                {part}
              </span>
            ))}
          </h1>

          <p className="animate-fade-up mb-4 text-lg tracking-wide text-gold [animation-delay:550ms]">
            {profile.role}
          </p>

          <p className="animate-fade-up mb-6 max-w-[32ch] font-head text-[clamp(1.2rem,4vw,1.7rem)] italic [animation-delay:700ms]">
            {profile.tagline}
          </p>

          <p className="animate-fade-up mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold px-4 py-2 text-sm [animation-delay:850ms]">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400"></span>
            </span>
            {profile.availability}
          </p>

          <div className="animate-fade-up flex flex-wrap gap-3 [animation-delay:1000ms]">
            <a
              href="#projects"
              className="rounded-full bg-gold px-6 py-3 font-semibold text-burgundy-900 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-gold px-6 py-3 font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-burgundy-900"
            >
              Contact me
            </a>
          </div>
        </div>

        {/* Photo placeholder: replace with the real image later */}
        <div className="animate-fade-in min-h-80 [animation-delay:400ms] md:self-stretch">
  <img
    src={headshot}
    alt="Portrait of Marycynthia Ezechukwu, graphic designer"
    className="h-full max-h-[420px] w-full rounded-t-2xl object-cover object-[50%_20%] md:max-h-none md:rounded-none"
  />
</div>
      </div>
    </section>
  )
}