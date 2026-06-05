import { LayoutGrid, MonitorSmartphone, Rocket } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const items = [
  {
    title: 'Responsive Design',
    desc: 'Website nyaman digunakan di semua perangkat.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Modern Design',
    desc: 'Tampilan website sesuai kebutuhan bisnis.',
    icon: LayoutGrid,
  },
  {
    title: 'Business Ready',
    desc: 'Membantu bisnis lebih mudah dikenal secara online.',
    icon: Rocket,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading title="Kenapa Memilih HZ Web Solution?" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={0.05 * idx}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-sm hover:shadow-slate-900/5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hz-navy/10 text-hz-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

