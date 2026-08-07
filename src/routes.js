// Single source of truth for the site's static routes.
// Consumed by scripts/generate-sitemap.js and scripts/prerender.js.
// Blog post routes (/blog/:id) are derived automatically from src/data/blogPosts.js.
// When adding a page: add the <Route> in App.jsx AND an entry here.
// lastmod: bump when a page's content meaningfully changes (YYYY-MM-DD).
export const staticRoutes = [
    { path: '/', changefreq: 'weekly', priority: 1.0, lastmod: '2026-08-07' },
    { path: '/about', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/products', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-07' },
    { path: '/red-chilli', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-07' },
    { path: '/basmati-rice', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-07' },
    { path: '/parboiled-rice', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-07' },
    { path: '/chilli-powder', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-07' },
    { path: '/export-markets', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/ar/basmati-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/ar/parboiled-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/fr/parboiled-rice', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/certifications', changefreq: 'monthly', priority: 0.7, lastmod: '2026-08-07' },
    { path: '/career', changefreq: 'monthly', priority: 0.6, lastmod: '2026-08-07' },
    { path: '/blog', changefreq: 'weekly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/contact', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-07' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: 0.3, lastmod: '2026-08-07' },
    { path: '/terms-of-service', changefreq: 'yearly', priority: 0.3, lastmod: '2026-08-07' },
];
