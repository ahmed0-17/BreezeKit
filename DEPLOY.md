# Deploy BreezeKit

Build output is a static site in `dist/` (prerendered HTML for every page). No server needed.

```bash
npm install
npm run build
npm run preview   # test locally at http://localhost:4173
```

Before deploying set your real domain:

- Edit `site.config.json` (`name`, `domain`, `url`, `email`)
- Or set the env var `VITE_SITE_URL=https://yourdomain.com` in your host (overrides the file)

The build creates `sitemap.xml`, `robots.txt`, per-page canonical URLs and social tags from that URL.

## Cloudflare Pages (recommended, free, fastest)

Dashboard: Workers & Pages > Create > Connect to Git.

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION=22`, `VITE_SITE_URL=https://yourdomain.com`

CLI alternative: `npm run build && npx wrangler pages deploy dist --project-name breezekit`

GitHub Actions: `.github/workflows/deploy.yml` deploys on every push to `main`. Add these in the repo settings:

- Secrets: `CLOUDFLARE_API_TOKEN` (Pages edit permission), `CLOUDFLARE_ACCOUNT_ID`
- Variables: `CLOUDFLARE_PROJECT_NAME`, `VITE_SITE_URL`

## Vercel

Import the repo. Framework preset: Other. Build `npm run build`, output `dist`. Add `VITE_SITE_URL`. `vercel.json` is included.

## Netlify

Import the repo. `netlify.toml` is included. Add `VITE_SITE_URL`.

## Docker / VPS

```bash
docker build --build-arg VITE_SITE_URL=https://yourdomain.com -t breezekit .
docker run -d -p 80:80 --restart unless-stopped breezekit
```

Put it behind HTTPS (Caddy, Traefik or Cloudflare proxy).

## Custom domain

Add the domain in your host, enable HTTPS, then redirect `www` to the non-www (or the reverse) so only one version exists.

## Notes

- The AI model for the background remover (about 65 MB) is generated into `public/vendor/` by `npm run build` / `npm run dev` from npm packages. It is self-hosted, so no third-party request is made.
- Every file is under 25 MB (Cloudflare Pages limit).
- Do not add a strict Content-Security-Policy without allowing `wasm-unsafe-eval` and `blob:` workers, or the background remover will break.

## Cloudflare (Workers Static Assets)

`wrangler.jsonc` is included. In Cloudflare use Build command `npm run build` and Deploy command `npx wrangler deploy`. Set `NODE_VERSION=20`.
