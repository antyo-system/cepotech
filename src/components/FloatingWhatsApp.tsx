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
      <svg
        className="floating-wa-icon"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M20.5 3.5A11 11 0 0 0 3.1 17.8L2 22l4.3-1.1A11 11 0 1 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.6.7.7-2.5-.2-.3A9 9 0 1 1 12 20.5zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.1-.3c0-.1 0-.3-.1-.4s-.6-1.4-.8-1.9-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3a8.7 8.7 0 0 0 3.4 3.1 11 11 0 0 0 1.3.5 3.1 3.1 0 0 0 1.4.1c.4-.1 1.6-.6 1.8-1.3s.2-1.1.2-1.3-.2-.2-.5-.3z"
        />
      </svg>
      <span className="floating-wa-label">Konsultasi WA</span>
    </a>
  )
}
