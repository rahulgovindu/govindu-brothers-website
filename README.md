# Govindu Brothers Enterprises — Full-Stack Platform for a Real Export Business

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&labelColor=20232a)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white&labelColor=20232a)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&labelColor=20232a)
![PHP 8](https://img.shields.io/badge/PHP-8-777BB4?logo=php&logoColor=white&labelColor=20232a)
![i18n](https://img.shields.io/badge/i18n-EN%20·%20AR%20·%20FR-2ea44f?labelColor=20232a)

**Live: [govindubrothers.com](https://govindubrothers.com)** — the production platform of an operating Indian agri-export company shipping rice, chillies, spices and fresh produce to the Gulf, Sri Lanka and West Africa. First refrigerated container delivered to Dubai, 2026.

Designed, engineered, tested and deployed **end-to-end by one developer** — [Rahul Govindu](#about-the-developer), who also happens to own the business, which means every technical decision here was accountable to real revenue, real trade buyers, and real compliance regimes. Built with an AI-accelerated workflow that compressed a full replatforming into days without compromising engineering discipline.

---

## At a Glance

| | |
|---|---|
| **Scope** | Full-stack: React SPA → prerendered static frontend + PHP backend, deployed as one artifact |
| **Pages shipped** | 26 prerendered routes · 8 long-form content pieces · 3 languages (English, Arabic RTL, French) |
| **SEO layer** | Generated sitemap, hreflang clusters, 5 schema.org types (Organization, Product, FAQPage, BreadcrumbList, BlogPosting), HS-code-targeted landing pages |
| **Performance** | 42% media payload reduction (19.4MB → 11.2MB), route-level code splitting, LCP preloading, immutable asset caching |
| **Backend** | Zero-infrastructure PHP: validated + rate-limited + honeypot-protected form endpoints with dual delivery (append-only log + email), sub-300ms verified response |
| **Quality gates** | Prebuild data validator (fails the build on bad content), ESLint, Puppeteer end-to-end tests of real UI → real backend |
| **Compliance** | GDPR consent-gated analytics, WCAG-conscious UI, security headers, two-layer protection of stored PII |

## The Challenge

The business had a functional but fragile web presence: an unversioned source folder, no working lint, SEO-critical bugs (mismatched business data in structured markup, broken social-share images, content pages invisible to crawlers), 19MB of unoptimized images, an unreviewed contact backend living only on the host, and no tests of any kind. Meanwhile the business itself was expanding into markets — Saudi Arabia, the UAE, francophone West Africa, Sri Lanka — that the site didn't speak to, in languages it didn't speak.

## The Solution

A staged replatforming, each stage shipped and verified before the next:

1. **Stabilize** — version control, working toolchain, a scored technical audit driving a prioritized fix list.
2. **Fix what costs money** — NAP consistency in structured data, social-share images, crawlability of all content, image pipeline, accessibility, consent management.
3. **Architect for the market** — the owner's actual trade data (export values by country and HS code) drove the information architecture: dedicated landing pages per product line with specification tables and compliance sections, a market-compliance hub (FDA/FSVP, UK-EU MRLs, SFDA/Halal, West African PSI), and Arabic/French pages targeted at the highest-value corridors with correct hreflang clustering.
4. **Content as evidence** — first-person trade journalism (Gulfood Dubai, Pettah Market Colombo, the first container shipment) with the owner's own photographs, processed through a purpose-built HEIC→WebP pipeline. E-E-A-T content competitors cannot fake.
5. **Own the backend** — replaced the host's opaque mail script with versioned, hardened PHP endpoints that deploy atomically with the frontend.

### Architecture

```
React 19 SPA (Vite, code-split routes)
        │  build
        ▼
Puppeteer prerender ── every route → static HTML (26 pages)
        │                    ▲
        ├─ routes.js ────────┘   single source of truth:
        ├─ blogPosts.js          router + sitemap + prerenderer
        ├─ validate-data.js      (build fails on drift or bad content)
        ▼
   dist/  =  static site + .htaccess + PHP endpoints
        │  one upload
        ▼
Apache shared hosting ── contact & newsletter endpoints
                          → append-only JSONL (web-blocked) + email
```

## Engineering Highlights

**Frontend & SEO**
- SPA developer experience with static-site crawlability: a custom, cross-platform Puppeteer prerender walks every route — including dynamic blog routes — at build time.
- Single-source-of-truth route registry feeding the router, generated `sitemap.xml` (real `lastmod` dates) and prerenderer; adding a blog post automatically wires its route, sitemap entry and static page.
- Internationalization done for buyers, not for show: full RTL Arabic pages for Gulf trade, French for West African importers, reciprocal `hreflang` alternates, per-page `<html lang/dir>`.
- Product schema carries HS codes as structured properties — matching how trade buyers actually search.

**Backend**
- Form endpoints with defense in depth: strict JSON validation, header-injection stripping, honeypot (bots receive fake success), per-IP file-based rate limiting, and graceful degradation without optional PHP extensions.
- **Response-first mail architecture**: the user's confirmation is flushed before the MTA is invoked, so a slow mail server can never stall the UX — a failure mode discovered and eliminated during testing, not in production.
- Dual delivery: every lead is appended to a web-inaccessible JSONL log (blocked at two `.htaccess` layers) *and* emailed — no lead lost even if mail fails.

**Quality engineering**
- A prebuild validator that refuses to ship bad data: content field/date/ID checks, internal links verified against real routes, route-registry ↔ router drift detection. Negative-tested.
- End-to-end verification with Puppeteer driving the real UI against the real PHP backend — including Radix UI dropdown interaction, honeypot behavior, rate-limit responses and on-disk persistence. UI-visible regressions (scroll restoration, consent-banner overlap) were caught and fixed by automated browser checks, not luck.
- Performance work measured, not asserted: 19.4MB → 11.2MB media, immutable hashed assets, LCP `fetchpriority` preloading, comprehensive lazy loading.

## AI-Accelerated Delivery

This project was delivered with **Claude Code as an engineering pair** — the workflow I offer clients: AI handles breadth (scaffolding, refactors, test harnesses, migration sweeps) while human judgment owns architecture, domain modeling, verification standards and taste. Every AI-generated change was browser-verified or E2E-tested before commit; the commit history documents the discipline. The result: a scope that traditionally bills as a multi-week, multi-person engagement — audit, replatform, i18n, content system, backend, deployment — shipped by one person in days, at production quality.

The same workflow powers client deliveries at **[Rose Media House](https://www.rosemediahouse.in)** — 30+ AI builds shipped for clients in India and abroad.

## About the Developer

**Rahul Govindu** — Independent Full-Stack Web Developer & AI Builder.

Unusual profile, honestly earned: I run the export company this platform serves, I built the platform, and I write the trade content on it. Six years of studying agricultural trade and international relations became the domain expertise; full-stack and AI engineering became the delivery capability. I ship web platforms, AI-assisted tools, and growth infrastructure for businesses that need one accountable person who understands both the code and the commerce.

- 🌐 Founder story: [thewayforward.in](https://www.thewayforward.in/)
- 💼 Client work: [rosemediahouse.in](https://www.rosemediahouse.in)
- 📧 **contact@rahulgovindu.com**

*Available for freelance and contract engagements — US time-zone overlap, English-fluent, async-first.*

---

## Developer Guide

### Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run lint       # ESLint
npm run validate   # data validation only
npm run build      # validate + vite build + sitemap + prerender into dist/
npm run preview    # serve the built dist/ locally
```

### Project Layout

- `src/components/` — page components (one per route) and shared UI (Header, Footer, SEO, ConsentBanner, ComplianceSection, NewsletterForm, …)
- `src/data/blogPosts.js` — blog content. First entry = featured post on `/blog`. Adding a post automatically adds its route, sitemap entry, and prerendered page.
- `src/routes.js` — single source of truth for routes. Add new pages here *and* in `App.jsx` (the validator enforces both).
- `src/utils/schemas.js` — schema.org Organization data. Keep phone/address in sync with Contact.jsx and Footer.jsx (NAP consistency).
- `scripts/validate-data.js` — prebuild guardrail (`npm run validate`)
- `scripts/generate-sitemap.js` — writes `dist/sitemap.xml` from routes + blog posts
- `scripts/prerender.js` — Puppeteer prerendering of all routes
- `scripts/optimize-images.js` — in-place image recompression (run after adding images)
- `scripts/convert-heic.js` — iPhone HEIC → web WebP: `node scripts/convert-heic.js "<folder>" <prefix>`
- `public/.htaccess` — Apache config deployed with the site (redirects, caching, security headers; CSP included but commented until tested live)
- `public/contact_form_handler.php`, `public/newsletter_handler.php` — backend endpoints (ship inside `dist/`)

### Deployment (Hostinger / any Apache host)

Build, then upload the contents of `dist/` — including the hidden `.htaccess` — to the document root:

```bash
npm run build
tar -a -c -f deploy.zip -C dist .
```

Extract `deploy.zip` in `public_html`. **Never delete the server's `data/` directory** — it holds enquiry and subscriber records (`enquiries.jsonl`, `subscribers.jsonl`), web-blocked but preserved across deploys.

**Host requirements:** PHP ≥ 8.0 with working `mail()`; the `FROM_EMAIL` mailbox (noreply@) should exist on the domain for deliverability.

### Business Data Checklist

Phone, addresses, and emails appear in: `src/utils/schemas.js`, `src/components/Contact.jsx`, `src/components/Footer.jsx`, `src/components/WhatsAppButton.jsx`. Update all of them together.
