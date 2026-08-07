// Recompresses images in src/assets/ and public/ IN PLACE (same filename & format,
// so no import changes needed). Resizes anything wider than MAX_WIDTH and re-encodes.
// Only overwrites a file when the result is actually smaller.
// Run after adding new images: npm run optimize-images
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const DIRS = ['src/assets', 'public'];
const MAX_WIDTH = 1600;
const SKIP = new Set(['favicon.ico', 'favicon.jpg', 'og-image.jpg', 'logo.png']);

// Read via buffer + no cache so no file handle stays open on the input,
// otherwise the in-place overwrite fails on Windows.
sharp.cache(false);

async function optimize(file) {
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return null;
    if (SKIP.has(path.basename(file))) return null;

    const input = fs.readFileSync(file);
    const before = input.length;
    const image = sharp(input);
    const meta = await image.metadata();

    let pipeline = image;
    if (meta.width > MAX_WIDTH) {
        pipeline = pipeline.resize({ width: MAX_WIDTH });
    }

    if (ext === '.png') {
        pipeline = pipeline.png({ quality: 80, palette: true, compressionLevel: 9 });
    } else if (ext === '.webp') {
        pipeline = pipeline.webp({ quality: 80 });
    } else {
        pipeline = pipeline.jpeg({ quality: 78, mozjpeg: true });
    }

    const buf = await pipeline.toBuffer();
    if (buf.length < before) {
        fs.writeFileSync(file, buf);
        return { file, before, after: buf.length };
    }
    return { file, before, after: before };
}

let totalBefore = 0;
let totalAfter = 0;
for (const dir of DIRS) {
    const abs = path.join(root, dir);
    for (const name of fs.readdirSync(abs)) {
        const file = path.join(abs, name);
        if (!fs.statSync(file).isFile()) continue;
        try {
            const r = await optimize(file);
            if (!r) continue;
            totalBefore += r.before;
            totalAfter += r.after;
            if (r.after < r.before) {
                console.log(
                    `${path.relative(root, r.file)}: ${(r.before / 1024).toFixed(0)}KB -> ${(r.after / 1024).toFixed(0)}KB`
                );
            }
        } catch (e) {
            console.warn(`Skipping ${name}: ${e.message}`);
        }
    }
}
console.log(
    `\nTotal: ${(totalBefore / 1048576).toFixed(1)}MB -> ${(totalAfter / 1048576).toFixed(1)}MB`
);
