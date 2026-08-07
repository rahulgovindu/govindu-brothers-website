// One-off: generates public/logo.png (512x512) and public/og-image.jpg (1200x630)
// from the master logo. Re-run if the logo changes: node scripts/generate-brand-images.js
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const logoSrc = path.join(root, 'src/assets/GB-Logo-Final-1.jpg');

const BRAND_GREEN = '#028900';

async function main() {
    // 1. Square PNG logo referenced by the Organization schema
    await sharp(logoSrc)
        .resize(512, 512, { fit: 'cover' })
        .png()
        .toFile(path.join(root, 'public/logo.png'));
    console.log('Wrote public/logo.png');

    // 2. 1200x630 Open Graph share image: logo + name + tagline on white
    const logoBuf = await sharp(logoSrc)
        .resize(260, 260, { fit: 'cover' })
        .png()
        .toBuffer();

    const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#ffffff"/>
      <rect y="614" width="1200" height="16" fill="${BRAND_GREEN}"/>
      <text x="600" y="415" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="56" font-weight="bold" fill="#1a1a1a">Govindu Brothers Enterprises</text>
      <text x="600" y="480" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="34" fill="${BRAND_GREEN}">Empowering Farmers | Enabling Global Trade</text>
      <text x="600" y="545" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="26" fill="#555555">Premium Indian Agricultural Exports • govindubrothers.com</text>
    </svg>`;

    await sharp(Buffer.from(svg))
        .composite([{ input: logoBuf, left: 470, top: 60 }])
        .jpeg({ quality: 88 })
        .toFile(path.join(root, 'public/og-image.jpg'));
    console.log('Wrote public/og-image.jpg');
}

main().catch((e) => { console.error(e); process.exit(1); });
