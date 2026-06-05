import { BadgeCheck, FileText, Globe, LayoutTemplate } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    title: 'Website Company Profile',
    desc: 'Untuk memperkenalkan bisnis/perusahaan.',
    icon: FileText,
  },
  {
    title: 'Website UMKM',
    desc: 'Untuk toko, kuliner, jasa, dan usaha lokal.',
    icon: Globe,
  },
  {
    title: 'Landing Page',
    desc: 'Untuk promosi produk atau layanan.',
    icon: LayoutTemplate,
  },
  {
    title: 'Custom Website',
    desc: 'Website sesuai kebutuhan bisnis.',
    icon: BadgeCheck,
  },
]

export default function Services() {
  return (
    <section id="layanan" className="bg-hz-muted py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Layanan"
          description="Pilih jenis website yang paling sesuai untuk tujuan bisnis Anda — kami bantu dari desain hingga siap digunakan."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, idx) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={0.04 * idx}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-sm hover:shadow-slate-900/5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hz-navy/10 text-hz-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

