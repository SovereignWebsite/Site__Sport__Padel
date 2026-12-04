// node render.cjs <version dir with assets/> <out.mp4 | stills-dir> [--fps 30] [--size 1080] [--stills 1,5,9]
// Adapted from Site__Sport__Padel__Richard tools/reel/render.js (keeper gen 4): vertical 9:16, frames by go(t).
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const http = require('http'), fs = require('fs'), path = require('path');
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a.splice(i, 2)[1]; };
const fps = Number(opt('--fps', 30)), size = Number(opt('--size', 1080)), stills = opt('--stills', ''); const [dir, out] = a; const root = path.resolve(dir);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8778);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 400, height: 700 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://localhost:8778/'); await p.waitForFunction(() => document.body.dataset.ready || document.body.dataset.error, null, { timeout: 120000 });
  const err = await p.evaluate(() => document.body.dataset.error); if (err) throw new Error(err);
  const total = await p.evaluate(() => window.__reel.total);
  const frame = (t) => p.evaluate((t) => { window.__reel.go(t); return document.getElementById('out').toDataURL('image/jpeg', 0.92); }, t).then((u) => Buffer.from(u.slice(u.indexOf(',') + 1), 'base64'));
  if (stills) { fs.mkdirSync(out, { recursive: true }); for (const t of stills.split(',')) fs.writeFileSync(path.join(out, `t${t}.jpg`), await frame(Number(t))); }
  else {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', `scale=${size}:-2:flags=lanczos`, '-r', String(fps), '-movflags', '+faststart', '-map_metadata', '-1', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok) => ff.on('close', ok));
    for (let n = 0; n < Math.round(total * fps); n++) { const buf = await frame(n / fps); if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok)); }
    ff.stdin.end(); await done;
  }
  console.log('total', total, 'errors', JSON.stringify(errs)); await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
