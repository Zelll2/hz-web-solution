import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../lib/whatsapp'

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Konsultasi via WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-hz-navy text-white shadow-lg shadow-slate-900/15 transition-transform hover:-translate-y-0.5 active:translate-y-0"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  )
}

