import { maintenance, packages } from '../data/site'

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
            <article key={item.name} className="flex flex-col border border-line bg-paper p-6">
              <h3 className="font-display text-2xl leading-snug tracking-tight">{item.name}</h3>
              <p className="mt-5 font-display text-3xl tracking-tight">{item.price}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-accent">
                {item.timeline}
              </p>
              <p className="mt-5 text-muted">{item.detail}</p>
            </article>
          ))}
        </div>

        <article className="mt-5 border border-line bg-paper p-6 md:flex md:items-end md:justify-between md:gap-8">
          <div>
            <h3 className="font-display text-2xl tracking-tight">{maintenance.name}</h3>
            <p className="mt-3 max-w-2xl text-muted">{maintenance.detail}</p>
          </div>
          <p className="mt-4 font-display text-2xl tracking-tight md:mt-0 md:text-right">
            {maintenance.price}
          </p>
        </article>
      </div>
    </section>
  )
}
