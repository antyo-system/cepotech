import { whatsappUrl } from '../data/site'

export function Footer() {
  return (
    <footer className="bg-header pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/cepotlogo-mark.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <p className="text-sm text-slate">© 2026 Cepotech</p>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <a
            href="/play"
            className="text-sm text-slate no-underline transition-colors hover:text-gold"
          >
            Mainkan Cepotech City →
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-sm font-medium text-white underline decoration-line underline-offset-4 hover:decoration-gold"
          >
            wa.me/6285777203153
          </a>
        </div>
      </div>
    </footer>
  )
}
