import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Container from '../components/Container'
import ButtonLink from '../components/ButtonLink'
import { buildWhatsAppLink } from '../lib/whatsapp'
import logo from '../assets/logo-hz.png'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3" aria-label="HZ Web Solution">
          <img src={logo} alt="Logo HZ Web Solution" className="h-10 w-auto sm:h-12" />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href={buildWhatsAppLink()} target="_blank" rel="noreferrer" size="sm">
            Konsultasi
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-800 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-3 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-1 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <ButtonLink
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-2 w-full"
            >
              Konsultasi
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  )
}

