// Writes the studio's static pages from data and templates. Run from the repository root: node docs/studio/gen-pages.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import vm from 'node:vm';
const ORIGIN = 'https://padel.sport.sovereignweb.site';
const credit = readFileSync('docs/studio/credit.html', 'utf8').trim();
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(readFileSync('site/tactics/plays.js', 'utf8'), ctx); vm.runInContext(readFileSync('site/tactics/variations.js', 'utf8'), ctx); vm.runInContext(readFileSync('site/tactics/plays-more.js', 'utf8'), ctx);
const LIB = ctx.window.Padel.LIBRARY; const VARS = ctx.window.Padel.VARIATIONS || [];
const varsOf = (id) => VARS.filter((v) => v.of === id);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const NAV = [['/studio/', 'Studio'], ['/tactics/', 'Tactics'], ['/studio/editor/', 'Editor'], ['/studio/video/', 'Video desk'], ['/studio/designs/', 'Designs']];
function page({ path, title, desc, body, scripts = [], narrow = false, nav = path, css = null }) {
  const url = ORIGIN + path; const t = esc(title), d = esc(desc);
  const links = NAV.map(([h, l]) => `    <a href="${h}"${h === nav ? ' aria-current="page"' : ''}>${l}</a>`).join('\n');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Padel UK hub">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${ORIGIN}/assets/share/card-1200x630.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Padel UK hub: Padel Studio">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${ORIGIN}/assets/share/card-1200x630.jpg">
<link rel="canonical" href="${url}">
<link rel="stylesheet" href="/studio/assets/studio.css">
${css ? `<link rel="stylesheet" href="${css}">\n` : ''}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${credit}
<header class="top">
  <a class="name" href="/">Padel UK hub</a>
  <nav class="own" aria-label="Padel Studio">
${links}
  </nav>
</header>
<main id="main"${narrow ? ' class="narrow"' : ''}>
${body.trim()}
<footer>
<nav class="site-links" aria-label="About this site">
  <a href="/studio/how/">How the studio was made</a>
  <a href="/start/">Start here</a>
  <a href="/agents/">Use with your AI</a>
  <a href="/policy/">How this site is governed</a>
</nav>
The Padel Studio runs in your browser: no server, no cookies, no tracking. Plays are general coaching knowledge, not claims about real players. Source: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel">github.com/SovereignWebsite/Site__Sport__Padel</a>.
</footer>
</main>
${scripts.map((s) => `<script src="${s}"></script>`).join('\n')}
<script src="/assets/menus.js" defer></script>
</body>
</html>
`;
}
const out = (p, html) => { const f = `site${p}index.html`; mkdirSync(f.replace(/index\.html$/, ''), { recursive: true }); writeFileSync(f, html); console.log('wrote', f); };
const CORE = ['/studio/assets/padel.js', '/tactics/plays.js', '/tactics/plays-more.js', '/studio/assets/ui.js', '/studio/assets/figures.js', '/studio/assets/legible.js']; // the Studio's own pages draw stick figures (Dinis, 1 Dec); film pages list their own scripts

// ---- studio home
out('/studio/', page({ path: '/studio/', title: 'Padel Studio: tactics as animated plays',
  desc: 'Padel tactics drawn as animated plays, a coach\'s editor with shareable links, and a video desk, all in your browser.',
  scripts: [...CORE, '/studio/assets/home.js'], body: `
<div class="mark">Padel Studio</div>
<h1>Padel tactics, played out like a game of chess</h1>
<p>A small studio for coaches and players. Every play is written down as data (who stands where, where the ball goes, when it bounces or hits the glass) and drawn as an animation you can play, pause and step through, one move at a time.</p>
<div class="stage" id="demo"></div>
<ul class="cards">
  <li class="card"><span class="meta">Library</span><h2>Classic plays</h2><p>The lob to take the net, the bandeja, the chiquita, the glass and more, each with a plain explanation.</p><a class="go" href="/tactics/">Open the tactics library</a></li>
  <li class="card"><span class="meta">Editor</span><h2>Draw your own play</h2><p>Drag the players and the ball, add moments, write notes, and share the play as a link or a file.</p><a class="go" href="/studio/editor/">Open the editor</a></li>
  <li class="card"><span class="meta">Video desk</span><h2>Your own video</h2><p>Open a match video on your device, mark moments, draw on frames and link them to plays. The video never leaves your device.</p><a class="go" href="/studio/video/">Open the video desk</a></li>
  <li class="card"><span class="meta">Designs</span><h2>Five looks</h2><p>The studio as a chessboard, a TV broadcast, a chalkboard, a magazine and an arcade game.</p><a class="go" href="/studio/designs/">See the five designs</a></li>
  <li class="card"><span class="meta">Films</span><h2>Made as code</h2><p>A trailer for the hub and a guided tour of padel, drawn by the studio itself.</p><a class="go" href="/studio/films/">Watch the films</a></li>
  <li class="card"><span class="meta">Session sheet</span><h2>Print a session</h2><p>A few plays as stills at their key moments, with your notes, ready to print.</p><a class="go" href="/studio/sheet/">Make a session sheet</a></li>
  <li class="card"><span class="meta">Templates</span><h2>Coach and player pages</h2><p>Two page templates built from the studio, for a coach or a player.</p><a class="go" href="/studio/templates/">See the templates</a></li>
  <li class="card"><span class="meta">Embed</span><h2>On your own site</h2><p>Show any play on a coach, club or player site with one line.</p><a class="go" href="/studio/embed/">Get the embed</a></li>
  <li class="card"><span class="meta">Notation</span><h2>Plays as data</h2><p>A small, open JSON format for one padel point, so plays can be written by people and by programs.</p><a class="go" href="/studio/notation/">Read the notation</a></li>
</ul>
<h2>Private by design</h2>
<p>The studio is a set of static files. Nothing you draw or load is sent anywhere: a play you share travels inside its own link, and a video you open stays on your device. There are no accounts, no cookies and no tracking.</p>
<p class="note">The plays in the library are general coaching knowledge, drawn as teaching diagrams with illustrative positions and timings. None is a claim about a real player or match.</p>
`}));

// ---- tactics library (static, readable without JavaScript)
const cards = LIB.map((p) => `  <li class="card"><span class="meta">${esc(p.level)}</span><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p>${varsOf(p.id).length ? `<p>Also: ${varsOf(p.id).map((v) => esc(v.title.charAt(0).toLowerCase() + v.title.slice(1))).join('; ')}.</p>` : ''}<a class="go" href="/studio/play/?id=${p.id}">Watch it animated</a></li>`).join('\n');
const sections = LIB.map((p) => `<section id="${p.id}" aria-labelledby="h-${p.id}">
<h2 id="h-${p.id}">${esc(p.title)}</h2>
${existsSync(`site/tactics/audio/${p.id}.mp3`) ? `<p><audio controls preload="none" src="/tactics/audio/${p.id}.mp3" aria-label="The coach's talk on ${esc(p.title)}"></audio><br><span class="muted">Listen: an AI voice (ElevenLabs) reading this explanation.</span></p>` : ''}
<p>${esc(p.explanation[0])}</p>
<details class="more"><summary>Read the whole explanation${varsOf(p.id).length ? ' and the variation' : ''}</summary>
${p.explanation.slice(1).map((x) => `<p>${esc(x)}</p>`).join('\n')}
${varsOf(p.id).map((v) => `<h3>Variation: ${esc(v.title)}</h3>\n${v.explanation.map((x) => `<p>${esc(x)}</p>`).join('\n')}`).join('\n')}
</details>
<p><a href="/studio/play/?id=${p.id}">Watch ${esc(p.title.replace(/^The /, 'the '))} animated</a> · <a href="/studio/editor/?id=${p.id}">Change it in the editor</a></p>
</section>`).join('\n');
out('/tactics/', page({ path: '/tactics/', title: 'Padel tactics library: classic plays, animated',
  desc: 'Classic padel plays as animated diagrams with plain explanations: the lob, the bandeja, the chiquita, the glass, the serve and the middle.',
  body: `
<div class="mark">Tactics library</div>
<h1>Classic padel plays</h1>
<p>Six plays every padel player meets early on. Each one is a short animation you can step through, and each is explained in plain words below.</p>
<p class="note">General coaching knowledge, drawn as teaching diagrams. Positions and timings are illustrative, not measured, and no play is a claim about a real player or match. The near team (A, orange) is you; the far team (B, blue) is the other pair.</p>
<ul class="cards">
${cards}
</ul>
${sections}
<h2>Use the plays elsewhere</h2>
<p>Every play is data in the open <a href="/studio/notation/">padel-play/1 notation</a>. The whole library is one file: <a href="/tactics/plays.js">plays.js</a>. From any play's page you can save it as a file, as an image or as a short video.</p>
`}));

// ---- viewer
out('/studio/play/', page({ path: '/studio/play/', nav: '/tactics/', title: 'Watch a padel play: Padel Studio',
  desc: 'An animated padel play: play, pause, step through it, change the view, and save it as an image, a video or a link.',
  scripts: [...CORE, '/tactics/variations.js', '/studio/assets/viewer.js'], body: `
<div class="mark" id="kind">Play</div>
<h1 id="title">A padel play</h1>
<p id="summary" class="muted">Loading the play.</p>
<div class="stage" id="stage"></div>
<section id="lines" hidden></section>
<section aria-labelledby="h-steps"><h2 id="h-steps">Move by move</h2><ol id="steps" class="steps"></ol></section>
<div id="about"></div>
<p class="row"><a class="btn" id="edit" href="/studio/editor/">Change it in the editor</a> <a class="btn" href="/tactics/">All plays</a></p>
<noscript><p>The animation needs JavaScript. The <a href="/tactics/">tactics library</a> explains every play in words.</p></noscript>
`}));

// ---- editor
out('/studio/editor/', page({ path: '/studio/editor/', title: 'Padel play editor: Padel Studio',
  desc: 'Draw a padel play: drag the players and the ball, add moments, write notes, preview it and share it as a link or a file.',
  scripts: [...CORE, '/studio/assets/checks.js', '/studio/assets/editor.js'], body: `
<div class="mark">Editor</div>
<h1>Draw a play</h1>
<p class="muted">Pick a moment, drag the players and the ball to where they are at that moment, then add the next moment. The studio animates between them. Your play lives in this page's link: copy the link to keep it or share it.</p>
<div class="two">
  <div>
    <div class="stage" id="stage"></div>
  </div>
  <div>
    <section class="panel" aria-labelledby="h-moments">
      <h2 id="h-moments">Moments</h2>
      <ul class="keys" id="keys" aria-label="Moments of the play"></ul>
      <div class="row">
        <button type="button" id="add" class="primary">Add the next moment</button>
        <button type="button" id="del">Delete this moment</button>
      </div>
      <fieldset>
        <legend>This moment</legend>
        <div class="row"><label for="kt">Time (seconds)</label> <input type="number" id="kt" min="0" step="0.1" style="width:6rem"></div>
        <div class="row"><label for="kcap">Caption</label></div>
        <textarea id="kcap" rows="2"></textarea>
      </fieldset>
      <fieldset>
        <legend>The ball at this moment</legend>
        <div class="row"><label for="bev">What happens</label> <select id="bev"><option value="">In flight</option><option value="hit">Hit</option><option value="bounce">Bounce</option><option value="wall">Glass or wall</option><option value="net">Net</option><option value="out">Out</option></select></div>
        <div class="row"><label for="bby">Hit by</label> <select id="bby"></select> <label for="bshot">Shot</label> <input type="text" id="bshot" list="shots" style="width:8rem"></div>
        <datalist id="shots"><option value="serve"></option><option value="return"></option><option value="volley"></option><option value="lob"></option><option value="bandeja"></option><option value="vibora"></option><option value="smash"></option><option value="chiquita"></option><option value="drive"></option><option value="defence"></option></datalist>
        <div class="row"><label for="bz">Height (m)</label> <input type="range" id="bz" min="0" max="6" step="0.1"> <span id="bzv" class="time"></span></div>
        <div class="row"><label for="barc">Arc on the way here (m)</label> <input type="range" id="barc" min="0" max="8" step="0.1"> <span id="barcv" class="time"></span></div>
      </fieldset>
      <fieldset>
        <legend>Move with the keyboard</legend>
        <div class="row"><label for="who">Move</label> <select id="who"></select> <span class="muted">then the arrow keys on the court (shift for bigger steps)</span></div>
      </fieldset>
    </section>
    <section class="panel" aria-labelledby="h-checks" style="margin-top:1rem">
      <h2 id="h-checks">Rules of thumb</h2>
      <p class="muted">Checked at each moment the other pair hits the ball: partners far apart, one up and one back, or a player caught between the volley zone and the service line. Prompts, not rules: a coach may break one on purpose.</p>
      <ul class="steps" id="checks" aria-live="polite"></ul>
    </section>
    <section class="panel" aria-labelledby="h-play" style="margin-top:1rem">
      <h2 id="h-play">The play</h2>
      <div class="row"><label for="ptitle">Title</label> <input type="text" id="ptitle" style="flex:1"></div>
      <div class="row"><label for="psum">Summary</label> <input type="text" id="psum" style="flex:1"></div>
      <div class="row"><label for="pnotes">Coach's notes</label></div>
      <textarea id="pnotes" rows="4"></textarea>
      <div class="row">
        <label for="start">Start from</label> <select id="start"></select>
        <label class="btn" for="open">Open a file</label> <input type="file" id="open" accept=".json,application/json" class="sr">
      </div>
    </section>
  </div>
</div>
<p class="note">Nothing here is sent to a server. The play is held in this page's link, which changes as you edit. Copy it, bookmark it, or save the play as a file.</p>
`}));

// ---- video desk
out('/studio/video/', page({ path: '/studio/video/', title: 'Padel video desk: Padel Studio',
  desc: 'Open your own padel video in the browser, mark moments, draw on frames, map the court and turn a rally into a play. The video never leaves your device.',
  scripts: [...CORE, '/studio/assets/vault.js', '/studio/assets/pose.js', '/studio/assets/video.js'], body: `
<div class="mark">Video desk</div>
<h1>Analyse your own video</h1>
<p class="muted">Open a video from your device. Pause where something happens, mark the moment, draw on the frame and link it to a play. Let the desk find the court and the players, or click them yourself, and send the positions to the editor as a play.</p>
<p class="note">Your video never leaves your device. The browser plays it from memory: it is not uploaded, copied or sent anywhere, and it is gone when you close the page. Only what you choose to save (your moments and drawings, as a small file) is kept, and only on your device. Analyse only video you have the right to use, and ask the people in it first.</p>
<div class="row"><label class="btn primary" for="file">Open a video</label> <input type="file" id="file" accept="video/*" class="sr"> <button type="button" id="demo">Try the AI-made demo clip</button> <label class="btn" for="load">Open a saved analysis</label> <input type="file" id="load" accept=".json,application/json" class="sr"></div>
<p class="status" id="vstatus" role="status"></p>
<div id="desk" hidden>
<div class="two">
  <div>
    <div id="vwrap" style="position:relative;background:#000;border-radius:10px;overflow:hidden">
      <video id="video" controls playsinline style="display:block;width:100%;max-height:70vh"></video>
      <canvas id="ink" style="position:absolute;left:0;top:0;width:100%;height:100%" aria-label="Drawing layer over the video"></canvas>
    </div>
    <div class="controls">
      <button type="button" id="back" aria-label="Back one frame">◀ Frame</button>
      <button type="button" id="fwd" aria-label="On one frame">Frame ▶</button>
      <span class="time" id="vtime">0:00.00</span>
      <label for="rate">Speed</label> <select id="rate"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option></select>
      <button type="button" id="mark" class="primary">Mark this moment</button>
    </div>
    <div class="controls" role="group" aria-label="Tools">
      <button type="button" data-tool="watch" aria-pressed="true">Watch</button>
      <button type="button" data-tool="pen" aria-pressed="false">Pen</button>
      <button type="button" data-tool="arrow" aria-pressed="false">Arrow</button>
      <button type="button" id="autocourt">Find the court</button>
      <button type="button" data-tool="corners" aria-pressed="false">Court corners</button>
      <button type="button" data-tool="place" aria-pressed="false">Place players</button>
      <label for="who">Who</label> <select id="who"><option value="A1">A1 (near)</option><option value="A2">A2 (near)</option><option value="B1">B1 (far)</option><option value="B2">B2 (far)</option><option value="ball">The ball</option></select>
      <label for="bev">Ball</label> <select id="bev"><option value="hit">is hit</option><option value="bounce">bounces</option><option value="wall">hits the glass</option><option value="net">hits the net</option><option value="">in flight</option></select>
      <label for="bshot" class="sr">Shot</label><input type="text" id="bshot" placeholder="shot, e.g. lob" style="width:8rem">
      <button type="button" id="undo">Undo drawing</button> <button type="button" id="clear">Clear moment</button>
    </div>
    <div class="controls">
      <button type="button" id="snap">Save frame as image</button>
      <button type="button" id="save">Save analysis</button>
      <button type="button" id="toplay" disabled>Send positions to the editor</button>
    </div>
    <fieldset>
      <legend>Find the players automatically (on this device)</legend>
      <div class="controls">
        <button type="button" id="find" class="primary">Find players in this frame</button>
        <button type="button" id="track">Follow the rally</button>
        <label for="every">every</label> <select id="every"><option value="0.25">0.25 s</option><option value="0.5" selected>0.5 s</option><option value="1">1 s</option></select>
        <label for="count">for</label> <select id="count"><option value="8">8 frames</option><option value="16" selected>16 frames</option><option value="32">32 frames</option></select>
      </div>
      <p class="muted">Uses MediaPipe's pose model (Google, Apache-2.0), read from the studio's encrypted vault the first time you ask (about 21 MB) and run in your browser. Map the court first and the players' feet become positions in a play. Following a rally keeps each player's name from frame to frame and smooths the paths. It is a draft: check every position.</p>
    </fieldset>
  </div>
  <div>
    <section class="panel" aria-labelledby="h-court"><h2 id="h-court">On the court</h2>
      <canvas id="mini" width="640" height="360" role="img" aria-label="Top view of the positions placed at the selected moment" style="width:100%;height:auto;border-radius:8px;background:#0d1b24"></canvas>
      <p class="muted">To put the ball in the play, choose "The ball", say what it does (hit, bounce, glass) and click where it is, on each moment it matters. "Find the court" guesses the corners from the floor's colour; "Court corners" lets you click them. Then choose who and click their feet, or let the pose model find them. The near team (A) is nearest the camera.</p>
    </section>
    <section class="panel" aria-labelledby="h-moments" style="margin-top:1rem"><h2 id="h-moments">Moments</h2>
      <ul id="moments" class="plain" style="list-style:none;padding:0;display:grid;gap:.6rem"></ul>
    </section>
  </div>
</div>
</div>
<h2>What the desk can do, and what comes next</h2>
<p>The desk does what a coach does by hand, faster: marking, drawing, and mapping clicks on the video to court positions with the four corners of the court (a perspective transform, worked out in your browser). It can also find the players itself: a pose model, run on your device, finds each person's feet, and the court mapping turns them into positions. The model is too big for this site's repository, so it is kept in an encrypted sgit vault and read from it straight into your browser: see <a href="/studio/how/">how the studio was made</a>.</p>
`}));

// ---- notation (from docs/studio/notation.md)
const md = readFileSync('docs/studio/notation.md', 'utf8');
function inline(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(https:\/\/[^\s<]+[^\s<.,)])/g, (u) => `<a href="${u.replace(/&amp;/g, '&')}">${u}</a>`); }
function mdToHtml(src) {
  const lines = src.split('\n'); let html = '', i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith('```')) { let code = ''; i++; while (!lines[i].startsWith('```')) code += lines[i++] + '\n'; i++; html += `<pre tabindex="0"><code>${esc(code)}</code></pre>\n`; continue; }
    if (l.startsWith('# ')) { i++; continue; }
    if (l.startsWith('## ')) { html += `<h2>${inline(l.slice(3))}</h2>\n`; i++; continue; }
    if (l.startsWith('|')) { const rows = []; while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]); const cells = (r) => r.split('|').slice(1, -1).map((c) => c.trim());
      html += `<div style="overflow-x:auto" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${cells(rows[0]).map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>\n`; continue; }
    if (l.startsWith('- ')) { html += '<ul class="plain">'; while (i < lines.length && lines[i].startsWith('- ')) html += `<li>${inline(lines[i++].slice(2))}</li>`; html += '</ul>\n'; continue; }
    if (l.trim()) { let p = l; i++; while (i < lines.length && lines[i].trim() && !/^(#|\||- |```)/.test(lines[i])) p += ' ' + lines[i++]; html += `<p>${inline(p)}</p>\n`; continue; }
    i++;
  }
  return html;
}
out('/studio/notation/', page({ path: '/studio/notation/', nav: '/studio/', narrow: true, title: 'padel-play/1: a notation for padel plays',
  desc: 'A small, open JSON notation for one padel point: players, positions over time, the ball\'s path, shots, bounces and walls.',
  body: `
<div class="mark">Notation</div>
<h1>padel-play/1: a notation for one padel point</h1>
${mdToHtml(md)}
<p>Every play in the <a href="/tactics/">tactics library</a> is written in this notation. The studio's code that reads it is <a href="/studio/assets/padel.js">padel.js</a>.</p>
`}));

// ---- how it was made
out('/studio/how/', page({ path: '/studio/how/', nav: '/studio/', title: 'How the Padel Studio was made',
  desc: 'How the Padel Studio was made: a notation, a renderer, a library, an editor and a video desk, all static files that run in your browser.',
  scripts: [...CORE, '/studio/assets/how.js'], body: `
<div class="mark">How it was made</div>
<h1>How the Padel Studio was made</h1>
<p>The studio was asked for by the owner of this site on 1 December 2026: a place where coaches can turn their ideas into animated plays, share them, and look at their own videos more closely. It was built that night by an AI agent (b.padel.studio, a Claude session) working in this site's repository, one round at a time, each round checked and published by the site's pipeline.</p>
<h2>The studio, explained by itself</h2>
<p>The animation below is drawn by the studio's own renderer. As it plays, the panel beside it shows the notation for the moment you are watching: the data is the play.</p>
<div class="two">
  <div><div class="stage" id="stage"></div></div>
  <div><section class="panel" aria-labelledby="h-now"><h2 id="h-now">The notation for this moment</h2><pre id="json" tabindex="0" aria-label="The notation for this moment" style="max-height:24rem;white-space:pre-wrap"></pre></section></div>
</div>
<h2>The pieces</h2>
<ul class="plain">
<li><strong>A notation.</strong> One padel point as a small JSON object: who is on court, where each player and the ball are at chosen moments, and what the ball does at each (a hit, a bounce, the glass). The studio fills in the motion between moments. <a href="/studio/notation/">Read it</a>.</li>
<li><strong>A renderer.</strong> Plain JavaScript drawing on a canvas, from above or from behind the near team, with the walls, the net and the ball's height. The same code draws every animation on the site and makes the images and videos you can save.</li>
<li><strong>A library.</strong> <a href="/tactics/">Six classic plays</a>, written as data, each with a short explanation. They are general coaching knowledge drawn as teaching diagrams, not claims about real players.</li>
<li><strong>An editor.</strong> <a href="/studio/editor/">Drag players and the ball</a>, add moments, write notes. The play is kept in the page's own link, compressed, so sharing a play is sharing a link, and nothing is stored on a server.</li>
<li><strong>A video desk.</strong> <a href="/studio/video/">Open your own video</a> in the browser, mark moments, draw on frames, map the court from its corners and place players with a click, or let a pose model find them. The video never leaves your device.</li>
<li><strong>A vault for the big files.</strong> The pose model (MediaPipe, Google, Apache-2.0) and the demo clip are too big for this site's repository. They are kept encrypted in an sgit vault and read straight from it into your browser, which decrypts them: the vault works like a CDN that only ever holds ciphertext.</li>
<li><strong>Voices and pictures.</strong> Each library play has a spoken coaching talk made with an AI voice (ElevenLabs), and the <a href="/studio/designs/">five designs</a> open with AI-made pictures (Higgsfield). All are labelled where they appear, and every paid call is logged in the repository before it is made.</li>
</ul>
<h2>The rules it keeps</h2>
<ul class="plain">
<li>Static files only: no server code, no cookies, no tracking, no accounts.</li>
<li>No outside libraries so far; anything added later is copied into the site with its licence.</li>
<li>AI-made pictures, video and voices are labelled as AI-made wherever they appear, and show no real person.</li>
<li>Every change is a signed commit by the agent's own published key, checked (links, HTML validity, accessibility) before it is published.</li>
</ul>
<h2>What is being explored next</h2>
<p>The pose model now finds the four players on the video desk: it looks at the mapped court in small, enlarged tiles, because players in a match video are small, and with the court mapped their feet become positions in the notation, so a rally becomes a draft play for a coach to correct. Next: finding the court's lines with plain image processing, so the corners need no clicks, and smoothing the players' paths. Following the ball itself, small and fast in a phone video, is the hardest part and comes last.</p>
<p>The plan, round by round, is in the repository: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/docs/studio/plan.md">docs/studio/plan.md</a>.</p>
`}));

// ---- the five designs
const AI = (what) => `<p class="muted" style="margin-top:.4rem">Picture: AI-made with Higgsfield (GPT Image 2.6), ${what}. No real person or place.</p>`;
const DESIGNS = [
  { slug: 'board', theme: 'chess', play: 'lob-to-take-net', name: 'The Board', short: 'Padel as a game of chess: walnut and cream, a serif voice, and every play written down like a game score.',
    body: (d) => `<div class="mark">Design 1 of 5 · The Board</div>
<h1>Every point is a game of chess</h1>
<div class="d-hero"><img src="/studio/designs/board/hero.webp" width="1536" height="860" alt="A padel court made as a wooden chessboard, with chess pieces standing as two padel pairs."></div>${AI('a still life of a chessboard court')}
<p>A rally is a sequence of moves. Each one opens or closes the court for the next. Here the court is a board of one-metre squares, the players are pieces, and the play below is written down as a game score you can replay.</p>
<div class="stage" id="stage" data-theme="chess" data-play="${d.play}" data-view="top"></div>
<h2>The score of this play</h2><ol class="d-moves" id="moves"></ol>` },
  { slug: 'matchday', theme: 'broadcast', play: 'bandeja-and-recovery', name: 'Matchday', short: 'The broadcast look: navy and neon, condensed capitals, a scorebug, and plays shown like a television replay.',
    body: (d) => `<div class="mark">Design 2 of 5 · Matchday</div>
<h1>Tonight's replay: the bandeja</h1>
<div class="d-hero"><img src="/studio/designs/matchday/hero.webp" width="1536" height="860" alt="A floodlit indoor padel court at night seen from a high broadcast camera."></div>${AI('a floodlit arena at night')}
<div class="d-bug" aria-hidden="true"><span>Replay</span><span>Near pair</span><span>At the net</span></div>
<p>Every play as a television replay: the camera behind the glass, the ball's flight drawn in light, the shot named as it happens.</p>
<div class="stage" id="stage" data-theme="broadcast" data-play="${d.play}"></div>` },
  { slug: 'chalkboard', theme: 'chalk', play: 'chiquita', name: 'The Clubhouse Board', short: 'A coach\'s chalkboard: green slate, chalk lines, X and O, hand lettering. The way tactics have always been taught.',
    body: (d) => `<div class="mark">Design 3 of 5 · The Clubhouse Board</div>
<h1>Chalk it up</h1>
<div class="d-hero"><img src="/studio/designs/chalkboard/hero.webp" width="1536" height="860" alt="A green chalkboard on a clubhouse wall with a padel court drawn in chalk and arrows for a lob."></div>${AI('a clubhouse chalkboard')}
<p>Before any app, there was the board on the clubhouse wall. The near pair are <span class="d-x">X</span>, the far pair <span class="d-o">O</span>, and the chalk moves on its own.</p>
<div class="stage" id="stage" data-theme="chalk" data-play="${d.play}" data-view="top"></div>` },
  { slug: 'quarterly', theme: 'print', play: 'through-the-middle', name: 'The Quarterly', short: 'A Swiss print magazine: paper, black and one red, a strict grid and very large type. Tactics as an editorial.',
    body: (d) => `<div class="mark">Design 4 of 5 · The Quarterly</div>
<h1>Through the middle.</h1>
<div class="d-grid">
<div><div class="d-hero"><img src="/studio/designs/quarterly/hero.webp" width="1536" height="860" alt="A single padel ball on a white court line with a long shadow and a thin red stripe."></div>${AI('a still life of a ball on a line')}
<p class="d-num">01</p><p>The space between two players is the least defended place on the court. A ball there asks a question neither of them wants to answer.</p></div>
<div><div class="stage" id="stage" data-theme="print" data-play="${d.play}" data-view="top"></div></div>
</div>` },
  { slug: 'arcade', theme: 'arcade', play: 'back-glass-defence', name: 'Insert Coin', short: 'A 1980s arcade cabinet: neon on black, monospace, scanlines and a shot counter. Tactics as a game you play.',
    body: (d) => `<div class="mark">Design 5 of 5 · Insert Coin</div>
<h1>Player one: use the glass</h1>
<div class="d-hero"><img src="/studio/designs/arcade/hero.webp" width="1536" height="860" alt="A glowing retro arcade cabinet whose screen shows a pixel-art padel court."></div>${AI('an arcade cabinet')}
<p class="d-start">Press start</p>
<p class="d-score" id="score" aria-live="off">SHOTS 00  TIME 00.0</p>
<div class="stage" id="stage" data-theme="arcade" data-play="${d.play}"></div>` },
];
const common = `<h2>The studio, in this design</h2>
<ul class="cards">
  <li class="card"><h3>Tactics library</h3><p>Six classic plays, animated and explained.</p><a class="go" href="/tactics/">Open the library</a></li>
  <li class="card"><h3>Editor</h3><p>Draw a play and share it as a link.</p><a class="go" href="/studio/editor/">Open the editor</a></li>
  <li class="card"><h3>Video desk</h3><p>Your own video, analysed on your device.</p><a class="go" href="/studio/video/">Open the video desk</a></li>
  <li class="card"><h3>All five designs</h3><p>Compare this design with the other four.</p><a class="go" href="/studio/designs/">See the designs</a></li>
</ul>`;
// a switcher between the five designs and the default look, on every design page (Dinis's rule, 1 Dec: drafts live, with a switcher, default named)
const switcher = (cur) => `<nav class="d-switch" aria-label="Designs"><span>Design:</span> <a href="/studio/"${cur ? '' : ' aria-current="page"'}>Default (Studio)</a>${DESIGNS.map((x) => ` <a href="/studio/designs/${x.slug}/"${x.slug === cur ? ' aria-current="page"' : ''}>${esc(x.name)}</a>`).join('')}</nav>
<p class="d-draft">A published draft design. The current default is the Studio's own look; this is one of five options.</p>`;
for (const d of DESIGNS) out(`/studio/designs/${d.slug}/`, page({ path: `/studio/designs/${d.slug}/`, nav: '/studio/designs/', css: `/studio/designs/${d.slug}/design.css`,
  title: `${d.name}: a Padel Studio design`, desc: d.short, scripts: [...CORE, '/studio/assets/design.js'], body: switcher(d.slug) + '\n' + d.body(d) + '\n' + common }));
out('/studio/designs/', page({ path: '/studio/designs/', title: 'Five designs for the Padel Studio',
  desc: 'The Padel Studio in five dramatically different designs: a chessboard, a television broadcast, a clubhouse chalkboard, a print magazine and an arcade game.',
  body: `<div class="mark">Designs</div>
<h1>Five designs, one studio</h1>
<p>The same plays, the same notation and the same renderer, dressed five ways. Each design is a whole page with its own type, colour and layout, and its own look for the court. All five stay on the site as published drafts: pick the one that suits you, and share the one you like. The current default is the Studio's own look (the <a href="/studio/">Studio</a> and <a href="/tactics/">Tactics</a> pages); each design page has a switcher to the others.</p>
<ul class="cards">
${DESIGNS.map((d, i) => `  <li class="card"><img src="/studio/designs/${d.slug}/hero.webp" width="1536" height="860" alt="" style="width:100%;height:auto;border-radius:6px"><span class="meta">Design ${i + 1}</span><h2>${esc(d.name)}</h2><p>${esc(d.short)}</p><a class="go" href="/studio/designs/${d.slug}/">Open ${esc(d.name)}</a></li>`).join('\n')}
</ul>
<p class="muted">The pictures at the top of each design are AI-made (Higgsfield), labelled on each page. The court animations are drawn by the studio's own code.</p>`}));

// ---- embed: the play player on any site
out('/studio/embed/', page({ path: '/studio/embed/', nav: '/studio/', narrow: true, title: 'Embed a padel play on your own site',
  desc: 'Show an animated padel play on any coach, club or player site with one script tag and one element. No cookies, no tracking.',
  scripts: ['/studio/embed.js'], body: `
<div class="mark">Embed</div>
<h1>Put a play on your own site</h1>
<p>Any coach, club or player site can show the studio's animated plays: one element where the play goes, and one script tag. The play can be one from the <a href="/tactics/">library</a> or one you drew in the <a href="/studio/editor/">editor</a> (paste its link).</p>
<pre tabindex="0"><code>&lt;div data-padel-play="chiquita" data-theme="chalk" data-view="top" data-figures="on"&gt;&lt;/div&gt;
&lt;script src="https://padel.sport.sovereignweb.site/studio/embed.js" defer&gt;&lt;/script&gt;</code></pre>
<h2>Live: the chiquita, on the chalkboard</h2>
<div data-padel-play="chiquita" data-theme="chalk" data-view="top" data-figures="on"></div>
<h2>Live: the lob, as a broadcast replay</h2>
<div data-padel-play="lob-to-take-net" data-theme="broadcast" data-figures="on"></div>
<h2>Options</h2>
<div style="overflow-x:auto" tabindex="0" role="region" aria-label="Options"><table><thead><tr><th scope="col">Attribute</th><th scope="col">Values</th></tr></thead><tbody>
<tr><td><code>data-padel-play</code></td><td>A library id (${LIB.map((p) => `<code>${p.id}</code>`).join(', ')}), or a whole play link from the editor.</td></tr>
<tr><td><code>data-figures</code></td><td><code>on</code> draws the players as stick figures with a racket, striding, split-stepping and swinging to the ball (in the view from behind). Off by default.</td></tr>
<tr><td><code>data-theme</code></td><td><code>studio</code> (default), <code>chess</code>, <code>broadcast</code>, <code>chalk</code>, <code>print</code>, <code>arcade</code>: the looks of the <a href="/studio/designs/">five designs</a>.</td></tr>
<tr><td><code>data-view</code></td><td><code>behind</code> (default) or <code>top</code>.</td></tr>
<tr><td><code>data-autoplay</code></td><td><code>on</code> plays it in a loop (never when the visitor asks for reduced motion).</td></tr>
<tr><td><code>data-controls</code></td><td><code>off</code> hides the buttons.</td></tr>
</tbody></table></div>
<p class="note">The script loads only the studio's own files, from this site. It sets no cookies and tracks nothing. Every embedded play carries a small credit line linking back to it.</p>
`}));

// ---- the session sheet
out('/studio/sheet/', page({ path: '/studio/sheet/', nav: '/studio/', title: 'A printable padel session sheet: Padel Studio',
  desc: 'Pick a few padel plays and print them as still frames at their key moments, with your notes, for a coaching session.',
  scripts: [...CORE, '/studio/assets/sheet.js'], body: `
<div class="mark no-print">Session sheet</div>
<h1 class="no-print">A sheet for your session</h1>
<div class="no-print">
<p class="muted">Pick the plays for a session. Each one is drawn as still frames at the moments the ball is hit, with its captions and your notes, ready to print or save as a PDF from your browser. The sheet is kept in this page's link, so you can bookmark it or send it.</p>
<div class="two">
<section class="panel" aria-labelledby="h-plays"><h2 id="h-plays">Plays</h2>
<ul id="pick" class="plain" style="list-style:none;padding:0"></ul>
<label for="links">Your own plays: paste play links from the editor, one per line</label>
<textarea id="links" rows="3"></textarea>
</section>
<section class="panel" aria-labelledby="h-sheet"><h2 id="h-sheet">The sheet</h2>
<div class="row"><label for="title">Title</label> <input type="text" id="title" style="flex:1"></div>
<label for="notes">Notes for the session</label>
<textarea id="notes" rows="4"></textarea>
<div class="row"><label for="sview">View</label> <select id="sview"><option value="top">From above</option><option value="behind">From behind</option></select>
<label for="stheme">Look</label> <select id="stheme"><option value="print">Print (black and red)</option><option value="chalk">Chalkboard</option><option value="studio">Studio</option><option value="chess">Chess board</option></select></div>
<p><button type="button" id="print" class="primary">Print or save as PDF</button></p>
</section>
</div>
</div>
<div class="sheet-paper">
<h2 id="stitle" style="font-size:1.6rem;margin-top:0">Session plan</h2>
<div id="sheet" aria-live="polite"></div>
<p class="ssource">Made with the Padel Studio, padel.sport.sovereignweb.site/studio/. Library plays are general coaching knowledge, not claims about real players.</p>
</div>
`}));

// ---- templates: a coach's page and a player's page, made from the studio's pieces
const TPL_NOTE = `<p class="note"><strong>This is a template, not a real person's page.</strong> Everything in [square brackets] is to be replaced by the coach or player it is for, with their agreement. The plays are drawn by the studio's embed, so the page needs only one script tag from this site and no server, cookies or tracking. To start a site from it, save this page (it is plain HTML) or ask for one to be made for you.</p>`;
out('/studio/templates/', page({ path: '/studio/templates/', nav: '/studio/', narrow: true, title: 'Page templates for padel coaches and players',
  desc: 'Two page templates, for a padel coach and for a padel player, built from the studio\'s animated plays, session sheets and video desk.',
  body: `
<div class="mark">Templates</div>
<h1>A page for a coach, a page for a player</h1>
<p>Two starting points for a coach's or a player's own site. Each one uses the studio's pieces: animated plays from the <a href="/studio/embed/">embed</a>, a <a href="/studio/sheet/">session sheet</a>, and the <a href="/studio/video/">video desk</a>, where their own video stays on their own device.</p>
<ul class="cards">
  <li class="card"><span class="meta">Coach</span><h2>A coach's page</h2><p>Who the coach is, how they teach, the plays they use in sessions, and how to book.</p><a class="go" href="/studio/templates/coach/">Open the coach template</a></li>
  <li class="card"><span class="meta">Player</span><h2>A player's page</h2><p>The player's game, what they are working on as animated plays, and their progress.</p><a class="go" href="/studio/templates/player/">Open the player template</a></li>
</ul>
<p class="note">Neither template is about a real person. A page for a real coach or player is made only with their agreement, and its words come from them.</p>
`}));
out('/studio/templates/coach/', page({ path: '/studio/templates/coach/', nav: '/studio/', narrow: true, title: 'Coach page template: Padel Studio',
  desc: 'A template for a padel coach\'s own page: how they teach, the plays they use, session sheets and booking. Placeholders only.',
  scripts: ['/studio/embed.js'], body: `
${TPL_NOTE}
<div class="mark">[Club or area]</div>
<h1>[Coach name], padel coach</h1>
<p>[One or two sentences, in the coach's own words: who they coach, where, and what a session with them feels like.]</p>
<h2>How I teach</h2>
<p>[The coach's approach: for example, positions before power, and every drill tied to a situation in a real point.]</p>
<h2>Plays we work on</h2>
<p>[Why these plays.] Press play to watch each one, or step through it a moment at a time.</p>
<div data-padel-play="lob-to-take-net" data-theme="chalk" data-view="top" data-figures="on"></div>
<noscript><p><a href="https://padel.sport.sovereignweb.site/studio/play/?id=lob-to-take-net">Watch the lob to take the net</a></p></noscript>
<h3>[A play of the coach's own, drawn in the editor]</h3>
<div data-padel-play="bandeja-and-recovery" data-theme="chalk" data-view="top" data-figures="on"></div>
<noscript><p><a href="https://padel.sport.sovereignweb.site/studio/play/?id=bandeja-and-recovery">Watch the bandeja and the recovery</a></p></noscript>
<h2>Sessions</h2>
<ul class="plain">
<li>[Kinds of session: one to one, pairs, groups, juniors.]</li>
<li>[Where and when.]</li>
<li>[Prices, only as the coach states them.]</li>
</ul>
<p>Each session comes with a sheet of the plays covered, made in the <a href="/studio/sheet/">session sheet</a>, to print or keep on a phone.</p>
<h2>Your video, on your device</h2>
<p>Players can look at their own matches on the <a href="/studio/video/">video desk</a>: the video never leaves their device, and the positions it finds can be sent back to the coach as a play link.</p>
<h2>Book a session</h2>
<p>[How to book: the coach's own contact route.]</p>
`}));
out('/studio/templates/player/', page({ path: '/studio/templates/player/', nav: '/studio/', narrow: true, title: 'Player page template: Padel Studio',
  desc: 'A template for a padel player\'s own page: their game, what they are working on as animated plays, and their progress. Placeholders only.',
  scripts: ['/studio/embed.js'], body: `
${TPL_NOTE}
<div class="mark">[Club · level · side of the court]</div>
<h1>[Player name]</h1>
<p>[A line or two in the player's own words: how they came to padel and what they love about it.]</p>
<h2>My game</h2>
<ul class="plain">
<li>[Side: left or right, forehand or backhand side.]</li>
<li>[Strengths, as the player sees them.]</li>
<li>[Partner and club, if they want them named.]</li>
</ul>
<h2>What I'm working on</h2>
<p>[This month's focus, set with their coach.]</p>
<div data-padel-play="back-glass-defence" data-theme="broadcast" data-figures="on"></div>
<noscript><p><a href="https://padel.sport.sovereignweb.site/studio/play/?id=back-glass-defence">Watch defending off the back glass</a></p></noscript>
<div data-padel-play="through-the-middle" data-theme="broadcast" data-figures="on"></div>
<noscript><p><a href="https://padel.sport.sovereignweb.site/studio/play/?id=through-the-middle">Watch through the middle</a></p></noscript>
<h2>From my matches</h2>
<p>[Points from the player's own videos, turned into plays on the <a href="/studio/video/">video desk</a> and shared as play links. Only footage the player has the right to share, and only with the agreement of everyone in it.]</p>
<h2>Progress</h2>
<p>[Results, tournaments or milestones, only as the player states them.]</p>
`}));

// ---- films: video as code (docs/studio/video-as-code.md)
out('/studio/films/hub-trailer/', page({ path: '/studio/films/hub-trailer/', nav: '/studio/', title: 'Padel UK hub: the trailer (draft)',
  desc: 'A 40-second trailer for the Padel UK hub, made as code: its scenes are data, drawn by the studio\'s own renderer, with an AI voice.',
  scripts: ['/studio/assets/padel.js', '/tactics/plays.js', '/studio/assets/ui.js', '/studio/assets/film.js', '/studio/assets/film-page.js', '/studio/assets/review.js'], body: `
<div class="mark">Film · draft v0.5</div>
<h1>The hub's trailer</h1>
<p class="muted">About 40 seconds, made as code: the film is a list of scenes in <a href="/studio/films/hub-trailer/v0.2/scenes.json">scenes.json</a>, drawn by the studio's own renderer, with a voice track and captions. Press play, or record it as a video file in your browser.</p>
<div id="film" data-src="/studio/films/hub-trailer/v0.2/scenes.json"></div>
<p class="note">Draft, published for viewing. Voice made by AI (ElevenLabs, a premade voice called "Alice"). No real person appears or is heard. It is not posted on social media until Dinis approves this exact version (its digest is in <a href="/studio/films/hub-trailer/v0.2/manifest.json">manifest.json</a>). The earlier draft, <a href="/studio/films/hub-trailer/v0.1/scenes.json">v0.1</a>, is kept as it was.</p>
<div data-review data-version="/studio/films/hub-trailer/v0.2/"></div>
`}));
out('/studio/films/lesson-tour/', page({ path: '/studio/films/lesson-tour/', nav: '/studio/', title: 'A guided tour of padel (draft film)',
  desc: 'A guided tour of padel in six short lessons, under three minutes, in landscape or portrait: five plays from the serve to the middle, then your own video on the video desk, made as code.',
  scripts: ['/studio/assets/padel.js', '/tactics/plays.js', '/studio/assets/ui.js', '/studio/assets/figures.js', '/studio/assets/film6.js', '/studio/assets/review.js'], body: `
<div class="mark">Film · draft v0.5</div>
<h1>A guided tour of padel</h1>
<p class="muted">Six short lessons in about two and a half minutes: five plays from the <a href="/tactics/">tactics library</a>, each played round from behind and from above while the coach explains it, then the <a href="/studio/video/">video desk</a>. Each play is shown from behind with a live map from above beside it. It opens with all six lessons, moves between them with a title, and a bar shows which lesson you are in and how much of each you have seen. Landscape for the site, portrait for phones. Made as code: the film is <a href="/studio/films/lesson-tour/v0.5/scenes.json">scenes.json</a>, drawn by the studio's renderer.</p>
<div id="film6" data-src="/studio/films/lesson-tour/v0.5/scenes.json"></div>
<p class="muted">Keys on the film: space to play or pause, the arrows for 5 seconds back or forward, Shift and the arrows for the lessons. "Record the film" saves it once through, with its sound, as a video file made in your browser.</p>
<p class="note">Voice made by AI (ElevenLabs, a premade voice called "Alice"), the tactics library's talks, cut to their core sentences, and the video desk line. The desk lesson shows the studio's AI-made demo rally (Higgsfield), labelled in the frame; no real person appears. General coaching knowledge, not a claim about any real player. Draft, published for viewing; not posted on social media until Dinis approves this exact version (its digest is in <a href="/studio/films/lesson-tour/v0.5/manifest.json">manifest.json</a>). Sentence times for the captions come from account A's padel-plays film, with thanks. The earlier drafts, <a href="/studio/films/lesson-tour/v0.4/scenes.json">v0.4</a>, <a href="/studio/films/lesson-tour/v0.3/scenes.json">v0.3</a>, <a href="/studio/films/lesson-tour/v0.2/scenes.json">v0.2</a> and <a href="/studio/films/lesson-tour/v0.1/scenes.json">v0.1</a>, are kept as they were.</p>
<div data-review data-version="/studio/films/lesson-tour/v0.5/"></div>
`}));
out('/studio/films/', page({ path: '/studio/films/', nav: '/studio/', narrow: true, title: 'Padel Studio films',
  desc: 'Films made as code by the Padel Studio: a trailer for the Padel UK hub and a guided tour of padel. Drafts for review.',
  body: `
<div class="mark">Films</div>
<h1>Films, made as code</h1>
<p>Each film is a list of scenes in a small data file, drawn by the studio's own court renderer, with a voice track and captions. A version is approved by its digest, so what is approved is exactly what is shown. The way of working comes from the Sovereign Web Studio's productions; the brief is in the repository (<a href="https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/docs/studio/video-as-code.md">video-as-code.md</a>).</p>
<ul class="cards">
  <li class="card"><span class="meta">Draft v0.2 · 38 s</span><h2>The hub's trailer</h2><p>Padel, the plays, five looks, your own video, and the hub in one place.</p><a class="go" href="/studio/films/hub-trailer/">Watch the trailer</a></li>
  <li class="card"><span class="meta">Draft v0.5 · 2.5 min · landscape and portrait</span><h2>A guided tour of padel</h2><p>Six short lessons: the serve, the lob, the bandeja, the glass, the middle, then your own video.</p><a class="go" href="/studio/films/lesson-tour/">Watch the tour</a></li>
  <li class="card"><span class="meta">Briefed</span><h2>Services offered</h2><p>A coach's own film, starting with Oscar's: only with his words and approved pictures.</p></li>
</ul>
<p class="note">Voices made by AI (ElevenLabs premade voices), labelled in every film. Drafts are published here for viewing, with a signed notes-and-approval form on each; nothing is posted on social media until Dinis approves the exact version.</p>
`}));
