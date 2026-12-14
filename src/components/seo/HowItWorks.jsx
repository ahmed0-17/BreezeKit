export default function HowItWorks({ title = 'How it works', steps }) {
  return (
    <section aria-labelledby="how-title" className="container-tool mt-20">
      <h2 id="how-title" className="text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="card p-6">
            <span className="tabular flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
