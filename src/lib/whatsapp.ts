export const WHATSAPP_NUMBER = '6281774979902'
export const DEFAULT_WA_MESSAGE = 'Halo HZ Web Solution, saya ingin konsultasi pembuatan website.'

export function buildWhatsAppLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

type FormPayload = {
  nama: string
  email: string
  whatsapp: string
  pesan: string
}

export function buildMessageFromForm(payload: FormPayload) {
  const lines = [
    DEFAULT_WA_MESSAGE,
    '',
    `Nama: ${payload.nama}`,
    `Email: ${payload.email}`,
    `No. WhatsApp: ${payload.whatsapp}`,
    '',
    `Pesan: ${payload.pesan}`,
  ]
  return lines.join('\n')
}

