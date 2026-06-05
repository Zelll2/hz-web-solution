import { CheckCircle2 } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const points = [
  'Desain modern dan rapi (tidak ramai)',
  'Struktur konten jelas dan mudah dibaca',
  'Responsif untuk desktop hingga mobile',
  'Siap digunakan untuk promosi & branding bisnis',
]

export default function About() {
  return (
    <section id="tentang" className="bg-hz-muted py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              align="left"
              title="Tentang HZ Web Solution"
              description="HZ Web Solution hadir untuk membantu bisnis memanfaatkan teknologi digital melalui website yang modern, responsif, dan sesuai kebutuhan."
            />
          </div>

          <div className="space-y-3">
            {points.map((p, idx) => (
              <Reveal key={p} delay={0.03 * idx}>
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-hz-navy" />
                  <p className="text-sm leading-relaxed text-slate-700">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

