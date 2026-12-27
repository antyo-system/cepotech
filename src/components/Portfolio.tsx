import { portfolio } from '../data/site'

const screenshotProjects = portfolio.filter((item) => item.image)
const otherProjects = portfolio.filter((item) => !item.image)

export function Portfolio() {
  return (
    <section id="portofolio" className="border-b-2 border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-16">
        <p className="font-pixel text-[9px] leading-relaxed text-gold sm:text-[10px]">
          PORTOFOLIO NYATA
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          Karya yang sudah tayang dan bisa dibuka.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {screenshotProjects.map((item) => (
            <article key={item.name} className="flex flex-col overflow-hidden rounded-xl border-2 border-line bg-card">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden border-b-2 border-line bg-header"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  className="aspect-[16/10] w-full object-cover object-top"
                  loading="lazy"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-slate">{item.summary}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit font-display text-sm font-semibold text-gold underline decoration-line underline-offset-4 hover:decoration-gold"
                >
                  Buka {item.previewLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-display text-2xl font-semibold text-white">Proyek lainnya</h3>
          <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl border-2 border-line bg-card">
            {otherProjects.map((item) => (
              <li
                key={item.name}
                className="grid gap-2 px-5 py-5 md:grid-cols-[16rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
              >
                <p className="font-display text-xl font-semibold text-white">{item.name}</p>
                <p className="text-slate">{item.summary}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-sm font-semibold text-gold underline decoration-line underline-offset-4 hover:decoration-gold"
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
