import { maintenance, packageWhatsappUrl, packages } from '../data/site'

export function Packages() {
  return (
    <section id="paket" className="border-b-2 border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-16">
        <p className="font-pixel text-[9px] leading-relaxed text-gold sm:text-[10px]">
          PAKET & HARGA
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          Kisaran harga tertulis, sesuai jenis website.
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.name}
              className={
                item.featured
                  ? 'relative flex flex-col rounded-xl border-4 border-gold bg-card p-6 shadow-[0_0_28px_rgba(255,201,60,0.35)]'
                  : 'flex flex-col rounded-xl border-2 border-line bg-card p-6'
              }
            >
              {item.featured ? (
                <p className="mb-4 inline-flex w-fit rounded bg-gold px-2.5 py-1.5 font-pixel text-[8px] leading-relaxed text-navy sm:text-[9px]">
                  PALING BANYAK DIPILIH
                </p>
              ) : (
                <p className="mb-4 hidden h-[1.75rem] lg:block" aria-hidden="true" />
              )}
              <h3 className="font-display text-2xl leading-snug font-semibold text-white">{item.name}</h3>
              <p className="mt-5 font-display text-2xl leading-tight font-bold text-white lg:whitespace-nowrap">
                {item.price}
              </p>
              <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold">
                {item.timeline}
              </p>
              <p className="mt-5 text-slate">{item.detail}</p>
              <div className="mt-auto pt-6">
                <a
                  href={packageWhatsappUrl(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    item.featured
                      ? 'inline-flex w-full items-center justify-center rounded-md bg-gold px-4 py-3 text-center font-pixel text-[9px] leading-relaxed text-navy no-underline'
                      : 'inline-flex w-full items-center justify-center rounded-md border-2 border-line px-4 py-3 text-center font-pixel text-[9px] leading-relaxed text-white no-underline hover:border-gold hover:text-gold'
                  }
                >
                  Tanya paket ini via WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        <article className="mt-5 rounded-xl border-2 border-line bg-card p-6 md:flex md:items-end md:justify-between md:gap-8">
          <div>
            <p className="font-pixel text-[9px] leading-relaxed text-sky">TAMBAHAN SETELAH PAKET</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white">{maintenance.name}</h3>
            <p className="mt-3 max-w-2xl text-slate">{maintenance.detail}</p>
            <a
              href={packageWhatsappUrl(maintenance.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex font-display text-sm font-semibold text-gold underline decoration-line underline-offset-4 hover:decoration-gold"
            >
              Tanya rawat bulanan via WhatsApp
            </a>
          </div>
          <p className="mt-4 font-display text-2xl font-bold text-white md:mt-0 md:whitespace-nowrap md:text-right">
            {maintenance.price}
          </p>
        </article>
      </div>
    </section>
  )
}
