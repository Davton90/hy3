const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const GALLERY = 'Q:\\alphine\\hy3\\html-gallery';
const OUT = path.join(GALLERY, 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

const files = ['index.html'];
for (let i = 1; i <= 100; i++) files.push('design-' + String(i).padStart(3, '0') + '.html');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const results = [];

  for (const f of files) {
    const fp = path.join(GALLERY, f);
    if (!fs.existsSync(fp)) { results.push({ f, ok: false, err: 'missing' }); continue; }
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
    try {
      await page.goto('file:///' + fp.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(OUT, f.replace('.html', '.png')), fullPage: true });
      results.push({ f, ok: true, errors });
    } catch (e) {
      results.push({ f, ok: false, err: e.message, errors });
    }
    await page.close();
  }

  await browser.close();

  const failed = results.filter(r => !r.ok);
  const withErr = results.filter(r => r.ok && r.errors.length);
  console.log('TOTAL  :', results.length);
  console.log('OK     :', results.length - failed.length);
  console.log('FAILED :', failed.length);
  console.log('OK but with JS/console errors:', withErr.length);
  if (failed.length) { console.log('\n--- FAILED ---'); failed.forEach(r => console.log(r.f, '->', r.err)); }
  if (withErr.length) { console.log('\n--- OK but errors ---'); withErr.forEach(r => console.log(r.f, '->', r.errors.join(' | '))); }
  console.log('\nScreenshots in:', OUT);
})();
