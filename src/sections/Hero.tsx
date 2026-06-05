import { ArrowRight, Sparkles } from 'lucide-react'
import Container from '../components/Container'
import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import { buildWhatsAppLink } from '../lib/whatsapp'

function WebsiteMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md sm:max-w-lg">
      <div className="absolute -inset-6 -z-10 rounded-[28px] bg-gradient-to-br from-hz-navy/10 via-slate-100 to-transparent blur-xl" />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <div className="ml-3 h-2.5 w-44 rounded-full bg-slate-200" />
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="h-3 w-28 rounded-full bg-slate-200" />
            <div className="h-8 w-24 rounded-xl bg-hz-navy/15" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="h-2.5 w-16 rounded-full bg-slate-300" />
              <div className="mt-3 space-y-2">
                <div className="h-2 w-full rounded-full bg-slate-200" />
                <div className="h-2 w-10/12 rounded-full bg-slate-200" />
                <div className="h-2 w-8/12 rounded-full bg-slate-200" />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="h-2.5 w-20 rounded-full bg-slate-300" />
              <div className="mt-3 space-y-2">
                <div className="h-2 w-full rounded-full bg-slate-200" />
                <div className="h-2 w-9/12 rounded-full bg-slate-200" />
                <div className="h-2 w-7/12 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-hz-navy/15" />
              <div className="min-w-0 flex-1">
                <div className="h-2.5 w-28 rounded-full bg-slate-300" />
                <div className="mt-2 h-2 w-full rounded-full bg-slate-200" />
              </div>
              <div className="h-9 w-24 rounded-xl bg-hz-navy text-white/90" />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-6 left-6 hidden h-16 w-40 rotate-[-3deg] rounded-2xl border border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur sm:block" />
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-hz-navy/10 px-3 py-1 text-sm font-medium text-hz-navy">
              <Sparkles className="h-4 w-4" />
              Modern • Responsive • Business Ready
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Solusi Website Profesional untuk Bisnis Anda
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Kami membantu UMKM dan bisnis lokal membangun website modern yang meningkatkan
              kepercayaan pelanggan.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
                Konsultasi via WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
              <ButtonLink variant="secondary" href="#portfolio">
                Lihat Portfolio
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Fast & Clean</p>
                <p className="mt-1 text-sm text-slate-600">Loading cepat</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Mobile First</p>
                <p className="mt-1 text-sm text-slate-600">Nyaman dibaca</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-sm font-semibold text-slate-900">Custom untuk bisnis</p>
                <p className="mt-1 text-sm text-slate-600">Sesuai kebutuhan</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:justify-self-end">
          <WebsiteMockup />
        </Reveal>
      </Container>
    </section>
  )
}

