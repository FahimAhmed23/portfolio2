// Creates smaller WebP copies of every PNG/JPG in public/images, so phones and
// laptops download a size that fits them. Runs automatically before `npm run dev`
// and `npm run build`. Only new or changed images are processed.
// Output sits next to the original: cover.png -> cover.w960.webp, cover.w1920.webp, ...
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'public/images';
const WIDTHS = [480, 960, 1440, 1920, 2560, 3840];

let sharp;
try { sharp = (await import('sharp')).default; }
catch { console.log('[images] sharp not available, skipping optimization'); process.exit(0); }

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(png|jpe?g)$/i.test(e.name)) files.push(p);
  }
})(ROOT);

let made = 0;
for (const file of files) {
  const srcTime = fs.statSync(file).mtimeMs;
  const base = file.replace(/\.(png|jpe?g)$/i, '');
  const { width } = await sharp(file).metadata();
  const targets = WIDTHS.filter((w) => w < width);
  // Always keep a full-width copy so very wide images (like the screen marquees) stay sharp.
  // WebP can't go beyond 16383px, so cap there.
  if (!targets.length || targets[targets.length - 1] < width) targets.push(Math.min(width, 16383));
  for (const w of [...new Set(targets)]) {
    const out = `${base}.w${w}.webp`;
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcTime) continue;
    await sharp(file).resize({ width: w }).webp({ quality: 82 }).toFile(out);
    made++;
  }
}
console.log(`[images] ${files.length} images checked, ${made} WebP files written`);
