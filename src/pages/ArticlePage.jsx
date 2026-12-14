import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Seo from '../components/seo/Seo';
import NotFound from './NotFound';
import { ARTICLES, articleBySlug } from '../data/articles';
import { articleSchema, breadcrumbSchema } from '../seo/schema';

const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function ArticlePage() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const path = `/blog/${a.slug}`;
  const related = [...ARTICLES.filter((x) => x.slug !== a.slug && x.category === a.category), ...ARTICLES.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <Seo
        title={`${a.title} | BreezeKit`}
        description={a.description}
        path={path}
        jsonLd={[
          articleSchema({ title: a.title, description: a.description, path, date: a.date }),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: a.title, path }]),
        ]}
      />
      <article className="container-tool pf-fade-up max-w-3xl py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
          <Link to="/" className="hover:text-brand">Home</Link> / <Link to="/blog" className="hover:text-brand">Blog</Link>
        </nav>
        <span className="mt-6 inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">{a.category}</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">{a.title}</h1>
        <p className="mt-3 flex items-center gap-3 text-sm text-ink-3">
          <span>{fmt(a.date)}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {a.read} min read</span>
        </p>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{a.intro}</p>

        {a.sections.map((s) => (
          <section key={s.h} className="mt-9">
            <h2 className="text-2xl font-bold text-ink">{s.h}</h2>
            <div className="mt-3 space-y-4 leading-relaxed text-ink-2">
              {s.p.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
              {s.list && (
                <ul className="list-disc space-y-2 pl-6">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <aside className="card mt-12 flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold text-ink">Try it yourself</p>
            <p className="mt-1 text-sm text-ink-3">Free, private and no sign-up. Everything runs in your browser.</p>
          </div>
          <Link to={a.tool.path} className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
            {a.tool.label} <ArrowRight size={16} />
          </Link>
        </aside>
      </article>

      <section className="container-site mt-4 pb-4" aria-labelledby="more-articles">
        <h2 id="more-articles" className="text-2xl font-bold text-ink">More guides</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} to={`/blog/${r.slug}`} className="card group p-5 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md">
              <h3 className="text-base font-bold leading-snug text-ink group-hover:text-brand">{r.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-ink-3">{r.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
