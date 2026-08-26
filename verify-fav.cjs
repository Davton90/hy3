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
  const f = n => 'file://' + path.join(dir, 'design-'+String(n).padStart(3,'0')+'.html');

  // favorite design-007 on its page
  await page.goto(f(7)); await page.waitForTimeout(200);
  await page.click('#favBtn');
  const fav1 = await page.evaluate(() => localStorage.getItem('hy3_fav'));
  const txt1 = await page.evaluate(() => document.getElementById('favBtn').textContent.trim());
  console.log('design-007 hy3_fav =', fav1, '| btn =', txt1);

  // reload -> persists
  await page.reload(); await page.waitForTimeout(200);
  const fav2 = await page.evaluate(() => localStorage.getItem('hy3_fav'));
  const txt2 = await page.evaluate(() => document.getElementById('favBtn').textContent.trim());
  console.log('after reload hy3_fav =', fav2, '| btn =', txt2);

  // favorite design-042 too
  await page.goto(f(42)); await page.waitForTimeout(200);
  await page.click('#favBtn');
  const fav3 = await page.evaluate(() => localStorage.getItem('hy3_fav'));
  console.log('now favs =', fav3);

  // go to index -> favorites section visible with 2
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.waitForTimeout(200);
  const wrapHidden = await page.evaluate(() => document.getElementById('favWrap').hidden);
  const count = await page.evaluate(() => document.getElementById('favCount').textContent);
  const favRows = await page.evaluate(() => document.querySelectorAll('#favList .row').length);
  console.log('favWrap hidden?', wrapHidden, '| count', count, '| favRows', favRows);

  // main list rows each have a star toggle
  const starCount = await page.evaluate(() => document.querySelectorAll('#list .row .star').length);
  console.log('main list star buttons =', starCount);

  // remove a favorite from index favList (first star)
  await page.click('#favList .row .star');
  await page.waitForTimeout(100);
  const fav4 = await page.evaluate(() => localStorage.getItem('hy3_fav'));
  const count2 = await page.evaluate(() => document.getElementById('favCount').textContent);
  console.log('after remove favs =', fav4, '| count', count2);

  // toggle "Favorit saja" -> only favorite rows remain in main list
  await page.click('#favToggle');
  await page.waitForTimeout(100);
  const mainRows = await page.evaluate(() => document.querySelectorAll('#list .row').length);
  const toggleActive = await page.evaluate(() => document.getElementById('favToggle').classList.contains('active'));
  console.log('Favorit saja active?', toggleActive, '| main rows =', mainRows);

  console.log('JS errors:', errs.length, errs.slice(0,5));
  await browser.close();
})();
