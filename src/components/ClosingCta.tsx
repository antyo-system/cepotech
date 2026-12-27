import { closing, whatsappUrl } from '../data/site'

export function ClosingCta() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-4xl">
          {closing.body}
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex bg-accent px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-ink"
        >
          {closing.cta}
        </a>
      </div>
    </section>
  )
}
