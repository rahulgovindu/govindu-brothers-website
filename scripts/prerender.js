// Prerenders every route (including /blog/:id) into static HTML in dist/.
// Cross-platform: polls the preview server instead of sleeping, works on Windows/Linux CI.
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import { staticRoutes } from '../src/routes.js';
import { blogPosts } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

const routes = [
    ...staticRoutes.map((r) => r.path),
    ...blogPosts.map((p) => `/blog/${p.id}`),
    '/404', // saved as 404.html
];

async function waitForServer(url, timeoutMs = 30000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await fetch(url);
            if (res.ok) return;
        } catch {
            // server not up yet
        }
        await new Promise((r) => setTimeout(r, 250));
    }
    throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

function killServer(server) {
    if (!server || server.killed) return;
    if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', server.pid, '/f', '/t']);
    } else {
        server.kill('SIGTERM');
    }
}

async function prerender() {
    console.log('Starting prerendering...');

    const server = spawn('npm', ['run', 'preview', '--', '--port', String(PORT), '--strictPort'], {
        cwd: rootDir,
        stdio: 'inherit',
        shell: true,
    });

    let browser;
    let failed = false;
    try {
        await waitForServer(BASE_URL);
        browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();

        for (const route of routes) {
            const url = `${BASE_URL}${route}`;
            console.log(`Prerendering: ${url}`);

            try {
                await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
            } catch {
                console.warn(`networkidle0 timed out for ${url}, retrying with networkidle2...`);
                await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
            }

            // Give React a moment to hydrate and Helmet to apply meta tags
            await new Promise((r) => setTimeout(r, 500));

            const content = await page.content();

            let filePath;
            if (route === '/404') {
                filePath = path.join(distDir, '404.html');
            } else if (route === '/') {
                filePath = path.join(distDir, 'index.html');
            } else {
                const routeDir = path.join(distDir, route.substring(1));
                fs.mkdirSync(routeDir, { recursive: true });
                filePath = path.join(routeDir, 'index.html');
            }

            fs.writeFileSync(filePath, content);
            console.log(`Saved: ${filePath}`);
        }

        console.log(`Prerendering complete! (${routes.length} pages)`);
    } catch (error) {
        console.error('Prerendering failed:', error);
        failed = true;
    } finally {
        if (browser) await browser.close();
        killServer(server);
    }
    process.exit(failed ? 1 : 0);
}

prerender();
