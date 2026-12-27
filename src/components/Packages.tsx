import { maintenance, packageWhatsappUrl, packages } from '../data/site'

export function Packages() {
  return (
    <section id="paket" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Paket & Harga
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
            Kisaran harga tertulis, sesuai jenis website.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.name}
              className={
                item.featured
                  ? 'relative flex flex-col border-2 border-ink bg-paper p-6'
                  : 'flex flex-col border border-line bg-paper p-6'
              }
            >
              {item.featured ? (
                <p className="mb-4 inline-flex w-fit bg-accent px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-white">
                  Paling banyak dipilih
                </p>
              ) : (
                <p className="mb-4 hidden h-[1.625rem] lg:block" aria-hidden="true" />
              )}
              <h3 className="font-display text-2xl leading-snug tracking-tight">{item.name}</h3>
              <p className="mt-5 font-display text-2xl leading-tight tracking-tight lg:whitespace-nowrap">
                {item.price}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent">
                {item.timeline}
              </p>
              <p className="mt-5 text-muted">{item.detail}</p>
              <div className="mt-auto pt-6">
                <a
                  href={packageWhatsappUrl(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    item.featured
                      ? 'inline-flex w-full items-center justify-center border border-accent bg-accent px-4 py-3 text-sm font-semibold text-white no-underline transition-colors hover:border-accent-ink hover:bg-accent-ink'
                      : 'inline-flex w-full items-center justify-center border border-ink px-4 py-3 text-sm font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-paper'
                  }
                >
                  Tanya paket ini via WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        <article className="mt-5 border border-line bg-paper p-6 md:flex md:items-end md:justify-between md:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Tambahan setelah paket
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-tight">{maintenance.name}</h3>
            <p className="mt-3 max-w-2xl text-muted">{maintenance.detail}</p>
            <a
              href={packageWhatsappUrl(maintenance.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Tanya rawat bulanan via WhatsApp
            </a>
          </div>
          <p className="mt-4 font-display text-2xl tracking-tight md:mt-0 md:whitespace-nowrap md:text-right">
            {maintenance.price}
          </p>
        </article>
      </div>
    </section>
  )
}
