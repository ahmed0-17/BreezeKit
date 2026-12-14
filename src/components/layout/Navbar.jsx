import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo';
import { GROUPS, TOOLS } from '../../config/site';
import { useTheme } from '../../context/ThemeContext';

function NavMenu({ label, items, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 text-sm font-semibold transition-colors ${
          active || open ? 'bg-brand-soft text-brand' : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
        }`}
      >
        {label}
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="card absolute left-0 top-12 z-50 w-80 p-2 shadow-2xl">
          {items.map((t) => (
            <Link
              key={t.key}
              to={t.path}
              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface-2"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <t.icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{t.name}</span>
                <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-ink-3">{t.short}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const mobileLink = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
    isActive ? 'bg-brand-soft text-brand' : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
  }`;

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-lg">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Tools">
          {GROUPS.map((g) => {
            const items = TOOLS.filter((t) => t.group === g.key);
            return <NavMenu key={g.key} label={g.label} items={items} active={items.some((t) => t.path === pathname)} />;
          })}
          <NavLink to="/blog" className={({ isActive }) => `flex h-10 items-center rounded-xl px-3.5 text-sm font-semibold transition-colors ${isActive ? 'bg-brand-soft text-brand' : 'text-ink-2 hover:bg-surface-2 hover:text-ink'}`}>
            Blog
          </NavLink>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-site max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line py-3 md:hidden" aria-label="Mobile tools">
          {GROUPS.map((g) => (
            <div key={g.key} className="mb-2">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-ink-4">{g.label}</p>
              {TOOLS.filter((t) => t.group === g.key).map((t) => (
                <NavLink key={t.key} to={t.path} className={mobileLink}>
                  <t.icon size={18} />
                  {t.name}
                </NavLink>
              ))}
            </div>
          ))}
          <NavLink to="/blog" className={mobileLink}>
            Blog &amp; guides
          </NavLink>
        </nav>
      )}
    </header>
  );
}
