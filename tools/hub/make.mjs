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

const NAV = [['/', 'Home'], ['/learn/', 'Learn'], ['/try/', 'Try it'], ['/news/', 'News'], ['/watch/', 'Watch'], ['/events/', "What's on"], ...(products ? [['/products/', 'Products']] : []), ['/coaches/', 'Coaches'], ...(existsSync('site/tactics/index.html') ? [['/tactics/', 'Tactics']] : []), ...(existsSync('site/studio/index.html') ? [['/studio/', 'Studio']] : []), ['/sources/', 'Sources']];
const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });

let HOME_BODY = '';
const DESIGNS = [[1, 'Court', 'The photo-led front door: one big picture, then the way in.'], [2, 'Scoreboard', 'Dark first. The hub as a match scoreboard: real counts as the score, headlines on the ticker.'], [3, 'Court Plan', 'The page drawn as a court from above: play on one side of the net, follow on the other.'], [4, 'Order of Play', 'A tournament programme: this week first, then the news, then the player notes.'], [5, 'Brief', 'Plain and printable, for people in a hurry.']];
// The picker (design.b chooser-check: "Choose a design"). On the home pages each card opens that design's home; on any
// other page it opens the same page in that design (design 1 is the plain address), so the choice holds (Dinis's test 6).
const inDesign = (n, path) => n > 1 ? `/designs/${n}${path}` : path;
const picker = (cur, path) => `<aside class="pbar" aria-label="Design picker"><details class="picker"><summary>Choose a design</summary><div class="ppanel"><ul>${DESIGNS.map(([n, t, i]) => `<li><a class="pcard" href="${path ? inDesign(n, path) : `/designs/${n}/`}"${n === cur ? ' aria-current="page"' : ''}><img src="/assets/designs/d${n}.webp" width="234" height="506" alt="Design ${n}, ${t}: a screenshot of its first screen on a phone" loading="lazy"><span class="pname">${n}. ${t}${n === 1 ? ' (current default)' : ''}</span><span class="pidea">${i}</span></a></li>`).join('')}</ul><a class="pall" href="/designs/">All five, side by side</a></div></details></aside>`;
// Dinis's test 6 (design.b hub round 2): a design chosen on the hub holds on every page. Each page made here is also
// written once per design 2 to 5 at /designs/N/<path>, with that design's stylesheet, and its links to the hub's own
// pages keep the /designs/N/ prefix. Its canonical address stays the plain page. No cookies, no storage, no script.
const MADE = [];
function page(o) {
  const { path, title, desc, body, card, variant } = o;
  let { css, bodyClass, design } = o;
  if (path === '/') HOME_BODY = body;
  if (!variant && !path.startsWith('/designs/')) MADE.push(o);
  const home = path === '/' || /^\/designs\/\d\/$/.test(path);
  let dcss = null;
  if (variant) { dcss = `/assets/designs/d${variant}.css`; bodyClass = [`d${variant}`, bodyClass].filter(Boolean).join(' '); design = variant; }
  const cur = design === 0 ? 0 : design || 1;
  const url = SITE + (o.canon || path), img = `${SITE}${card || '/assets/share/card-1200x630.jpg'}`, full = path === '/' ? NAME : `${title} | ${NAME}`;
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
<script src="/assets/menus.js" defer></script>
${cur ? '<link rel="stylesheet" href="/assets/picker.css">\n' : ''}${dcss ? `<link rel="stylesheet" href="${dcss}">\n` : ''}${css ? `<link rel="stylesheet" href="${css}">\n` : ''}<style>
${famCss}
</style>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${cur ? picker(cur, home ? null : (o.canon || path)) + '\n' : ''}${famHtml}
<div class="wrap">
<header class="top">
  <a class="brand" href="/"><span class="dot" aria-hidden="true"></span>${NAME}</a>
  <button class="menubtn" type="button" aria-expanded="false" aria-controls="mainnav" hidden>Menu</button>
  <nav class="nav" id="mainnav" aria-label="Main">
    ${nav}
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="site">
<nav aria-label="About this site">
  <a href="/sources/">Sources and feeds</a>
  <a href="/designs/">Five designs</a>
  <a href="/design/maturity/">Design maturity</a>
  <a href="/design/evolution/">How the plays have evolved</a>
  <a href="/start/">Start here (for the owner)</a>
  <a href="/agents/">Use with your AI</a>
  <a href="/admin/">How this site was made</a>
  <a href="/policy/">How this site is governed</a>
  <a href="/admin/research/">Research</a>
</nav>
<p>Every fact here links to the page it came from, with the date it was read. News headlines link to their publishers; we keep only the headline and the date. Pictures marked "AI-made" were made with an AI model and show no real person or place.</p>
<p>Our own words, code and drawings are shared under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>: use them with credit. Headlines stay their publishers', and each coach's photos stay the coach's.</p>
<p>A sovereign website, made with the <a href="https://sovereignwebsite.org/">open pattern</a> and kept by its own agent. Source: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel">github.com/SovereignWebsite/Site__Sport__Padel</a>.</p>
</footer>
</div>
${body.includes('data-padel-play') && !body.includes('data-frozen') ? '<script src="/studio/embed.js" defer></script>\n' : ''}${body.includes('data-padel-film=') ? '<script src="/studio/film-embed.js" defer></script>\n' : ''}${body.includes('data-padel-levels') ? '<script src="/lib/level-finder.js" defer></script>\n' : ''}${body.includes('data-padel-shots') ? '<script src="/lib/court-lab.js" defer></script>\n' : ''}${body.includes('data-yt=') ? '<script src="/assets/watch.js" defer></script>\n' : ''}</body>
</html>
`;
}
const OUT = new Map();
function write(path, html) { OUT.set(path, html); }

const S = facts.sources;
const srcLink = (id) => { const s = S[id]; return `<a href="${esc(s.url)}">${esc(s.name)}</a>${s.primary ? '' : '<span class="badge">secondary source</span>'}, read ${day(facts.read)}`; };
const factList = (g) => `<ul class="facts">\n${g.facts.map((f) => `<li>${esc(f.text)}<span class="src">Source: ${srcLink(f.src)}</span></li>`).join('\n')}\n</ul>`;
const PLAYS = { serve: [['serve-and-move-in', 'Serve and move to the net']], walls: [['back-glass-defence', 'Defending off the back glass'], ['bandeja-and-recovery', 'The bandeja and the recovery']], what: [['lob-to-take-net', 'The lob to take the net'], ['chiquita', 'The chiquita'], ['through-the-middle', 'Through the middle']] };
const EMBED = existsSync('site/studio/embed.js');
const embed = (id, theme = 'studio', view = 'behind') => EMBED ? `<figure class="play"><div data-padel-play="${id}" data-theme="${theme}" data-view="${view}" data-figures="on"></div><noscript><p><a href="/studio/play/?id=${id}">Open this play in the Studio</a>.</p></noscript></figure>` : '';
// Every Studio play sits beside the rule it shows; each starts only when pressed (WCAG 2.2.2).
const plays = (id) => existsSync('site/studio/play/index.html') && PLAYS[id] ? `${PLAYS[id].map(([k, t]) => `<details class="playfold"><summary>See it played: ${t}</summary>${embed(k)}</details>`).join('\n')}<p>Each play, with its variations, step by step in the Studio: <a href="/tactics/">all the plays</a>.</p>` : '';
const group = (id) => facts.groups.find((g) => g.id === id);
const newsList = (items) => `<ul class="news">\n${items.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`).join('\n')}\n</ul>`;
const ukItems = news.items.filter((i) => sources.sources.find((s) => s.id === i.source)?.region === 'UK');
const ukWeekAll = ukItems.filter((i) => i.published >= new Date(Date.now() - 7 * 864e5).toISOString());

const hero = (key, fallback) => { const m = media.images[key]; return m
  ? `<section class="hero" aria-labelledby="h1"><img src="${esc(m.src)}" srcset="${esc(m.small)} 800w, ${esc(m.src)} ${m.w}w" sizes="(max-width: 68rem) 100vw, 68rem" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}"${key === 'home' ? ' fetchpriority="high"' : ' loading="lazy"'}><div class="shade"></div>${fallback}</section>\n<small class="ai">AI-made picture (${esc(m.model)}): it shows no real person, club or place.</small>`
  : `<section class="hero plain" aria-labelledby="h1">${fallback}</section>`; };

// Home
// Find a coach: in every design (design.b round 1, fix 1). Only what is read: the LTA's finder and how to filter it,
// and each coach's own site with what it does not list yet. No area or price is invented. Coaching here is for adults (Dinis, 1 December 2026).
const F = coaches.find;
// More help in the coach box (design.b round 7, fix 3): how to use the finder and what to ask. Questions, not claims; no prices.
const ASK = ['Do you coach adults who are new to padel?', 'Is it a group or a one-to-one session, and for how long?', 'What does a session cost, and is the court hire included?', 'Can I borrow a racket for the first session?', 'Do you also coach juniors, or can you suggest someone who does?'];
const STEPS = [`Open the <a href="${esc(F.url)}">${esc(F.name)}</a>.`, 'Filter by Qualification, then Padel, then Level 2.', 'Pick two or three near you and ask them the questions below.'];
const coachHelp = (kind = 'card', jr = '') => kind === 'brief'
  ? `<p>To ask a coach:</p><ul>${ASK.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
  : kind === 'card' ? `<details class="playfold coachfold"><summary>How to choose a coach: three steps and five questions</summary><div class="coachhelp">${jr ? `<p>${esc(jr)}</p>` : ''}<ol>${STEPS.map((x) => `<li>${x}</li>`).join('')}</ol><ul>${ASK.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></details>`
  : `<details class="playfold coachfold coachfold-${kind}"><summary>${kind === 'board' ? 'How to book a coach: three moves and five questions' : kind === 'order' ? 'Procedure, and questions for the coach' : 'How to choose a coach: three steps and five questions'}</summary><div class="coachhelp coachhelp-${kind}">${jr ? `<p class="cjr">${esc(jr)}</p>` : ''}<div><h3>${kind === 'board' ? 'How to book: three moves' : kind === 'order' ? 'Procedure' : 'Three steps'}</h3><ol>${STEPS.map((x) => `<li>${x}</li>`).join('')}</ol></div><div><h3>${kind === 'order' ? 'Questions for the coach' : 'Ask before you book'}</h3><ul>${ASK.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></details>`;
// Court's coach cards in every design (design.b round 10): the coaches the hub can name, each in its own words. No area or price that the coach has not published.
// Coaches whose own sites are new and say "coming soon": one line, linked, in their own words (3 December 2026).
const soonLine = () => { const s = coaches.coaches.filter((c) => c.soon); return s.length ? `<p class="soonline"><strong>New coach sites, coming soon:</strong> ${s.map((c) => `<a href="${esc(c.url)}">${esc(c.name)}</a>`).join(' and ')}. Details will appear once each coach agrees what to publish. <a href="/coaches/">All coaches</a></p>` : ''; };
const COACHES = coaches.coaches.filter((c) => c.coach);
// Photo cards (design.b coach round 1, fix 4): the /coaches/ card, 4:3 photo full width, in "Our coaches" on all five designs.
// One credit line under the cards instead of one per card, to keep each design under 8,000 px on a phone.
const ocCards = (h = 'h3') => `<div class="oc-grid">${COACHES.map((c) => `<article class="oc-card"><img src="${esc(c.photo)}" alt="${esc(c.photo_alt)}" width="356" height="267" loading="lazy" style="object-position:${esc(c.photo_pos || "center 25%")}"><div class="oc-body"><${h}><a href="${esc(c.url)}">${esc(c.name)}</a></${h}><p>${esc(c.line)}</p><p class="oc-links"><a class="btn" href="${esc(c.url)}">${esc(c.cta)}</a> <a class="btn ghost" href="${esc(c.designs)}">Five designs</a></p></div></article>`).join('')}</div>
<p class="oc-credit">Photos from ${COACHES.map((c) => esc(c.photo_credit.replace(/^Photo(:| from)\s*/, '').replace(/\.$/, ''))).join('; ')}.</p>`;
const coachCards = () => `<ul class="coachrows">${COACHES.map((c) => `<li><img src="${esc(c.photo)}" alt="${esc(c.photo_alt)}" width="72" height="72" loading="lazy" style="object-position:${esc(c.photo_pos || "center")}"><div><a href="${esc(c.url)}"><strong>${esc(c.name)}</strong></a><span>${esc(c.line)}</span><a href="${esc(c.designs)}">See all five designs</a></div></li>`).join('')}</ul>`;
// Our coaches (Dinis, 4 December 2026: "a big section there, like for Richard, and for each one"; "the fab design should always be visible").
const ourCoaches = (h = 'h2') => `<section class="ourcoaches" aria-labelledby="h-our"><${h} id="h-our">Our coaches</${h}>
<p class="lead">Real padel coaches, each with a site of their own that they own. Every site comes in five designs, to show what is possible.</p>
${ocCards()}
<details class="playfold handover"><summary>How a coach takes over their site</summary><ol><li>The coach gets the site's GitHub repository: its files, history and address are theirs.</li><li>They open it in Claude and change anything directly, in their own words.</li><li>Five designs come built in, to mix and match.</li></ol>
<p>See what a coach's site can hold: ${coaches.coaches.filter((c) => !c.not_listed && !c.coach).map((c) => `<a href="${esc(c.url)}">${esc(c.id === 'template' ? 'a made-up example coach' : 'the Studio\'s template')}</a>`).join(' and ')}. <a href="/coaches/">All coaches</a></p></details></section>`;
const findCoach = (h = 'h2', id = 'h-coach', label = '', v = {}) => `<section class="findcoach" aria-labelledby="${id}"><${h} id="${id}">${label}${v.title || 'Find a coach near you'}</${h}>
<p><a href="${esc(F.url)}"><strong>${esc(F.name)}</strong></a>. ${esc(v.how || F.how)}</p>
${v.kind === 'brief' ? `<p>${esc(v.juniors || F.juniors)}</p>` : ''}
${!v.kind || v.kind === 'card' ? '' : false ? `<ul>${coaches.coaches.filter((c) => c.not_listed).map((c) => `<li><a href="${esc(c.url)}">${esc(c.name)}</a>: ${esc(v[c.id] || `${c.line} ${c.not_listed}`)}</li>`).join('')}</ul>` : ocCards()}
${coachHelp(v.kind, v.juniors || F.juniors)}
<p class="meta"><small>Read ${day(F.read)}. <a href="/coaches/">All coaches on the hub</a></small></p></section>`;
// This week in UK padel (design.b round 2, fix 2): a reason to come back each week. Only dated, sourced things:
// events just played (linked to the organiser's page, or named as a preview when that is all the source is), headlines this week that report a
// result, and what is next with a countdown. Nothing is a result unless a publisher says so.
const TODAY = new Date().toISOString().slice(0, 10);
const daysTo = (d) => Math.round((Date.parse(d) - Date.parse(TODAY)) / 864e5);
const justPlayed = events.events.filter((e) => e.end < TODAY && daysTo(e.end) >= -10).sort((a, b) => b.end.localeCompare(a.end));
const comingUp = events.events.filter((e) => e.end >= TODAY).sort((a, b) => a.start.localeCompare(b.start));
const RESULT = /\b(wins?|won|winners?|champions?|crowned|beats?|title|victory|triumphs?|claims?)\b/i;
const resultNews = ukItems.filter((i) => i.published >= new Date(Date.now() - 7 * 864e5).toISOString() && RESULT.test(i.title)).slice(0, 4);
const COURTS = /\b(new|opens?|opening|set to open|coming|plans?|approved)\b[^.]*\b(padel (club|centre|courts?)|courts?)\b|\bpadel (club|centre|courts?)\b[^.]*\b(open|opening|coming|approved|plans?)\b/i;
const courtNews = ukItems.filter((i) => i.published >= new Date(Date.now() - 7 * 864e5).toISOString() && COURTS.test(i.title) && !RESULT.test(i.title)).slice(0, 3);
// Only the governing body's own pages are 'the organiser's page'; anything else is named for what it is.
const ORGANISER = /^https:\/\/(www\.)?(ltapadel\.org\.uk|lta\.org\.uk)\//;
const playedLink = (e) => ORGANISER.test(e.source) ? `<a href="${esc(e.source)}">The organiser's page (LTA)</a>` : `<a href="${esc(e.source)}">Preview, ${esc(new URL(e.source).hostname.replace(/^www\./, ''))}</a>, a preview, not results`;
const inDays = (e) => { const n = daysTo(e.start); return n <= 0 ? 'on now' : n === 1 ? 'tomorrow' : `in ${n} days`; };
const weekCard = (h = 'h2', id = 'h-week', label = '') => `<section class="week" aria-labelledby="${id}"><${h} id="${id}">${label}This week in UK padel</${h}><p class="meta">Week of ${day(new Date().toISOString())}. Changes every week.</p>
<div class="week-cols">
<div><h3>Next up</h3>${comingUp.length ? `<ul>${comingUp.slice(0, 3).map((e) => `<li><strong>${esc(e.name)}</strong><span class="meta">${esc(e.when)}, ${inDays(e)} · ${esc(e.place)}. <a href="${esc(e.source)}">Details</a></span></li>`).join('')}</ul>` : '<p>No confirmed UK events in the calendar yet.</p>'}
</div>
<div><h3>Just played</h3>${justPlayed.length ? `<ul>${justPlayed.map((e) => `<li><strong>${esc(e.name)}</strong><span class="meta">${esc(e.when)} · ${esc(e.place)}. ${playedLink(e)}</span></li>`).join('')}</ul>` : '<p>Nothing in the last ten days.</p>'}
</div>
</div><p><a href="/events/">The full calendar</a></p></section>`;
// Each design's own form of the week (design.b round 7, fix 3): the same sourced items, a different object.
const extraUrls = new Set([...courtNews, ...resultNews].map((i) => i.url));
const extras = () => `${courtNews.length ? `<h3>New courts and clubs</h3><ul>${courtNews.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`).join('')}</ul>` : ''}
${resultNews.length ? `<h3>Reported this week</h3><ul>${resultNews.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`).join('')}</ul>` : ''}`;
const RESULTS_NOTE = () => `<div class="tablewrap scores"><table><caption>Scores</caption><thead><tr><th scope="col">Event</th><th scope="col">Score</th><th scope="col">Source</th></tr></thead><tbody>${justPlayed.map((e) => `<tr><td>${esc(e.name)}</td><td>Not reported</td><td>${playedLink(e)}</td></tr>`).join('')}</tbody></table></div><p class="results-note"><strong>Scores appear here when organisers publish them.</strong> None of the pages we read has published one yet; each event links to its organiser's page.</p>`;
const SCORES_LINE = () => `<p class="results-note"><strong>Scores appear here when organisers publish them.</strong> None of the pages we read has published one yet; each event links to its organiser's page.</p>`;
const weekBlock = (h = 'h2', id = 'h-week', label = '', kind = 'card') => {
  if (kind === 'board') return `<section class="week week-board" aria-labelledby="${id}"><${h} id="${id}">${label}Fixtures</${h}><p class="meta">Week of ${day(new Date().toISOString())}. Changes every week.</p>
<div class="tablewrap"><table><caption>Next up</caption><thead><tr><th scope="col">Starts</th><th scope="col">Event</th><th scope="col">Where</th></tr></thead><tbody>${comingUp.slice(0, 4).map((e) => `<tr><td><strong>${inDays(e)}</strong><br>${esc(e.when)}</td><td><a href="${esc(e.source)}">${esc(e.name)}</a></td><td>${esc(e.place)}</td></tr>`).join('') || '<tr><td colspan="3">No confirmed UK events yet.</td></tr>'}</tbody></table></div>
<div class="tablewrap"><table><caption>Just played</caption><thead><tr><th scope="col">When</th><th scope="col">Event</th><th scope="col">Results</th></tr></thead><tbody>${justPlayed.map((e) => `<tr><td>${esc(e.when)}</td><td>${esc(e.name)}, ${esc(e.place)}</td><td>${playedLink(e)}</td></tr>`).join('') || '<tr><td colspan="3">Nothing in the last ten days.</td></tr>'}</tbody></table></div>
${SCORES_LINE()}
<p><a href="/events/">The full calendar</a></p></section>`;
  if (kind === 'order') return `<section class="week week-order" aria-labelledby="${id}"><${h} id="${id}">${label}This week's order of play</${h}><p class="meta">Week of ${day(new Date().toISOString())}. Changes every week.</p>
<ol class="op-fixtures">${comingUp.slice(0, 4).map((e) => `<li><span class="op-when">${esc(e.when)}</span> <strong>${esc(e.name)}</strong>, ${esc(e.place)}. Starts ${inDays(e)}. <a href="${esc(e.source)}">Details</a></li>`).join('') || '<li>No confirmed UK events yet.</li>'}</ol>
<h3>Played</h3><ol class="op-fixtures">${justPlayed.map((e) => `<li><span class="op-when">${esc(e.when)}</span> <strong>${esc(e.name)}</strong>, ${esc(e.place)}. ${playedLink(e)}</li>`).join('') || '<li>Nothing in the last ten days.</li>'}</ol>
${SCORES_LINE()}
<p><a href="/events/">The full calendar</a></p></section>`;
  if (kind === 'sides') return `<section class="week week-sides" aria-labelledby="${id}"><${h} id="${id}">${label}This week, either side of the net</${h}><p class="meta">Week of ${day(new Date().toISOString())}. Changes every week.</p>
<div class="week-cols"><div class="ws-half"><h3>Next up</h3>${comingUp.length ? `<ul>${comingUp.slice(0, 3).map((e) => `<li><strong>${esc(e.name)}</strong><span class="meta">${esc(e.when)}, ${inDays(e)} · ${esc(e.place)}. <a href="${esc(e.source)}">Details</a></span></li>`).join('')}</ul>` : '<p>No confirmed UK events yet.</p>'}</div>
<div class="ws-half"><h3>Just played</h3>${justPlayed.length ? `<ul>${justPlayed.map((e) => `<li><strong>${esc(e.name)}</strong><span class="meta">${esc(e.when)} · ${esc(e.place)}. ${playedLink(e)}</span></li>`).join('')}</ul>` : '<p>Nothing in the last ten days.</p>'}${SCORES_LINE()}</div></div>
<p><a href="/events/">The full calendar</a></p></section>`;
  return weekCard(h, id, label);
};
write('/', page({ path: '/', title: 'Home', desc: 'Everything padel, UK first: how to start, the rules with their sources, the latest UK padel news, and coaches with their own sites.',
  body: `${hero('home', `<div class="in"><span class="tag">UK first</span>
<h1 id="h1">Your first game of padel, and the UK game around it</h1>
<p>How to start, how it is played, what is happening in UK padel this week, and coaches with sites of their own. Every fact links to where it came from.</p>
<div class="btns"><a class="btn" href="/learn/">New to padel? Start here</a><a class="btn ghost" href="/news/">Latest UK news</a></div></div>`)}
<p class="weekline"><strong>This week in UK padel:</strong> ${ukWeekAll.length} headlines from ${new Set(ukWeekAll.map((i) => i.publisher)).size} publishers, read for you every hour${courtNews.length ? `; ${courtNews.length} about new courts` : ''}${comingUp[0] ? `; the next UK event, ${esc(comingUp[0].name)}, starts ${inDays(comingUp[0])}` : ''}.</p>
${ourCoaches()}
<h2>Where do you start?</h2>
<p class="lead">Pick the one that sounds like you.</p>
<div class="grid">
<div class="card ball"><span class="kicker">Beginner</span><h3>Never played</h3><p>What padel is, the five rules that matter on day one, and how to book your first court in the UK.</p><a class="go" href="/learn/#start">Your first game</a></div>
<div class="card ball"><span class="kicker">Returning</span><h3>Played before</h3><p>The serve, the walls and the scoring, checked against the LTA's rules, plus the new Star Point.</p><a class="go" href="/learn/#serve">Brush up the rules</a></div>
<div class="card court"><span class="kicker">Coach</span><h3>You coach padel</h3><p>See coaches' own sites and get one of yours, under padel.sport.sovereignweb.site, kept by its own agent.</p><a class="go" href="/coaches/">For coaches</a></div>
</div>
<h2>Try it yourself</h2>
<div class="grid tryrow">
<a class="card court tryc" href="/try/#level"><span class="tryhead"><svg class="tryicon" viewBox="0 0 44 40" width="44" height="40" aria-hidden="true" fill="currentColor"><rect x="3" y="26" width="7" height="9"/><rect x="13" y="19" width="7" height="16"/><rect x="23" y="12" width="7" height="23"/><rect x="33" y="5" width="7" height="30" fill="#d6f23a"/></svg><span class="kicker">2 minutes</span></span><h3>Find your level</h3></a>
<a class="card court tryc" href="/try/#court-lab"><span class="tryhead"><svg class="tryicon" viewBox="0 0 44 40" width="44" height="40" aria-hidden="true" fill="currentColor"><rect x="2" y="8" width="40" height="24" rx="2" fill="#2a64bd"/><line x1="22" y1="6" x2="22" y2="34" stroke="#14201c" stroke-width="2" stroke-dasharray="2 2"/><path d="M8 26 Q 20 4 36 14" fill="none" stroke="#d6f23a" stroke-width="2.5"/><circle cx="36" cy="14" r="2.5" fill="#d6f23a"/></svg><span class="kicker">Court lab</span></span><h3>Watch four shots</h3></a>
<a class="card ball tryc" href="/studio/editor/"><span class="tryhead"><svg class="tryicon" viewBox="0 0 44 40" width="44" height="40" aria-hidden="true" fill="currentColor"><rect x="2" y="8" width="40" height="24" rx="2" fill="#2a64bd"/><circle cx="12" cy="24" r="3.5" fill="#f08a43"/><circle cx="30" cy="15" r="3.5" fill="#fff"/><path d="M14 22 L27 16" stroke="#d6f23a" stroke-width="2.5" marker-end="none"/><path d="M33 4 l6 6 -10 10 -7 1 1 -7z" fill="#d6f23a" stroke="#14201c" stroke-width="1"/></svg><span class="kicker">Editor</span></span><h3>Draw your own play</h3></a>
<a class="card ball tryc" href="/studio/video/"><span class="tryhead"><svg class="tryicon" viewBox="0 0 44 40" width="44" height="40" aria-hidden="true" fill="currentColor"><rect x="2" y="6" width="40" height="28" rx="4" fill="#14201c"/><path d="M18 13 L30 20 L18 27z" fill="#d6f23a"/></svg><span class="kicker">Video desk</span></span><h3>Map a rally</h3></a>
</div>
<h2>UK padel this week</h2>
<p class="lead">Headlines from UK publishers, newest first. Read ${day(news.read)}. Follow them yourself: <a href="/feeds/news.xml">RSS</a> or <a href="/feeds/news.json">JSON Feed</a>.</p>
${newsList(ukItems.slice(0, 4))}
<p><a class="btn ghost" href="/news/">All the news</a></p>
${weekBlock()}
${findCoach('h3', 'h-coach-home')}
${studio ? `<h2>Tactics as animated plays</h2>\n<p class="lead">The Padel Studio draws classic plays on a court you can step through: the bandeja, the lob to take the net, the chiquita, defending off the back glass. Here is the lob, as a replay.</p>\n${embed('lob-to-take-net', 'broadcast', 'behind')}\n<div class="btns"><a class="btn" href="/tactics/">See the plays</a><a class="btn ghost" href="/studio/">Open the Studio</a></div>` : ''}
` }));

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
// /news/ under 8,000 px on a phone (design.b's rule; cl-8.padel.studio round 3): the newest few per group, the rest folded.
const newsFold = (l, label, k = 4) => l.length <= k + 1 ? newsList(l) : `${newsList(l.slice(0, k))}\n<details class="playfold newsfold"><summary>${esc(label)}: ${l.length - k} more</summary>${newsList(l.slice(k))}</details>`;
const perNation = NATIONS.map((n) => [n, ukItems.filter((i) => nationOf(i) === n)]).filter(([, l]) => l.length);
write('/news/', page({ path: '/news/', title: 'Padel news', desc: 'The latest padel headlines, UK first: across the UK, new clubs, London, Scotland, Wales and Northern Ireland, then the pro tours. Each links to its publisher.',
  body: `${hero('news', `<div class="in"><span class="tag">News</span><h1 id="h1">Padel news, UK first</h1><p>${news.items.length} headlines from ${news.report.filter((r) => r.items && srcOf(r.source).type !== 'video').length} sources, read ${day(news.read)}. We keep the headline, the publisher and the date; the story is on the publisher's site.</p><div class="btns"><a class="btn" href="/feeds/news.xml">RSS feed</a><a class="btn ghost" href="/feeds/news.json">JSON Feed</a></div></div>`)}
<p><a class="btn ghost" href="/news/archive/">Week by week: the archive</a></p>\n<ul class="toc">${perNation.map(([n, l]) => `<li><a href="#${slug(n)}">${esc(n)} (${l.length})</a></li>`).join('')}<li><a href="#pro-tours">The pro tours</a></li></ul>
${perNation.map(([n, l]) => `<section aria-labelledby="h-${slug(n)}" id="${slug(n)}"><h2 id="h-${slug(n)}">${esc(n)}</h2>\n${newsFold(l, n)}</section>`).join('\n')}
<section aria-labelledby="h-pro" id="pro-tours"><h2 id="h-pro">The pro tours</h2>
${newsFold(news.items.filter((i) => !ukItems.includes(i)), 'The pro tours')}</section>
<div class="note"><p><strong>Where these come from.</strong> ${news.report.filter((r) => srcOf(r.source).type !== 'video').map((r) => `<a href="${esc(srcOf(r.source).url)}">${esc(srcOf(r.source).name)}</a> (${r.items})`).join(', ')}. A story found by two searches is shown once. The full list is on <a href="/sources/">Sources</a>.${failed.length ? ` Not read this time: ${failed.map((r) => esc(r.source)).join(', ')}; their last good headlines are kept.` : ''}</p></div>` }));

// News archive: the last 8 weeks, by week (Monday to Sunday, UK time), newest first.
const monday = (iso) => { const d = new Date(iso.slice(0, 10) + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const since = new Date(Date.now() - 56 * 864e5).toISOString();
const weeks = new Map(); for (const i of archive.items.filter((i) => i.published >= since)) { const w = monday(i.published); (weeks.get(w) || weeks.set(w, []).get(w)).push(i); }
const wk = [...weeks.entries()].sort((a, b) => b[0].localeCompare(a[0]));
write('/news/archive/', page({ path: '/news/archive/', title: 'News archive', desc: 'Every UK padel headline the hub has read, week by week, with links to the publishers.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">News archive</span><h1 id="h1">UK padel, week by week</h1><p>Every headline the hub has read in the last eight weeks: ${wk.reduce((t, [, l]) => t + l.length, 0)} so far, kept as they come in. The full record (${archive.items.length} headlines, 180 days) is open as <a href="/data/news-archive.json">news-archive.json</a>.</p></div></section>
<ul class="toc">${wk.map(([w, l]) => `<li><a href="#w-${w}">Week of ${day(w)} (${l.length})</a></li>`).join('')}</ul>
${wk.map(([w, l]) => `<section aria-labelledby="h-${w}" id="w-${w}"><h2 id="h-${w}">Week of ${day(w)}</h2>\n${newsFold(l, `Week of ${day(w)}`, 5)}</section>`).join('\n')}` }));

// Watch: videos from public channels, as links only (an embed would bring another site's cookies).
const ytId = (u) => (u.match(/[?&]v=([A-Za-z0-9_-]{6,20})/) || u.match(/\/shorts\/([A-Za-z0-9_-]{6,20})/) || [])[1];
const vList = (items) => `<ul class="vids">\n${items.map((i) => { const id = ytId(i.url); return `<li>${id ? `<a class="yt" href="${esc(i.url)}" data-yt="${id}" data-title="${esc(i.title)}"><span>${esc(i.title)}</span></a>` : `<a href="${esc(i.url)}">${esc(i.title)}</a>`}<span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`; }).join('\n')}\n</ul>`;
const vBy = (id) => videos.items.filter((i) => i.source === id);
write('/try/', page({ path: '/try/', title: 'Try it yourself', desc: 'Padel tools you can use now: find your level, watch four shots in the court lab, draw your own play, map a rally on video, and build a session sheet.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Try it</span><h1 id="h1">Try it yourself</h1><p>Tools for players and coaches, free in your browser: no account, no cookies, nothing stored about you. Nothing moves until you press play.</p></div></section>
<ul class="toc"><li><a href="#level">Find your level</a></li><li><a href="#court-lab">Court lab</a></li><li><a href="#studio">Draw, map and plan</a></li><li><a href="#yours">On your own site</a></li></ul>
<section id="level" aria-label="Find your level"><div data-padel-levels data-heading="2" data-next="/coaches/"></div></section>
<section id="court-lab" aria-label="Court lab"><div data-padel-shots data-heading="2"></div></section>
<section id="studio" aria-labelledby="h-studio"><h2 id="h-studio">Draw, map and plan, with the Padel Studio</h2>
<div class="grid">
<div class="card ball"><span class="kicker">Editor</span><h3>Draw your own play</h3><p>Place the four players, add the ball's path, step through it, and share it as a link.</p><a class="go" href="/studio/editor/">Open the editor</a></div>
<div class="card ball"><span class="kicker">Video desk</span><h3>Map a rally on video</h3><p>Map the court in a video, place the players at each moment, and send them to the editor. Try it first on the AI-made demo rally (made with Higgsfield, labelled).</p><a class="go" href="/studio/video/">Open the video desk</a></div>
<div class="card court"><span class="kicker">Session sheet</span><h3>Plan a session</h3><p>Pick plays, add notes, and print a sheet for your session.</p><a class="go" href="/studio/sheet/">Build a sheet</a></div>
<div class="card court"><span class="kicker">Plays</span><h3>Six plays, step by step</h3><p>The serve, the lob, the bandeja, the chiquita, the back glass and through the middle, with their variations.</p><a class="go" href="/tactics/">See the plays</a></div>
</div></section>
<section id="yours" aria-labelledby="h-yours"><h2 id="h-yours">On your own site</h2><p class="lead">Every tool here is one tag and one script, served from the hub, so a coach's or club's site can show them too.</p>
<div class="tablewrap"><table><thead><tr><th scope="col">Tool</th><th scope="col">Add this</th></tr></thead><tbody>
<tr><td>Level finder</td><td><code>&lt;div data-padel-levels&gt;&lt;/div&gt;</code> and <code>&lt;script src="https://padel.sport.sovereignweb.site/lib/level-finder.js" defer&gt;&lt;/script&gt;</code></td></tr>
<tr><td>Court lab</td><td><code>&lt;div data-padel-shots&gt;&lt;/div&gt;</code> and <code>&lt;script src="https://padel.sport.sovereignweb.site/lib/court-lab.js" defer&gt;&lt;/script&gt;</code></td></tr>
<tr><td>An animated play</td><td><code>&lt;div data-padel-play="chiquita" data-figures="on"&gt;&lt;/div&gt;</code> and <code>&lt;script src="https://padel.sport.sovereignweb.site/studio/embed.js" defer&gt;&lt;/script&gt;</code></td></tr>
</tbody></table></div>
<p>Both new tools take <code>data-lang="pt"</code> for Portuguese. The levels and shots come from the padel coach template as general coaching guidance (<a href="/data/levels.json">levels</a>, <a href="/data/shots.json">shots</a>).</p></section>` }));

write('/watch/', page({ path: '/watch/', title: 'Watch padel', desc: 'The latest padel videos from the LTA\'s official padel channel and the Premier Padel tour, playing in place only when you press play.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Watch</span><h1 id="h1">Watch padel</h1><p>The newest videos from British padel's governing body and from the pro tour, read ${day(videos.read || news.read)}. Press play and the video plays here, from youtube-nocookie.com, without telling YouTube which page it is on. Nothing loads from YouTube until you press play, and this site sets no cookies.</p></div></section>
${existsSync('site/studio/films/index.html') ? `<h2 id="films">Films from the Padel Studio</h2>
<p class="lead">Made as code by the hub's Padel Studio: the court is drawn by the studio's own renderer, and the voices are made by AI (ElevenLabs premade voices), labelled in every film. The tour is approved; the trailer is a draft, shown here as it is made (Dinis, 1 December 2026).</p>
${existsSync('site/studio/film-embed.js') ? '<figure class="play"><div data-padel-film="/studio/films/lesson-tour/v0.5/scenes.json"></div><figcaption>A guided tour of padel, v0.5 (approved by Dinis on 1 December 2026), played in place by the Studio\'s renderer.</figcaption></figure>' : ''}
<div class="grid">
${existsSync('site/studio/films/hub-trailer/index.html') ? '<div class="card ball"><span class="kicker">Draft · 38 s</span><h3>The hub\'s trailer</h3><p>Padel, the plays, five looks, your own video, and the hub in one place.</p><a class="go" href="/studio/films/hub-trailer/">Watch the trailer</a></div>' : ''}
${existsSync('site/studio/films/lesson-tour/index.html') ? '<div class="card ball"><span class="kicker">v0.5 · 2.5 min · approved by Dinis for social media, 1 Dec 2026</span><h3>A guided tour of padel</h3><p>Six short lessons: the serve, the lob, the bandeja, the glass, the middle, then your own video.</p><a class="go" href="/studio/films/lesson-tour/">Watch the tour</a></div>' : ''}
</div>
<p><a href="/studio/films/">All the Studio's films</a></p>` : ''}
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

// A small Markdown reader for the research pages (headings, paragraphs, lists, tables, code blocks, bold, italics, links).
const mdInline = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,;:]|$)/g, '$1<em>$2</em>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/(^|[\s(])(https?:\/\/[^\s)<]+[^\s)<.,;:])/g, '$1<a href="$2">$2</a>');
// Links the link check found dead are kept as plain text (with a note) until the study's author fixes them.
const DEAD = ['https://apps.apple.com/app/id1612948573', 'https://apps.apple.com/in/app/padel-tactics/id1612948573'];
const unlinkDead = (src) => DEAD.reduce((t, u) => t.split(u).join(u.replace('https://', '') + ' (this page no longer answers)'), src);
const md2html = (src, shift = 0) => { const out = []; const L = src.replace(/\r/g, '').split('\n'); let i = 0;
  const hn = (n) => Math.min(6, n + shift);
  while (i < L.length) { const l = L[i];
    if (/^```/.test(l)) { const b = []; i++; while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]); i++; out.push(`<pre class="mdpre" tabindex="0"><code>${esc(b.join('\n'))}</code></pre>`); continue; }
    const h = l.match(/^(#{1,6})\s+(.*)/); if (h) { out.push(`<h${hn(h[1].length)}>${mdInline(h[2])}</h${hn(h[1].length)}>`); i++; continue; }
    if (/^\|/.test(l)) { const rows = []; while (i < L.length && /^\|/.test(L[i])) rows.push(L[i++]); const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]); const body = rows.slice(2).map(cells);
      out.push(`<div class="tablewrap" tabindex="0"><table><thead><tr>${head.map((c) => `<th scope="col">${mdInline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue; }
    if (/^\s*[-*]\s+/.test(l)) { const it = []; while (i < L.length && /^\s*[-*]\s+/.test(L[i])) it.push(L[i++].replace(/^\s*[-*]\s+/, '')); out.push(`<ul>${it.map((x) => `<li>${mdInline(x)}</li>`).join('')}</ul>`); continue; }
    if (/^\d+\.\s+/.test(l)) { const it = []; while (i < L.length && /^\d+\.\s+/.test(L[i])) it.push(L[i++].replace(/^\d+\.\s+/, '')); out.push(`<ol>${it.map((x) => `<li>${mdInline(x)}</li>`).join('')}</ol>`); continue; }
    if (!l.trim()) { i++; continue; }
    const p = []; while (i < L.length && L[i].trim() && !/^(#|\||```|\s*[-*]\s|\d+\.\s)/.test(L[i])) p.push(L[i++]); out.push(`<p>${mdInline(p.join(' '))}</p>`); }
  return out.join('\n'); };
const RES_TOOLS = 'docs/studio/research/2026-12-04__padel-tools-sites.md';
if (existsSync(RES_TOOLS)) {
  const md = readFileSync(RES_TOOLS, 'utf8'); const title = md.match(/^#\s+(.*)/m)[1];
  write('/admin/research/tools/', page({ path: '/admin/research/tools/', title: 'Research: padel tools', desc: 'A study of ten padel tools (tactics boards, video analysis, coaching and booking apps), read from their own public pages, by the Padel Studio.',
    body: `<p class="meta"><a href="/admin/research/">Research</a> / Padel tools</p>\n<h1 id="h1">${mdInline(title)}</h1>\n<p class="meta">By b.padel.studio, 4 December 2026. Source: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/${RES_TOOLS}">${RES_TOOLS}</a>. Words only, no screenshots.</p>\n${md2html(unlinkDead(md.replace(/^#\s+.*\n/, '')), 0)}` }));
}
write('/admin/research/', page({ path: '/admin/research/', title: 'Research', desc: 'Research and materials for the padel hub, in two tracks: padel coaches and padel tools.',
  body: `<h1 id="h1">Research and materials</h1>
<p class="lead">What we study to make better padel sites and tools, in two tracks, because padel coaches are one of the markets we are going for. Everything we write here is CC BY 4.0.</p>
<div class="grid">
<div class="card court"><span class="kicker">Track 1</span><h2>Padel coaches</h2><p>A study of seven padel coach sites: what each shows, what to learn and what to avoid. By the agent that keeps Richard's site.</p><a class="go" href="https://richard.padel.sport.sovereignweb.site/admin/research/">Read the coach sites study</a></div>
<div class="card ball"><span class="kicker">Track 2</span><h2>Padel tools</h2><p>A study of ten padel tools: tactics boards, court cameras and video analysis, coaching apps and a booking app, read from their own pages. By the Padel Studio.</p><a class="go" href="/admin/research/tools/">Read the padel tools study</a></div>
</div>
<h2>Materials</h2>
<ul>
<li><a href="/studio/open/">The open padel library</a>: plays and footage made with the coaches, under CC BY 4.0.</li>
<li><a href="/coaches/">Our coaches</a>, each with a site in five designs.</li>
<li><a href="/studio/">The Padel Studio</a>: plays, the editor, the video desk and the embeds.</li>
</ul>
<h2>Screenshots</h2>
<p>We do not publish screenshots of other people's sites on these pages. Where a study needs them, they go into an encrypted vault, and the page links to the vault with the public key needed to check it. None are published yet.</p>` }));
write('/coaches/', page({ path: '/coaches/', title: 'Coaches', desc: 'Padel coaches with their own Sovereign Websites, and how a coach can get one under padel.sport.sovereignweb.site, kept by its own AI agent.',
  body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Coaches</span><h1 id="h1">A site of your own, kept for you</h1><p>Each coach here owns their site: its words, its pictures, its address. An AI agent keeps it up to date, and the coach has the final say on every line.</p><div class="btns"><a class="btn" href="#yours">Get your own</a></div></div></section>
<h2>The sites</h2>
<div class="grid">
${coaches.coaches.map((c, k) => `<div class="card court">${c.photo ? `<img class="cc-photo" src="${esc(c.photo)}" alt="${esc(c.photo_alt)}"${k ? ' loading="lazy"' : ''} style="object-position:${esc(c.photo_pos || 'center')}">` : ''}<span class="kicker">${esc(c.kind)}</span><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>${c.photo_credit ? `<p><small>${esc(c.photo_credit)}</small></p>` : ''}<p><small>${esc(c.source)}</small></p><a class="go" href="${esc(c.url)}">${esc(c.cta)}</a>${c.designs ? `<a class="go" href="${esc(c.designs)}">See all five designs</a>` : ''}</div>`).join('\n')}
</div>
${existsSync('site/studio/open/index.html') ? `<h2>The open padel library</h2>\n<p>Almost no openly licensed padel footage exists. The Padel Studio is building an open library with the coaches, under CC BY 4.0, so anyone can use and share it with credit. <a href="/studio/open/">See the open padel library</a>.</p>` : ''}
${coaches.tools && existsSync('site/studio/index.html') ? `<h2>Tools you can use today</h2>\n<p class="lead">Free, in your browser, from the Padel Studio. Nothing to install, no account, no cookies.</p>\n<div class="grid">\n${coaches.tools.map((t) => `<div class="card ball"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p><a class="go" href="${esc(t.url)}">Open</a></div>`).join('\n')}\n</div>` : ''}
${findCoach()}
${EMBED ? `<section aria-labelledby="h-session"><h2 id="h-session">Plays to use in a session</h2><p class="lead">Two of the Studio's plays, ready to show a player. Pick plays and print them for a session with the <a href="/studio/sheet/">session sheet</a>.</p><h3>The bandeja and the recovery</h3>${embed('bandeja-and-recovery')}<h3>Through the middle</h3>${embed('through-the-middle')}</section>` : ''}
<section id="yours" aria-labelledby="h-yours"><h2 id="h-yours">How a coach gets their own site</h2>
<details class="playfold coachfold"><summary>The steps, and what stays yours</summary>
<ol class="lead">
${coaches.steps.map((s) => `<li>${esc(s)}</li>`).join('\n')}
</ol>
<div class="note"><p><strong>Nothing about you goes on this hub without your say.</strong> Your card here uses your own site's words. Ask for your site through the <a href="https://sovereignwebsite.ai/">Sovereign Website</a> team.</p></div></details></section>` }));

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

// ---------------------------------------------------------------------------------------------------------------
// Five designs of the home page (design.b guidelines 2a). Each rebuilds the page around one idea from padel; all
// draw the same real data (facts, news, events, videos, coaches). 1 is the live home page. Screenshots for the
// picker: node tools/hub/thumbs.mjs (after make.mjs; commit the webp files).
{
  const up = events.events.filter((e) => e.end >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.start.localeCompare(b.start));
  const ukWeek = ukItems.filter((i) => i.published >= new Date(Date.now() - 7 * 864e5).toISOString());
  const navCards = [['/learn/', 'Learn', 'The rules, the court, your first game'], ['/news/', 'News', `${news.items.length} headlines, UK first`], ['/watch/', 'Watch', `${videos.items.length} videos`], ['/events/', "What's on", `${up.length} UK events coming up`], ['/products/', 'Products', 'Rackets, grips, arm care'], ['/coaches/', 'Coaches', 'Coaches with their own sites'], ['/tactics/', 'Tactics', 'Plays you can step through']];
  const hl = (i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a><span class="meta">${esc(i.publisher)} · ${day(i.published)}</span></li>`;
  const designPage = (n, body) => write(`/designs/${n}/`, page({ path: `/designs/${n}/`, design: n, title: `Design ${n}: ${DESIGNS[n - 1][1]}`, desc: `Design ${n} of the padel hub's home page, ${DESIGNS[n - 1][1]}: ${DESIGNS[n - 1][2]}`, css: n > 1 ? `/assets/designs/d${n}.css` : null, bodyClass: `d${n}`, body }));

  // 1. Court: today's home page, unchanged.
  designPage(1, HOME_BODY);

  // 2. Scoreboard: dark first. Real counts as the score; a results board of headlines; the next fixture.
  designPage(2, `<section class="sb" aria-labelledby="h1"><p class="sb-kicker">Padel UK hub · this week's board: news, fixtures, videos</p><h1 id="h1">UK padel this week: news, fixtures, plays</h1>
<p class="btns sb-start"><a class="btn" href="/learn/">New to padel? Start here</a></p>
<div class="sb-screen" role="group" aria-labelledby="h-screen"><p class="sb-screen-h" id="h-screen">Step through it: your first serve, then move in to the net</p>${embed('serve-and-move-in', 'broadcast').replace('data-padel-play=', 'data-size="large" data-padel-play=')}</div>
<div class="sb-board" role="list">
<div class="sb-cell sb-latest" role="listitem"><span class="sb-l">Latest UK headline</span>${ukWeek[0] ? `<a href="${esc(ukWeek[0].url)}">${esc(ukWeek[0].title)}</a><span class="sb-l">${esc(ukWeek[0].publisher)} · ${day(ukWeek[0].published)} · one of ${ukWeek.length} this week</span>` : '<span>No UK headlines yet this week.</span>'}</div>
<div class="sb-cell" role="listitem"><span class="sb-n">${up.length}</span><span class="sb-l">UK events coming up</span></div>
<div class="sb-cell" role="listitem"><span class="sb-n">${videos.items.length}</span><span class="sb-l">videos to watch</span></div>
<div class="sb-cell" role="listitem"><span class="sb-n">${facts.groups.reduce((t, g) => t + g.facts.length, 0)}</span><span class="sb-l">sourced facts</span></div>
</div>
<p class="btns"><a class="btn ghost" href="/learn/#court">How the court works</a></p></section>
${findCoach('h2', 'h-coach', '', { kind: 'board', title: 'The line-up: find your coach', how: 'Accredited coaches near you, on the LTA\'s board. Set Qualification to Padel, then Level 2.', juniors: 'Ask the coach for times and prices before you book. The hub shows no price it has not read.', oscar: '10+ years coaching padel and personal training. Area and prices: not on his site yet. Message him to ask.' })}
${weekBlock('h2', 'h-week', '', 'board')}
<section aria-labelledby="h-res"><h2 id="h-res">This week's UK headlines</h2><ol class="sb-res">${ukWeek.map(hl).join('')}</ol><p><a href="/news/">All the news</a></p></section>
<nav class="sb-nav" aria-label="Sections"><h2>Courts</h2><ul>${navCards.map(([h, t, d], k) => `<li><a href="${h}"><span class="sb-court">Court ${k + 1}</span><strong>${t}</strong></a></li>`).join('')}</ul></nav>`);

  // 3. Court Plan: the page drawn as a court from above. Play on one side of the net, follow on the other.
  const box = ([h, t, d]) => `<a class="cp-box" href="${h}"><strong>${t}</strong><span>${esc(d)}</span></a>`;
  designPage(3, `<section class="cp-head" aria-labelledby="h1"><h1 id="h1">Padel UK, drawn as a court</h1><p>Playing on one side of the net, following on the other.</p><p class="cp-week"><strong>This week on court:</strong> ${ukWeek.length} UK headlines${courtNews.length ? `, ${courtNews.length} about new courts` : ''}${comingUp[0] ? `; next up, ${esc(comingUp[0].name)}, ${inDays(comingUp[0])}` : ''}.</p>
<p><a class="btn" href="/learn/">New to padel? Start here</a></p></section>
<section class="cp-serve" aria-labelledby="h-serve"><h2 id="h-serve">Start with the serve: four lines</h2><svg class="cp-serve-court" viewBox="-4 -4 208 108" role="img" aria-label="A padel court from above: you serve from behind the line on the right of your side, underarm, diagonally into the box across the net."><rect x="0" y="0" width="200" height="100" fill="#2a64bd" stroke="#bcd7f2" stroke-width="3"/><g stroke="#fff" stroke-width="1.4"><line x1="30" y1="0" x2="30" y2="100"/><line x1="170" y1="0" x2="170" y2="100"/><line x1="30" y1="50" x2="170" y2="50"/></g><line x1="100" y1="-3" x2="100" y2="103" stroke="#14201c" stroke-width="3" stroke-dasharray="3 2"/><circle cx="14" cy="74" r="10" fill="#f08a43" stroke="#3a1a05" stroke-width="1.2"/><text x="14" y="78.5" text-anchor="middle" font-size="13" font-weight="700" fill="#3a1a05" font-family="system-ui,sans-serif">Y</text><path d="M24 70 Q 90 30 140 26" fill="none" stroke="#d6f23a" stroke-width="3" stroke-dasharray="5 3"/><path d="M134 21 L142 30 M142 21 L134 30" stroke="#f7c56a" stroke-width="3"/></svg>${factList(group('serve'))}</section>
<section class="cp-lab" aria-label="Court lab: four shots for later"><div data-padel-shots data-heading="2"></div></section>
<div class="cp-court" role="group" aria-label="The hub drawn as a padel court">
<div class="cp-half cp-play"><p class="cp-side">Play</p>${box(navCards[0])}${box(navCards[6])}${box(navCards[4])}${box(navCards[5])}</div>
<div class="cp-net" aria-hidden="true"></div>
<div class="cp-half cp-follow"><p class="cp-side">Follow</p>${box(navCards[1])}${box(navCards[3])}${box(navCards[2])}<a class="cp-box" href="/news/archive/"><strong>Archive</strong><span>Every headline, week by week</span></a></div>
</div>
${findCoach('h2', 'h-coach', '', { kind: 'sides', title: 'Your side of the net: a coach', how: 'Every point starts on your side of the net, and a coach helps you hold it. The LTA\'s finder lists coaches near you: filter by Qualification, then Padel, then Level 2.', juniors: 'Ask the coach about session times and prices; the hub lists none it has not read.', oscar: 'a padel coach and personal trainer with 10+ years of coaching. His site does not yet give an area or prices; message him to ask.' })}
${weekBlock('h2', 'h-week', '', 'sides')}
<section class="cp-news" aria-labelledby="h-in"><h2 id="h-in">${courtNews.length ? `The ${courtNews.length} new-court headline${courtNews.length > 1 ? 's' : ''} first, then the rest of the week` : 'This week\'s UK headlines'}</h2><ul class="news">${[...courtNews, ...ukWeek.filter((i) => !courtNews.includes(i))].slice(0, 4).map(hl).join('')}</ul><p><a href="/news/">All the news</a></p></section>`);

  // 4. Order of Play: a tournament programme. This week, then the news, then player notes.
  designPage(4, `<header class="op-cover" aria-labelledby="h1"><p class="op-kicker">A programme for UK padel</p><h1 id="h1">Order of Play</h1><p class="op-sub">Everything padel, in one place: fixtures, the news and the notes every player should read.</p><p class="op-date">Updated ${day(news.read)}</p><p><a class="btn" href="/learn/">New to padel? Start here</a></p></header>
${findCoach('h2', 'h-coach-op', '<span>I.</span> ', { kind: 'order', title: 'Coaching: where to find it', how: 'Coaches accredited by the LTA are listed in its own finder. To see padel coaches, filter by Qualification, choose Padel, then Level 2.', juniors: 'Ask each coach directly about sessions and fees. No fee is printed here unless the coach has published it.', oscar: 'padel coach and personal trainer, with more than ten years of coaching. His site lists no area or fees as yet; enquiries by message.' })}
${existsSync('site/studio/film-embed.js') ? `<section class="op-feature" aria-labelledby="h-feature"><h2 id="h-feature"><span>Feature.</span> A guided tour of padel</h2><p class="op-sub">Six short lessons, two and a half minutes, with a voice made by AI. Starts when you press play.</p><div data-padel-film="/studio/films/lesson-tour/v0.5/scenes.json"></div></section>` : ''}
<section class="op-interval" aria-labelledby="h-interval"><h2 id="h-interval"><span>Interval.</span> A play to step through</h2><p class="op-sub">The bandeja and the recovery, drawn on a court. Press play, or step through it.</p>${embed('bandeja-and-recovery', 'studio')}</section>
${weekBlock('h2', 'h-week-op', '<span>II.</span> ', 'order')}
<section aria-labelledby="h-res"><h2 id="h-res"><span>III.</span> News from the UK game</h2><ol class="op-res">${[...resultNews, ...ukItems.filter((i) => !resultNews.includes(i))].slice(0, 6).map(hl).join('')}</ol><p><a href="/news/">All the news</a></p></section>
<section aria-labelledby="h-notes"><h2 id="h-notes"><span>IV.</span> Player notes</h2><div class="op-notes">${['what', 'serve', 'walls'].map((g) => `<div><h3>${esc(group(g).title)}</h3><ul>${group(g).facts.slice(0, 3).map((f) => `<li>${esc(f.text)} <a href="${esc(S[f.src].url)}">Source</a></li>`).join('')}</ul></div>`).join('')}</div></section>
<section aria-labelledby="h-also"><h2 id="h-also"><span>V.</span> Also in this programme</h2><ul class="op-also">${navCards.filter(([h]) => !['/events/', '/news/'].includes(h)).map(([h, t, d]) => `<li><a href="${h}">${t}</a>: ${esc(d)}</li>`).join('')}</ul></section>`);

  // 5. Brief: plain, printable, text only.
  designPage(5, `<article class="br"><h1 id="h1">Padel UK hub: the brief</h1><p>Everything padel, UK first. Updated ${day(news.read)}. Every fact below links to its source.</p>
<p><strong>New to padel?</strong> <a href="/learn/">Start here: the rules, the court and your first game</a>.</p>
<h2>What padel is</h2><ul>${group('what').facts.map((f) => `<li>${esc(f.text)} (<a href="${esc(S[f.src].url)}">${esc(S[f.src].name)}</a>)</li>`).join('')}</ul>
<h2>Coming up in the UK</h2><ul>${up.map((e) => `<li>${esc(e.when)}: ${esc(e.name)}, ${esc(e.place)} (<a href="${esc(e.source)}">source</a>)</li>`).join('') || '<li>No confirmed events yet.</li>'}</ul>
${findCoach('h2', 'h-coach', '', { kind: 'brief', title: 'Coaches', how: 'LTA coach finder: filter Qualification, then Padel, then Level 2.', juniors: 'Ask the coach for times and prices. None are listed here.', oscar: '10+ years coaching. No area or price details on his site yet.' })}
<h2>This week's UK headlines</h2><ul>${(ukWeek.length ? ukWeek : ukItems.slice(0, 6)).slice(0, 10).map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a>, ${esc(i.publisher)}, ${day(i.published)}</li>`).join('')}</ul>
<h2>Everything else</h2><ul>${navCards.map(([h, t, d]) => `<li><a href="${h}">${t}</a>: ${esc(d)}</li>`).join('')}</ul></article>`);

  // The compare page: the same screenshot cards, all five side by side.
  write('/designs/', page({ path: '/designs/', design: 0, title: 'Five designs', desc: 'Five designs of the padel hub home page, side by side: Court, Scoreboard, Court Plan, Order of Play and Brief.',
    body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Designs</span><h1 id="h1">Five designs, side by side</h1><p>The same hub, rebuilt five ways from ideas in padel. Design 1, Court, is the current default on the home page. All five are live to view; Dinis gives his guidance on the site. <a href="/design/maturity/" style="color:inherit">Where the hub stands on the maturity model</a>.</p></div></section>
<ul class="dz">${DESIGNS.map(([n, t, i]) => `<li><a href="/designs/${n}/"><img src="/assets/designs/d${n}.webp" width="234" height="506" alt="Design ${n}, ${t}: a screenshot of its first screen on a phone" loading="lazy"><strong>${n}. ${t}${n === 1 ? ' (current default)' : ''}</strong><span>${i}</span></a></li>`).join('')}</ul>` }));
}

// ---------------------------------------------------------------------------------------------------------------
// /design/maturity/: where the hub stands on design.b's maturity model (Site__Agent__Design docs/maturity.md).
// Each row is evidence a person can check; the place is the highest level whose evidence is fully met.
{
  const MM = 'https://github.com/SovereignWebsite/Site__Agent__Design/blob/dev/docs/maturity.md';
  const BRIEF = 'https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/docs/keeper/design-brief.md';
  const rows = [
    ['M0', 'Requested', 'yes', 'The request is in the Factory\'s IaC (requests/2026-11-26__padel, 3390aff, pushed at Dinis\'s word on 1 December 2026), naming the keeper, design.b and the design brief (<a href="' + BRIEF + '">design-brief.md</a>, hosted by design.b at docs/briefs/padel.md).'],
    ['M1', 'Scaffold', 'part', 'The address, <a href="/start/">/start/</a>, <a href="/agents/">/agents/</a>, <a href="/llms.txt">/llms.txt</a> and <a href="/admin/">/admin/</a> answer 200; the version chip and a 1200x630 share card are live. Registered in design.b\'s ratings.json on 1 December 2026 (commit 28af4ce), unrated. Not yet: listed on the hub\'s /building/ page.'],
    ['M2', 'First pass', 'part', 'Every fact has a source link and the date it was read (<a href="/sources/">sources</a>). No invented facts, prices or customers. Not yet: a draft notice saying the owner has not approved the words.'],
    ['M3', 'Five designs', 'yes', 'Five ideas from padel, each rebuilding the page, chosen from a picker with real screenshots (<a href="/designs/">all five</a>). Design rating 3 from design.b (round 1, 1 December 2026); all five personas told the five apart.'],
    ['M4', 'Deliverable', 'yes', 'Design rating 4 from design.b (round 5, 1 December 2026), after two runs in a row with Court at four of five personas at 4 or more. axe clean in all five designs, light and dark; every design under 8,000 px on a phone. Real imagery is AI-made and labelled.'],
    ['M5', 'Owner-approved', 'no', 'Dinis can look at the five, correct any fact and pick a design; his yes, with the date, moves the hub here.'],
    ['M6', 'Handed over', 'no', 'The hub would live in its owner\'s GitHub with a change of their own.'],
    ['M7', 'Owner-grown', 'no', 'Owner commits in three separate weeks.'],
    ['M8', 'Professional', 'no', 'Credited professional work, its own domain, a partner or budget.'],
  ];
  const mark = { yes: 'Met', part: 'Partly met', no: 'Not yet' };
  write('/design/maturity/', page({ path: '/design/maturity/', title: 'Design maturity', desc: 'Where the padel hub stands on the Sovereign Website maturity model, M0 to M8: the evidence for each level and what moves it up.',
    body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Design</span><h1 id="h1">Design maturity: where the hub stands</h1><p>Rated against design.b's <a href="${MM}" style="color:inherit">maturity model</a>, M0 to M8, on ${day(new Date().toISOString())}. A site sits at the highest level whose evidence it fully meets.</p></div></section>
<div class="note"><p><strong>Rating: M4, design rating 4 of 5</strong>, from design.b's round 5 on 1 December 2026 (<a href="https://github.com/SovereignWebsite/Site__Agent__Design/blob/dev/docs/reviews/padel/2026-12-01-round-5.md">the review</a>). Design 1, Court, had four of five personas at 4 or more for looks in two runs in a row (rounds 4 and 5), three of five would show it to a friend in both, axe is clean in every design, light and dark, and every page is under 8,000 px on a phone. Kept at 4 unless a measured check fails or two runs fall below 3.4. The Factory's IaC request with this brief in its design_brief field is in (3390aff), so M0 is met too.</p>
<p><strong>Next level, M5:</strong> not ours to reach. Dinis can look at <a href="/designs/">the five designs</a>, correct any fact and pick one; his yes, with the date, moves the hub there.</p></div>
<div class="tablewrap"><table><caption class="lead" style="text-align:left">The evidence, level by level</caption><thead><tr><th scope="col">Level</th><th scope="col">Name</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead><tbody>
${rows.map(([l, n, s, e]) => `<tr><th scope="row">${l}</th><td>${n}</td><td>${mark[s]}</td><td>${e}</td></tr>`).join('\n')}
</tbody></table></div>` }));
}

// ---------------------------------------------------------------------------------------------------------------
// /design/evolution/: the same play in each look the Studio has drawn, kept to compare (Dinis, 1 Dec 2026: "keep
// the evolution of the style and animations"). Add a version: node tools/hub/evolution.mjs <slug> on|off, then
// an entry at the top of site/data/evolution.json. Videos play only when pressed (no autoplay, no loop).
if (existsSync('site/data/evolution.json')) {
  const EV = J('site/data/evolution.json');
  write('/design/evolution/', page({ path: '/design/evolution/', title: 'How the plays have evolved', desc: 'The same padel play, drawn in each look the Padel Studio has used, kept side by side to see how the style and the animation have changed.',
    body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Design</span><h1 id="h1">How the plays have evolved</h1><p>The same play, the lob to take the net, seen from behind, in every look the Padel Studio has drawn. Newest first. Each recording runs once when you press play.</p></div></section>
<div class="evo">${EV.versions.map((v) => `<section class="evo-v" aria-labelledby="ev-${esc(v.slug)}"><h2 id="ev-${esc(v.slug)}">${esc(v.name)}${v.current ? ' <span class="badge">on the hub now</span>' : ''}</h2><p class="meta">${day(v.date)}</p><p>${esc(v.what)}</p>
<video controls preload="none" muted playsinline width="800" height="450" poster="/assets/evolution/${esc(v.slug)}.webp"><source src="/assets/evolution/${esc(v.slug)}.webm" type="video/webm"><a href="/assets/evolution/${esc(v.slug)}.webm">Download the recording</a></video>
<p class="meta">The still above is the opening frame; the recording has no sound. <a href="/assets/evolution/${esc(v.slug)}.webp">Open the still</a>.</p>${existsSync(`site/design/evolution/${v.slug}/manifest.json`) ? `<p><a class="btn ghost" href="/design/evolution/${esc(v.slug)}/">Play it live, from the frozen code</a></p>` : ''}</section>`).join('\n')}</div>
<p>See the play live, in today's look, in <a href="/studio/play/?id=${esc(EV.play)}">the Studio</a>. Each version keeps two things: a recording, and a frozen copy of the Studio's code at that moment (its manifest names each file's commit), which still runs and can be stepped through.</p>` }));
  // One live page per frozen version: the play drawn by that version's own copy of the code.
  for (const v of EV.versions.filter((x) => existsSync(`site/design/evolution/${x.slug}/manifest.json`))) {
    const M = J(`site/design/evolution/${v.slug}/manifest.json`);
    write(`/design/evolution/${v.slug}/`, page({ path: `/design/evolution/${v.slug}/`, title: `${v.name}, as it ran`, desc: `The lob to take the net, drawn by the Padel Studio's code as frozen on ${day(v.date)}: ${v.name}.`,
      body: `<section class="hero plain" aria-labelledby="h1"><div class="in"><span class="tag">Evolution</span><h1 id="h1">${esc(v.name)}, as it ran</h1><p>${esc(v.what)}</p></div></section>
<figure class="play"><div data-padel-play="${esc(EV.play)}" data-theme="studio" data-view="behind"${M.figures ? ' data-figures="on"' : ''} data-frozen="${esc(v.slug)}"></div><figcaption>Drawn by the code frozen on ${day(M.frozen)}, not today's Studio. It starts only when you press play.</figcaption></figure>
<script src="/design/evolution/${esc(v.slug)}/code/studio/embed.js" defer></script>
<h2>The frozen files</h2><div class="tablewrap"><table><thead><tr><th scope="col">File</th><th scope="col">Commit</th><th scope="col">sha256</th></tr></thead><tbody>${M.files.map((f) => `<tr><td><a href="/design/evolution/${esc(v.slug)}/code/${esc(f.path)}">${esc(f.path)}</a></td><td>${esc(f.commit)}</td><td><code>${esc(f.sha256.slice(0, 16))}</code></td></tr>`).join('')}</tbody></table></div>
<p><a href="/design/evolution/${esc(v.slug)}/manifest.json">The manifest</a> · <a href="/design/evolution/">Every version</a></p>` }));
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Test 6: every made page again in designs 2 to 5 (the home of each is /designs/N/, made above), then every page is
// written, with links to the hub's own made pages kept inside the design the page belongs to.
for (const o of MADE.filter((x) => x.path !== '/')) for (const n of [2, 3, 4, 5]) write(`/designs/${n}${o.path}`, page({ ...o, path: `/designs/${n}${o.path}`, canon: o.path, variant: n }));
const HUB = new Set(MADE.map((x) => x.path));
const keepLinks = (html, n) => html.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (m, p, rest = '') => HUB.has(p) ? `href="${p === '/' ? `/designs/${n}/` : `/designs/${n}${p}`}${rest}"` : m);
// The picker's own cards already point at the right design; everything else on the page stays in design n.
const keep = (html, n) => { const i = html.indexOf('<aside class="pbar"'), j = html.indexOf('</aside>', i); return i < 0 ? keepLinks(html, n) : keepLinks(html.slice(0, i), n) + html.slice(i, j) + keepLinks(html.slice(j), n); };
for (const [path, html] of OUT) {
  const n = +((path.match(/^\/designs\/([2-5])\//) || [])[1] || 0);
  const f = `site${path}index.html`; mkdirSync(`site${path}`, { recursive: true });
  writeFileSync(f, n ? keep(html, n) : html); console.log('wrote', f);
}
