import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { VARIANTS } from '../../data/variants';
import { GROUPS, SITE, TOOLS } from '../../config/site';

const COMPANY = [
  { to: '/blog', label: 'Blog & guides' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
];

function Column({ title, links }) {
  return (
    <div>
      <h3 className="mb-4 font-sans text-sm font-semibold text-ink">{title}</h3>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-sm text-ink-3 transition-colors hover:text-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-3">
            Free image and career tools that run entirely in your browser. No uploads, no sign-up, no limits.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-ok-soft px-3 py-1.5 text-xs font-medium text-ok-ink">
            <ShieldCheck size={14} /> Your files never leave your device
          </p>
        </div>
        {GROUPS.map((g) => (
          <Column
            key={g.key}
            title={g.label}
            links={TOOLS.filter((t) => t.group === g.key).map((t) => ({ to: t.path, label: t.name }))}
          />
        ))}
        <Column title="Company" links={COMPANY} />
      </div>
      <div className="border-t border-line">
        <div className="container-site py-6">
          <h3 className="mb-3 font-sans text-sm font-semibold text-ink">Popular conversions</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {VARIANTS.map((v) => (
              <li key={v.key}>
                <Link to={v.path} className="text-sm text-ink-3 transition-colors hover:text-brand">{v.nav}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-3 sm:flex-row">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.domain}</p>
        </div>
      </div>
    </footer>
  );
}
