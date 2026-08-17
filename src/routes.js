// Single source of truth for the site's static routes.
// Consumed by scripts/generate-sitemap.js and scripts/prerender.js.
// Blog post routes (/blog/:id) are derived automatically from src/data/blogPosts.js.
// When adding a page: add the <Route> in App.jsx AND an entry here.
// lastmod: bump when a page's content meaningfully changes (YYYY-MM-DD).
//
// alternates: the hreflang group this URL belongs to. Must match the `alternates`
// prop passed to <SEO> on the corresponding component — the sitemap and the page
// markup have to agree or Google ignores both.
// images: site-relative image URLs to declare in the image sitemap.

const BASMATI_ALTERNATES = [
    { hrefLang: 'en', href: '/basmati-rice' },
    { hrefLang: 'ar', href: '/ar/basmati-rice' },
    { hrefLang: 'x-default', href: '/basmati-rice' },
];

const PARBOILED_ALTERNATES = [
    { hrefLang: 'en', href: '/parboiled-rice' },
    { hrefLang: 'ar', href: '/ar/parboiled-rice' },
    { hrefLang: 'fr', href: '/fr/parboiled-rice' },
    { hrefLang: 'x-default', href: '/parboiled-rice' },
];

export const staticRoutes = [
    {
        path: '/', changefreq: 'weekly', priority: 1.0, lastmod: '2026-08-17',
        images: [
            '/slider-farming.webp', '/slider-shipping.webp', '/slider-spices.webp',
            '/slider-fruits.webp', '/slider-air-freight.webp',
        ],
    },
    { path: '/about', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-17' },
    { path: '/products', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-17' },
    { path: '/red-chilli', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-17' },
    { path: '/basmati-rice', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-17', alternates: BASMATI_ALTERNATES },
    { path: '/parboiled-rice', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-17', alternates: PARBOILED_ALTERNATES },
    { path: '/chilli-powder', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-17' },
    { path: '/export-markets', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-17' },
    { path: '/ar/basmati-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-17', alternates: BASMATI_ALTERNATES },
    { path: '/ar/parboiled-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-17', alternates: PARBOILED_ALTERNATES },
    { path: '/fr/parboiled-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-17', alternates: PARBOILED_ALTERNATES },
    { path: '/certifications', changefreq: 'monthly', priority: 0.7, lastmod: '2026-08-17' },
    { path: '/career', changefreq: 'monthly', priority: 0.6, lastmod: '2026-08-07' },
    { path: '/blog', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-17' },
    { path: '/contact', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: 0.3, lastmod: '2026-08-07' },
    { path: '/terms-of-service', changefreq: 'yearly', priority: 0.3, lastmod: '2026-08-07' },
];
