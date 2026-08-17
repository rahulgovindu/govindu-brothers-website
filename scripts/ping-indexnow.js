// Submits the site's URLs to IndexNow, which notifies Bing and Yandex that content
// has changed instead of waiting for them to re-crawl. Google does not participate.
//
// Deliberately NOT part of `npm run build` — building is a local action, whereas this
// notifies an external service. Run it yourself after a deploy has actually gone live:
//
//   npm run indexnow              submit every URL in the sitemap
//   npm run indexnow -- --dry-run print what would be submitted, send nothing
//   npm run indexnow -- /blog/new-post /red-chilli    submit only these paths
//
// Submitting URLs that are not yet live is worse than not submitting at all — the
// crawler arrives, gets a 404, and you have spent crawl budget teaching it the page
// is missing. Deploy first, then run this.
import { staticRoutes } from '../src/routes.js';
import { blogPosts } from '../src/data/blogPosts.js';

const HOST = 'govindubrothers.com';
const SITE_URL = `https://${HOST}`;

// Must match the filename and contents of public/<key>.txt, which is what the
// search engines fetch to prove we control this domain.
const KEY = '7a4d59597f5f4d79869b31f891797845';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const explicitPaths = args.filter((a) => a.startsWith('/'));

const allUrls = [
    ...staticRoutes.map((r) => `${SITE_URL}${r.path === '/' ? '/' : r.path}`),
    ...blogPosts.map((p) => `${SITE_URL}/blog/${p.id}`),
];

const urlList = explicitPaths.length
    ? explicitPaths.map((p) => `${SITE_URL}${p}`)
    : allUrls;

// A wrong key or a URL on another host fails the whole batch, so check before sending.
const offHost = urlList.filter((u) => !u.startsWith(`${SITE_URL}/`));
if (offHost.length) {
    console.error(`Refusing to submit — these URLs are not on ${HOST}:`);
    offHost.forEach((u) => console.error(`  ${u}`));
    process.exit(1);
}

console.log(`IndexNow → ${ENDPOINT}`);
console.log(`host         : ${HOST}`);
console.log(`keyLocation  : ${KEY_LOCATION}`);
console.log(`URLs         : ${urlList.length}`);
urlList.forEach((u) => console.log(`  ${u}`));

if (dryRun) {
    console.log('\n--dry-run: nothing sent.');
    process.exit(0);
}

// The key file has to be reachable before the endpoint will trust the submission.
try {
    const probe = await fetch(KEY_LOCATION);
    const body = probe.ok ? (await probe.text()).trim() : '';
    if (!probe.ok) {
        console.error(`\nKey file is not reachable (HTTP ${probe.status}) at ${KEY_LOCATION}`);
        console.error('Deploy the current build first — public/<key>.txt ships with it.');
        process.exit(1);
    }
    if (body !== KEY) {
        console.error(`\nKey file contents do not match the key.`);
        console.error(`  expected: ${KEY}`);
        console.error(`  got     : ${body.slice(0, 80)}`);
        process.exit(1);
    }
    console.log('\nKey file verified.');
} catch (e) {
    console.error(`\nCould not fetch ${KEY_LOCATION}: ${e.message}`);
    process.exit(1);
}

const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});

// IndexNow signals outcome entirely through the status code; the body is usually empty.
const meaning = {
    200: 'OK — URLs accepted.',
    202: 'Accepted — key is still pending validation. Normal on first submission.',
    400: 'Bad request — malformed payload.',
    403: 'Forbidden — key not valid or key file not found.',
    422: 'Unprocessable — a URL does not belong to this host, or the key does not match.',
    429: 'Too many requests — slow down and retry later.',
};

console.log(`\nHTTP ${res.status} — ${meaning[res.status] || 'Unexpected response.'}`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
