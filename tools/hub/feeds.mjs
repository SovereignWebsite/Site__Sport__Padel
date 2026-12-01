// Read every live feed in site/data/sources.json and write the hub's news:
//   site/data/news.json      the items, newest first, each with its source and the time it was read
//   site/feeds/news.json     the same as a JSON Feed 1.1, for anyone to follow
//   site/feeds/news.xml      the same as RSS 2.0
// Only the headline, the link, the publisher and the date are kept: never the article's text or pictures.
// node tools/hub/feeds.mjs    (run by the keeper at each wake, before tools/hub/make.mjs; no dependencies)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const SITE = 'https://padel.sport.sovereignweb.site';
const src = JSON.parse(readFileSync('site/data/sources.json', 'utf8'));
const old = existsSync('site/data/news.json') ? JSON.parse(readFileSync('site/data/news.json', 'utf8')) : { items: [] };
const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');

const ent = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? ent(m[1]).replace(/<[^>]+>/g, '').trim() : ''; };
// House style: no em dashes in what we show, even in a publisher's headline.
const clean = (s) => s.replace(/\s*—\s*/g, ': ').replace(/\s+/g, ' ').trim();

async function read(s) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
  const r = await fetch(s.feed, { signal: ctl.signal, headers: { 'user-agent': 'padel-hub-feed-reader (+https://padel.sport.sovereignweb.site/sources/)' } });
  clearTimeout(t);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const xml = await r.text();
  const inc = s.filter ? new RegExp(s.filter, 'i') : null, exc = s.exclude ? new RegExp(s.exclude, 'i') : null;
  const out = [];
  if (s.type === 'video') {
    for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const title = clean(tag(m[1], 'title')); const link = (m[1].match(/<link rel="alternate" href="([^"]+)"/) || [])[1]; const date = new Date(tag(m[1], 'published'));
      if (!title || !/^https:\/\/www\.youtube\.com\//.test(link || '') || isNaN(date)) continue;
      if (inc && !inc.test(title)) continue; if (exc && exc.test(title)) continue;
      out.push({ id: link, title, url: link, publisher: s.name.replace(/ on YouTube$/, ''), source: s.id, type: 'video', published: date.toISOString().replace(/\.\d+Z$/, 'Z'), read: now });
      if (out.length >= (s.max || 10)) break;
    }
    return out;
  }
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    let title = clean(tag(m[1], 'title')); const link = tag(m[1], 'link'); const date = new Date(tag(m[1], 'pubDate'));
    let publisher = clean(tag(m[1], 'source')) || s.name;
    // Google News puts " - Publisher" on the end of the title; keep it as the publisher.
    if (s.id.startsWith('gnews')) { const i = title.lastIndexOf(' - '); if (i > 0) { publisher = publisher === s.name ? title.slice(i + 3) : publisher; title = title.slice(0, i); } }
    if (!title || !/^https:\/\//.test(link) || isNaN(date)) continue;
    if (inc && !inc.test(title)) continue;
    if (exc && exc.test(title)) continue;
    out.push({ id: link, title, url: link, publisher, source: s.id, published: date.toISOString().replace(/\.\d+Z$/, 'Z'), read: now });
    if (out.length >= (s.max || 10)) break;
  }
  return out;
}

const report = [];
let items = [];
for (const s of src.sources.filter((x) => x.live && x.feed)) {
  try { const got = await read(s); items.push(...got); report.push({ source: s.id, read: now, items: got.length, ok: true }); }
  catch (e) {
    // A feed that fails keeps its last good items, so one bad night never empties the page.
    const kept = old.items.filter((i) => i.source === s.id); items.push(...kept);
    report.push({ source: s.id, read: now, items: kept.length, ok: false, error: String(e.message || e) });
  }
}
// One story, one line: drop repeats of the same headline from different feeds.
const seen = new Set();
items = items.filter((i) => { const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, ''); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => b.published.localeCompare(a.published));
const videos = items.filter((i) => i.type === 'video'); items = items.filter((i) => i.type !== 'video');
writeFileSync('site/data/videos.json', JSON.stringify({ about: 'Padel videos from public YouTube channels listed in /data/sources.json. Links only: nothing is embedded or copied.', read: now, items: videos }, null, 1) + '\n');

// The archive: every headline ever read stays (first_seen kept), so the hub builds up a record of UK padel news
// over time instead of forgetting what fell off a feed. Kept for 180 days; the archive page shows the last 8 weeks.
const AR = 'site/data/news-archive.json';
const arOld = existsSync(AR) ? JSON.parse(readFileSync(AR, 'utf8')).items : old.items.map((i) => ({ ...i, first_seen: i.read }));
const key = (i) => i.title.toLowerCase().replace(/[^a-z0-9]/g, '');
const byKey = new Map(arOld.map((i) => [key(i), i]));
for (const i of items) { const k = key(i); byKey.set(k, { ...i, first_seen: byKey.get(k)?.first_seen || now }); }
const cutoff = new Date(Date.now() - 180 * 864e5).toISOString();
const archive = [...byKey.values()].filter((i) => i.published >= cutoff).sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3000);
writeFileSync(AR, JSON.stringify({ about: 'Every padel headline the hub has read, kept 180 days: headline, link, publisher, date, and when we first saw it. Read by tools/hub/feeds.mjs.', read: now, count: archive.length, items: archive }, null, 1) + '\n');

writeFileSync('site/data/news.json', JSON.stringify({ about: 'Padel headlines read by tools/hub/feeds.mjs from the sources in /data/sources.json. Headline, link, publisher and date only; the story is on the publisher\'s site.', read: now, report, items }, null, 1) + '\n');
mkdirSync('site/feeds', { recursive: true });
const jf = { version: 'https://jsonfeed.org/version/1.1', title: 'Padel news, UK first', home_page_url: `${SITE}/news/`, feed_url: `${SITE}/feeds/news.json`, language: 'en-GB',
  description: 'Padel headlines from UK and world sources, each linking to the publisher. Kept by the padel hub\'s agent.',
  items: items.map((i) => ({ id: i.id, url: i.url, title: i.title, date_published: i.published, authors: [{ name: i.publisher }], tags: [i.source] })) };
writeFileSync('site/feeds/news.json', JSON.stringify(jf, null, 1) + '\n');
const x = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">\n<channel>\n<title>Padel news, UK first</title>\n<link>${SITE}/news/</link>\n<description>${x(jf.description)}</description>\n<language>en-gb</language>\n<lastBuildDate>${new Date(now).toUTCString()}</lastBuildDate>\n`
  + items.map((i) => `<item><title>${x(i.title)}</title><link>${x(i.url)}</link><guid isPermaLink="false">${x(i.id)}</guid><pubDate>${new Date(i.published).toUTCString()}</pubDate><dc:creator>${x(i.publisher)}</dc:creator><category>${x(i.source)}</category></item>`).join('\n')
  + `\n</channel>\n</rss>\n`;
writeFileSync('site/feeds/news.xml', rss);
for (const r of report) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.source}: ${r.items} items${r.error ? ' (' + r.error + ')' : ''}`);
console.log(`news: ${items.length} items, archive: ${archive.length}, videos: ${videos.length}, read ${now}`);
