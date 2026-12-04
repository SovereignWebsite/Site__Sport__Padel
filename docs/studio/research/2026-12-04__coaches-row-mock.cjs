const { chromium } = require('playwright'); const fs=require('fs');
const S='/tmp/claude-0/s/231426533419/scratchpad/';
const files={'oscar-new.webp':S+'OS/site/assets/img/face-court-portrait.webp','richard-new.webp':S+'RI/site/assets/photos/richard-portrait-450x600.webp'};
(async()=>{const b=await chromium.launch();
for (const [n,vp] of [['desk',{width:1366,height:900}],['phone',{width:390,height:844}]]) {
 const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1}); const pg=await ctx.newPage();
 await pg.route('**/mock/*', r=>{const f=r.request().url().split('/mock/')[1]; r.fulfill({body:fs.readFileSync(files[f]),contentType:'image/webp'});});
 await pg.goto('https://padel.sport.sovereignweb.site/',{waitUntil:'networkidle'});
 await pg.evaluate(()=>{const im=[...document.querySelectorAll('.oc-card img')];
  im[0].src='/mock/oscar-new.webp'; im[0].style.objectPosition='50% 30%';
  im[1].src='/mock/richard-new.webp'; im[1].style.objectPosition='50% 20%';
  im[2].style.objectPosition='50% 40%';
  for(const i of im){i.style.aspectRatio='4/5'; i.style.height='auto'; i.style.width='100%'; i.style.objectFit='cover';}
  document.querySelector('.choose, details.picker')?.remove();});
 await pg.waitForTimeout(1200);
 const y=await pg.evaluate(()=>document.querySelector('.oc-grid').getBoundingClientRect().top+scrollY);
 await pg.evaluate(y=>scrollTo(0,y-20),y); await pg.waitForTimeout(300);
 await pg.screenshot({path:S+`mock-${n}.png`, fullPage:false}); await ctx.close();}
await b.close();})();
