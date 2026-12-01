/**
 * Takes clean, full, high-resolution screenshots of local projects for the portfolio.
 *
 * Usage (Windows, in any empty folder):
 *   npm i playwright-core
 *   node capture-screens.mjs
 *
 * It uses your installed Google Chrome (no extra browser download).
 * Edit the PROJECTS list below to add more pages (e.g. '/dashboard', '/events').
 * Output: ./portfolio-shots/<project>/...jpg  → zip that folder and send it.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const PROJECTS = [
  { name: 'cobalt', base: 'http://localhost:4201', pages: ['/'] },
  { name: 'evently', base: 'http://localhost:4300', pages: ['/'] },
];

const VIEWS = [
  { tag: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  { tag: 'mobile', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];

const browser = await chromium.launch({ channel: 'chrome' });

for (const p of PROJECTS) {
  const dir = `portfolio-shots/${p.name}`;
  mkdirSync(dir, { recursive: true });
  for (const v of VIEWS) {
    const ctx = await browser.newContext({ ...v, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const route of p.pages) {
      const slug = route === '/' ? 'home' : route.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
      try {
        await page.goto(p.base + route, { waitUntil: 'networkidle', timeout: 60000 });
      } catch {
        console.warn(`! ${p.name}${route}: page kept loading, capturing anyway`);
      }
      // Scroll to the bottom and back so lazy images and scroll animations finish.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 150));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1500);
      // High-quality JPEG keeps text sharp at a fraction of PNG size.
      const opts = { type: 'jpeg', quality: 90 };
      await page.screenshot({ ...opts, path: `${dir}/${slug}-${v.tag}.jpg` });
      await page.screenshot({ ...opts, path: `${dir}/${slug}-${v.tag}-full.jpg`, fullPage: true });
      console.log(`✓ ${p.name}${route} (${v.tag})`);
    }
    await ctx.close();
  }
}

await browser.close();
console.log('\nDone → zip the "portfolio-shots" folder and send it.');
