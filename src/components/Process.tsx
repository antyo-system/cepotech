import { steps } from '../data/site'

export function Process() {
  return (
    <section id="alur" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Alur Kerja Singkat
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
            Empat langkah, dari brief sampai serah terima.
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="border border-line bg-paper p-6">
              <p className="font-display text-sm text-muted">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-snug tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
