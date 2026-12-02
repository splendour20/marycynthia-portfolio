import logo from '../assets/logo/portfolio-logo.png'
import { useState } from 'react'
import { navLinks } from '../data/navLinks'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 bg-burgundy-900/95 text-cream backdrop-blur">
      <nav
        className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-4"
        aria-label="Main navigation"
      >
        <a href="#hero" onClick={closeMenu} aria-label="Marycynthia Ezechukwu, back to top">
  <img
  src={logo}
  alt="Marycynthia Ezechukwu logo"
  className="h-20 w-44 object-contain object-left md:h-20 md:w-56"
/>
        </a>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium tracking-wide transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-burgundy-900"
            >
              Hire me
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <ul id="mobile-menu" className="border-t border-gold/20 px-4 pb-5 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-gold/10">
              <a href={link.href} onClick={closeMenu} className="block py-3 text-lg">
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#contact"
              onClick={closeMenu}
              className="block rounded-full bg-gold px-5 py-3 text-center font-semibold text-burgundy-900"
            >
              Hire me
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}