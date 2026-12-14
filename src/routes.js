import { VARIANTS } from './data/variants';
import { ARTICLES } from './data/articles';

export const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/background-remover', priority: '0.9', changefreq: 'monthly' },
  { path: '/compress-image', priority: '0.9', changefreq: 'monthly' },
  { path: '/resize-image', priority: '0.8', changefreq: 'monthly' },
  { path: '/convert-image', priority: '0.8', changefreq: 'monthly' },
  { path: '/image-to-pdf', priority: '0.8', changefreq: 'monthly' },
  { path: '/cv-reviewer', priority: '0.9', changefreq: 'monthly' },
  { path: '/linkedin-profile-reviewer', priority: '0.9', changefreq: 'monthly' },
  ...VARIANTS.map((v) => ({ path: v.path, priority: '0.7', changefreq: 'monthly' })),
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  ...ARTICLES.map((a) => ({ path: `/blog/${a.slug}`, priority: '0.7', changefreq: 'monthly' })),
  { path: '/about', priority: '0.4', changefreq: 'yearly' },
  { path: '/contact', priority: '0.4', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' },
];
