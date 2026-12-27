import { whatsappUrl } from '../data/site'

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Konsultasi WA"
    >
      <span aria-hidden="true">💬</span>
      <span>Konsultasi WA</span>
    </a>
  )
}
