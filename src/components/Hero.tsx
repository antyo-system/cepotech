import { hero, whatsappUrl } from '../data/site'

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {hero.kicker}
        </p>
        <h1 className="max-w-5xl font-display text-[2.35rem] leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-[3.75rem]">
          <span className="md:block">Website untuk usaha kamu,</span>{' '}
          <span className="md:block">tayang dalam 7 sampai 14 hari.</span>
        </h1>

        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.7fr)] md:items-start">
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              {hero.subheadline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-accent px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-ink"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#portofolio"
                className="inline-flex items-center justify-center border border-ink px-5 py-3 text-sm font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-paper"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <aside className="border border-line bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Ringkasnya
            </p>
            <dl className="mt-5 space-y-4">
              <div className="border-t border-line pt-4">
                <dt className="text-sm text-muted">Landing page</dt>
                <dd className="font-display text-2xl tracking-tight">5–7 hari</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-sm text-muted">Katalog atau booking</dt>
                <dd className="font-display text-2xl tracking-tight">10–14 hari</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-sm text-muted">Sebelum pelunasan</dt>
                <dd className="font-display text-2xl tracking-tight">Preview dulu</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
