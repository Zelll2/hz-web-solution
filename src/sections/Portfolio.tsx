import { ExternalLink } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const items = [
  {
    title: 'UMKM Kuliner',
    label: 'Demo Project',
    features: ['Menu produk', 'Galeri', 'Lokasi', 'WhatsApp order'],
  },
  {
    title: 'UMKM Fashion',
    label: 'Demo Project',
    features: ['Katalog produk', 'Detail produk', 'Promo'],
  },
  {
    title: 'Jasa Profesional',
    label: 'Demo Project',
    features: ['Informasi layanan', 'Daftar jasa', 'Kontak'],
  },
  {
    title: 'Company Profile',
    label: 'Demo Project',
    features: ['Tentang bisnis', 'Produk/jasa', 'Kontak perusahaan'],
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading title="Contoh Website yang Kami Buat" />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item, idx) => (
            <Reveal key={item.title} delay={0.04 * idx}>
              <article className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-sm hover:shadow-slate-900/5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-hz-navy/80">
                      {item.label}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors group-hover:text-slate-900">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                </div>

                <ul className="mt-4 grid gap-2 text-sm text-slate-600">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-hz-navy/70" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

