// Converts iPhone HEIC photos to web-ready WebP (auto-oriented, max 1200px wide).
// Usage: node scripts/convert-heic.js "<source dir or file>" <out-name-prefix>
// Output lands in public/blog-images/<prefix>-N.webp
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import convert from 'heic-convert';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/blog-images');

const src = process.argv[2];
const prefix = process.argv[3] || 'photo';
if (!src) {
    console.error('Usage: node scripts/convert-heic.js "<source dir or file>" <out-name-prefix>');
    process.exit(1);
}

const files = fs.statSync(src).isDirectory()
    ? fs.readdirSync(src).filter((f) => /\.heic$/i.test(f)).map((f) => path.join(src, f))
    : [src];

fs.mkdirSync(outDir, { recursive: true });

let i = 0;
for (const file of files) {
    i += 1;
    const jpegBuf = await convert({
        buffer: fs.readFileSync(file),
        format: 'JPEG',
        quality: 0.95,
    });
    const out = path.join(outDir, `${prefix}-${i}.webp`);
    const buf = await sharp(jpegBuf)
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
    fs.writeFileSync(out, buf);
    console.log(`${path.basename(file)} -> ${path.relative(path.resolve(__dirname, '..'), out)} (${(buf.length / 1024).toFixed(0)}KB)`);
}
