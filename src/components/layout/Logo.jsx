import { Link } from 'react-router-dom';
import { SITE } from '../../config/site';

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#2563EB" />
      <rect x="7" y="7" width="8" height="8" rx="2.2" fill="#fff" />
      <rect x="17" y="7" width="8" height="8" rx="2.2" fill="#fff" />
      <rect x="7" y="17" width="8" height="8" rx="2.2" fill="#fff" />
      <rect x="17" y="17" width="8" height="8" rx="2.2" fill="#93C5FD" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <LogoMark />
      <span className="font-display text-lg font-extrabold tracking-tight text-ink">{SITE.name}</span>
    </Link>
  );
}
