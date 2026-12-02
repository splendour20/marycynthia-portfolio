import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import { categories, gallery } from '../data/gallery'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)

  const visible =
    filter === 'all' ? gallery : gallery.filter((item) => item.category === filter)

  return (
    <section id="gallery" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4">
        <Reveal>
          <SectionHeading eyebrow="More creative work" title="Design gallery" />
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                filter === category.id
                  ? 'border-burgundy-800 bg-burgundy-800 text-cream'
                  : 'border-line bg-cream text-burgundy-800 hover:border-gold-dark'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="columns-2 gap-4 md:columns-3">
          {visible.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-cream text-left shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-auto w-full"
              />
              <span className="block px-3 py-2.5">
                <span className="block text-sm font-medium text-burgundy-800">{item.title}</span>
                <span className="block text-xs text-muted">{item.type}</span>
              </span>
            </button>
          ))}
        </div>

        {active !== null && (
          <Lightbox
            items={visible}
            index={active}
            onClose={() => setActive(null)}
            onChange={setActive}
          />
        )}
      </div>
    </section>
  )
}