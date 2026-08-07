import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });

async function pickOption(selectIndex, optionText) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const triggers = await page.$$('button[role="combobox"]');
    await triggers[selectIndex].click();
    await new Promise(r => setTimeout(r, 500));
    const clicked = await page.evaluate((text) => {
      const opt = [...document.querySelectorAll('[role="option"]')].find(o => o.textContent.includes(text));
      if (opt) { opt.click(); return true; }
      return false;
    }, optionText);
    await new Promise(r => setTimeout(r, 400));
    const value = await page.evaluate((i) => [...document.querySelectorAll('button[role="combobox"]')][i]?.textContent?.trim(), selectIndex);
    if (clicked && value.includes(optionText)) return value;
  }
  throw new Error(`could not select "${optionText}"`);
}

await page.goto('http://localhost:8091/contact', { waitUntil: 'networkidle2', timeout: 30000 });
await page.evaluate(() => localStorage.setItem('gb-consent', 'declined'));
await page.type('#name', 'E2E Tester');
await page.type('#email', 'e2e@example.com');
await page.type('#phone', '+971501234567');
console.log('country =', await pickOption(0, 'UAE'));
console.log('subject =', await pickOption(1, 'Bulk Orders'));
await page.type('#message', 'Full end-to-end test: interested in parboiled rice, 4 FCL monthly to Jebel Ali.');
const t = Date.now();
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'), { timeout: 15000 });
const result = await page.evaluate(() => (document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'))?.textContent?.trim());
console.log(`contact UI (${Date.now() - t}ms):`, result);

await page.goto('http://localhost:8091/blog', { waitUntil: 'networkidle2', timeout: 30000 });
await page.type('input[type="email"][aria-label="Email address for newsletter"]', 'fresh-subscriber@example.com');
const t2 = Date.now();
await page.click('button[type="submit"]');
await page.waitForFunction(() => document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'), { timeout: 15000 });
const news = await page.evaluate(() => (document.querySelector('[role="status"]') || document.querySelector('[role="alert"]'))?.textContent?.trim());
console.log(`newsletter UI (${Date.now() - t2}ms):`, news);

await browser.close();
