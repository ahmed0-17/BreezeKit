export default function FeatureGrid({ title = 'Why use BreezeKit', features, wide = false }) {
  return (
    <section aria-labelledby="features-title" className={`${wide ? 'container-site' : 'container-tool'} mt-20`}>
      <h2 id="features-title" className="text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <f.icon size={22} />
            </span>
            <h3 className="mt-4 text-base font-bold text-ink">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
