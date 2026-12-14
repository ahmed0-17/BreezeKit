import Seo from '../components/seo/Seo';
import { LEGAL } from '../data/legalContent';

export default function LegalPage({ type }) {
  const page = LEGAL[type];

  return (
    <>
      <Seo title={`${page.title} | BreezeKit`} description={page.seo} path={page.path} />
      <article className="container-tool pf-fade-up max-w-3xl py-14 sm:py-20">
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{page.title}</h1>
        {page.updated && <p className="mt-3 text-sm text-ink-3">Last updated: {page.updated}</p>}

        <div className="mt-10 space-y-9">
          {page.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold text-ink">{s.h}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink-2">
                {s.p.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
