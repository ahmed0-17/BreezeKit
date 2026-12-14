import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Seo from '../components/seo/Seo';
import { ARTICLES } from '../data/articles';
import { breadcrumbSchema } from '../seo/schema';

export default function BlogPage() {
  const categories = [...new Set(ARTICLES.map((a) => a.category))];
  return (
    <>
      <Seo
        title="Blog & Guides: Images, CV and LinkedIn Tips | BreezeKit"
        description="Practical guides on compressing and converting images, writing an ATS-friendly CV and optimizing your LinkedIn profile."
        path="/blog"
        jsonLd={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])}
      />
      <section className="container-site pf-fade-up pb-6 pt-12 text-center sm:pt-16">
        <h1 className="text-3xl font-extrabold text-ink sm:text-5xl">Blog &amp; guides</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
          Clear, practical guides to help you work with images, write a stronger CV and get noticed on LinkedIn.
        </p>
      </section>
      <div className="container-site pb-4">
        {categories.map((cat) => (
          <section key={cat} className="mt-10" aria-labelledby={`cat-${cat}`}>
            <h2 id={`cat-${cat}`} className="text-xl font-bold text-ink">{cat}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ARTICLES.filter((a) => a.category === cat).map((a) => (
                <Link key={a.slug} to={`/blog/${a.slug}`} className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md">
                  <h3 className="text-base font-bold leading-snug text-ink group-hover:text-brand">{a.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-3">{a.description}</p>
                  <span className="mt-auto flex items-center justify-between pt-4 text-xs font-medium text-ink-3">
                    <span className="flex items-center gap-1"><Clock size={13} /> {a.read} min read</span>
                    <span className="flex items-center gap-1 text-brand">Read <ArrowRight size={13} /></span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
