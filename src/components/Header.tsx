import { useState } from 'react'
import { navItems, whatsappUrl } from '../data/site'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <a href="#konten" className="flex min-w-0 items-center gap-2 no-underline md:gap-3">
          <span className="shrink-0 rounded-lg bg-linear-to-br from-red to-gold px-2 py-1.5 font-pixel text-[9px] leading-none text-black shadow-[0_0_12px_rgba(255,59,48,0.4)] sm:text-[11px] md:text-sm">
            CEPOTECH
          </span>
          <span className="hidden font-pixel text-[9px] tracking-wide text-white sm:inline md:text-[11px]">
            SOFTWARE HOUSE
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Bagian halaman">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-sm font-medium text-sky no-underline transition-colors hover:text-gold"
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
            className="hidden rounded-md bg-linear-to-br from-red to-[#d32f2f] px-3 py-2 font-pixel text-[9px] leading-relaxed text-white no-underline shadow-[0_3px_10px_rgba(255,59,48,0.3)] md:inline-flex"
          >
            KONSULTASI WA
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-line text-white md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span className="block h-0.5 w-full bg-white" />
              <span className="block h-0.5 w-full bg-white" />
              <span className="block h-0.5 w-full bg-white" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-mobile" className="border-t border-line bg-card px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Bagian halaman seluler">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 font-display text-base font-medium text-white no-underline"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-red px-4 py-2 font-pixel text-[10px] leading-relaxed text-white no-underline"
              onClick={() => setOpen(false)}
            >
              KONSULTASI WA
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
