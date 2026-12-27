import { steps } from '../data/site'

export function Process() {
  return (
    <section id="alur" className="border-b-2 border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-16">
        <p className="font-pixel text-[9px] leading-relaxed text-gold sm:text-[10px]">
          ALUR KERJA SINGKAT
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          Empat langkah, dari brief sampai serah terima.
        </h2>

        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border-2 border-line bg-card p-6">
              <p className="font-pixel text-[10px] text-gold">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
