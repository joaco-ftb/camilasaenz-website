// Genera los PDFs descargables (speaker kit y 0→1 starter kit) en public/downloads.
// Uso: npm run pdfs   (requiere Playwright: npx playwright install chromium, solo la primera vez)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const dir = path.dirname(new URL(import.meta.url).pathname);
const out = path.resolve(dir, '../public/downloads');
const css = fs.readFileSync(path.join(dir, 'pdf/base.css'), 'utf8');
const jobs = [['speaker-kit.html', 'camila-saenz-speaker-kit.pdf'], ['speaker-kit-es.html', 'camila-saenz-speaker-kit-es.pdf'], ['starter-kit.html', '0-to-1-starter-kit.pdf'], ['starter-kit-es.html', '0-a-1-starter-kit.pdf']];

async function inline(html) {
  html = html.replace('<link rel="stylesheet" href="base.css">', `<style>${css}</style>`);
  const srcs = [...new Set([...html.matchAll(/src="(\.\.\/\.\.\/src\/assets\/img\/[^"]+)"/g)].map((m) => m[1]))];
  for (const s of srcs) {
    const buf = await sharp(path.resolve(dir, 'pdf', s)).resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).grayscale().jpeg({ quality: 76 }).toBuffer();
    html = html.split(`src="${s}"`).join(`src="data:image/jpeg;base64,${buf.toString('base64')}"`);
  }
  return html;
}

const browser = await chromium.launch();
for (const [src, dst] of jobs) {
  const page = await browser.newPage();
  await page.setContent(await inline(fs.readFileSync(path.join(dir, 'pdf', src), 'utf8')), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(out, dst), width: '816px', height: '1056px', printBackground: true, preferCSSPageSize: true });
  console.log('✓', dst, Math.round(fs.statSync(path.join(out, dst)).size / 1024) + ' KB');
}
await browser.close();

// Imagen para compartir en redes (og.jpg)
{
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(await inline(fs.readFileSync(path.join(dir, 'pdf/og.html'), 'utf8')), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.resolve(dir, '../public/og.jpg'), type: 'jpeg', quality: 88 });
  await b.close();
  console.log('✓ og.jpg');
}
