// Screenshot the first phone screen of each design for the "Choose a design" panel.
// node tools/hub/thumbs.mjs   (after make.mjs; needs Playwright with Chromium and ImageMagick's convert)
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', json: 'application/json' };
const srv = createServer((q, r) => {
  let p = 'site' + decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  if (!existsSync(p) || statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[p.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(p));
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch();
// Design 2 is shot dark, as it is first seen; the others light.
{
  for (const n of [1, 2, 3, 4, 5]) {
    const pg = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, colorScheme: n === 2 ? 'dark' : 'light' });
    await pg.goto(`http://localhost:${port}/designs/${n}/`, { waitUntil: 'networkidle' });
    await pg.addStyleTag({ content: '.pbar{display:none!important}' });
    const png = `site/assets/designs/d${n}.png`; await pg.screenshot({ path: png });
    execFileSync('convert', [png, '-resize', '234x506', '-quality', '72', `site/assets/designs/d${n}.webp`]); unlinkSync(png);
    console.log('shot', n); await pg.close();
  }
}
await b.close(); srv.close();
