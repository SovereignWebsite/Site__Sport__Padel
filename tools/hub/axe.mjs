// axe on the hub's own pages in light AND dark, phone and desktop (tools/check.sh runs light only), and each design's internal pages (test 6).
// node tools/hub/axe.mjs   (after make.mjs; Playwright with Chromium; axe-core from node_modules or jsDelivr)
import { createRequire } from 'node:module'; import { createServer } from 'node:http'; import { readFileSync, existsSync, statSync } from 'node:fs';
const req = createRequire(import.meta.url); const { chromium } = req('playwright');
let axeSrc; for (const p of ['/usr/lib/node_modules/axe-core/axe.min.js', '/usr/local/lib/node_modules/axe-core/axe.min.js']) if (existsSync(p)) axeSrc = readFileSync(p, 'utf8');
if (!axeSrc) { const r = await fetch('https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'); axeSrc = await r.text(); }
const T={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp'};
const s=createServer((q,r)=>{let p='site'+q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';if(!existsSync(p)||statSync(p).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});r.end(readFileSync(p))}).listen(0);
const b=await chromium.launch(); let bad=0;
for (const scheme of ['light','dark']) for (const w of [390,1366]) { const pg=await b.newPage({viewport:{width:w,height:900},colorScheme:scheme});
 for (const u of ['/','/designs/','/designs/1/','/designs/2/','/designs/3/','/designs/4/','/designs/5/','/design/maturity/','/coaches/','/watch/','/learn/','/coaches/','/try/','/design/evolution/','/design/evolution/2026-12-01-tokens/','/design/evolution/2026-12-01-figures/','/admin/research/','/admin/research/tools/',...[2,3,4,5].flatMap(n=>['/learn/','/coaches/','/news/','/news/archive/','/try/','/watch/','/design/maturity/'].map(x=>`/designs/${n}${x}`))]) { await pg.goto(`http://localhost:${s.address().port}${u}`, { waitUntil: "networkidle" }); await pg.waitForTimeout(800); /* let the film and play embeds draw their controls first (design.b round 8) */ await pg.addScriptTag({content:axeSrc});
  const v=await pg.evaluate(async()=>(await axe.run()).violations.map(x=>`${x.id}: ${x.nodes.length} ${x.nodes[0].target} ${(x.nodes[0].any[0]||{}).message||''}`.slice(0,220)));
  if (v.length){bad++;console.log(scheme,w,u,v.join(' | '))} } await pg.close(); }
console.log(bad?'violations':'axe clean, light and dark, 390 and 1366'); await b.close();s.close();
