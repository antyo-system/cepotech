import { portfolio, type PortfolioItem } from '../data/site'

function TypographicPreview({ item }: { item: PortfolioItem }) {
  return (
    <div className="flex h-full min-h-52 flex-col justify-center bg-paper-2 px-6 py-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        Karya tayang
      </p>
      <p className="mt-4 break-all font-display text-[1.85rem] leading-tight tracking-tight text-ink md:text-4xl">
        {item.previewLabel}
      </p>
    </div>
  )
}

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
          {portfolio.map((item) => (
            <article key={item.name} className="flex flex-col border border-line bg-surface">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden border-b border-line bg-paper-2"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    className="aspect-[16/10] w-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <div className="aspect-[16/10]">
                    <TypographicPreview item={item} />
                  </div>
                )}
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
      </div>
    </section>
  )
}
