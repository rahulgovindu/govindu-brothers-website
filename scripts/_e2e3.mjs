import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });

// Contact form full E2E
const t0 = Date.now();
await page.goto('http://localhost:8091/contact', { waitUntil: 'networkidle2', timeout: 30000 });
await page.evaluate(() => localStorage.setItem('gb-consent', 'declined'));
await page.type('#name', 'E2E Tester');
await page.type('#email', 'e2e@example.com');
await page.type('#phone', '+971501234567');
const t1 = await page.$$('button[role="combobox"]');
await t1[0].click(); await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => [...document.querySelectorAll('[role="option"]')].find(o => o.textContent.includes('UAE'))?.click());
await new Promise(r => setTimeout(r, 300));
const t2 = await page.$$('button[role="combobox"]');
await t2[1].click(); await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => [...document.querySelectorAll('[role="option"]')].find(o => o.textContent.includes('Bulk Orders'))?.click());
await new Promise(r => setTimeout(r, 300));
await page.type('#message', 'Full end-to-end test: interested in parboiled rice, 4 FCL monthly to Jebel Ali.');
const tSubmit = Date.now();
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'), { timeout: 15000 });
const contactMs = Date.now() - tSubmit;
const contactResult = await page.evaluate(() => (document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'))?.textContent?.trim());
console.log(`contact UI (${contactMs}ms):`, contactResult);

// Newsletter form E2E
await page.goto('http://localhost:8091/blog', { waitUntil: 'networkidle2', timeout: 30000 });
await page.type('input[type="email"][aria-label="Email address for newsletter"]', 'fresh-subscriber@example.com');
const tNews = Date.now();
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'), { timeout: 15000 });
const newsMs = Date.now() - tNews;
const newsResult = await page.evaluate(() => (document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'))?.textContent?.trim());
console.log(`newsletter UI (${newsMs}ms):`, newsResult);

await browser.close();
