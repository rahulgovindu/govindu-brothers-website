// Generates dist/sitemap.xml from src/routes.js + src/data/blogPosts.js.
// Runs as part of `npm run build` (after vite build, before prerender).
//
// Emits three things per URL where applicable:
//   - standard loc/lastmod/changefreq/priority
//   - xhtml:link hreflang annotations for multilingual pages (these must mirror
//     the <link rel="alternate"> tags the page itself renders)
//   - image:image entries so photography is eligible for Google Images
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { staticRoutes } from '../src/routes.js';
import { blogPosts } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const SITE_URL = 'https://govindubrothers.com';

// XML-escape text destined for a node value (ampersands in URLs mostly).
const esc = (s) =>
    String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

const absUrl = (p) => `${SITE_URL}${p.startsWith('/') ? p : `/${p}`}`;

const urls = [
    ...staticRoutes.map((r) => ({
        loc: absUrl(r.path),
        lastmod: r.lastmod,
        changefreq: r.changefreq,
        priority: r.priority,
        alternates: r.alternates,
        images: r.images,
    })),
    ...blogPosts.map((p) => ({
        loc: `${SITE_URL}/blog/${p.id}`,
        lastmod: p.dateModifiedISO || p.dateISO,
        changefreq: 'monthly',
        priority: 0.7,
        images: p.image ? [p.image] : undefined,
    })),
];

const renderUrl = (u) => {
    const parts = [
        `    <loc>${esc(u.loc)}</loc>`,
        `    <lastmod>${u.lastmod}</lastmod>`,
        `    <changefreq>${u.changefreq}</changefreq>`,
        `    <priority>${u.priority}</priority>`,
    ];

    if (u.alternates) {
        for (const alt of u.alternates) {
            parts.push(
                `    <xhtml:link rel="alternate" hreflang="${alt.hrefLang}" href="${esc(absUrl(alt.href))}"/>`
            );
        }
    }

    if (u.images) {
        for (const img of u.images) {
            parts.push('    <image:image>');
            parts.push(`      <image:loc>${esc(absUrl(img))}</image:loc>`);
            parts.push('    </image:image>');
        }
    }

    return `  <url>\n${parts.join('\n')}\n  </url>`;
};

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(renderUrl).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);

const imageCount = urls.reduce((n, u) => n + (u.images?.length || 0), 0);
console.log(`Wrote dist/sitemap.xml (${urls.length} URLs, ${imageCount} images)`);
