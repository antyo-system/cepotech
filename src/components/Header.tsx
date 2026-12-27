import { useState } from 'react'
import { navItems, whatsappUrl } from '../data/site'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#konten" className="flex items-center gap-2.5 text-ink no-underline">
          <img
            src="/cepotlogo-mark.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl tracking-tight">Cepotech</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Bagian halaman">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted no-underline transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-ink px-4 py-2 text-sm font-semibold text-paper no-underline transition-colors hover:bg-accent md:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span className="block h-px w-full bg-ink" />
              <span className="block h-px w-full bg-ink" />
              <span className="block h-px w-full bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-mobile" className="border-t border-line bg-surface px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Bagian halaman seluler">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-base font-medium text-ink no-underline"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center bg-ink px-4 py-2 text-sm font-semibold text-paper no-underline"
              onClick={() => setOpen(false)}
            >
              Konsultasi via WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
