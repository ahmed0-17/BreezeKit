# SEO guide for BreezeKit

No one can guarantee a #1 ranking. This project does the technical SEO correctly; ranking then depends on content, links and time.

## Already built in

- Prerendered HTML for every page (Google reads content without running JS)
- Unique title, description, canonical, Open Graph and Twitter tags per page
- JSON-LD: Organization, WebSite, WebApplication, FAQPage, HowTo, BreadcrumbList
- Keyword URLs: `/background-remover`, `/compress-image`, `/resize-image`, `/convert-image`, `/image-to-pdf`, `/cv-reviewer`, `/linkedin-profile-reviewer`
- Unique on-page content per tool: H1, how-to steps, features, article, FAQ
- `sitemap.xml` and `robots.txt` generated on every build
- Fast load: self-hosted fonts, code splitting, long-lived caching, no third-party requests
- Mobile friendly, accessible, 404 page with noindex

## Launch checklist (do this after deploying)

1. Set the real domain in `site.config.json` or `VITE_SITE_URL`, rebuild, redeploy.
2. Add the site in Google Search Console (Domain property) and submit `https://yourdomain.com/sitemap.xml`.
3. Add the site in Bing Webmaster Tools (can import from Search Console).
4. In Search Console, use URL Inspection > Request indexing for the home page and each tool page.
5. Create a real contact email matching `site.config.json`.
6. Check Core Web Vitals in PageSpeed Insights.

## Growing rankings

- Get backlinks: Product Hunt, Reddit (r/SideProject, r/resumes), Hacker News Show HN, LinkedIn posts, dev.to, Medium, directories like AlternativeTo and There's An AI For That.
- Add more guides (e.g. "How to write a CV for a software engineer in Pakistan", "Best image size for LinkedIn banner") linking to the tools.
- Keep one tool per URL and target one main keyword each.
- Add real usage analytics (Plausible or Cloudflare Web Analytics) and watch Search Console queries; improve titles for queries you already show for.
- Update content regularly.

## Target keywords

- background remover: remove background from image, free background remover, transparent background maker
- compress image: compress image online, reduce image size, compress JPG/PNG
- resize image: resize image online, change image size in pixels
- convert image: JPG to PNG, PNG to WebP converter
- image to pdf: JPG to PDF, combine images into PDF
- cv reviewer: CV checker, resume checker, ATS resume score
- linkedin reviewer: LinkedIn profile review, LinkedIn headline generator
