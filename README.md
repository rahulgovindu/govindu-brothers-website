# Govindu Brothers Enterprises — Production Export Business Website

**Live at [govindubrothers.com](https://govindubrothers.com)** · The digital storefront of a real, operating Indian agri-export company — shipping basmati and parboiled rice, red chillies, spices and fresh produce to the Gulf, Sri Lanka, and beyond. First reefer container delivered to Dubai, 2026.

Designed, engineered and shipped end-to-end by **[Rahul Govindu](https://www.thewayforward.in/)** — founder of the business *and* the developer of its platform — using an AI-assisted development workflow (Claude Code) that took the site from a code review to a production-ready, multilingual, SEO-architected platform in a matter of days. This repository is both a working business asset and a demonstration of that build capability.

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 19, Tailwind CSS 4, shadcn/ui (Radix primitives), lucide-react |
| Routing | React Router 7 with route-level code splitting (`React.lazy`) |
| Build | Vite 6 |
| SEO rendering | Custom Puppeteer prerender pipeline — every route ships as static HTML |
| Meta management | react-helmet-async (per-page titles, OG/Twitter cards, hreflang, JSON-LD) |
| Imaging | sharp + heic-convert — iPhone HEIC → optimized WebP pipeline |
| Quality gates | ESLint 9 (flat config) + custom prebuild data validator |
| Hosting | Static Apache hosting (`.htaccess`: redirects, caching, security headers) |

## Engineering Highlights

- **SPA that ships as a static site.** A custom, cross-platform prerender script boots `vite preview`, walks every route with Puppeteer (including dynamic `/blog/:id` pages) and writes 26 static HTML pages — full SEO crawlability with zero server runtime.
- **Single source of truth for routes.** `src/routes.js` + `src/data/blogPosts.js` drive the router, the generated `sitemap.xml` (with real `lastmod` dates) and the prerenderer. Adding a blog post automatically adds its route, sitemap entry and static page.
- **A build that refuses to ship bad data.** `scripts/validate-data.js` runs first in every build: blog-post field/ID/date validation, internal-link checking against real routes, sitemap metadata rules, and routes ↔ router drift detection.
- **Internationalization with intent.** English, **Arabic (full RTL)** and **French** landing pages targeted at real trade corridors (GCC, francophone West Africa), wired with reciprocal `hreflang` alternates and per-page `<html lang/dir>`.
- **Structured data throughout.** Organization, Product (with HS codes as `additionalProperty`), FAQPage, BreadcrumbList and BlogPosting JSON-LD on their respective pages.
- **Performance engineering.** Content-hashed immutable assets, LCP image preloading with `fetchpriority`, comprehensive lazy loading, and an in-place image optimizer that cut the asset payload from 19.4MB to 11.2MB.
- **Privacy by design.** Google Analytics loads only after explicit consent (GDPR-ready for EU/UK buyers); analytics is absent from the prerendered HTML entirely.
- **Accessibility.** Skip links, `aria-expanded`/`aria-live` wiring, carousel pause control with `prefers-reduced-motion` support, error boundary with a human recovery path.

## Skills This Project Demonstrates

Frontend architecture · SEO engineering (technical + content) · schema.org structured data · i18n/RTL · web performance · accessibility (WCAG) · privacy compliance · build tooling & DX · image processing pipelines · Apache deployment · B2B content strategy grounded in real trade data · **AI-assisted development at production quality** — the workflow that also delivers client projects at [Rose Media House](https://www.rosemediahouse.in).

---

## Working on the Site

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run lint       # ESLint
npm run validate   # data validation only
npm run build      # validate + vite build + sitemap + prerender into dist/
npm run preview    # serve the built dist/ locally
```

## Project Layout

- `src/components/` — page components (one per route) and shared UI (Header, Footer, SEO, ConsentBanner, ComplianceSection, …)
- `src/data/blogPosts.js` — blog content. First entry = featured post on `/blog`. Adding a post automatically adds its route, sitemap entry, and prerendered page.
- `src/routes.js` — **single source of truth for routes.** Consumed by the sitemap generator and the prerenderer. Add new pages here *and* in `App.jsx` (the validator enforces both).
- `src/utils/schemas.js` — schema.org Organization data. Keep phone/address in sync with Contact.jsx and Footer.jsx (NAP consistency).
- `scripts/validate-data.js` — prebuild guardrail (`npm run validate`)
- `scripts/generate-sitemap.js` — writes `dist/sitemap.xml` from routes + blog posts
- `scripts/prerender.js` — Puppeteer prerendering of all routes
- `scripts/optimize-images.js` — in-place image recompression (run after adding images)
- `scripts/convert-heic.js` — iPhone HEIC → web WebP: `node scripts/convert-heic.js "<folder>" <prefix>`
- `public/.htaccess` — Apache config deployed with the site (redirects, caching, security headers; CSP included but commented until tested live)

## Backend (PHP, in-repo)

Two handlers live in `public/` so they ship inside `dist/` and deploy atomically with the site — no separate infrastructure:

- **`contact_form_handler.php`** — enquiry form endpoint. JSON validation with per-field errors, honeypot (silent success for bots), per-IP rate limiting (5/hour, file-based), header-injection stripping, and dual delivery: every enquiry is appended to a web-inaccessible `data/enquiries.jsonl` (source of truth) *and* emailed to the business. The response is flushed to the user before the mail call, so a slow MTA can never stall the UX.
- **`newsletter_handler.php`** — signup endpoint with the same protections plus subscriber dedupe, persisting to `data/subscribers.jsonl`.

Both degrade gracefully without the `mbstring` extension, skip `mail()` under PHP's CLI dev server for deterministic local testing, and were verified end-to-end (React UI → PHP → log) with Puppeteer against `php -S`.

**Host requirements:** PHP ≥ 8.0 with working `mail()`; `FROM_EMAIL` (noreply@govindubrothers.com) should exist as a domain mailbox for deliverability. Enquiry backups live in `data/enquiries.jsonl` on the server (blocked from web access at two `.htaccess` layers).

## Deployment

The site + backend deploy together: upload the contents of `dist/` (including the hidden `.htaccess`) to the web host's document root.

## Analytics & Consent

Google Analytics (G-86MXC8BPTT) loads only after the visitor accepts the cookie banner (`src/components/ConsentBanner.jsx`); consent is stored in `localStorage` under `gb-consent`.

## Business Data Checklist

Phone, addresses, and emails appear in: `src/utils/schemas.js`, `src/components/Contact.jsx`, `src/components/Footer.jsx`, `src/components/WhatsAppButton.jsx`. Update all of them together.
