# Nocos Consulting — Website

Marketing website for **Nocos Consulting**, a tech consultancy in **Monmouth County, NJ**
offering website development, app development, SEO, and AI search ranking (AEO) services.

Built as a fast, dependency-free **static site** (HTML + CSS + vanilla JS) so it loads
instantly, ranks well, and can be hosted anywhere.

## Structure

```
.
├── index.html            # Single-page site (hero, services, process, about, FAQ, contact)
├── 404.html              # Custom not-found page
├── robots.txt            # Crawl rules (search + AI crawlers allowed)
├── sitemap.xml           # Sitemap for search engines
├── site.webmanifest      # PWA/app metadata
├── favicon.svg           # Vector favicon
├── favicon-32.png        # PNG favicon fallback
└── assets/
    ├── css/styles.css     # All styles (modern navy + accent theme)
    ├── js/main.js         # Nav toggle, scroll reveal, footer year
    └── img/
        ├── og-image.png       # 1200×630 social share image
        ├── og-image.svg       # Editable source for the OG image
        └── apple-touch-icon.png
```

## SEO features included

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

Because it's fully static, you can deploy to GitHub Pages, Netlify, Vercel, Cloudflare
Pages, or any host — just serve the folder root.

**GitHub Pages:** enable Pages for this repo (Settings → Pages) and point it at this branch.
For the custom domain `nocosconsulting.com`, add a `CNAME` file containing `nocosconsulting.com`
and configure DNS with your registrar.

## Before going live — update these

1. **Domain.** All absolute URLs assume `https://nocosconsulting.com/`. If the domain
   changes, find-and-replace it in `index.html`, `robots.txt`, and `sitemap.xml`.
2. **Contact form.** The form posts to a placeholder Formspree endpoint
   (`action="https://formspree.io/f/your-form-id"`). Create a free form endpoint
   (Formspree, Netlify Forms, etc.) and replace it — or the form won't send. Email and
   phone links already work.
3. **Social profiles.** Add real profile URLs to the empty `sameAs` array in the
   `ProfessionalService` JSON-LD to strengthen local SEO.
4. **Google Business Profile & Search Console.** Verify the site in Google Search
   Console and submit `sitemap.xml`.

## Contact

- Email: Ross@nocosconsulting.com
- Phone: 848-280-3908
- Area served: Monmouth County, New Jersey
