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
  const files = [];
  for(let i=1;i<=100;i++) files.push('design-'+String(i).padStart(3,'0')+'.html');
  files.push('shots.html');

  let bad=[];
  for(const name of files){
    await page.goto('file://'+path.join(dir,name));
    await page.waitForTimeout(30);
    const ok = await page.evaluate(()=>{
      const b=document.getElementById('backBtn');
      if(!b) return false;
      return /index\.html$/.test(b.getAttribute('href'));
    });
    if(!ok) bad.push(name);
  }
  console.log('pages missing/invalid back button:', bad.length? bad : 'NONE');

  // click test on a previously-missing page + shots
  for(const name of ['design-003.html','design-016.html','shots.html']){
    await page.goto('file://'+path.join(dir,name));
    await page.waitForTimeout(50);
    await page.click('#backBtn');
    await page.waitForTimeout(80);
    const url=page.url();
    console.log(name,'-> after click url ends with index.html?', /index\.html$/.test(url), url.split('/').pop());
  }
  console.log('JS errors total:', errs.length, errs.slice(0,5));
  await browser.close();
})();
