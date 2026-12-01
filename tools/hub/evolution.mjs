// Keep a dated still of the same play, at the same moment, in each look the Studio has drawn, so the hub can
// show how the drawing has evolved. node tools/hub/evolution.mjs <slug> <figures on|off> [play] [seconds]
// Writes site/assets/evolution/<slug>.webp (a still of the opening frame) and <slug>.webm (the play run once,
// recorded at 800 px, kept under 500 KB). Add the entry to site/data/evolution.json by hand.
import { createServer } from 'node:http'; import { readFileSync, existsSync, statSync, unlinkSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [slug, fig = 'on', play = 'lob-to-take-net', at = '4.9'] = process.argv.slice(2);
const T = { html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', webp: 'image/webp' };
const srv = createServer((q, r) => {
  if (q.url.startsWith('/__still')) { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(`<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"><div style="width:${q.url.includes('w=800') ? 800 : 1200}px"><div data-padel-play="${play}" data-view="behind" data-theme="studio"${fig === 'on' ? ' data-figures="on"' : ''}></div></div><script src="/studio/embed.js" defer></script>`); }
  let p = 'site' + decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  if (!existsSync(p) || statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': T[p.split('.').pop()] || 'application/octet-stream' }); r.end(readFileSync(p));
}).listen(0);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
await pg.goto(`http://localhost:${srv.address().port}/__still`); await pg.waitForSelector('canvas'); await pg.waitForTimeout(1500);
// Move the play's own slider to the moment, so every still shows the same instant.
await pg.evaluate((t) => { const r = document.querySelector('input[type=range]'); const max = +r.max; const total = parseFloat((document.body.innerText.match(/\/\s*([\d.]+)\s*s/) || [])[1] || '0');
  r.value = String(total ? (t / total) * max : t); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }, +at);
await pg.waitForTimeout(800);
mkdirSync('site/assets/evolution', { recursive: true }); const png = `site/assets/evolution/${slug}.png`;
await pg.locator('canvas').first().screenshot({ path: png });
execFileSync('convert', [png, '-resize', '1200x', '-quality', '78', `site/assets/evolution/${slug}.webp`]); unlinkSync(png);
console.log('wrote', `site/assets/evolution/${slug}.webp`);
// The animation: a fresh page recorded while the play runs once from the start.
const ctx = await b.newContext({ viewport: { width: 800, height: 700 }, recordVideo: { dir: 'site/assets/evolution/.tmp', size: { width: 800, height: 700 } } });
const vp = await ctx.newPage(); await vp.goto(`http://localhost:${srv.address().port}/__still?w=800`); await vp.waitForSelector('canvas'); await vp.waitForTimeout(800);
const box = await vp.locator('canvas').first().boundingBox(); const crop = `crop=${Math.floor(box.width / 2) * 2}:${Math.floor(box.height / 2) * 2}:${Math.round(box.x)}:${Math.round(box.y)}`;
await vp.locator('button').filter({ hasText: /^play$/i }).first().click(); await vp.waitForTimeout(8200);
const v = vp.video(); await ctx.close(); const raw = await v.path();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-ss', '0.8', '-vf', crop, '-c:v', 'libvpx-vp9', '-b:v', '250k', '-an', `site/assets/evolution/${slug}.webm`]);
execFileSync('rm', ['-rf', 'site/assets/evolution/.tmp']);
console.log('wrote', `site/assets/evolution/${slug}.webm`, statSync(`site/assets/evolution/${slug}.webm`).size, 'bytes');
await b.close(); srv.close();
