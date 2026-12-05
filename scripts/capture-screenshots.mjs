import fs from 'fs';
import path from 'path';

const TARGETS = [
  { slug: 'syncboard', url: '' },
  { slug: 'trip-pulse', url: 'https://trippulse-frontend.onrender.com/' },
  { slug: 'disaster-mate', url: 'https://disastermate.vercel.app/' },
];

async function run() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.log('[Screenshots] Playwright is not installed. Install with `npm i -D playwright` to capture live URLs.');
    console.log('[Screenshots] Skipping live capture gracefully; using local illustrative assets.');
    return;
  }

  const browser = await playwright.chromium.launch({ headless: true });
  try {
    for (const target of TARGETS) {
      if (!target.url) {
        console.log(`[Screenshots] Skipping ${target.slug} (no live URL configured).`);
        continue;
      }
      const outDir = path.resolve('client/public/projects', target.slug);
      fs.mkdirSync(outDir, { recursive: true });
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      try {
        console.log(`[Screenshots] Navigating to ${target.url}...`);
        await page.goto(target.url, { waitUntil: 'networkidle', timeout: 25000 });
        await page.screenshot({ path: path.join(outDir, 'live-desktop.png') });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.screenshot({ path: path.join(outDir, 'live-mobile.png') });
        console.log(`[Screenshots] Captured ${target.slug} desktop & mobile screenshots.`);
      } catch (err) {
        console.warn(`[Screenshots] Could not capture ${target.slug} (${target.url}): ${err.message}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

run();
