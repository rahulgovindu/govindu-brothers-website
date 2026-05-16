# Govindu Brothers Enterprises — CRO & SEO Audit (v2)

**Site reviewed:** https://www.govindubrothers.com
**Date:** 2026-05-16
**Reviewer role:** Conversion Rate Optimisation (CRO) lead + acting CTO
**Stack:** React 19 + Vite 6 + Tailwind 4, prerendered static pages, PHP/MySQL contact backend (Hostinger)

---

## 1. Executive summary

The site is well built for a small export business: clean React/Vite codebase,
prerendered pages for crawlers, a working contact form, a product catalogue, blog,
and trust pages (Certifications, Career). It is **not broken** — but it is leaving
both **search visibility** and **enquiries** on the table.

The five issues that cost the most money right now:

1. **Inconsistent NAP (Name/Address/Phone).** `src/utils/schemas.js` declares a
   *different* address (Puttapaka, Nalgonda – 508253) and a *different* phone
   (+91-9963673739) than the live site and Contact page (Warangal – 506002,
   +91 93461 56892). Search engines treat conflicting business data as a trust
   signal failure — it suppresses local/Map rankings and rich results.
2. **www vs non-www mismatch.** The site is served on `www.govindubrothers.com`,
   but `robots.txt`, the sitemap and every canonical tag point to the non-www
   `govindubrothers.com`. This splits ranking signals and risks duplicate-content
   dilution.
3. **Broken social/OG image.** `SEO.jsx` defaults `og:image` to `/logo.png`, which
   does not exist in `public/`. Every share on WhatsApp / LinkedIn / Facebook
   renders with no image — a big click-through loss for a B2B audience that
   shares links in chats.
4. **Weak conversion path.** The hero CTA is "Explore Products". There is no
   primary "Get a Quote / Request Pricing" action above the fold, and product
   cards have no per-product enquiry button. A B2B importer who lands on a chilli
   page has no one-click way to ask for a quote on *that* product.
5. **Thin, generic metadata + no RSS.** Titles/descriptions are serviceable but
   not keyword-targeted to how buyers actually search ("red chilli exporter
   India", "Teja S17 chilli supplier", "Alphonso mango exporter"). There is no
   RSS feed, so the blog cannot be syndicated or picked up by aggregators.

Everything above is fixed or scaffolded in this v2 branch. See sections 5–7.

---

## 2. CRO review (30-year lens)

### 2.1 What works
- Clear value proposition: *"Empowering Farmers | Enabling Global Trade."*
- WhatsApp floating button — correct channel for cross-border B2B.
- Trust block (APEDA, FSSAI, IEC, GST, MSME) — strong, keep it prominent.
- Product specs are detailed and credible (grades, SHU, curcumin %, packaging).

### 2.2 What costs conversions
| # | Issue | Impact | Fix in v2 |
|---|-------|--------|-----------|
| 1 | No primary "Request a Quote" CTA above the fold | Buyers must hunt for the contact form | Recommended in §6; quote CTA pattern added to product cards |
| 2 | Product cards have no enquiry action | Friction between interest and lead | `EnquireButton` deep-links to `/contact?product=…#enquiry` and prefills the form |
| 3 | Contact form is long (6 required fields) with no inline validation | Drop-off, especially on mobile | Form prefill + clearer states; recommend marking phone optional |
| 4 | No spam protection on the form | Junk leads erode trust in the channel | Honeypot + time-trap + rate limit added server-side |
| 5 | No social proof (buyer logos, countries served, volumes shipped, testimonials) | B2B buyers de-risk with proof | Recommended in §6 |
| 6 | "Red Chilli New" nav label | Looks unfinished | Rename to "Red Chilli" |
| 7 | Phone number not click-to-call everywhere | Mobile friction | Use `tel:` consistently |

### 2.3 Recommended conversion priorities (next sprint)
1. Add a sticky header **"Get a Quote"** button (scrolls to / routes to `/contact#enquiry`).
2. Add a **countries-served map / counter** strip and **2–3 testimonials** on Home.
3. Add a short **"Request a sample"** option to the enquiry form (high-intent B2B step).
4. Show **response-time promise** ("We reply within 24–48 hrs") next to the form — it already exists in the FAQ; surface it at the point of action.

---

## 3. SEO review

### 3.1 Technical
- ✅ Prerendering exists (`scripts/prerender.js`) — good, crawlers see real HTML.
- ✅ `robots.txt` + `sitemap.xml` present.
- ❌ www/non-www inconsistency (see §1.2).
- ❌ NAP inconsistency in structured data (see §1.1).
- ❌ `og:image` 404 (see §1.3).
- ❌ Sitemap `lastmod` frozen at 2025-01-20; blog post URLs missing.
- ❌ No RSS feed.
- ⚠️ `Organization` schema is defined but not injected on any page.
- ⚠️ No `LocalBusiness`, no `BreadcrumbList` site-wide, no per-product `Product`
  schema on the Red Chilli / Mango pages.
- ⚠️ `<html lang="en">` only — fine, but add `theme-color`, `og:site_name`,
  `og:locale`, and `robots` meta.

### 3.2 On-page / content
- Titles are brand-first ("… | Govindu Brothers Enterprises"). For ranking,
  lead with the **search intent**: *"Red Chilli Exporter & Supplier in India |
  Teja S17, Sannam S4 | Govindu Brothers"*.
- `keywords` meta tag is still used — harmless but ignored by Google; keep it
  short, invest effort in titles/descriptions/H1s instead.
- Each product family (Red Chilli, Mango) deserves its **own indexable landing
  page** with unique copy, FAQs and `Product` schema. Red Chilli already has one
  (`/red-chilli`); a `/mango` page is recommended (see §6).

### 3.3 Target keyword map (priority)
| Page | Primary keyword | Supporting |
|------|-----------------|------------|
| `/red-chilli` | red chilli exporter India | Teja S17 chilli supplier, Sannam S4 export, Guntur red chilli exporter, dry red chilli wholesale |
| `/mango` (new) | Alphonso mango exporter India | Kesar mango supplier, fresh mango export, mango exporter Telangana |
| `/products` | Indian agricultural products exporter | spices exporter India, fresh fruit exporter |
| `/` | agricultural export company India | farm produce exporter, APEDA registered exporter |
| `/contact` | export enquiry India | request quote agricultural exporter |

---

## 4. Backend / data review

- `contact_form_handler.php` uses PDO prepared statements (good) but ships with
  **placeholder credentials inline**, **no spam protection**, **no rate limiting**,
  **no length limits**, and `htmlspecialchars` is applied *before* DB storage
  (encoding should happen on output, not input).
- `view_enquiries.php` has **no authentication** — anyone who guesses the URL can
  read every customer enquiry. This is a data-protection risk.
- Product data lives hard-coded inside `Products.jsx` — content edits require a
  developer + redeploy.

v2 addresses all of the above (see §7).

---

## 5. SEO changes shipped in v2
- `SEO.jsx`: canonical + OG/Twitter URLs corrected to `https://www.govindubrothers.com`;
  default `og:image` points to a real asset; added `og:site_name`, `og:locale`,
  `robots`, `theme-color`; optional `type` (website/article) and `schema` prop so
  any page can inject JSON-LD.
- `schemas.js`: NAP corrected to the real Warangal registered office + Hyderabad
  office; valid phone; added `LocalBusiness`, `WebSite` (with `SearchAction`) and a
  `productSchema()` helper.
- `Organization` + `WebSite` schema now injected globally via `App.jsx`.
- `public/robots.txt`: sitemap URL corrected to www; RSS referenced.
- `public/sitemap.xml`: regenerated with all routes + blog posts; **generated
  automatically at build time** by `scripts/generate-feeds.js`.
- `public/rss.xml`: new RSS 2.0 feed for the blog, also build-generated.
- New `/mango` landing page (`Mango.jsx`) — keyword-targeted to "Alphonso mango
  exporter India", with variety cards, spec/packaging tables, FAQ, and
  `Product` + `BreadcrumbList` + `FAQPage` structured data. Added to the nav,
  sitemap and prerender route list.

## 6. Recommended next (not in this PR, needs content/design)
- Photography for the Banginapalli and Totapuri mango varieties (the `/mango`
  page currently uses an icon placeholder for the two without photos).
- Home social-proof strip (countries served + testimonials).
- Buyer testimonials and a "countries served" visual.
- Image `srcset`/responsive sizes + `width`/`height` to lock CLS.
- Google Search Console + Bing Webmaster verification; submit the new sitemap.

## 7. Backend changes shipped in v2
- `backend/config.sample.php` — credentials via a git-ignored `config.local.php`
  (or environment variables); nothing secret in the repo.
- `backend/contact_form_handler.php` — hardened: honeypot + submit-time trap,
  per-IP rate limiting, field length caps, output-safe storage, structured JSON
  errors, optional admin email.
- `backend/view_enquiries.php` — now password-protected (HTTP Basic via config).
- `backend/products_api.php` — read-only JSON API serving `data/products.json`.
- `src/data/products.js` — product catalogue extracted out of `Products.jsx`
  into a single editable data module (also exported as `public/data/products.json`).

---

*Prepared as part of the v2 branch. Apply, deploy, then submit the new sitemap to
Google Search Console and watch Contact-form + WhatsApp events in GA4 (already
installed: G-86MXC8BPTT).*
