// Prebuild guardrail: validates blog posts, routes, and route/App.jsx consistency.
// Runs first in `npm run build`; a failure aborts the build with a clear message.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { blogPosts } from '../src/data/blogPosts.js';
import { staticRoutes } from '../src/routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const errors = [];
const warn = [];

// ---------- Blog posts ----------
const seenIds = new Set();
for (const post of blogPosts) {
    const label = `blog post "${post.id || post.title || '?'}"`;

    for (const field of ['id', 'title', 'date', 'dateISO', 'category', 'author', 'keywords', 'summary', 'content']) {
        if (!post[field] || String(post[field]).trim() === '') {
            errors.push(`${label}: missing field "${field}"`);
        }
    }
    if (post.id) {
        if (seenIds.has(post.id)) errors.push(`${label}: duplicate id`);
        seenIds.add(post.id);
        if (!/^[a-z0-9-]+$/.test(post.id)) errors.push(`${label}: id must be lowercase-kebab (URL-safe)`);
    }
    if (post.dateISO && !/^\d{4}-\d{2}-\d{2}$/.test(post.dateISO)) {
        errors.push(`${label}: dateISO "${post.dateISO}" is not YYYY-MM-DD`);
    } else if (post.dateISO && Number.isNaN(Date.parse(post.dateISO))) {
        errors.push(`${label}: dateISO "${post.dateISO}" is not a real date`);
    }
    if (post.content && /TODO|FIXME|Lorem ipsum/i.test(post.content)) {
        warn.push(`${label}: content contains placeholder text (TODO/FIXME/Lorem)`);
    }
    if (post.content) {
        // internal links in content should point at real site paths
        const hrefs = [...post.content.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
        for (const href of hrefs) {
            if (href.startsWith('http')) continue;
            const clean = href.split('#')[0].split('?')[0];
            const known =
                staticRoutes.some((r) => r.path === clean) ||
                blogPosts.some((p) => `/blog/${p.id}` === clean);
            if (!known) errors.push(`${label}: internal link "${href}" does not match any route`);
        }
    }
}

// ---------- Static routes ----------
const seenPaths = new Set();
const validFreq = new Set(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']);
for (const r of staticRoutes) {
    const label = `route "${r.path}"`;
    if (!r.path?.startsWith('/')) errors.push(`${label}: path must start with /`);
    if (seenPaths.has(r.path)) errors.push(`${label}: duplicate path`);
    seenPaths.add(r.path);
    if (!validFreq.has(r.changefreq)) errors.push(`${label}: invalid changefreq "${r.changefreq}"`);
    if (typeof r.priority !== 'number' || r.priority < 0 || r.priority > 1) {
        errors.push(`${label}: priority must be a number between 0 and 1`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.lastmod || '') || Number.isNaN(Date.parse(r.lastmod))) {
        errors.push(`${label}: lastmod "${r.lastmod}" is not a valid YYYY-MM-DD date`);
    }
}

// ---------- routes.js vs App.jsx drift ----------
const appSrc = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8');
const appPaths = [...appSrc.matchAll(/<Route path="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p !== '*' && !p.includes(':'));

for (const r of staticRoutes) {
    if (!appPaths.includes(r.path)) {
        errors.push(`route "${r.path}" is in routes.js but has no <Route> in App.jsx`);
    }
}
for (const p of appPaths) {
    if (!seenPaths.has(p)) {
        errors.push(`<Route path="${p}"> exists in App.jsx but is missing from routes.js (won't be in sitemap/prerender)`);
    }
}

// ---------- Report ----------
for (const w of warn) console.warn(`WARN: ${w}`);
if (errors.length) {
    console.error(`\nData validation FAILED (${errors.length} error${errors.length > 1 ? 's' : ''}):`);
    for (const e of errors) console.error(`  ✗ ${e}`);
    process.exit(1);
}
console.log(`Data validation passed: ${blogPosts.length} blog posts, ${staticRoutes.length} routes, App.jsx in sync.`);
