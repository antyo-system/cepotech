import { reasons } from '../data/site'

export function Why() {
  return (
    <section id="kenapa" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Kenapa Cepotech
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
            Tiga hal yang bisa kamu pegang sejak awal.
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="border-t border-ink pt-5">
              <p className="font-display text-sm text-muted">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-tight">{reason.title}</h3>
              <p className="mt-3 text-muted">{reason.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
