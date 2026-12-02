// Freeze the Studio's code for one look of the plays, so it still runs exactly as it did, beside later looks.
// node tools/hub/freeze.mjs <slug> <figures on|off>
// Copies the files the embed needs (studio/embed.js, studio/assets/padel.js, ui.js, [figures.js], tactics/plays.js)
// to site/design/evolution/<slug>/code/, keeping their layout so embed.js finds them, and writes manifest.json
// (each file's source path, last commit and sha256). The page itself is made by make.mjs from evolution.json.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
const [slug, fig = 'on'] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(slug || '')) { console.error('usage: freeze.mjs <slug> <figures on|off>'); process.exit(1); }
const files = ['studio/embed.js', 'studio/assets/padel.js', 'studio/assets/ui.js', ...(fig === 'on' ? ['studio/assets/figures.js'] : []), ...(existsSync('site/studio/assets/legible.js') ? ['studio/assets/legible.js'] : []), 'tactics/plays.js'];
const out = `site/design/evolution/${slug}/code`;
const manifest = { slug, figures: fig === 'on', frozen: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), from: 'SovereignWebsite/Site__Sport__Padel, made by b.padel.studio; frozen by b.site.padel', files: [] };
for (const f of files) {
  const src = `site/${f}`, dst = `${out}/${f}`; mkdirSync(dst.replace(/\/[^/]+$/, ''), { recursive: true }); copyFileSync(src, dst);
  const commit = execFileSync('git', ['log', '-1', '--format=%h', '--', src], { encoding: 'utf8' }).trim();
  manifest.files.push({ path: f, source: `site/${f}`, commit, sha256: createHash('sha256').update(readFileSync(src)).digest('hex') });
}
writeFileSync(`site/design/evolution/${slug}/manifest.json`, JSON.stringify(manifest, null, 1) + '\n');
console.log('froze', slug, manifest.files.map((x) => `${x.path}@${x.commit}`).join(' '));
