import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Seo from '../seo/Seo';
import HowItWorks from '../seo/HowItWorks';
import FeatureGrid from '../seo/FeatureGrid';
import FaqAccordion from '../seo/FaqAccordion';
import { TOOLS } from '../../config/site';
import { TOOL_CONTENT } from '../../data/toolContent';
import { VARIANTS, VARIANT_ICONS, variantByKey } from '../../data/variants';
import { breadcrumbSchema, faqSchema, howToSchema, webAppSchema } from '../../seo/schema';

export default function ToolPageLayout({ toolKey, children }) {
  const variant = variantByKey(toolKey);
  const content = variant ? variant.content : TOOL_CONTENT[toolKey];
  const main = TOOLS.find((t) => t.key === (variant ? variant.parent : toolKey));
  const tool = variant ? { ...variant, group: main.group, icon: VARIANT_ICONS[variant.kind] } : main;
  const sameKind = VARIANTS.filter((v) => v.parent === main.key && v.key !== toolKey).map((v) => ({ ...v, icon: VARIANT_ICONS[v.kind] }));
  const others = [...(variant ? [main] : []), ...sameKind, ...TOOLS.filter((t) => t.key !== main.key)].slice(0, variant ? 9 : 6);
  const jsonLd = [
    webAppSchema({
      name: tool.name,
      description: content.seo.description,
      path: tool.path,
      category: tool.group === 'career' ? 'BusinessApplication' : 'MultimediaApplication',
    }),
    faqSchema(content.faqs),
    howToSchema({ name: content.h1, steps: content.steps }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      ...(variant ? [{ name: main.name, path: main.path }] : []),
      { name: tool.name, path: tool.path },
    ]),
  ];

  return (
    <>
      <Seo title={content.seo.title} description={content.seo.description} path={tool.path} jsonLd={jsonLd} />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.14),transparent_65%)]"
        />
        <div className="container-tool pf-fade-up pb-8 pt-12 text-center sm:pt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-2">
            <ShieldCheck size={14} className="text-ok" /> Free · Private · No sign-up
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-ink sm:text-5xl">{content.h1}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">{content.intro}</p>
        </div>
      </section>

      <div className="container-tool pb-4">{children}</div>

      <HowItWorks steps={content.steps} />
      <FeatureGrid features={content.features} />

      <section aria-labelledby="about-title" className="container-tool mt-20">
        <h2 id="about-title" className="text-2xl font-bold text-ink sm:text-3xl">
          {content.article.title}
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-2">
          {content.article.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      <FaqAccordion faqs={content.faqs} />

      <section aria-labelledby="more-title" className="container-tool mt-20">
        <h2 id="more-title" className="text-2xl font-bold text-ink sm:text-3xl">
          {variant ? 'Related tools and conversions' : 'More free tools on BreezeKit'}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((t) => (
            <Link key={t.key} to={t.path} className="card group p-5 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <t.icon size={20} />
              </span>
              <h3 className="mt-4 flex items-center gap-1.5 text-base font-bold text-ink">
                {t.name}
                <ArrowRight size={16} className="text-ink-4 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{t.short}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
