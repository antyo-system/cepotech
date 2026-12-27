import { portfolio } from '../data/site'

const screenshotProjects = portfolio.filter((item) => item.image)
const otherProjects = portfolio.filter((item) => !item.image)

export function Portfolio() {
  return (
    <section id="portofolio" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Portofolio Nyata
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
            Karya yang sudah tayang dan bisa dibuka.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {screenshotProjects.map((item) => (
            <article key={item.name} className="flex flex-col border border-line bg-surface">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden border-b border-line bg-paper-2"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  className="aspect-[16/10] w-full object-cover object-top"
                  loading="lazy"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl tracking-tight">{item.name}</h3>
                <p className="mt-2 text-muted">{item.summary}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  Buka {item.previewLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-display text-2xl tracking-tight">Proyek lainnya</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {otherProjects.map((item) => (
              <li
                key={item.name}
                className="grid gap-2 py-5 md:grid-cols-[16rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
              >
                <p className="font-display text-xl tracking-tight">{item.name}</p>
                <p className="text-muted">{item.summary}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {item.previewLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
