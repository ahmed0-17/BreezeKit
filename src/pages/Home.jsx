import { Link } from 'react-router-dom';
import { ArrowRight, Download, Gauge, Infinity as InfinityIcon, Layers, Lock, ShieldCheck, Target, Zap } from 'lucide-react';
import Seo from '../components/seo/Seo';
import FeatureGrid from '../components/seo/FeatureGrid';
import HowItWorks from '../components/seo/HowItWorks';
import FaqAccordion from '../components/seo/FaqAccordion';
import Button from '../components/ui/Button';
import { VARIANTS } from '../data/variants';
import { GROUPS, SITE, TOOLS } from '../config/site';
import { faqSchema, organizationSchema, websiteSchema } from '../seo/schema';

const FEATURES = [
  { icon: Lock, title: '100% private', text: 'Images, CVs and profile text are processed by your own browser. Nothing is uploaded, stored or shared.' },
  { icon: Zap, title: 'Instant results', text: 'No upload queues and no server waits. Processing starts the moment you add a file.' },
  { icon: Target, title: 'Role-based career reviews', text: 'Pick the job you want and get a CV or LinkedIn score with the keywords and fixes that matter for it.' },
  { icon: Layers, title: 'Batch everything', text: 'Handle dozens of images at once and download them together as a single ZIP archive.' },
  { icon: Gauge, title: 'Precise controls', text: 'Adjust quality, size, format and background, and see the exact result for every file.' },
  { icon: InfinityIcon, title: 'Free, no limits', text: 'No accounts, no watermarks and no daily caps. Use every tool as often as you like.' },
];

const STEPS = [
  { title: 'Choose a tool', text: 'Remove a background, compress, resize or convert images, or review your CV or LinkedIn profile.' },
  { title: 'Add your file or text', text: 'Drag images in, upload a CV, or paste your profile. Tell us the role you want for career reviews.' },
  { title: 'Download or improve', text: 'Save your results, or follow the ranked fixes to raise your CV and LinkedIn score.' },
];

const FAQS = [
  { q: 'Is BreezeKit really free?', a: 'Yes. Every tool is free to use with no sign-up, no watermarks and no daily limits.' },
  { q: 'Do you upload my files to a server?', a: 'No. Images are processed in your browser, and CV and LinkedIn reviews are calculated locally from the text you give us. Nothing leaves your device.' },
  { q: 'How does the background remover work?', a: 'A compact AI model runs inside your browser to separate the subject from the background. The model downloads once on first use and is cached afterwards.' },
  { q: 'Are the CV and LinkedIn reviewers AI?', a: 'No. They are transparent, rule-based checks for structure, keywords, measurable results and writing quality for the role you choose. They give guidance, not hiring decisions.' },
  { q: 'Which image formats are supported?', a: 'JPG, PNG and WebP work in every tool. The converter also reads GIF, BMP and AVIF files, depending on what your browser can decode.' },
  { q: 'Does it work on my phone?', a: 'Yes. BreezeKit is responsive and works in modern mobile browsers, though very large batches are faster on a computer.' },
];

const JSON_LD = [organizationSchema(), websiteSchema(), faqSchema(FAQS)];

export default function Home() {
  return (
    <>
      <Seo
        title="BreezeKit – Free Background Remover, Image Compressor & CV Checker"
        description="Free online tools: AI background remover, image compressor, resizer, converter, image to PDF, CV checker and LinkedIn profile reviewer. Private, fast, no sign-up."
        path="/"
        jsonLd={JSON_LD}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.10),transparent_50%)] [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
        />
        <div className="container-site grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28">
          <div className="pf-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-2">
              <ShieldCheck size={14} className="text-ok" /> Free · Private · No sign-up
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Free online{' '}
              <span className="bg-gradient-to-r from-brand to-sky-500 bg-clip-text text-transparent">image &amp; career tools</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              Remove backgrounds, compress and convert images, and get your CV and LinkedIn profile reviewed for the role
              you want. Everything runs in your browser, so nothing is uploaded.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button as={Link} to="/background-remover" size="lg">
                Remove a background <ArrowRight size={18} />
              </Button>
              <Button as={Link} to="/cv-reviewer" variant="secondary" size="lg">
                Check my CV
              </Button>
            </div>
          </div>

          <div className="pf-fade-up relative mx-auto w-full max-w-md" aria-hidden="true">
            <div className="card space-y-4 p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-sky-400 via-brand to-indigo-600" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">holiday-photo.jpg</p>
                  <p className="tabular mt-1 flex items-center gap-2 text-xs text-ink-3">
                    2.45 MB → <span className="font-semibold text-ink-2">310 KB</span>
                    <span className="rounded-full bg-ok-soft px-2 py-0.5 font-semibold text-ok-ink">−87%</span>
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <Download size={18} />
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">product-shot.png</p>
                  <p className="tabular mt-1 flex items-center gap-2 text-xs text-ink-3">
                    1.80 MB → <span className="font-semibold text-ink-2">240 KB</span>
                    <span className="rounded-full bg-ok-soft px-2 py-0.5 font-semibold text-ok-ink">−86%</span>
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <Download size={18} />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-sm">
                <span className="tabular text-ink-2">
                  <b className="font-semibold text-ink">2 files</b> ready
                </span>
                <span className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white">Download ZIP</span>
              </div>
            </div>
            <div className="card absolute -bottom-5 -left-4 flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-ink shadow-lg sm:-left-8">
              <Lock size={14} className="text-ok" /> Processed on your device
            </div>
          </div>
        </div>
      </section>

      <section id="tools" aria-labelledby="tools-title" className="container-site scroll-mt-24">
        <h2 id="tools-title" className="text-2xl font-bold text-ink sm:text-3xl">
          Every tool, free and private
        </h2>
        <p className="mt-3 max-w-2xl text-ink-2">Seven fast tools in one clean workspace. Pick one and start in seconds.</p>
        {GROUPS.map((g) => (
          <div key={g.key} className="mt-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink-3">{g.label}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.filter((t) => t.group === g.key).map((t) => (
                <Link
                  key={t.key}
                  to={t.path}
                  className="card group p-6 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <t.icon size={24} />
                  </span>
                  <h4 className="mt-5 flex items-center gap-1.5 font-display text-lg font-bold text-ink">
                    {t.name}
                    <ArrowRight size={16} className="text-ink-4 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">{t.short}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="popular-title" className="container-site mt-24">
        <h2 id="popular-title" className="text-2xl font-bold text-ink sm:text-3xl">Popular conversions</h2>
        <p className="mt-2 text-ink-3">Direct links for the most common jobs.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {VARIANTS.map((v) => (
            <Link key={v.key} to={v.path} className="card p-4 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:text-brand">
              {v.nav}
            </Link>
          ))}
        </div>
      </section>

      <FeatureGrid title={`Why people choose ${SITE.name}`} features={FEATURES} wide />
      <div className="[&>section]:max-w-6xl">
        <HowItWorks title="Three steps, zero friction" steps={STEPS} />
      </div>
      <FaqAccordion faqs={FAQS} wide />

      <section className="container-site mt-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)]"
          />
          <h2 className="relative text-2xl font-extrabold text-white sm:text-4xl">Ready to try BreezeKit?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-blue-100">No upload, no account. Just pick a tool and go.</p>
          <Link
            to="/background-remover"
            className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-7 text-base font-semibold text-brand shadow-lg transition-all hover:bg-blue-50 active:scale-[0.97]"
          >
            Remove a background <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
