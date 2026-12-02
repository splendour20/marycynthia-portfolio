export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-burgundy-900 text-cream/70">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row">
        <p>© {new Date().getFullYear()} Ezechukwu Chiemelie Marycynthia</p>
        <p>Designed and built with React &amp; Tailwind CSS</p>
        <a href="#hero" className="transition-colors hover:text-gold" aria-label="Back to top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}