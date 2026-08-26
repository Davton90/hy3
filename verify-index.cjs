const { chromium } = require('playwright');
const path = require('path');
const dir = 'Q:/alphine/hy3/html-gallery';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push('PAGEERR '+e.message));

  // 1. open a design page directly -> localStorage should record it
  await page.goto('file://' + path.join(dir, 'design-005.html'));
  await page.waitForTimeout(300);
  const last1 = await page.evaluate(() => localStorage.getItem('hy3_last'));
  console.log('after open design-005, hy3_last =', last1);

  // 2. go to index -> continue bar visible + name correct
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.waitForTimeout(300);
  const contHidden = await page.evaluate(() => document.getElementById('cont').hidden);
  const contName = await page.evaluate(() => document.getElementById('contName').textContent);
  const rowCount = await page.evaluate(() => document.querySelectorAll('a.row').length);
  const lastHighlighted = await page.evaluate(() => !!document.querySelector('a.row.last'));
  console.log('cont hidden?', contHidden, '| name:', contName, '| rows:', rowCount, '| last highlighted:', lastHighlighted);

  // 3. click "Berikutnya" -> should navigate to design-006
  await page.click('button[onclick="openNext()"]');
  await page.waitForTimeout(300);
  const url = page.url();
  console.log('after openNext url =', url);

  // 4. clear + verify hidden
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.waitForTimeout(200);
  await page.click('button[onclick="clearLast()"]');
  const hiddenAfterClear = await page.evaluate(() => document.getElementById('cont').hidden);
  console.log('cont hidden after clear?', hiddenAfterClear);

  // 5. grid->list check: no grid container present, rows are list items
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.waitForTimeout(200);
  const listExists = await page.evaluate(() => !!document.querySelector('main.list'));
  const gridExists = await page.evaluate(() => !!(document.querySelector('.grid')||document.getElementById('grid')));
  console.log('list container?', listExists, '| old grid still present?', gridExists);

  console.log('JS errors:', errs.length, errs.slice(0,5));
  await browser.close();
})();
