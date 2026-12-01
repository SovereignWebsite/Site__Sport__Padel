// Writes the studio's static pages from data and templates. Run from the repository root: node docs/studio/gen-pages.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
const ORIGIN = 'https://padel.sport.sovereignweb.site';
const credit = readFileSync('docs/studio/credit.html', 'utf8').trim();
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(readFileSync('site/tactics/plays.js', 'utf8'), ctx);
const LIB = ctx.window.Padel.LIBRARY;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const NAV = [['/studio/', 'Studio'], ['/tactics/', 'Tactics'], ['/studio/editor/', 'Editor'], ['/studio/video/', 'Video desk']];
function page({ path, title, desc, body, scripts = [], narrow = false, nav = path }) {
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
</head>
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
</body>
</html>
`;
}
const out = (p, html) => { const f = `site${p}index.html`; mkdirSync(f.replace(/index\.html$/, ''), { recursive: true }); writeFileSync(f, html); console.log('wrote', f); };
const CORE = ['/studio/assets/padel.js', '/tactics/plays.js', '/studio/assets/ui.js'];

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
  <li class="card"><span class="meta">Notation</span><h2>Plays as data</h2><p>A small, open JSON format for one padel point, so plays can be written by people and by programs.</p><a class="go" href="/studio/notation/">Read the notation</a></li>
</ul>
<h2>Private by design</h2>
<p>The studio is a set of static files. Nothing you draw or load is sent anywhere: a play you share travels inside its own link, and a video you open stays on your device. There are no accounts, no cookies and no tracking.</p>
<p class="note">The plays in the library are general coaching knowledge, drawn as teaching diagrams with illustrative positions and timings. None is a claim about a real player or match.</p>
`}));

// ---- tactics library (static, readable without JavaScript)
const cards = LIB.map((p) => `  <li class="card"><span class="meta">${esc(p.level)}</span><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><a class="go" href="/studio/play/?id=${p.id}">Watch it animated</a></li>`).join('\n');
const sections = LIB.map((p) => `<section id="${p.id}" aria-labelledby="h-${p.id}">
<h2 id="h-${p.id}">${esc(p.title)}</h2>
<p><audio controls preload="none" src="/tactics/audio/${p.id}.mp3" aria-label="The coach's talk on ${esc(p.title)}"></audio><br><span class="muted">Listen: an AI voice (ElevenLabs) reading this explanation.</span></p>
${p.explanation.map((x) => `<p>${esc(x)}</p>`).join('\n')}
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
  scripts: [...CORE, '/studio/assets/viewer.js'], body: `
<div class="mark" id="kind">Play</div>
<h1 id="title">A padel play</h1>
<p id="summary" class="muted">Loading the play.</p>
<div class="stage" id="stage"></div>
<div id="about"></div>
<p class="row"><a class="btn" id="edit" href="/studio/editor/">Change it in the editor</a> <a class="btn" href="/tactics/">All plays</a></p>
<noscript><p>The animation needs JavaScript. The <a href="/tactics/">tactics library</a> explains every play in words.</p></noscript>
`}));

// ---- editor
out('/studio/editor/', page({ path: '/studio/editor/', title: 'Padel play editor: Padel Studio',
  desc: 'Draw a padel play: drag the players and the ball, add moments, write notes, preview it and share it as a link or a file.',
  scripts: [...CORE, '/studio/assets/editor.js'], body: `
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
<p class="muted">Open a video from your device. Pause where something happens, mark the moment, draw on the frame and link it to a play. Map the court from its four corners, place the players with a click, and send the positions to the editor as a play.</p>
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
      <button type="button" data-tool="corners" aria-pressed="false">Court corners</button>
      <button type="button" data-tool="place" aria-pressed="false">Place players</button>
      <label for="who">Who</label> <select id="who"><option value="A1">A1 (near)</option><option value="A2">A2 (near)</option><option value="B1">B1 (far)</option><option value="B2">B2 (far)</option><option value="ball">The ball</option></select>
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
      <p class="muted">Uses MediaPipe's pose model (Google, Apache-2.0), read from the studio's encrypted vault the first time you ask (about 21 MB) and run in your browser. Map the court first and the players' feet become positions in a play. It is a draft: check every position.</p>
    </fieldset>
  </div>
  <div>
    <section class="panel" aria-labelledby="h-court"><h2 id="h-court">On the court</h2>
      <canvas id="mini" width="640" height="360" role="img" aria-label="Top view of the positions placed at the selected moment" style="width:100%;height:auto;border-radius:8px;background:#0d1b24"></canvas>
      <p class="muted">Map the court with "Court corners", then choose who and click their feet. The near team (A) is nearest the camera.</p>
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
<li><strong>A video desk.</strong> <a href="/studio/video/">Open your own video</a> in the browser, mark moments, draw on frames, map the court from its corners and place players with a click. The video never leaves your device.</li>
</ul>
<h2>The rules it keeps</h2>
<ul class="plain">
<li>Static files only: no server code, no cookies, no tracking, no accounts.</li>
<li>No outside libraries so far; anything added later is copied into the site with its licence.</li>
<li>No AI-made images so far. Any that are added will be labelled as AI-made.</li>
<li>Every change is a signed commit by the agent's own published key, checked (links, HTML validity, accessibility) before it is published.</li>
</ul>
<h2>What is being explored next</h2>
<p>Finding players and the court in a video automatically, on your own device. Open pose models (such as MoveNet or MediaPipe's pose model, both under the Apache 2.0 licence) can run in a browser and find each player's feet; with the court mapped, the feet become positions in the notation, so a rally could become a draft play for a coach to correct. Their model files are several megabytes, too large for this site's repository, so how to serve them is still to be decided. The court's lines can be found with plain image processing, with no model at all. Following the ball itself, small and fast in a phone video, is the hardest part and comes last.</p>
<p>The plan, round by round, is in the repository: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel/blob/dev/docs/studio/plan.md">docs/studio/plan.md</a>.</p>
`}));
