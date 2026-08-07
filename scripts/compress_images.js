import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, '..');
const directories = [
    path.join(projectRoot, 'src', 'assets'),
    path.join(projectRoot, 'public')
];

const MAX_SIZE_BYTES = 200 * 1024; // 200KB limit for optimization candidates

async function processDirectory(directory) {
    if (!fs.existsSync(directory)) return;

    const files = fs.readdirSync(directory);

    for (const file of files) {
        const filePath = path.join(directory, file);
        const stats = fs.statSync(filePath);
        const ext = path.extname(file).toLowerCase();

        if (stats.isDirectory()) continue;

        if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;

        // Only process if file is larger than limit OR if it's one of the known large files we want to convert
        // actually, let's just convert all visible images that are somewhat large to ensure consistency
        if (stats.size > 100 * 1024) {
            console.log(`Processing ${file} (${(stats.size / 1024).toFixed(2)} KB)...`);

            const outputFilename = file.replace(ext, '.webp');
            const outputPath = path.join(directory, outputFilename);

            try {
                await sharp(filePath)
                    .webp({ quality: 80 })
                    .toFile(outputPath);

                console.log(`✅ Created ${outputFilename}`);
            } catch (err) {
                console.error(`❌ Failed to process ${file}:`, err);
            }
        }
    }
}

async function main() {
    console.log('Starting image compression...');
    for (const dir of directories) {
        await processDirectory(dir);
    }
    console.log('Done.');
}

main();
