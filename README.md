# Nocos Consulting — Website

Marketing website for **Nocos Consulting**, a tech consultancy in **Monmouth County, NJ**
offering website development, app development, SEO, and AI search ranking (AEO) services.

Built as a fast, dependency-free **static site** (HTML + CSS + vanilla JS) so it loads
instantly, ranks well, and can be hosted anywhere.

## Structure

```
.
├── index.html            # Main page (hero, services, process, about, FAQ, contact)
├── services/             # Service landing pages
│   ├── website-development/
│   ├── app-development/
│   ├── seo/
│   └── ai-search-rankings/
├── locations/            # Monmouth County location pages
│   ├── eatontown/  freehold/  manalapan/
│   └── marlboro/  middletown/  old-bridge/
├── thank-you.html        # Contact form success page
├── 404.html              # Custom not-found page
├── netlify.toml          # Netlify config: publish root, 404 redirect, caching, security headers
├── robots.txt            # Crawl rules (search + AI crawlers allowed)
├── sitemap.xml           # Sitemap for search engines
├── site.webmanifest      # PWA/app metadata
├── favicon.svg           # Vector favicon
├── favicon-32.png        # PNG favicon fallback
└── assets/
    ├── css/styles.css     # All styles (modern navy + accent theme)
    ├── js/main.js         # Nav toggle, scroll reveal, portfolio overlays, footer year
    └── img/
        ├── og-image.png       # 1200×630 social share image
        ├── og-image.svg       # Editable source for the OG image
        ├── jtt-icon.png       # Portfolio app icon
        └── apple-touch-icon.png
```

## SEO features included

- Dedicated service and location pages targeting local search
- Descriptive `<title>`, meta description, keywords, canonical URL
- Open Graph + Twitter Card tags (with a real 1200×630 image)
- Geo meta tags for Monmouth County, NJ
- JSON-LD structured data: `ProfessionalService` (local business), `WebSite`, and `FAQPage`
- `robots.txt` explicitly allowing AI crawlers (GPTBot, PerplexityBot, Google-Extended, etc.) for AEO
- `sitemap.xml`, semantic HTML, accessible landmarks, and a skip link

## Local preview

Any static server works, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying

The site deploys to **Netlify** from `netlify.toml`: no build step, published from the repo
root, with a custom 404 redirect, long-lived caching for `/assets/*`, and site-wide security
headers (HSTS, CSP, `X-Frame-Options`, etc.).

Because it's fully static it also runs on GitHub Pages, Vercel, or Cloudflare Pages — but only
Netlify provides the form handling and headers configured here.

### Contact form

The contact form uses **Netlify Forms** (`data-netlify="true"`, honeypot field) and redirects
to `/thank-you.html` on success. Submissions appear under Forms in the Netlify dashboard.
It only works on a Netlify deploy — locally the form will not submit.

### Note on the CSP

`netlify.toml` sets `script-src 'self'` and `img-src 'self'`. Adding third-party scripts or
remote images (analytics, embeds, hosted fonts beyond Google Fonts CSS) requires updating
that header or they'll be blocked.

## Ongoing maintenance

1. **Domain.** All absolute URLs assume `https://nocosconsulting.com/`. If the domain
   changes, find-and-replace it in `index.html`, the `services/` and `locations/` pages,
   `robots.txt`, and `sitemap.xml`.
2. **New pages.** Add any new service or location page to `sitemap.xml`.
3. **Cache busting.** Static asset links carry a `?v=N` query string — bump it when
   changing `styles.css` or `main.js`.
4. **Google Business Profile & Search Console.** Keep the profile current and re-submit
   `sitemap.xml` after adding pages.

## Contact

- Email: Ross@nocosconsulting.com
- Phone: 848-280-3908
- Area served: Monmouth County, New Jersey
