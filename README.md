# Govindu Brothers Enterprises — Website

Marketing/lead-generation website for Govindu Brothers Enterprises (Indian agricultural exports), served at https://govindubrothers.com.

## Stack

- React 19 + Vite 6 (SPA with route-level code splitting)
- Tailwind CSS 4 + shadcn/ui (only the components actually used are kept in `src/components/ui/`)
- React Router 7
- react-helmet-async for per-page meta tags
- Puppeteer-based prerendering (`scripts/prerender.js`) so every route ships static HTML for SEO

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run lint       # ESLint
npm run build      # vite build + sitemap generation + prerender into dist/
npm run preview    # serve the built dist/ locally
```

## Project layout

- `src/components/` — page components (one per route) and shared UI (Header, Footer, SEO, ConsentBanner, …)
- `src/data/blogPosts.js` — blog content (id, title, dates, HTML body). Adding a post here automatically adds its route, sitemap entry, and prerendered page.
- `src/routes.js` — **single source of truth for routes.** Consumed by App.jsx, the sitemap generator, and the prerenderer. Add new pages here.
- `src/utils/schemas.js` — schema.org Organization data. Keep the phone/address here in sync with Contact.jsx and Footer.jsx (NAP consistency matters for SEO).
- `scripts/validate-data.js` — runs first in every build; fails the build on invalid blog/route data or routes.js ↔ App.jsx drift (`npm run validate` to run standalone)
- `public/.htaccess` — Apache config deployed with the site: HTTPS/non-www redirects, caching, security headers. The CSP header inside is commented out — test on the live site before enabling it.
- `scripts/generate-sitemap.js` — writes `dist/sitemap.xml` from routes + blog posts (runs during build)
- `scripts/prerender.js` — starts `vite preview`, renders every route with Puppeteer, saves static HTML into `dist/`
- `scripts/optimize-images.js` — one-off/maintenance script; recompresses oversized images in `src/assets/` and `public/` in place (run after adding new images)

## Deployment

The site is static: upload the contents of `dist/` to the web host's document root.

**Backend dependency:** the contact form POSTs to `/contact_form_handler.php`, which lives **on the hosting server, not in this repo**. If you migrate hosts, that file must be migrated too (and should be reviewed for validation/rate limiting).

Hosting must serve `dist/404.html` for unknown paths and serve each route's `index.html` (standard static hosting works because routes are prerendered as directories).

## Analytics & consent

Google Analytics (G-86MXC8BPTT) loads **only after the visitor accepts** the cookie banner (`src/components/ConsentBanner.jsx`); consent is stored in `localStorage` under `gb-consent`.

## Business data checklist (when details change)

Phone, addresses, and emails appear in: `src/utils/schemas.js`, `src/components/Contact.jsx`, `src/components/Footer.jsx`, `src/components/WhatsAppButton.jsx`. Update all of them together.
