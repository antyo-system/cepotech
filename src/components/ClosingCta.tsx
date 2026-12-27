import { closing, whatsappUrl } from '../data/site'

export function ClosingCta() {
  return (
    <section className="border-b-2 border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
        <p className="max-w-3xl font-display text-3xl leading-snug font-semibold text-white md:text-4xl">
          {closing.body}
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-md bg-red px-5 py-3 font-pixel text-[10px] leading-relaxed text-white no-underline"
        >
          {closing.cta}
        </a>
      </div>
    </section>
  )
}
