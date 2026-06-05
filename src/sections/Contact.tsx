import { useMemo, useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import Container from '../components/Container'
import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { buildMessageFromForm, buildWhatsAppLink } from '../lib/whatsapp'

type FormState = {
  nama: string
  email: string
  whatsapp: string
  pesan: string
}

const initialState: FormState = { nama: '', email: '', whatsapp: '', pesan: '' }

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState)

  const waLink = useMemo(() => {
    const safe = {
      nama: form.nama || '-',
      email: form.email || '-',
      whatsapp: form.whatsapp || '-',
      pesan: form.pesan || '-',
    }
    return buildWhatsAppLink(buildMessageFromForm(safe))
  }, [form])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    window.open(waLink, '_blank', 'noreferrer')
  }

  return (
    <section id="kontak" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading title="Siap Membuat Bisnis Anda Lebih Digital?" />

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">Konsultasi Cepat</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Isi form di samping atau klik tombol WhatsApp. Pesan akan otomatis terisi agar proses
                konsultasi lebih cepat.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hz-navy/10 text-hz-navy">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">WhatsApp</p>
                    <p className="text-sm text-slate-600">6281774979902</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hz-navy/10 text-hz-navy">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">Email</p>
                    <p className="text-sm text-slate-600">hazelrefaya27@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="text-sm font-medium text-slate-700">Nama</label>
                  <input
                    required
                    value={form.nama}
                    onChange={(e) => setForm((s) => ({ ...s, nama: e.target.value }))}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-hz-navy/40 focus:ring-2 focus:ring-hz-navy/20"
                    placeholder="Nama Anda"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="text-sm font-medium text-slate-700">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-hz-navy/40 focus:ring-2 focus:ring-hz-navy/20"
                    placeholder="nama@email.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-slate-700">Nomor WhatsApp</label>
                  <input
                    required
                    value={form.whatsapp}
                    onChange={(e) => setForm((s) => ({ ...s, whatsapp: e.target.value }))}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-hz-navy/40 focus:ring-2 focus:ring-hz-navy/20"
                    placeholder="Contoh: 0812xxxxxxx"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-slate-700">Pesan</label>
                  <textarea
                    required
                    value={form.pesan}
                    onChange={(e) => setForm((s) => ({ ...s, pesan: e.target.value }))}
                    className="mt-2 min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-hz-navy/40 focus:ring-2 focus:ring-hz-navy/20"
                    placeholder="Ceritakan kebutuhan website Anda..."
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-hz-navy px-5 text-sm font-medium text-white transition-colors hover:bg-hz-navy/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-hz-navy/30"
                >
                  Kirim via WhatsApp
                </button>
                <ButtonLink href={buildWhatsAppLink()} target="_blank" rel="noreferrer" variant="secondary">
                  Konsultasi via WhatsApp
                </ButtonLink>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Dengan mengirim form, Anda akan diarahkan ke WhatsApp dengan pesan otomatis.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

