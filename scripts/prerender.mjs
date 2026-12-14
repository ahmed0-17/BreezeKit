import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const serverDir = join(root, 'dist-server');

const cfg = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const env = loadEnv('production', root, 'VITE_');
const siteUrl = String(process.env.VITE_SITE_URL || env.VITE_SITE_URL || cfg.url).replace(/\/$/, '');

const template = readFileSync(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--app-head-->')) {
  throw new Error('dist/index.html is missing the prerender placeholders');
}

const { render, ROUTES } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);

const HOISTED = /^(<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>)/;

function splitHead(html) {
  let head = '';
  let rest = html;
  let m = HOISTED.exec(rest);
  while (m) {
    head += m[0];
    rest = rest.slice(m[0].length);
    m = HOISTED.exec(rest);
  }
  return { head, rest };
}

function page(html, path) {
  const { head, rest } = splitHead(html);
  return template
    .replace('<div id="root">', `<div id="root" data-prerender="${path}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', rest);
}

function outFile(path) {
  return path === '/' ? join(dist, 'index.html') : join(dist, path.replace(/^\//, ''), 'index.html');
}

let count = 0;
for (const route of ROUTES) {
  const html = page(await render(route.path), route.path);
  if (!/<title>[^<]+<\/title>/.test(html)) throw new Error(`No <title> rendered for ${route.path}`);
  const file = outFile(route.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  count += 1;
}

writeFileSync(join(dist, '404.html'), page(await render('/page-not-found'), '/404'));

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) =>
    `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
).join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

writeFileSync(
  join(dist, 'manifest.webmanifest'),
  JSON.stringify(
    {
      name: `${cfg.name} — ${cfg.tagline}`,
      short_name: cfg.name,
      description: cfg.tagline,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#F8FAFC',
      theme_color: cfg.themeColor,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2
  )
);

rmSync(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${count} pages + 404.html, sitemap.xml, robots.txt, manifest (${siteUrl})`);
