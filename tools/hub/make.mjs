// Make the padel hub's pages from its data: site/data/{facts,news,sources,coaches}.json.
// node tools/hub/make.mjs    (after tools/hub/feeds.mjs; then bash tools/check.sh). No dependencies.
// Pages made here: / , /learn/ , /news/ , /coaches/ , /sources/ . The seeded pages (/start/, /agents/, /admin/,
// /policy/) and the Padel Studio's paths (/studio/, /tactics/, owned by b.padel.studio) are never written here.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const SITE = 'https://padel.sport.sovereignweb.site';
const NAME = 'Padel UK hub';
const J = (f) => JSON.parse(readFileSync(f, 'utf8'));
const facts = J('site/data/facts.json'), news = J('site/data/news.json'), sources = J('site/data/sources.json'), coaches = J('site/data/coaches.json');
const videos = existsSync('site/data/videos.json') ? J('site/data/videos.json') : { items: [] };
const events = existsSync('site/data/events.json') ? J('site/data/events.json') : { events: [], more: [] };
const archive = existsSync('site/data/news-archive.json') ? J('site/data/news-archive.json') : { items: [] };
const products = existsSync('site/data/products.json') ? J('site/data/products.json') : null;
const media = existsSync('site/data/media.json') ? J('site/data/media.json') : { images: {} };
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const studio = existsSync('site/tactics/index.html') ? '/tactics/' : existsSync('site/studio/index.html') ? '/studio/' : null;

// The Sovereign Website credit (top-right pop-up), copied from the seeded /admin/ page so it stays the family's own.
const seed = readFileSync('site/admin/index.html', 'utf8');
const famCss = (seed.match(/\/\* The Sovereign Website credit[\s\S]*?@media print\{\.family-credit\{display:none\}\}/) || [''])[0];
const famHtml = (seed.match(/<details class="family-credit">[\s\S]*?<\/details>/) || [''])[0];
if (!famCss || !famHtml) throw new Error('could not find the family credit in site/admin/index.html');

const NAV = [['/', 'Home'], ['/learn/', 'Learn'], ['/news/', 'News'], ['/watch/', 'Watch'], ['/events/', "What's on"], ...(products ? [['/products/', 'Products']] : []), ['/coaches/', 'Coaches'], ...(existsSync('site/tactics/index.html') ? [['/tactics/', 'Tactics']] : []), ...(existsSync('site/studio/index.html') ? [['/studio/', 'Studio']] : []), ['/sources/', 'Sources']];
const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });

function page({ path, title, desc, body, card }) {
  const url = SITE + path, img = `${SITE}${card || '/assets/share/card-1200x630.jpg'}`, full = path === '/' ? NAME : `${title} | ${NAME}`;
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(NAME)}: ${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="application/feed+json" title="Padel news, UK first (JSON Feed)" href="/feeds/news.json">
<link rel="alternate" type="application/rss+xml" title="Padel news, UK first (RSS)" href="/feeds/news.xml">
<link rel="stylesheet" href="/assets/hub.css">
<style>
${famCss}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${famHtml}
<div class="wrap">
<header class="top">
  <a class="brand" href="/"><span class="dot" aria-hidden="true"></span>${NAME}</a>
  <nav class="nav" aria-label="Main">
    ${nav}
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="site">
<nav aria-label="About this site">
  <a href="/sources/">Sources and feeds</a>
  <a href="/start/">Start here (for the owner)</a>
  <a href="/agents/">Use with your AI</a>
  <a href="/admin/">How this site was made</a>
  <a href="/policy/">How this site is governed</a>
</nav>
<p>Every fact here links to the page it came from, with the date it was read. News headlines link to their publishers; we keep only the headline and the date. Pictures marked "AI-made" were made with an AI model and show no real person or place.</p>
<p>A sovereign website, made with the <a href="https://sovereignwebsite.org/">open pattern</a> and kept by its own agent. Source: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel">github.com/SovereignWebsite/Site__Sport__Padel</a>.</p>
</footer>
</div>
${body.includes('data-padel-play') ? '<script src="/studio/embed.js" defer></script>\n' : ''}${body.includes('data-yt=') ? '<script src="/assets/watch.js" defer></script>\n' : ''}</body>
</html>
`;
}
function write(path, html) { const f = `site${path}index.html`; mkdirSync(`site${path}`, { recursive: true }); writeFileSync(f, html); console.log('wrote', f); }

const S = facts.sources;
const srcLink = (id) => { const s = S[id]; return `<a href="${esc(s.url)}">${esc(s.name)}</a>${s.primary ? '' : '<span class="badge">secondary source</span>'}, read ${day(facts.read)}`; };
const factList = (g) => `<ul class="facts">\n${g.facts.map((f) => `<li>${esc(f.text)}<span class="src">Source: ${srcLink(f.src)}</span></li>`).join('\n')}\n</ul>`;
const PLAYS = { serve: [['serve-and-move-in', 'Serve and move in']], walls: [['back-glass-defence', 'Defending off the back glass'], ['bandeja-and-recovery', 'The bandeja and recovery']], what: [['lob-to-take-net', 'The lob to take the net'], ['chiquita', 'The chiquita'], ['through-the-middle', 'Through the middle']] };
const EMBED = existsSync('site/studio/embed.js');
const embed = (id, theme = 'studio', view = 'top') => EMBED ? `<figure class="play"><div data-padel-play="${id}" data-theme="${theme}" data-view="${view}"></div><noscript><p><a href="/studio/play/?id=${id}">Open this play in the Studio</a>.</p></noscript></figure>` : '';
const plays = (id) => existsSync('site/studio/play/index.html') && PLAYS[id] ? `${['serve', 'walls'].includes(id) ? `<h3>See it played: ${PLAYS[id][0][1]}</h3>${embed(PLAYS[id][0][0])}` : ''}<p>${['serve', 'walls'].includes(id) ? 'More' : 'See it played'} in the Studio: ${PLAYS[id].slice(['serve', 'walls'].includes(id) ? 1 : 0).map(([k, t]) => `<a href="/studio/play/?id=${k}">${t}</a>`).join(', ') || `<a href="/tactics/">all the plays</a>`}.</p>` : '';
const group = (id) => facts.groups.find((g) => g.id === id);
const newsList = (items) => `<ul class="news">\n${items.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`).join('\n')}\n</ul>`;
const ukItems = news.items.filter((i) => sources.sources.find((s) => s.id === i.source)?.region === 'UK');

const hero = (key, fallback) => { const m = media.images[key]; return m
  ? `<section class="hero" aria-labelledby="h1"><img src="${esc(m.src)}" srcset="${esc(m.small)} 800w, ${esc(m.src)} ${m.w}w" sizes="(max-width: 68rem) 100vw, 68rem" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}"${key === 'home' ? ' fetchpriority="high"' : ' loading="lazy"'}><div class="shade"></div>${fallback}</section>\n<small class="ai">AI-made picture (${esc(m.model)}): it shows no real person, club or place.</small>`
  : `<section class="hero plain" aria-labelledby="h1">${fallback}</section>`; };

// Home
write('/', page({ path: '/', title: 'Home', desc: 'Everything padel, UK first: how to start, the rules with their sources, the latest UK padel news, and coaches with their own sites.',
  body: `${hero('home', `<div class="in"><span class="tag">UK first</span>
<h1 id="h1">Everything padel, in one place</h1>
<p>How to start, how it is played, what is happening in UK padel this week, and coaches with sites of their own. Every fact links to where it came from.</p>
<div class="btns"><a class="btn" href="/learn/">New to padel? Start here</a><a class="btn ghost" href="/news/">Latest UK news</a></div></div>`)}
<h2>Where do you start?</h2>
<p class="lead">Pick the one that sounds like you.</p>
<div class="grid">
<div class="card ball"><span class="kicker">Beginner</span><h3>Never played</h3><p>What padel is, the five rules that matter on day one, and how to book your first court in the UK.</p><a class="go" href="/learn/#start">Your first game</a></div>
<div class="card ball"><span class="kicker">Returning</span><h3>Played before</h3><p>The serve, the walls and the scoring, checked against the LTA's rules, plus the new Star Point.</p><a class="go" href="/learn/#serve">Brush up the rules</a></div>
<div class="card court"><span class="kicker">Coach</span><h3>You coach padel</h3><p>See coaches' own sites and get one of yours, under padel.sport.sovereignweb.site, kept by its own agent.</p><a class="go" href="/coaches/">For coaches</a></div>
</div>
<h2>UK padel this week</h2>
<p class="lead">Headlines from UK publishers, newest first. Read ${day(news.read)}. Follow them yourself: <a href="/feeds/news.xml">RSS</a> or <a href="/feeds/news.json">JSON Feed</a>.</p>
${newsList(ukItems.slice(0, 8))}
<p><a class="btn ghost" href="/news/">All the news</a></p>
${(() => { const up = events.events.filter((e) => e.end >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 3); return up.length ? `<h2>Coming up in the UK</h2>\n<ul class="news">${up.map((e) => `<li><a href="/events/">${esc(e.name)}</a><span class="meta">${esc(e.when)} · ${esc(e.place)}</span></li>`).join('\n')}</ul>` : ''; })()}
${videos.items.length ? `<h2>Watch</h2>\n<p class="lead">The newest padel videos from the LTA and the pro tour, as links to YouTube.</p>\n<ul class="news">${videos.items.slice(0, 4).map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`).join('\n')}</ul>\n<p><a class="btn ghost" href="/watch/">More to watch</a></p>` : ''}
<h2>Coaches with their own sites</h2>
<p class="lead">Each one is a Sovereign Website: the coach owns it, and its own AI agent keeps it.</p>
<div class="grid">
${coaches.coaches.map((c) => `<div class="card court"><span class="kicker">${esc(c.kind)}</span><h3>${esc(c.name)}</h3><p>${esc(c.line)}</p><a class="go" href="${esc(c.url)}">${esc(c.cta)}</a></div>`).join('\n')}
</div>
${studio ? `<h2>Tactics as animated plays</h2>\n<p class="lead">The Padel Studio draws classic plays on a court you can step through: the bandeja, the lob to take the net, the chiquita, defending off the back glass. Here is the lob, as a replay.</p>\n${embed('lob-to-take-net', 'broadcast', 'behind')}\n<div class="btns"><a class="btn" href="/tactics/">See the plays</a><a class="btn ghost" href="/studio/">Open the Studio</a></div>` : ''}
<h2>Quick facts</h2>
${factList(group('what'))}
<p><a href="/learn/">Everything about how padel is played</a></p>` }));

// Learn
write('/learn/', page({ path: '/learn/', title: 'Learn padel', desc: 'What padel is, the court, the serve, the walls, the kit and how to play your first session in the UK. Every fact with its source.',
  body: `${hero('learn', `<div class="in"><span class="tag">Learn</span><h1 id="h1">How padel is played</h1><p>From your first session to the Star Point. Every line links to the page it was read on, ${day(facts.read)}.</p></div>`)}
<ul class="toc">${facts.groups.map((g) => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join('')}</ul>
${facts.groups.map((g) => `<section aria-labelledby="g-${g.id}" id="${g.id}"><h2 id="g-${g.id}">${esc(g.title)}</h2>${g.id === 'court' ? court() : ''}\n${factList(g)}${plays(g.id)}</section>`).join('\n')}
<div class="note"><p><strong>The full rules.</strong> The International Padel Federation publishes the official Rules of Padel. Its site refused our automated reader on ${day(facts.read)}, so we quote nothing from it: read it yourself at <a href="https://www.padelfip.com/">padelfip.com</a>. The LTA's plain-English version is <a href="${esc(S['lta-rules'].url)}">LTA Padel: the rules</a>.</p></div>` }));

function court() {
  // Drawn to scale from the LTA's measurements: 20 m x 10 m, net across the middle. The service line distance is not
  // in a primary source we could read, so the drawing shows it only as "service line", not a number.
  return `<figure><svg class="court-svg" viewBox="0 0 420 220" role="img" aria-labelledby="court-t court-d"><title id="court-t">A padel court seen from above</title><desc id="court-d">A rectangle 20 metres long and 10 metres wide, walls all round, the net across the middle, a service line on each side and a centre line between the service lines.</desc>
<rect x="10" y="10" width="400" height="200" rx="4" fill="#1b4f9c"/><rect x="10" y="10" width="400" height="200" rx="4" fill="none" stroke="#9cc2ff" stroke-width="6"/>
<line x1="210" y1="10" x2="210" y2="210" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/>
<line x1="71" y1="10" x2="71" y2="210" stroke="#fff" stroke-width="2"/><line x1="349" y1="10" x2="349" y2="210" stroke="#fff" stroke-width="2"/>
<line x1="71" y1="110" x2="349" y2="110" stroke="#fff" stroke-width="2"/>
<circle cx="150" cy="70" r="6" fill="#d6f23a"/>
<text x="210" y="205" fill="#fff" font-size="11" text-anchor="middle" font-family="system-ui,sans-serif">net</text>
<text x="40" y="115" fill="#fff" font-size="10" text-anchor="middle" font-family="system-ui,sans-serif">back wall</text>
</svg><figcaption class="lead">20 m by 10 m, to scale, from the LTA's construction note. The walls are drawn in light blue.</figcaption></figure>`;
}

// News: UK first, grouped by where it happens; then the pro tours.
const srcOf = (id) => sources.sources.find((x) => x.id === id) || {};
const failed = news.report.filter((r) => !r.ok);
const NATIONS = ['Across the UK', 'New clubs', 'London', 'Scotland', 'Wales', 'Northern Ireland'];
const nationOf = (i) => srcOf(i.source).nation;
const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-');
const perNation = NATIONS.map((n) => [n, ukItems.filter((i) => nationOf(i) === n)]).filter(([, l]) => l.length);
write('/news/', page({ path: '/news/', title: 'Padel news', desc: 'The latest padel headlines, UK first: across the UK, new clubs, London, Scotland, Wales and Northern Ireland, then the pro tours. Each links to its publisher.',
  body: `${hero('news', `<div class="in"><span class="tag">News</span><h1 id="h1">Padel news, UK first</h1><p>${news.items.length} headlines from ${news.report.filter((r) => r.items && srcOf(r.source).type !== 'video').length} sources, read ${day(news.read)}. We keep the headline, the publisher and the date; the story is on the publisher's site.</p><div class="btns"><a class="btn" href="/feeds/news.xml">RSS feed</a><a class="btn ghost" href="/feeds/news.json">JSON Feed</a></div></div>`)}
<p><a class="btn ghost" href="/news/archive/">Week by week: the archive</a></p>\n<ul class="toc">${perNation.map(([n, l]) => `<li><a href="#${slug(n)}">${esc(n)} (${l.length})</a></li>`).join('')}<li><a href="#pro-tours">The pro tours</a></li></ul>
${perNation.map(([n, l]) => `<section aria-labelledby="h-${slug(n)}" id="${slug(n)}"><h2 id="h-${slug(n)}">${esc(n)}</h2>\n${newsList(l)}</section>`).join('\n')}
<section aria-labelledby="h-pro" id="pro-tours"><h2 id="h-pro">The pro tours</h2>
${newsList(news.items.filter((i) => !ukItems.includes(i)))}</section>
<div class="note"><p><strong>Where these come from.</strong> ${news.report.filter((r) => srcOf(r.source).type !== 'video').map((r) => `<a href="${esc(srcOf(r.source).url)}">${esc(srcOf(r.source).name)}</a> (${r.items})`).join(', ')}. A story found by two searches is shown once. The full list is on <a href="/sources/">Sources</a>.${failed.length ? ` Not read this time: ${failed.map((r) => esc(r.source)).join(', ')}; their last good headlines are kept.` : ''}</p></div>` }));

// News archive: the last 8 weeks, by week (Monday to Sunday, UK time), newest first.
const monday = (iso) => { const d = new Date(iso.slice(0, 10) + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const since = new Date(Date.now() - 56 * 864e5).toISOString();
const weeks = new Map(); for (const i of archive.items.filter((i) => i.published >= since)) { const w = monday(i.published); (weeks.get(w) || weeks.set(w, []).get(w)).push(i); }
const wk = [...weeks.entries()].sort((a, b) => b[0].localeCompare(a[0]));
write('/news/archive/', page({ path: '/news/archive/', title: 'News archive', desc: 'Every UK padel headline the hub has read, week by week, with links to the publishers.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">News archive</span><h1 id="h1">UK padel, week by week</h1><p>Every headline the hub has read in the last eight weeks: ${wk.reduce((t, [, l]) => t + l.length, 0)} so far, kept as they come in. The full record (${archive.items.length} headlines, 180 days) is open as <a href="/data/news-archive.json">news-archive.json</a>.</p></div></section>
<ul class="toc">${wk.map(([w, l]) => `<li><a href="#w-${w}">Week of ${day(w)} (${l.length})</a></li>`).join('')}</ul>
${wk.map(([w, l]) => `<section aria-labelledby="h-${w}" id="w-${w}"><h2 id="h-${w}">Week of ${day(w)}</h2>\n${newsList(l)}</section>`).join('\n')}` }));

// Watch: videos from public channels, as links only (an embed would bring another site's cookies).
const ytId = (u) => (u.match(/[?&]v=([A-Za-z0-9_-]{6,20})/) || u.match(/\/shorts\/([A-Za-z0-9_-]{6,20})/) || [])[1];
const vList = (items) => `<ul class="vids">\n${items.map((i) => { const id = ytId(i.url); return `<li>${id ? `<a class="yt" href="${esc(i.url)}" data-yt="${id}" data-title="${esc(i.title)}"><span>${esc(i.title)}</span></a>` : `<a href="${esc(i.url)}">${esc(i.title)}</a>`}<span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`; }).join('\n')}\n</ul>`;
const vBy = (id) => videos.items.filter((i) => i.source === id);
write('/watch/', page({ path: '/watch/', title: 'Watch padel', desc: 'The latest padel videos from the LTA\'s official padel channel and the Premier Padel tour, playing in place only when you press play.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Watch</span><h1 id="h1">Watch padel</h1><p>The newest videos from British padel's governing body and from the pro tour, read ${day(videos.read || news.read)}. Press play and the video plays here, from youtube-nocookie.com, without telling YouTube which page it is on. Nothing loads from YouTube until you press play, and this site sets no cookies.</p></div></section>
<h2>LTA Padel</h2>
<p class="lead">The LTA's official padel channel: British events, tips and the national tour.</p>
${vList(vBy('yt-lta-padel'))}
<h2>Premier Padel</h2>
<p class="lead">The professional tour: matches and replays, English commentary.</p>
${vList(vBy('yt-premier-padel'))}
<p>Want to see a play drawn rather than filmed? <a href="/tactics/">The tactics</a> step through classic plays on a court.</p>` }));

// What's on: UK events from pages we loaded; past ones move down by themselves at the next build.
const today = new Date().toISOString().slice(0, 10);
const evCard = (e) => `<div class="card court"><span class="kicker">${esc(e.when)}</span><h3>${esc(e.name)}</h3><p>${esc(e.place)}. Run by ${esc(e.by)}.</p><p><small>Source: <a href="${esc(e.source)}">${esc(new URL(e.source).host)}</a>, read ${day(events.read)}: “${esc(e.quote)}”</small></p></div>`;
const upcoming = events.events.filter((e) => e.end >= today).sort((a, b) => a.start.localeCompare(b.start));
const past = events.events.filter((e) => e.end < today).sort((a, b) => b.start.localeCompare(a.start));
write('/events/', page({ path: '/events/', title: "What's on", desc: 'UK padel events: the LTA Padel National League, the British Tour and more, each from its official page, with the date read.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">What's on</span><h1 id="h1">UK padel events</h1><p>Tournaments and finals around the UK, each from the organiser's or a news page we read on ${day(events.read)}. Dates can change: check the source before you travel.</p></div></section>
<h2>Coming up</h2>
${upcoming.length ? `<div class="grid">\n${upcoming.map(evCard).join('\n')}\n</div>` : '<p class="lead">Nothing confirmed for the coming weeks yet. See the official calendars below.</p>'}
<h2>Find more events</h2>
<p class="lead">The LTA says a tournament is confirmed once it is listed on its competitions portal. These are the official places to look:</p>
<ul class="toc">${events.more.map((m) => `<li><a href="${esc(m.url)}">${esc(m.name)}</a></li>`).join('')}</ul>
${past.length ? `<h2>Recently</h2>\n<div class="grid">\n${past.map(evCard).join('\n')}\n</div>` : ''}` }));

// Products: rackets (sourced guidance and the owner's case study) and arm care. No affiliate links, no prices.
if (products) {
  const P = products.sources;
  const ps = (id) => `<a href="${esc(P[id].url)}">${esc(P[id].name)}</a>`;
  const pcard = (x) => `<div class="card court"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><p><small>Source: ${ps(x.src)}${x.src2 ? `; ${ps(x.src2)}` : ''}, read ${day(products.read)}</small></p></div>`;
  write('/products/', page({ path: '/products/', title: 'Products', desc: 'Choosing a padel racket, grips and arm care, from the LTA and NHS guidance, with a real player as a case study. No affiliate links, no paid placement.',
    body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Products</span><h1 id="h1">Rackets, grips and arm care</h1><p>What to look for, from the LTA's equipment guide and the NHS, a real player's choice as a case study, and UK shops to buy from. Nothing here is paid for.</p></div></section>
<div class="note"><p><strong>How we choose.</strong> Every line comes from a page we read, linked with the date. The case study uses only the words of the player and his coaches. <strong>No link on this page earns us money</strong>: no affiliate links, no sponsored places, no paid placement. We show no prices: they change, so check the shop.</p></div>
<h2 id="rackets">Choosing a racket</h2>
<div class="grid">\n${products.rackets.map(pcard).join('\n')}\n</div>
<h2 id="case-study">Case study: choosing with your coaches</h2>
<p class="lead">${esc(products.case_study.who)}</p>
<div class="tablewrap"><table><tbody>
${products.case_study.fields.map((f) => `<tr><th scope="row">${esc(f.label)}</th><td>${f.value ? esc(f.value) : '<em>Not yet: waiting for Dinis and his coaches.</em>'}</td></tr>`).join('\n')}
</tbody></table></div>
<p><small>${esc(products.case_study.note)}</small></p>
<h2 id="arm-care">Grips and arm care</h2>
<div class="note"><p><strong>Not medical advice.</strong> If your elbow, wrist or shoulder hurts, see a physiotherapist or doctor. We repeat what the NHS and the Chartered Society of Physiotherapy say; we make no claims of our own.</p></div>
<div class="grid">\n${products.care.map(pcard).join('\n')}\n</div>
<h2 id="shops">Where to buy in the UK</h2>
<p class="lead">UK shops with a padel racket range, each page checked on ${day(products.read)}. Listed in no order of preference; none pays us.</p>
<ul class="news">\n${products.shops.map((x) => `<li><a href="${esc(x.url)}">${esc(x.name)}</a><span class="meta">${esc(x.note)}</span></li>`).join('\n')}\n</ul>` }));
}

// Coaches
write('/coaches/', page({ path: '/coaches/', title: 'Coaches', desc: 'Padel coaches with their own Sovereign Websites, and how a coach can get one under padel.sport.sovereignweb.site, kept by its own AI agent.',
  body: `${hero('coaches', `<div class="in"><span class="tag">Coaches</span><h1 id="h1">A site of your own, kept for you</h1><p>Each coach here owns their site: its words, its pictures, its address. An AI agent keeps it up to date, and the coach has the final say on every line.</p><div class="btns"><a class="btn" href="#yours">Get your own</a></div></div>`)}
<h2>The sites</h2>
<div class="grid">
${coaches.coaches.map((c) => `<div class="card court"><span class="kicker">${esc(c.kind)}</span><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><p><small>${esc(c.source)}</small></p><a class="go" href="${esc(c.url)}">${esc(c.cta)}</a></div>`).join('\n')}
</div>
${coaches.tools && existsSync('site/studio/index.html') ? `<h2>Tools you can use today</h2>\n<p class="lead">Free, in your browser, from the Padel Studio. Nothing to install, no account, no cookies.</p>\n<div class="grid">\n${coaches.tools.map((t) => `<div class="card ball"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p><a class="go" href="${esc(t.url)}">Open</a></div>`).join('\n')}\n</div>` : ''}
<section id="yours" aria-labelledby="h-yours"><h2 id="h-yours">How a coach gets their own site</h2>
<ol class="lead">
${coaches.steps.map((s) => `<li>${esc(s)}</li>`).join('\n')}
</ol>
<div class="note"><p><strong>Nothing about you goes on this hub without your say.</strong> Your card here uses your own site's words. Ask for your site through the <a href="https://sovereignwebsite.ai/">Sovereign Website</a> team.</p></div></section>` }));

// Sources
write('/sources/', page({ path: '/sources/', title: 'Sources and feeds', desc: 'Every source the padel hub reads or cites, with its link and the date read, and the hub\'s own news feeds to follow.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Sources</span><h1 id="h1">Where everything comes from</h1><p>The news feeds we read at every update, the pages behind each fact, and our own feeds for you to follow.</p></div></section>
<h2>News feeds we read</h2>
<div class="tablewrap"><table><thead><tr><th scope="col">Source</th><th scope="col">What it is</th><th scope="col">Last read</th></tr></thead><tbody>
${sources.sources.map((s) => { const r = news.report.find((x) => x.source === s.id); return `<tr><td><a href="${esc(s.url)}">${esc(s.name)}</a></td><td>${esc(s.kind)}. ${esc(s.note)}</td><td>${r ? `${day(r.read)}, ${r.items} headlines${r.ok ? '' : ' (kept from before: ' + esc(r.error) + ')'}` : 'Linked, not read'}</td></tr>`; }).join('\n')}
</tbody></table></div>
<h2>Pages behind the facts</h2>
<ul class="facts">
${Object.values(S).map((s) => `<li><a href="${esc(s.url)}">${esc(s.name)}</a>${s.primary ? '' : '<span class="badge">secondary source</span>'}<span class="src">Read ${day(facts.read)}</span></li>`).join('\n')}
</ul>
<h2>Follow the hub</h2>
<p class="lead">Our news, as feeds for your reader or your own AI: <a href="/feeds/news.xml">RSS 2.0</a> and <a href="/feeds/news.json">JSON Feed 1.1</a>. The data behind every page is open too: <a href="/data/facts.json">facts.json</a>, <a href="/data/news.json">news.json</a>, <a href="/data/news-archive.json">news-archive.json</a>, <a href="/data/sources.json">sources.json</a>, <a href="/data/coaches.json">coaches.json</a>, <a href="/data/videos.json">videos.json</a>, <a href="/data/events.json">events.json</a>, <a href="/data/products.json">products.json</a>.</p>
<p class="lead">Know a UK padel source with a feed we should read? It goes in <a href="https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/site/data/sources.json">sources.json</a>.</p>` }));
