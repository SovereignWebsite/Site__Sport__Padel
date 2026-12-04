// node render.js <assembled dir> <out.mp4 | stills dir> [--stills 1,4.05,...] [--from s --to s] [--query "clipin=3.2"]
// Seeks go(t) frame by frame at 30 fps and pipes JPEG frames to ffmpeg (1080x1920, H.264). Same frames every run.
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const http = require('http'), fs = require('fs'), path = require('path');
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a.splice(i, 2)[1]; };
const stills = opt('--stills', ''), from = Number(opt('--from', 0)), to = opt('--to', ''), query = opt('--query', ''); const [dir, out] = a; const root = path.resolve(dir);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.otf': 'font/otf', '.mp4': 'video/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  const st = fs.statSync(f), m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''); r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('accept-ranges', 'bytes');
  if (m) { const s = +m[1], e = m[2] ? +m[2] : st.size - 1; r.statusCode = 206; r.setHeader('content-range', `bytes ${s}-${e}/${st.size}`); r.setHeader('content-length', e - s + 1); if (q.method === 'HEAD') return r.end(); return fs.createReadStream(f, { start: s, end: e }).pipe(r); }
  r.setHeader('content-length', st.size); if (q.method === 'HEAD') return r.end(); fs.createReadStream(f).pipe(r); }).listen(8778);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://localhost:8778/' + (query ? '?' + query : '')); await p.waitForSelector('body[data-ready]', { timeout: 180000 });
  const total = await p.evaluate(() => window.__reel.total), fps = await p.evaluate(() => window.__reel.fps);
  const frame = (t) => p.evaluate(async (t) => { await window.__reel.go(t); return document.getElementById('out').toDataURL('image/jpeg', 0.92); }, t).then((u) => Buffer.from(u.slice(u.indexOf(',') + 1), 'base64'));
  if (stills) { fs.mkdirSync(out, { recursive: true }); for (const t of stills.split(',')) fs.writeFileSync(path.join(out, `t${Number(t).toFixed(2).padStart(5, '0')}.jpg`), await frame(Number(t))); }
  else {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', '-map_metadata', '-1', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok) => ff.on('close', ok)); const end = to ? Number(to) : total;
    for (let n = Math.round(from * fps); n < Math.round(end * fps); n++) { const buf = await frame(n / fps); if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok)); }
    ff.stdin.end(); await done;
  }
  console.log('total', total, 'errors', JSON.stringify(errs)); await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
