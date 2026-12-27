import { lazy, Suspense } from 'react'
import { hero, whatsappUrl } from '../data/site'

const CepotechCity = lazy(() =>
  import('./CepotechCity').then((module) => ({ default: module.CepotechCity })),
)

export function Hero() {
  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-14">
        <p className="mb-4 font-pixel text-[9px] leading-relaxed text-gold sm:text-[10px]">
          {hero.kicker}
        </p>
        <h1 className="max-w-4xl font-display text-[1.85rem] leading-tight font-bold text-white sm:text-4xl md:text-5xl">
          {hero.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate md:text-lg">
          {hero.subheadline}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-red px-4 py-3 text-center font-pixel text-[9px] leading-relaxed text-white no-underline sm:px-5 sm:text-[10px]"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#portofolio"
            className="inline-flex items-center justify-center rounded-md border-2 border-line px-5 py-3 font-display text-sm font-semibold text-white no-underline hover:border-gold hover:text-gold"
          >
            {hero.secondaryCta}
          </a>
        </div>

        <div className="mt-10">
          <p className="mb-3 text-center font-pixel text-[9px] leading-relaxed text-sky sm:text-[10px]">
            JELAJAHI CEPOTECH CITY
          </p>
          <Suspense
            fallback={
              <div className="mx-auto flex min-h-52 max-w-[900px] items-center justify-center rounded-xl border-2 border-line bg-card text-slate">
                Memuat Cepotech City…
              </div>
            }
          >
            <CepotechCity />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
