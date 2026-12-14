# BreezeKit

Free, private, browser-based tools: AI background remover, image compressor, resizer, converter, image to PDF, CV reviewer and LinkedIn profile reviewer.

Stack: Vite, React 19, Tailwind CSS 4, React Router, prerendered static HTML for SEO.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve the build at http://localhost:4173
```

Requires Node 20 or newer.

## Configure

Edit `site.config.json` (name, domain, url, email), or set `VITE_SITE_URL` (see `.env.example`).

## Docs

- `DEPLOY.md`: Cloudflare Pages, Vercel, Netlify, Docker, GitHub Actions
- `SEO.md`: what is built in and the launch checklist

## Notes

- Images, CVs and profile text are processed in the browser and never uploaded.
- The CV and LinkedIn reviewers are rule-based ATS-style checks, not AI. Role keyword lists live in `src/data/roles.js`, scoring in `src/lib/analysis/`.
- The background-removal model is copied from npm into `public/vendor/` automatically by `scripts/copy-assets.mjs` (gitignored).
