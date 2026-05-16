// Generates public/sitemap.xml and public/rss.xml from the route list and blog data.
// Runs before `vite build`, so Vite copies the fresh files from public/ into dist/.

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');

const SITE_URL = 'https://www.govindubrothers.com';
const today = new Date().toISOString().split('T')[0];

// Static routes: [path, changefreq, priority]
const staticRoutes = [
    ['/', 'daily', '1.0'],
    ['/products', 'weekly', '0.9'],
    ['/red-chilli', 'weekly', '0.9'],
    ['/mango', 'weekly', '0.9'],
    ['/about', 'monthly', '0.8'],
    ['/certifications', 'monthly', '0.7'],
    ['/contact', 'monthly', '0.8'],
    ['/blog', 'weekly', '0.7'],
    ['/career', 'monthly', '0.5'],
    ['/privacy-policy', 'yearly', '0.3'],
    ['/terms-of-service', 'yearly', '0.3'],
];

async function loadBlogPosts() {
    try {
        const mod = await import(pathToFileURL(path.join(root, 'src/data/blogPosts.js')).href);
        return mod.blogPosts || [];
    } catch (err) {
        console.warn('generate-feeds: could not load blog posts —', err.message);
        return [];
    }
}

const xmlEscape = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function buildSitemap(posts) {
    const urls = [];
    for (const [route, changefreq, priority] of staticRoutes) {
        urls.push(
            `  <url>\n    <loc>${SITE_URL}${route}</loc>\n    <lastmod>${today}</lastmod>\n` +
            `    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        );
    }
    for (const post of posts) {
        urls.push(
            `  <url>\n    <loc>${SITE_URL}/blog/${post.id}</loc>\n` +
            `    <lastmod>${post.dateISO || today}</lastmod>\n` +
            `    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`
        );
    }
    return `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function buildRss(posts) {
    const now = new Date().toUTCString();
    const items = posts.map((post) => {
        const pubDate = post.dateISO ? new Date(post.dateISO).toUTCString() : now;
        return `    <item>\n` +
            `      <title>${xmlEscape(post.title)}</title>\n` +
            `      <link>${SITE_URL}/blog/${post.id}</link>\n` +
            `      <guid isPermaLink="true">${SITE_URL}/blog/${post.id}</guid>\n` +
            `      <description>${xmlEscape(post.summary || '')}</description>\n` +
            (post.category ? `      <category>${xmlEscape(post.category)}</category>\n` : '') +
            (post.author ? `      <author>${xmlEscape(post.author)}</author>\n` : '') +
            `      <pubDate>${pubDate}</pubDate>\n` +
            `    </item>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n` +
        `    <title>Govindu Brothers Enterprises — Blog</title>\n` +
        `    <link>${SITE_URL}/blog</link>\n` +
        `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n` +
        `    <description>Insights on Indian red chilli, mango, spice and rice exports from Govindu Brothers Enterprises.</description>\n` +
        `    <language>en-in</language>\n    <lastBuildDate>${now}</lastBuildDate>\n` +
        `${items}\n  </channel>\n</rss>\n`;
}

async function main() {
    const posts = await loadBlogPosts();
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemap(posts));
    fs.writeFileSync(path.join(publicDir, 'rss.xml'), buildRss(posts));
    console.log(`generate-feeds: wrote sitemap.xml (${staticRoutes.length + posts.length} URLs) and rss.xml (${posts.length} items).`);
}

main();
