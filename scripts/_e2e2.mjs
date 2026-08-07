import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto('http://localhost:8090/contact', { waitUntil: 'networkidle2', timeout: 30000 });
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
await page.click('button[type="submit"]');
// wait up to 30s for either status or alert (rides out local mail() SMTP timeout)
await page.waitForFunction(
  () => document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'),
  { timeout: 30000 }
);
const result = await page.evaluate(() => (document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'))?.textContent?.trim());
console.log('contact UI result:', result);
await browser.close();
