// Build _site from site/: copy it, write version.json, and put the version chip on every page.
// node .github/ci/build.mjs   (env: SITE_VERSION, GITHUB_SHA, GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID)
// The version is made by this pipeline from the git tags, never typed by hand. The chip's CSS is a file
// (/assets/sws-version.css), not inline, so a strict style-src 'self' policy needs no exception (security.b, review 001). Seeded by SovereignWebsite__IaC.
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
const e = process.env;
const version = e.SITE_VERSION || 'v0.0.0';
const commit = (e.GITHUB_SHA || 'local').slice(0, 7);
const date = new Date().toISOString().slice(0, 10);
// A gated (vault) site (SWS_GATE=1, set in its pages.yml) publishes no run link: the run's address carries the
// repository's name, which may say more than the holding page (security.b, review 026). Its chip points at /version.json.
const run = e.GITHUB_RUN_ID && e.SWS_GATE !== '1' ? `${e.GITHUB_SERVER_URL}/${e.GITHUB_REPOSITORY}/actions/runs/${e.GITHUB_RUN_ID}` : '';
rmSync('_site', { recursive: true, force: true });
cpSync('site', '_site', { recursive: true });
writeFileSync('_site/version.json', JSON.stringify({ version, commit, date, run, built_at: new Date().toISOString() }, null, 1) + '\n');
const chip = `<a class="sws-version" href="${run || '/version.json'}" title="This build: its checks and its deploy">${version} · ${commit} · ${date}</a>`;
const css = '.sws-version{display:block;width:max-content;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;text-align:center;margin:1.5rem auto 1rem;padding:.15rem .55rem;border:1px solid rgba(127,127,127,.35);border-radius:999px;font:11px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:inherit;font-size:11px;text-decoration:none}.sws-version:hover,.sws-version:focus-visible{text-decoration:underline}@media print{.sws-version{display:none}}@media (max-width:599px){.sws-version{font-size:15px}}';
mkdirSync('_site/assets', { recursive: true });
writeFileSync('_site/assets/sws-version.css', css + '\n');
// Every local stylesheet link carries ?v=<hash of the file>, so a browser never keeps a stale copy after a deploy
// (Dinis saw TauGuard's picker as a black block on a cached stylesheet, 25 Nov 2026; a.design's picker standard).
const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10);
const link = `<link rel="stylesheet" href="/assets/sws-version.css?v=${hash('_site/assets/sws-version.css')}">`;
const versioned = (s, page) => s.replace(/<link\b[^>]*>/gi, (tag) => {
  if (!/\brel=["']?stylesheet\b/i.test(tag)) return tag;
  return tag.replace(/\bhref=(["'])([^"'?#]+\.css)\1/i, (m, q, href) => {
    if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(href)) return m; // another host: left as it is
    const f = href.startsWith('/') ? join('_site', href) : resolve(dirname(page), href);
    try { return `href=${q}${href}?v=${hash(f)}${q}`; } catch { return m; } // a missing file: quality.mjs reports it
  });
});
// Studio pages in the chosen design (Dinis's test 6; agreed with cl-8.padel.studio, its studio.css maps the tokens, 456f5da).
// Made here, into _site only and never committed, so each copy is always the Studio's latest page: /designs/N/<page>
// for N 2 to 5, the page unchanged but for the design's class and stylesheet. Then every page under /designs/N/
// links to the copies that exist (the design picker's own cards are left alone). Canonical stays the plain page.
{
  const STUDIO_IN_DESIGNS = ['/studio/', '/tactics/', '/studio/open/', '/studio/templates/']; // /studio/sheet/ waits: its plain page scrolls sideways at 195 px and its white .splay cards fail d4 dark (sent to the studio)
  const exists = (f) => { try { readFileSync(f); return true; } catch { return false; } };
  for (const P of STUDIO_IN_DESIGNS) { const src = join('_site', P, 'index.html'); if (!exists(src)) continue;
    const html = readFileSync(src, 'utf8');
    for (const N of [2, 3, 4, 5]) {
      let c = html.replace(/<body\b([^>]*)>/i, (m, a) => /\bclass="/.test(a) ? `<body${a.replace(/\bclass="/, `class="d${N} `)}>` : `<body${a} class="d${N}">`);
      c = c.replace(/<link rel="stylesheet" href="\/studio\/assets\/studio\.css">/, (m) => `<link rel="stylesheet" href="/assets/designs/d${N}.css">\n${m}`);
      mkdirSync(join('_site', 'designs', String(N), P), { recursive: true }); writeFileSync(join('_site', 'designs', String(N), P, 'index.html'), c);
    }
  }
  const keepIn = (h, N) => h.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (m, path, rest = '') => !path.startsWith('/designs/') && path.endsWith('/') && exists(join('_site', 'designs', String(N), path, 'index.html')) ? `href="/designs/${N}${path}${rest}"` : m);
  const inDesign = (d, N) => { for (const x of readdirSync(d, { withFileTypes: true })) { const f = join(d, x.name); if (x.isDirectory()) inDesign(f, N); else if (x.name === 'index.html') {
    const h = readFileSync(f, 'utf8'), i = h.indexOf('<aside class="pbar"'), j = h.indexOf('</aside>', i);
    writeFileSync(f, i < 0 ? keepIn(h, N) : keepIn(h.slice(0, i), N) + h.slice(i, j) + keepIn(h.slice(j), N)); } } };
  for (const N of [2, 3, 4, 5]) if (exists(join('_site', 'designs', String(N), 'index.html'))) inDesign(join('_site', 'designs', String(N)), N);
}
let n = 0;
const walk = (d) => { for (const x of readdirSync(d, { withFileTypes: true })) { const p = join(d, x.name); if (x.isDirectory()) walk(p); else if (x.name.endsWith('.html')) {
  let s = readFileSync(p, 'utf8');
  if (/<meta\s+http-equiv="refresh"/i.test(s)) continue;
  s = versioned(s.replace(/<a class="sws-version"[^>]*>[^<]*<\/a>/g, '').replace(/<link rel="stylesheet" href="\/assets\/sws-version\.css(\?v=[0-9a-f]+)?">\n?/g, ''), p).replace(/<\/head>/i, `${link}\n</head>`);
  // Inside the page's footer (a landmark), or in a footer of its own: axe's "region" rule (design.b, 20 Nov 2026).
  const last = s.lastIndexOf('</footer>');
  s = last >= 0 ? s.slice(0, last) + `${chip}\n` + s.slice(last) : s.replace(/<\/body>/i, `<footer class="sws-version-foot">${chip}</footer>\n</body>`);
  writeFileSync(p, s); n++;
} } };
walk('_site');
console.log(`built _site: ${version} · ${commit} · ${date}, chip on ${n} pages`);
