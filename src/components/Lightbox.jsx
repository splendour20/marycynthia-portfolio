import { useEffect } from 'react'

export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index]
  const total = items.length

  const prev = () => onChange((index - 1 + total) % total)
  const next = () => onChange((index + 1) % total)

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  })

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl text-cream hover:bg-white/20"
      >
        ×
      </button>

      <button
        type="button"
        aria-label="Previous image"
        onClick={(event) => { event.stopPropagation(); prev() }}
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-cream hover:bg-white/20 md:left-6"
      >
        ‹
      </button>

      <figure onClick={(event) => event.stopPropagation()} className="max-w-5xl">
        <img
          src={item.src}
          alt={item.alt}
          className="mx-auto max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
        />
        <figcaption className="mt-3 text-center text-cream">
          {item.title}
          <span className="block text-sm text-cream/60">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        aria-label="Next image"
        onClick={(event) => { event.stopPropagation(); next() }}
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-cream hover:bg-white/20 md:right-6"
      >
        ›
      </button>
    </div>
  )
}