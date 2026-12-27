import { whatsappUrl } from '../data/site'

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/cepotlogo-mark.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <p className="text-sm text-muted">© 2026 Cepotech</p>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <a
            href="/play"
            className="text-sm text-muted no-underline transition-colors hover:text-ink"
          >
            Mainkan Cepotech City →
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            wa.me/6285777203153
          </a>
        </div>
      </div>
    </footer>
  )
}
