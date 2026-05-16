
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

// Routes to prerender
const routes = [
    '/',
    '/about',
    '/products',
    '/red-chilli',
    '/mango',
    '/certifications',
    '/career',
    '/blog',
    '/privacy-policy',
    '/terms-of-service',
    '/contact',
    '/404' // We will save this as 404.html
];

async function prerender() {
    console.log('Starting prerendering...');

    // 1. Start Vite Preview server
    const server = spawn('npm.cmd', ['run', 'preview', '--', '--port', '4173'], {
        cwd: path.resolve(__dirname, '..'),
        stdio: 'inherit',
        shell: true
    });

    // Give the server some time to start
    await new Promise(resolve => setTimeout(resolve, 5000));

    let browser;
    try {
        browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();

        for (const route of routes) {
            const url = `http://localhost:4173${route}`;
            console.log(`Prerendering: ${url}`);

            try {
                await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
            } catch (e) {
                console.error(`Error loading ${url}: ${e.message}, Retrying with networkidle2...`);
                await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
            }

            // Allow a bit more time for React to hydrate and Helmet to update basic meta
            await new Promise(r => setTimeout(r, 1000));

            const content = await page.content();

            // Determine file path
            let filePath;
            if (route === '/404') {
                filePath = path.join(distDir, '404.html');
            } else if (route === '/') {
                filePath = path.join(distDir, 'index.html');
            } else {
                const routeDir = path.join(distDir, route.substring(1));
                if (!fs.existsSync(routeDir)) {
                    fs.mkdirSync(routeDir, { recursive: true });
                }
                filePath = path.join(routeDir, 'index.html');
            }

            fs.writeFileSync(filePath, content);
            console.log(`Saved: ${filePath}`);
        }

        console.log('Prerendering complete!');
    } catch (error) {
        console.error('Prerendering failed:', error);
        process.exit(1);
    } finally {
        if (browser) await browser.close();
        if (server) {
            server.kill();
            // On Windows spawn with shell:true requires stronger kill
            spawn('taskkill', ['/pid', server.pid, '/f', '/t']);
        }
        process.exit(0);
    }
}

prerender();
