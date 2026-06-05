import { Mail } from 'lucide-react'
import Container from '../components/Container'
import { buildWhatsAppLink, WHATSAPP_NUMBER } from '../lib/whatsapp'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M19.05 4.94A9.86 9.86 0 0 0 12.03 2a9.93 9.93 0 0 0-8.58 14.95L2 22l5.2-1.36A9.93 9.93 0 0 0 12.03 22c5.5 0 9.97-4.46 9.97-9.97a9.9 9.9 0 0 0-2.95-7.09Zm-7.02 15.4a8.24 8.24 0 0 1-4.2-1.14l-.3-.18-3.08.8.82-3-.2-.31a8.27 8.27 0 0 1-1.28-4.48c0-4.56 3.7-8.27 8.25-8.27 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.85c0 4.55-3.7 8.26-8.25 8.26Zm4.53-6.18c-.25-.12-1.48-.73-1.71-.82-.23-.08-.4-.12-.57.12-.16.24-.65.82-.8.98-.14.16-.3.18-.55.06-.25-.12-1.05-.39-2-1.26a7.5 7.5 0 0 1-1.39-1.73c-.14-.24-.02-.37.1-.49.1-.1.24-.26.37-.39.12-.14.16-.24.25-.4.08-.16.04-.31-.02-.43-.06-.12-.57-1.37-.78-1.88-.2-.48-.41-.41-.57-.42h-.48c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.05 0 1.2.88 2.36 1 2.53.12.16 1.72 2.63 4.18 3.69.59.25 1.05.4 1.41.51.59.19 1.12.16 1.54.1.47-.07 1.48-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm8.5 1.75h-8.5A4 4 0 0 0 3.75 7.75v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-8.5a4 4 0 0 0-4-4Zm-4.25 2.5A5.75 5.75 0 1 1 6.25 12 5.76 5.76 0 0 1 12 6.25Zm0 1.75A4 4 0 1 0 16 12a4 4 0 0 0-4-4Zm5.88-2.94a1.31 1.31 0 1 1-1.31 1.31 1.31 1.31 0 0 1 1.31-1.31Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-slate-900">HZ Web Solution</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Membangun website profesional untuk membantu bisnis berkembang.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Kontak</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">
                  <WhatsAppIcon />
                </span>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg px-1 py-0.5 font-medium text-slate-700 transition-colors hover:text-slate-900"
                >
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-hz-navy" />
                <a
                  href="mailto:hazelrefaya27@gmail.com"
                  className="inline-flex items-center rounded-lg px-1 py-0.5 font-medium text-slate-700 transition-colors hover:text-slate-900"
                >
                  Email: hazelrefaya27@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Sosial</p>
            <a
              href="https://www.instagram.com/hazrfnn"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              <span className="bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] bg-clip-text text-transparent">
                <InstagramIcon />
              </span>
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 HZ Web Solution</p>
          <p className="text-slate-500">All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}
