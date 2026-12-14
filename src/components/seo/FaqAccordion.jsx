import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ title = 'Frequently asked questions', faqs, wide = false }) {
  return (
    <section aria-labelledby="faq-title" className={`${wide ? 'container-site' : 'container-tool'} mt-20`}>
      <h2 id="faq-title" className="text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="card group px-5 py-4 open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown size={18} className="shrink-0 text-ink-3 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
