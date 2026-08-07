// Generates dist/sitemap.xml from src/routes.js + src/data/blogPosts.js.
// Runs as part of `npm run build` (after vite build, before prerender).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { staticRoutes } from '../src/routes.js';
import { blogPosts } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const SITE_URL = 'https://govindubrothers.com';

const urls = [
    ...staticRoutes.map((r) => ({
        loc: `${SITE_URL}${r.path === '/' ? '/' : r.path}`,
        lastmod: r.lastmod,
        changefreq: r.changefreq,
        priority: r.priority,
    })),
    ...blogPosts.map((p) => ({
        loc: `${SITE_URL}/blog/${p.id}`,
        lastmod: p.dateISO,
        changefreq: 'monthly',
        priority: 0.7,
    })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
        .map(
            (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
        )
        .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
console.log(`Wrote dist/sitemap.xml (${urls.length} URLs)`);
