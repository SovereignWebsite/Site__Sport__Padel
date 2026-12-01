/* The video desk. A coach's video is opened from their own device with a file picker and played from memory
   (URL.createObjectURL): it is never uploaded, copied or sent anywhere. The analysis (moments, drawings, the court
   corners, players placed on the court) is saved only when the coach saves it, as a file, in padel-analysis/1. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id), el = Padel.el;
  const video = $('video'), ink = $('ink'), wrapEl = $('vwrap'), status = (s) => { $('vstatus').textContent = s; };
  const ctx = ink.getContext('2d');
  const A = { notation: 'padel-analysis/1', video: null, court: null, moments: [] };
  let poses = null;
  let sel = -1, tool = 'watch', stroke = null, cornerClicks = [], H = null, fileURL = null;
  const WHO = ['A1', 'A2', 'B1', 'B2', 'ball'];
  const COLOURS = { pen: '#ffd23f', arrow: '#ff5d5d' };

  // ---------- open a video ----------
  $('file').addEventListener('change', () => {
    const f = $('file').files[0]; if (!f) return;
    if (fileURL) URL.revokeObjectURL(fileURL);
    fileURL = URL.createObjectURL(f); video.src = fileURL; A.video = { name: f.name, size: f.size };
    $('desk').hidden = false; status(`Opened ${f.name} from your device. It stays here: nothing is uploaded.`);
  });
  // The AI-made demo clip, read from the studio's media vault, with its court corners already mapped.
  $('demo').addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; status('Loading the AI-made demo clip from the studio\'s vault (1.5 MB).');
    try {
      const vault = await Padel.vault.open('/studio/data/media-vault.json');
      if (fileURL) URL.revokeObjectURL(fileURL);
      fileURL = await vault.url('demo/ai-rally-01.mp4', 'video/mp4'); video.src = fileURL; A.video = { name: 'ai-rally-01.mp4 (AI-made demo)', size: 1489570 };
      A.court = { corners: [[0.258, 0.208], [0.738, 0.208], [0.949, 0.958], [0.051, 0.958]] }; H = homography(A.court.corners);
      $('desk').hidden = false; await new Promise((ok) => video.addEventListener('loadeddata', ok, { once: true })); video.currentTime = 3;
      status('The demo clip is AI-made (Higgsfield): no real person is in it. Its court is already mapped. Try "Find players in this frame", then "Follow the rally".');
      renderMini(); draw();
    } catch (err) { status(`The demo clip could not be loaded: ${err.message}`); }
    b.disabled = false;
  });
  video.addEventListener('loadedmetadata', () => { if (!A.video) A.video = {}; A.video.duration = Math.round(video.duration * 100) / 100; fit(); });
  addEventListener('resize', fit);
  function fit() { const r = video.getBoundingClientRect(); ink.width = Math.round(r.width); ink.height = Math.round(r.height); draw(); }
  video.addEventListener('timeupdate', () => { $('vtime').textContent = fmt(video.currentTime); if (!video.paused) return; draw(); });
  video.addEventListener('seeked', draw);
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;

  // ---------- tools ----------
  for (const b of document.querySelectorAll('[data-tool]')) b.addEventListener('click', () => setTool(b.dataset.tool));
  function setTool(t) {
    tool = t; for (const b of document.querySelectorAll('[data-tool]')) b.setAttribute('aria-pressed', String(b.dataset.tool === t));
    ink.style.pointerEvents = t === 'watch' ? 'none' : 'auto'; ink.style.cursor = t === 'watch' ? 'default' : 'crosshair';
    if (t !== 'watch') video.pause();
    if (t === 'corners') { cornerClicks = []; status('Click the four corners of the court floor, in this order: far left, far right, near right, near left (as seen from the camera).'); }
    else if (t === 'place') status(H ? `Click where ${$('who').selectedOptions[0].text} stands (their feet). Each click places them at this moment.` : 'Map the court first: choose "Court corners".');
    else if (t !== 'watch') status('Draw on the frame. The drawing belongs to the selected moment.');
    draw();
  }
  const pt = (e) => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  ink.addEventListener('pointerdown', (e) => {
    const p = pt(e);
    if (tool === 'corners') { cornerClicks.push(p); if (cornerClicks.length === 4) { A.court = { corners: cornerClicks.map(r3) }; H = homography(A.court.corners); setTool('place'); status('Court mapped. Now choose a player and click their feet, or draw.'); renderMini(); } draw(); return; }
    if (tool === 'place') {
      if (!H) { status('Map the court first: choose "Court corners".'); return; }
      const m = moment(); const [x, y] = apply(H, p); const who = $('who').value;
      m.positions = m.positions || {}; m.positions[who] = [r2(x), r2(y)];
      if (who === 'ball') { m.ballEv = $('bev').value; if (m.ballEv === 'hit' && $('bshot').value.trim()) m.shot = $('bshot').value.trim(); else delete m.shot; }
      status(`${who === 'ball' ? 'The ball' : who} placed at ${x.toFixed(1)} m across, ${y.toFixed(1)} m from the far glass.`);
      const i = WHO.indexOf(who); if (i < WHO.length - 1) $('who').value = WHO[i + 1];
      renderMoments(); renderMini(); draw(); return;
    }
    if (tool === 'pen' || tool === 'arrow') { ink.setPointerCapture(e.pointerId); stroke = { kind: tool, pts: [p] }; }
  });
  ink.addEventListener('pointermove', (e) => { if (!stroke) return; const p = pt(e); if (stroke.kind === 'arrow') stroke.pts[1] = p; else stroke.pts.push(p); draw(); });
  ink.addEventListener('pointerup', () => { if (!stroke) return; if (stroke.pts.length > 1) { const m = moment(); m.drawings.push({ kind: stroke.kind, pts: stroke.pts.map(r3) }); renderMoments(); } stroke = null; draw(); });
  const r2 = (v) => Math.round(v * 100) / 100, r3 = (p) => p.map((v) => Math.round(v * 1000) / 1000);

  // ---------- moments ----------
  function moment() { // the selected moment, or a new one at the current time
    if (sel >= 0 && Math.abs(A.moments[sel].t - video.currentTime) < 0.05) return A.moments[sel];
    return mark();
  }
  function mark() {
    const t = Math.round(video.currentTime * 100) / 100; let i = A.moments.findIndex((m) => Math.abs(m.t - t) < 0.05);
    if (i < 0) { A.moments.push({ t, label: `Moment ${A.moments.length + 1}`, notes: '', play: '', drawings: [] }); A.moments.sort((a, b) => a.t - b.t); i = A.moments.findIndex((m) => m.t === t); }
    sel = i; renderMoments(); return A.moments[i];
  }
  $('mark').addEventListener('click', () => { video.pause(); mark(); status(`Marked a moment at ${fmt(video.currentTime)}.`); draw(); });
  function renderMoments() {
    const ul = $('moments'); ul.textContent = '';
    if (!A.moments.length) ul.append(el('li', { class: 'muted' }, 'No moments yet. Pause where something happens and press "Mark this moment".'));
    A.moments.forEach((m, i) => {
      const id = `m${i}`;
      const opts = [el('option', { value: '' }, 'No play linked')];
      for (const p of Padel.LIBRARY) opts.push(el('option', { value: p.id, ...(m.play === p.id ? { selected: '' } : {}) }, p.title));
      const playSel = el('select', { id: `${id}p`, onchange: (e) => { m.play = e.target.value; renderMoments(); } }, ...opts);
      const li = el('li', { class: 'card' + (i === sel ? ' current' : '') },
        el('div', { class: 'row' },
          el('button', { type: 'button', class: i === sel ? 'primary' : '', onclick: () => go(i) }, fmt(m.t)),
          el('label', { for: `${id}l`, class: 'sr' }, 'Label'),
          el('input', { type: 'text', id: `${id}l`, value: m.label, oninput: (e) => { m.label = e.target.value; } }),
          el('button', { type: 'button', 'aria-label': `Delete ${m.label}`, onclick: () => { A.moments.splice(i, 1); if (sel >= A.moments.length) sel = A.moments.length - 1; renderMoments(); renderMini(); draw(); } }, 'Delete')),
        el('div', { class: 'row' }, el('label', { for: `${id}p` }, 'Linked play'), playSel,
          ...(m.play ? [el('a', { href: `/studio/play/?id=${m.play}`, target: '_blank', rel: 'noopener' }, 'Open it')] : [])),
        el('label', { for: `${id}n`, class: 'sr' }, 'Notes'),
        el('textarea', { id: `${id}n`, rows: '2', placeholder: 'Notes', oninput: (e) => { m.notes = e.target.value; } }, m.notes || ''),
        el('p', { class: 'muted' }, `${m.drawings.length} drawing${m.drawings.length === 1 ? '' : 's'}${m.positions ? ' · placed: ' + Object.keys(m.positions).join(', ') : ''}`));
      ul.append(li);
    });
    $('toplay').disabled = !A.moments.some((m) => m.positions && Object.keys(m.positions).length);
  }
  function go(i) { sel = i; video.pause(); video.currentTime = A.moments[i].t; renderMoments(); renderMini(); draw(); }
  $('undo').addEventListener('click', () => { if (sel >= 0 && A.moments[sel].drawings.pop()) { renderMoments(); draw(); } });
  $('clear').addEventListener('click', () => { if (sel >= 0) { A.moments[sel].drawings = []; delete A.moments[sel].positions; renderMoments(); renderMini(); draw(); } });

  // ---------- drawing the overlay ----------
  function draw() {
    const W = ink.width, Hh = ink.height; ctx.clearRect(0, 0, W, Hh);
    const m = A.moments.find((x) => Math.abs(x.t - video.currentTime) < 0.05);
    const strokes = [...(m ? m.drawings : []), ...(stroke ? [stroke] : [])];
    for (const s of strokes) paint(ctx, s, W, Hh);
    const corners = tool === 'corners' ? cornerClicks : A.court && A.court.corners;
    if (corners && corners.length) {
      ctx.strokeStyle = 'rgba(120,220,255,.9)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
      corners.forEach((p, i) => (i ? ctx.lineTo(p[0] * W, p[1] * Hh) : ctx.moveTo(p[0] * W, p[1] * Hh))); if (corners.length === 4) ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
      if (H) { const inv = invert(H); ctx.strokeStyle = 'rgba(120,220,255,.6)'; for (const y of [10, 3.05, 16.95]) { const a = apply(inv, [0, y]), b = apply(inv, [10, y]); ctx.beginPath(); ctx.moveTo(a[0] * W, a[1] * Hh); ctx.lineTo(b[0] * W, b[1] * Hh); ctx.stroke(); } }
    }
    if (poses && Math.abs(poses.t - video.currentTime) < 0.05) {
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(120,255,170,.9)';
      for (const p of poses.list) { const L = p.landmarks; ctx.beginPath(); for (const [a, b] of Padel.pose.BONES) { ctx.moveTo(L[a][0] * W, L[a][1] * Hh); ctx.lineTo(L[b][0] * W, L[b][1] * Hh); } ctx.stroke();
        ctx.fillStyle = 'rgba(120,255,170,.95)'; ctx.beginPath(); ctx.arc(p.feet[0] * W, p.feet[1] * Hh, 5, 0, Math.PI * 2); ctx.fill(); }
    }
    if (m && m.positions && H) {
      const inv = invert(H);
      for (const [who, xy] of Object.entries(m.positions)) {
        const q = apply(inv, xy); ctx.fillStyle = who === 'ball' ? '#e4f53a' : who[0] === 'A' ? '#e8603c' : '#2f6fd6';
        ctx.beginPath(); ctx.arc(q[0] * W, q[1] * Hh, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '600 12px system-ui,sans-serif'; ctx.fillText(who, q[0] * W + 9, q[1] * Hh - 6);
      }
    }
  }
  function paint(c, s, W, Hh) {
    c.strokeStyle = COLOURS[s.kind]; c.fillStyle = COLOURS[s.kind]; c.lineWidth = Math.max(3, W / 250); c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); s.pts.forEach((p, i) => (i ? c.lineTo(p[0] * W, p[1] * Hh) : c.moveTo(p[0] * W, p[1] * Hh))); c.stroke();
    if (s.kind === 'arrow' && s.pts.length > 1) {
      const [a, b] = [s.pts[0], s.pts[s.pts.length - 1]], ang = Math.atan2((b[1] - a[1]) * Hh, (b[0] - a[0]) * W), L = Math.max(14, W / 60);
      c.beginPath(); c.moveTo(b[0] * W, b[1] * Hh); c.lineTo(b[0] * W - L * Math.cos(ang - 0.4), b[1] * Hh - L * Math.sin(ang - 0.4)); c.lineTo(b[0] * W - L * Math.cos(ang + 0.4), b[1] * Hh - L * Math.sin(ang + 0.4)); c.closePath(); c.fill();
    }
  }

  // ---------- the court mapping: a homography from the frame (0..1) to court metres ----------
  const COURT_PTS = [[0, 0], [10, 0], [10, 20], [0, 20]]; // far left, far right, near right, near left
  function homography(img) {
    const M = [], v = [];
    for (let i = 0; i < 4; i++) { const [x, y] = img[i], [X, Y] = COURT_PTS[i]; M.push([x, y, 1, 0, 0, 0, -X * x, -X * y]); v.push(X); M.push([0, 0, 0, x, y, 1, -Y * x, -Y * y]); v.push(Y); }
    const h = solve(M, v); return [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
  }
  function solve(M, v) { // Gaussian elimination with partial pivoting
    const n = v.length, a = M.map((r, i) => [...r, v[i]]);
    for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r; [a[c], a[p]] = [a[p], a[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = a[r][c] / a[c][c]; for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k]; } }
    return a.map((r, i) => r[n] / r[i]);
  }
  function apply(h, [x, y]) { const w = h[2][0] * x + h[2][1] * y + h[2][2]; return [(h[0][0] * x + h[0][1] * y + h[0][2]) / w, (h[1][0] * x + h[1][1] * y + h[1][2]) / w]; }
  function invert(m) {
    const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2]; const A_ = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A_ + b * B + c * C;
    return [[A_ / det, -(b * i - c * h) / det, (b * f - c * e) / det], [B / det, (a * i - c * g) / det, -(a * f - c * d) / det], [C / det, -(a * h - b * g) / det, (a * e - b * d) / det]];
  }

  // ---------- a small top view of the placed positions, drawn by the studio's renderer ----------
  const mini = new Padel.Renderer($('mini'), { view: 'top', overlay: false });
  function toPlay() {
    const placed = A.moments.filter((m) => m.positions && Object.keys(m.positions).length); const t0 = placed.length ? placed[0].t : 0;
    const players = ['A1', 'A2', 'B1', 'B2'].map((id) => ({ id, team: id[0], label: id }));
    // The ball, where a coach placed it: its event sets its height (a bounce is on the floor, a hit about 1 m up,
    // the glass about 1.2 m), a hit is credited to the nearest player, and a lob or a long ball gets an arc.
    const Z = { bounce: 0, hit: 1, wall: 1.2, net: 0.6, out: 0 };
    let lastBall = null, lastShot = '';
    const keys = placed.map((m) => { const k = { t: r2(m.t - t0), p: {} };
      for (const [w, xy] of Object.entries(m.positions)) if (w !== 'ball') k.p[w] = xy;
      const b = m.positions.ball;
      if (b) { const ev = m.ballEv || ''; k.ball = { x: b[0], y: b[1], z: ev in Z ? Z[ev] : 1 }; if (ev) k.ball.ev = ev;
        if (ev === 'hit') { let best = null, bd = 9; for (const [id, xy] of Object.entries(k.p)) { const d = Math.hypot(xy[0] - b[0], xy[1] - b[1]); if (d < bd) { bd = d; best = id; } } if (best) k.ball.by = best; if (m.shot) k.ball.shot = m.shot; }
        if (lastBall) { const dist = Math.hypot(b[0] - lastBall[0], b[1] - lastBall[1]); k.ball.arc = r2(Math.min(6, dist * 0.12)); if (/lob/i.test(lastShot)) k.ball.arc = Math.max(k.ball.arc, 5); }
        lastBall = b; lastShot = (ev === 'hit' && m.shot) || ''; }
      if (m.label) k.caption = m.label; return k; });
    return { notation: Padel.NOTATION, title: A.video ? `From ${A.video.name}` : 'From a video', summary: 'Positions placed by a coach on frames of their own video.', notes: placed.map((m) => m.notes).filter(Boolean).join('\n\n'), source: 'Made on the video desk from a coach\'s own video; the video itself was not shared.', players, keys: keys.length ? keys : Padel.blank().keys };
  }
  function renderMini() { const p = toPlay(); mini.setPlay(p); const m = A.moments[sel]; mini.draw(m && m.positions ? Math.max(0, m.t - (p.keys.length ? A.moments.find((x) => x.positions).t : 0)) : 0); }
  $('toplay').addEventListener('click', async () => { const p = toPlay(); location.href = '/studio/editor/#p=' + await Padel.encode(Padel.round(p)); });

  // ---------- save, open, snapshot ----------
  $('save').addEventListener('click', () => { Padel.download(new Blob([JSON.stringify(A, null, 1) + '\n'], { type: 'application/json' }), `${Padel.slug(A.video ? A.video.name : 'analysis')}.analysis.json`); status('Analysis saved as a file on your device. The video is not in it, only its name.'); });
  $('load').addEventListener('change', async () => {
    const f = $('load').files[0]; if (!f) return;
    try { const d = JSON.parse(await f.text()); if (d.notation !== 'padel-analysis/1' || !Array.isArray(d.moments)) throw new Error('not a padel-analysis/1 file');
      A.court = d.court || null; A.moments = d.moments; H = A.court && A.court.corners && A.court.corners.length === 4 ? homography(A.court.corners) : null; sel = A.moments.length ? 0 : -1;
      renderMoments(); renderMini(); draw(); status(`Opened ${f.name}: ${A.moments.length} moments${d.video ? ', made on ' + d.video.name : ''}. Open the same video to see them on it.`);
    } catch (e) { status(`That file could not be opened: ${e.message}.`); }
    $('load').value = '';
  });
  $('snap').addEventListener('click', () => {
    if (!video.videoWidth) { status('Open a video first.'); return; }
    const c = document.createElement('canvas'); c.width = video.videoWidth; c.height = video.videoHeight; const x = c.getContext('2d');
    x.drawImage(video, 0, 0); const m = A.moments.find((y) => Math.abs(y.t - video.currentTime) < 0.05); if (m) for (const s of m.drawings) paint(x, s, c.width, c.height);
    c.toBlob((b) => Padel.download(b, `frame-${video.currentTime.toFixed(2)}s.png`), 'image/png'); status('Frame saved as an image, with its drawing.');
  });
  // ---------- find players with the pose model (on this device) ----------
  // Feet on the court. With no earlier positions: near pair (y > 10) are A1 (left) and A2 (right), far pair B1 and B2.
  // With earlier positions (following a rally), each player keeps the nearest new position, so names do not swap.
  // Anyone off the court is left out.
  function assign(list, prev) {
    const on = list.map((p) => apply(H, p.feet)).filter((c) => c[0] > -1.5 && c[0] < 11.5 && c[1] > -1.5 && c[1] < 21.5);
    const out = {}, used = new Set();
    if (prev && Object.keys(prev).length) {
      const pairs = []; for (const [id, q] of Object.entries(prev)) on.forEach((c, j) => pairs.push([Math.hypot(c[0] - q[0], c[1] - q[1]), id, j]));
      pairs.sort((a, b) => a[0] - b[0]);
      for (const [d, id, j] of pairs) if (d < 3.5 && !(id in out) && !used.has(j)) { out[id] = [r2(on[j][0]), r2(on[j][1])]; used.add(j); }
    }
    const rest = on.filter((_, j) => !used.has(j));
    for (const [team, side] of [['A', (c) => c[1] >= 10], ['B', (c) => c[1] < 10]]) {
      const free = [`${team}1`, `${team}2`].filter((id) => !(id in out)); const cs = rest.filter(side).sort((a, b) => a[0] - b[0]);
      if (free.length === 2) cs.slice(0, 2).forEach((c, i) => { out[cs.length === 1 ? (c[0] < 5 ? free[0] : free[1]) : free[i]] = [r2(c[0]), r2(c[1])]; });
      else if (free.length === 1 && cs.length) out[free[0]] = [r2(cs[0][0]), r2(cs[0][1])];
    }
    return out;
  }
  // After following a rally: a position that jumps more than 3 m away from both its neighbours is replaced by their
  // average, then each coordinate is smoothed with the median of three.
  function smooth(ms) {
    for (const id of ['A1', 'A2', 'B1', 'B2']) {
      const seq = ms.filter((m) => m.positions && m.positions[id]);
      const pts = seq.map((m) => m.positions[id].slice());
      for (let i = 1; i < pts.length - 1; i++) {
        const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d(pts[i], pts[i - 1]) > 3 && d(pts[i], pts[i + 1]) > 3) pts[i] = [(pts[i - 1][0] + pts[i + 1][0]) / 2, (pts[i - 1][1] + pts[i + 1][1]) / 2];
      }
      const med = (a, b, c) => a + b + c - Math.max(a, b, c) - Math.min(a, b, c);
      seq.forEach((m, i) => { if (i > 0 && i < pts.length - 1) m.positions[id] = [0, 1].map((k) => r2(med(pts[i - 1][k], pts[i][k], pts[i + 1][k]))); else m.positions[id] = pts[i].map(r2); });
    }
  }
  // Find the court by itself: the floor is the largest patch of one strong colour (blue, green or terracotta) in the
  // lower middle of the frame. Its outline's four extreme points are the corners. A guess: check it, and click the
  // corners by hand if it is wrong.
  function findCourt() {
    const w = 320, h = Math.round((w * video.videoHeight) / video.videoWidth), c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(video, 0, 0, w, h); const px = x.getImageData(0, 0, w, h).data;
    const hsv = new Float32Array(w * h * 3);
    for (let i = 0; i < w * h; i++) { const r = px[4 * i] / 255, g = px[4 * i + 1] / 255, b = px[4 * i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      let hh = 0; if (d) hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hsv[3 * i] = (hh * 60 + 360) % 360; hsv[3 * i + 1] = mx ? d / mx : 0; hsv[3 * i + 2] = mx; }
    const bins = new Array(36).fill(0);
    for (let yy = Math.round(h * 0.4); yy < h * 0.9; yy++) for (let xx = Math.round(w * 0.2); xx < w * 0.8; xx++) { const i = yy * w + xx; if (hsv[3 * i + 1] > 0.35 && hsv[3 * i + 2] > 0.2) bins[Math.floor(hsv[3 * i] / 10)]++; }
    const top = bins.indexOf(Math.max(...bins)); if (bins[top] < 50) return null; const hue = top * 10 + 5;
    const ok = (i) => { const dh = Math.abs(hsv[3 * i] - hue); return Math.min(dh, 360 - dh) < 22 && hsv[3 * i + 1] > 0.3 && hsv[3 * i + 2] > 0.15; };
    // the floor mask, grown by a few pixels so the net, the lines and the glass frames do not cut it in two
    let mask = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) mask[i] = ok(i) ? 1 : 0; const floor = mask.slice();
    for (let k = 0; k < 10; k++) { const m2 = mask.slice(); for (let i = w; i < w * h - w; i++) if (!mask[i] && (mask[i - 1] || mask[i + 1] || mask[i - w] || mask[i + w])) m2[i] = 1; mask = m2; }
    let seed = -1; for (let r = 0; r < h * 0.3 && seed < 0; r++) { const i = Math.round(h * 0.65 + (r % 2 ? r : -r) / 2) * w + Math.round(w / 2); if (floor[i]) seed = i; }
    if (seed < 0) return null;
    const seen = new Uint8Array(w * h), stack = [seed]; seen[seed] = 1; let n = 0;
    const lo = new Array(h).fill(w), hi = new Array(h).fill(-1), cnt = new Array(h).fill(0);
    while (stack.length) { const i = stack.pop(); const xx = i % w, yy = (i - xx) / w;
      if (floor[i]) { n++; cnt[yy]++; if (xx < lo[yy]) lo[yy] = xx; if (xx > hi[yy]) hi[yy] = xx; }
      for (const j of [i - 1, i + 1, i - w, i + w]) if (j >= 0 && j < w * h && !seen[j] && Math.abs((j % w) - xx) <= 1 && mask[j]) { seen[j] = 1; stack.push(j); } }
    if (n < w * h * 0.08) return null;
    // the far baseline is the first row where the floor is wide, the near one the last; their ends are the corners.
    // A few rows in from each edge, and the median of their ends, so a stray pixel or the glass frame does not decide.
    const rows = []; for (let y = 0; y < h; y++) if (cnt[y] > w * 0.15) rows.push(y); if (rows.length < 10) return null;
    const med = (a) => a.slice().sort((p, q) => p - q)[a.length >> 1];
    const band = (ys) => [med(ys.map((y) => lo[y])), med(ys.map((y) => hi[y])), med(ys)];
    const topRows = rows.slice(1, 5), botRows = rows.slice(-5, -1);
    const [tl, tr, ty] = band(topRows), [bl, br, by] = band(botRows);
    return [[tl / w, ty / h], [tr / w, ty / h], [br / w, by / h], [bl / w, by / h]].map(r3);
  }
  $('autocourt').addEventListener('click', () => {
    if (!video.videoWidth) { status('Open a video first.'); return; }
    video.pause(); const cs = findCourt();
    if (!cs) { status('The court could not be found from its colour in this frame. Click its four corners with "Court corners".'); return; }
    A.court = { corners: cs, found: 'colour' }; H = homography(cs); renderMini(); draw();
    status('Court found from the floor\'s colour (the dashed outline). If it is wrong, click the four corners with "Court corners".');
  });
  function region() { // the mapped court's box, raised to take in the far players' bodies; null if not mapped
    if (!A.court) return null; const xs = A.court.corners.map((p) => p[0]), ys = A.court.corners.map((p) => p[1]);
    const x0 = Math.max(0, Math.min(...xs) - 0.03), x1 = Math.min(1, Math.max(...xs) + 0.03), y1 = Math.min(1, Math.max(...ys) + 0.03), h = y1 - Math.min(...ys);
    return [x0, Math.max(0, Math.min(...ys) - 0.3 * h), x1, y1];
  }
  async function ensureModel() {
    status('Loading the pose model from the studio\'s vault, once (about 21 MB). It runs on this device; your video is not sent anywhere.');
    await Padel.pose.load((d, t) => status(`Loading the pose model from the vault: ${Math.round((100 * d) / t)}%`));
  }
  let prevPos = null;
  async function findHere() {
    const list = await Padel.pose.detect(video, region()); poses = { t: video.currentTime, list };
    let placed = 0;
    if (H) { const pos = assign(list, prevPos); prevPos = pos; placed = Object.keys(pos).length; if (placed) { const m = moment(); m.positions = { ...(m.positions || {}), ...pos }; m.auto = true; } }
    renderMoments(); renderMini(); draw(); return { found: list.length, placed };
  }
  $('find').addEventListener('click', async (e) => {
    if (!video.videoWidth) { status('Open a video first.'); return; }
    const b = e.currentTarget; b.disabled = true; video.pause();
    try { await ensureModel(); prevPos = null; const r = await findHere(); status(`Found ${r.found} ${r.found === 1 ? 'person' : 'people'} in this frame.${H ? ` Placed ${r.placed} on the court: check them, and drag or re-place any that are wrong.` : ' Map the court with "Court corners" to place them on it.'}`); }
    catch (err) { status(`The pose model could not run here: ${err.message}`); }
    b.disabled = false;
  });
  $('track').addEventListener('click', async (e) => {
    if (!video.videoWidth) { status('Open a video first.'); return; }
    if (!H) { status('Map the court first with "Court corners", so the players can be placed on it.'); return; }
    const b = e.currentTarget; b.disabled = true; video.pause();
    try {
      await ensureModel(); const start = video.currentTime, step = Number($('every').value), n = Number($('count').value); prevPos = null;
      for (let i = 0; i < n && start + i * step <= video.duration; i++) {
        video.currentTime = start + i * step; await new Promise((ok) => video.addEventListener('seeked', ok, { once: true }));
        const r = await findHere(); status(`Following the rally: ${i + 1} of ${n} frames, ${r.placed} placed in the last.`);
      }
      smooth(A.moments.filter((m) => m.auto && m.t >= start - 0.01)); renderMoments(); renderMini(); draw();
      status(`Done: ${n} moments with positions found by the pose model, smoothed. Check them, then "Send positions to the editor".`);
    } catch (err) { status(`The pose model could not run here: ${err.message}`); }
    b.disabled = false;
  });
  // frame stepping (about one frame at 30 per second)
  $('back').addEventListener('click', () => { video.pause(); video.currentTime = Math.max(0, video.currentTime - 1 / 30); });
  $('fwd').addEventListener('click', () => { video.pause(); video.currentTime = Math.min(video.duration || 0, video.currentTime + 1 / 30); });
  $('rate').addEventListener('change', () => { video.playbackRate = Number($('rate').value); });
  $('who').addEventListener('change', () => { if (tool === 'place') setTool('place'); });
  renderMoments(); renderMini(); setTool('watch');
  window.PadelVideoDesk = { homography, apply, invert }; // for checks
})();
