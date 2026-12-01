/* Padel Studio: the play notation, the renderer and the player.
   Plain JavaScript, no library, runs in the browser only. Made by b.padel.studio for padel.sport.sovereignweb.site.
   The notation is documented in docs/studio/notation.md (padel-play/1). In short:
     { notation: "padel-play/1", title, summary, notes, players: [{id, team: "A"|"B", label}],
       keys: [{ t, p: {id: [x, y]}, ball: {x, y, z, ev, by, shot, arc}, caption }] }
   Court metres: x 0..10 across (0 is the near team's left), y 0..20 along (0 the far back glass, 20 the near one),
   net at y = 10, z is height. Team A is the near team (y > 10), team B the far team. */
(function () {
  'use strict';
  const NOTATION = 'padel-play/1';
  const COURT = { w: 10, l: 20, net: 10, service: 6.95, netH: 0.88, glassBack: 3, top: 4, sideGlass: 4 };
  const EVENTS = ['hit', 'bounce', 'wall', 'net', 'out'];
  const TEAM = { A: { fill: '#e8603c', ink: '#ffffff', name: 'Near team' }, B: { fill: '#2f6fd6', ink: '#ffffff', name: 'Far team' } };

  // ---------- notation ----------
  function validate(play) {
    const err = [];
    if (!play || typeof play !== 'object') return ['not an object'];
    if (play.notation !== NOTATION) err.push(`notation must be "${NOTATION}"`);
    if (!Array.isArray(play.players) || !play.players.length) err.push('players must be a non-empty list');
    const ids = new Set();
    for (const p of play.players || []) {
      if (!p || typeof p.id !== 'string' || !/^[A-Za-z0-9_-]{1,12}$/.test(p.id)) err.push('each player needs an id (letters and digits, up to 12)');
      else if (ids.has(p.id)) err.push(`player ${p.id} appears twice`); else ids.add(p.id);
      if (p && p.team !== 'A' && p.team !== 'B') err.push(`player ${p && p.id}: team must be "A" or "B"`);
    }
    if (!Array.isArray(play.keys) || !play.keys.length) err.push('keys must be a non-empty list');
    let last = -Infinity;
    for (const [i, k] of (play.keys || []).entries()) {
      if (!k || typeof k.t !== 'number' || !isFinite(k.t) || k.t < 0) { err.push(`key ${i}: t must be a number of seconds`); continue; }
      if (k.t < last) err.push(`key ${i}: keys must be in time order`); last = k.t;
      for (const [id, xy] of Object.entries(k.p || {})) {
        if (!ids.has(id)) err.push(`key ${i}: unknown player ${id}`);
        if (!Array.isArray(xy) || xy.length !== 2 || !xy.every((v) => typeof v === 'number' && isFinite(v))) err.push(`key ${i}: ${id} needs [x, y]`);
        else if (xy[0] < -3 || xy[0] > 13 || xy[1] < -3 || xy[1] > 23) err.push(`key ${i}: ${id} is far off the court`);
      }
      const b = k.ball;
      if (b) {
        for (const c of ['x', 'y', 'z']) if (typeof b[c] !== 'number' || !isFinite(b[c])) err.push(`key ${i}: ball.${c} must be a number`);
        if (b.ev && !EVENTS.includes(b.ev)) err.push(`key ${i}: ball.ev must be one of ${EVENTS.join(', ')}`);
        if (b.by && !ids.has(b.by)) err.push(`key ${i}: ball.by names an unknown player`);
      }
    }
    return err;
  }
  function duration(play) { const ks = play.keys || []; return ks.length ? ks[ks.length - 1].t + 0.8 : 1; }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = (s) => s * s * (3 - 2 * s);
  const lerp = (a, b, s) => a + (b - a) * s;

  // The state of the point at time t: where each player and the ball are, the event and the caption.
  function sample(play, t) {
    const keys = play.keys || []; const out = { t, players: {}, ball: null, event: null, caption: '' };
    for (const pl of play.players || []) {
      let a = null, b = null;
      for (const k of keys) { const xy = k.p && k.p[pl.id]; if (!xy) continue; if (k.t <= t) a = { t: k.t, xy }; else { b = { t: k.t, xy }; break; } }
      const xy = !a ? (b && b.xy) : !b ? a.xy : (() => { const s = ease(clamp((t - a.t) / (b.t - a.t || 1), 0, 1)); return [lerp(a.xy[0], b.xy[0], s), lerp(a.xy[1], b.xy[1], s)]; })();
      if (xy) out.players[pl.id] = { x: xy[0], y: xy[1] };
    }
    let a = null, b = null;
    for (const k of keys) { if (!k.ball) continue; if (k.t <= t) a = k; else { b = k; break; } }
    if (a && b) {
      const s = clamp((t - a.t) / (b.t - a.t || 1), 0, 1), arc = b.ball.arc || 0;
      out.ball = { x: lerp(a.ball.x, b.ball.x, s), y: lerp(a.ball.y, b.ball.y, s), z: Math.max(0, lerp(a.ball.z, b.ball.z, s) + 4 * arc * s * (1 - s)) };
    } else if (a || b) { const k = (a || b).ball; out.ball = { x: k.x, y: k.y, z: k.z }; }
    for (const k of keys) {
      if (k.caption && k.t <= t) out.caption = k.caption;
      if (k.ball && k.ball.ev && Math.abs(k.t - t) < 0.3) out.event = { ...k.ball, t: k.t, age: t - k.t };
    }
    return out;
  }
  function keyTimes(play) { return [...new Set((play.keys || []).map((k) => k.t))].sort((a, b) => a - b); }

  // ---------- views (projections) ----------
  // Each view maps court metres (x, y, z) to canvas pixels and back (z = 0 only).
  function topView(W, H) {
    const m = 1.4, s = Math.min(W / (COURT.l + 2 * m), (H - 40) / (COURT.w + 2 * m));
    const ox = (W - COURT.l * s) / 2, oy = (H - 40 - COURT.w * s) / 2 + 6;
    return {
      name: 'top', s,
      p: (x, y, z = 0) => [ox + (COURT.l - y) * s, oy + x * s - z * s * 0.32],
      inv: (X, Y) => [(Y - oy) / s, COURT.l - (X - ox) / s],
      r: () => s,
    };
  }
  function behindView(W, H) {
    const eye = [5, 30.5, 8.8], at = [5, 9.6, 0.6];
    const f = norm(sub(at, eye)), r = norm(cross([0, 0, 1], f)), u = cross(f, r);
    const focal = Math.min(W * 1.18, H * 2);
    const p = (x, y, z = 0) => { const d = sub([x, y, z], eye); const cz = dot(d, f); return [W / 2 + focal * dot(d, r) / cz, H * 0.47 - focal * dot(d, u) / cz, cz]; };
    return { name: 'behind', p, inv: null, r: (x, y, z) => focal / p(x, y, z)[2] };
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };

  // ---------- renderer ----------
  class Renderer {
    constructor(canvas, opts = {}) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d');
      this.view = opts.view || 'top'; this.trails = opts.trails !== false; this.overlay = opts.overlay !== false;
      this.selected = null; this.play = null; this.path = [];
    }
    setPlay(play) {
      this.play = play; this.path = []; const d = duration(play);
      for (let t = 0; t <= d; t += 0.04) { const s = sample(play, t); if (s.ball) this.path.push({ t, ...s.ball }); }
      this.ppath = {};
      for (const pl of play.players) { this.ppath[pl.id] = []; for (let t = 0; t <= d; t += 0.1) { const s = sample(play, t).players[pl.id]; if (s) this.ppath[pl.id].push(s); } }
    }
    proj() { const W = this.canvas.width, H = this.canvas.height; return this.view === 'behind' ? behindView(W, H) : topView(W, H); }
    draw(t) {
      const c = this.ctx, W = this.canvas.width, H = this.canvas.height, v = this.proj(); this.v = v;
      c.save(); c.clearRect(0, 0, W, H);
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1b24'); g.addColorStop(1, '#13262f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      this.drawCourt(v);
      if (!this.play) { c.restore(); return; }
      const st = sample(this.play, t);
      if (this.trails) this.drawTrails(v, t);
      // players and ball drawn far to near, so nearer things cover farther ones in the behind view
      const things = Object.entries(st.players).map(([id, p]) => ({ kind: 'p', id, ...p }));
      if (st.ball) things.push({ kind: 'b', ...st.ball });
      if (v.name === 'behind') things.sort((a, b) => a.y - b.y);
      if (st.ball) this.drawShadow(v, st.ball);
      for (const th of things) th.kind === 'p' ? this.drawPlayer(v, th) : this.drawBall(v, th);
      if (st.event) this.drawEvent(v, st.event);
      if (this.overlay) this.drawOverlay(st, t);
      c.restore();
      return st;
    }
    line(v, pts, style, width, dash) {
      const c = this.ctx; c.beginPath(); pts.forEach((p, i) => { const q = v.p(...p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); });
      c.strokeStyle = style; c.lineWidth = width; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]);
    }
    quad(v, pts, fill) { const c = this.ctx; c.beginPath(); pts.forEach((p, i) => { const q = v.p(...p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); c.fillStyle = fill; c.fill(); }
    drawCourt(v) {
      const L = COURT.l, Wd = COURT.w, sv = COURT.service, n = COURT.net;
      // surround and playing surface
      this.quad(v, [[-1.2, -1.2], [Wd + 1.2, -1.2], [Wd + 1.2, L + 1.2], [-1.2, L + 1.2]], '#16323d');
      this.quad(v, [[0, 0], [Wd, 0], [Wd, L], [0, L]], '#2266a8');
      this.quad(v, [[0, n - sv], [Wd, n - sv], [Wd, n + sv], [0, n + sv]], '#2a72b8');
      const white = 'rgba(255,255,255,.92)';
      this.line(v, [[0, n - sv], [Wd, n - sv]], white, 2);
      this.line(v, [[0, n + sv], [Wd, n + sv]], white, 2);
      this.line(v, [[Wd / 2, n - sv], [Wd / 2, n + sv]], white, 2);
      // walls: back glass, side glass, side mesh
      const glass = 'rgba(170,220,255,.85)', mesh = 'rgba(200,210,215,.55)';
      if (v.name === 'behind') {
        const gl = 'rgba(160,210,240,.13)', ms = 'rgba(200,210,215,.07)';
        this.quad(v, [[0, 0, 0], [Wd, 0, 0], [Wd, 0, 3], [0, 0, 3]], gl);
        for (const x of [0, Wd]) {
          this.quad(v, [[x, 0, 0], [x, 2, 0], [x, 2, 3], [x, 0, 3]], gl); this.quad(v, [[x, 2, 0], [x, 4, 0], [x, 4, 2], [x, 2, 2]], gl);
          this.quad(v, [[x, 4, 0], [x, 16, 0], [x, 16, 3], [x, 4, 3]], ms);
          this.quad(v, [[x, 16, 0], [x, 18, 0], [x, 18, 2], [x, 16, 2]], gl); this.quad(v, [[x, 18, 0], [x, 20, 0], [x, 20, 3], [x, 18, 3]], gl);
        }
        this.line(v, [[0, 0, 3], [Wd, 0, 3]], glass, 1.5);
        for (const x of [0, Wd]) { this.line(v, [[x, 0, 3], [x, 2, 3], [x, 2, 2], [x, 4, 2], [x, 4, 3], [x, 16, 3], [x, 16, 2], [x, 18, 2], [x, 18, 3], [x, 20, 3]], 'rgba(200,220,235,.5)', 1); }
      }
      this.line(v, [[0, 0], [Wd, 0]], glass, 4);
      this.line(v, [[0, L], [Wd, L]], glass, 4);
      for (const x of [0, Wd]) { this.line(v, [[x, 0], [x, COURT.sideGlass]], glass, 4); this.line(v, [[x, L - COURT.sideGlass], [x, L]], glass, 4); this.line(v, [[x, COURT.sideGlass], [x, L - COURT.sideGlass]], mesh, 2, [5, 4]); }
      // net
      if (v.name === 'behind') { this.quad(v, [[-0.2, n, 0], [Wd + 0.2, n, 0], [Wd + 0.2, n, 0.92], [Wd / 2, n, COURT.netH], [-0.2, n, 0.92]], 'rgba(20,20,20,.45)'); this.line(v, [[-0.2, n, 0.92], [Wd / 2, n, COURT.netH], [Wd + 0.2, n, 0.92]], '#f4f4f4', 2); }
      else this.line(v, [[-0.3, n], [Wd + 0.3, n]], '#f4f4f4', 3);
    }
    drawTrails(v, t) {
      const c = this.ctx;
      for (const [id, pts] of Object.entries(this.ppath || {})) {
        const pl = this.play.players.find((p) => p.id === id); if (!pl || pts.length < 2) continue;
        this.line(v, pts.map((p) => [p.x, p.y, 0]), TEAM[pl.team].fill + '55', 2, [3, 5]);
      }
      if (this.path.length > 1) {
        this.line(v, this.path.map((p) => [p.x, p.y, 0]), 'rgba(0,0,0,.25)', 2);
        this.line(v, this.path.map((p) => [p.x, p.y, p.z]), 'rgba(230,255,80,.28)', 1.5, [4, 4]);
        const done = this.path.filter((p) => p.t <= t); if (done.length > 1) this.line(v, done.map((p) => [p.x, p.y, p.z]), 'rgba(230,255,80,.8)', 2);
      }
      // event markers along the way: bounces as small crosses, wall contacts as rings
      for (const k of this.play.keys) {
        if (!k.ball || !k.ball.ev || k.ball.ev === 'hit') continue; const q = v.p(k.ball.x, k.ball.y, k.ball.z);
        c.strokeStyle = k.t <= t ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; c.beginPath();
        if (k.ball.ev === 'bounce') { c.moveTo(q[0] - 5, q[1] - 5); c.lineTo(q[0] + 5, q[1] + 5); c.moveTo(q[0] + 5, q[1] - 5); c.lineTo(q[0] - 5, q[1] + 5); }
        else c.arc(q[0], q[1], 6, 0, Math.PI * 2);
        c.stroke();
      }
    }
    drawShadow(v, b) { const c = this.ctx, q = v.p(b.x, b.y, 0), r = Math.max(2, v.r(b.x, b.y, 0) * 0.09); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(q[0], q[1], r * 1.3, r * 0.8, 0, 0, Math.PI * 2); c.fill(); }
    drawBall(v, b) {
      const c = this.ctx, q = v.p(b.x, b.y, b.z), r = Math.max(4, v.r(b.x, b.y, b.z) * 0.12 * (v.name === 'top' ? 1 + b.z * 0.08 : 1));
      if (this.selected === 'ball') { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(q[0], q[1], r + 5, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = '#e4f53a'; c.strokeStyle = '#3d4200'; c.lineWidth = 1.5; c.beginPath(); c.arc(q[0], q[1], r, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    drawPlayer(v, p) {
      const c = this.ctx, pl = this.play.players.find((x) => x.id === p.id), col = TEAM[pl.team];
      const label = (pl.label || pl.id).slice(0, 3);
      if (v.name === 'top') {
        const q = v.p(p.x, p.y, 0), r = Math.max(10, v.s * 0.42);
        if (this.selected === p.id) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(q[0], q[1], r + 5, 0, Math.PI * 2); c.stroke(); }
        c.fillStyle = col.fill; c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(q[0], q[1], r, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = col.ink; c.font = `700 ${Math.round(r * 0.8)}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, q[0], q[1] + 1);
      } else {
        const f = v.p(p.x, p.y, 0), h = v.p(p.x, p.y, 1.75), r = Math.max(5, v.r(p.x, p.y, 1.75) * 0.24);
        c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(f[0], f[1], r * 1.4, r * 0.5, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = col.fill; c.lineCap = 'round'; c.lineWidth = r * 1.5; c.beginPath(); c.moveTo(f[0], f[1] - r * 0.4); c.lineTo(h[0], h[1] + r); c.stroke();
        c.fillStyle = col.fill; c.beginPath(); c.arc(h[0], h[1], r, 0, Math.PI * 2); c.fill();
        if (this.selected === p.id) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(h[0], h[1], r + 4, 0, Math.PI * 2); c.stroke(); }
        c.fillStyle = '#fff'; c.font = `700 ${Math.round(Math.max(11, r * 1.1))}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'bottom'; c.fillText(label, h[0], h[1] - r - 2);
      }
    }
    drawEvent(v, e) {
      const c = this.ctx, q = v.p(e.x, e.y, e.z), k = 1 - Math.min(1, Math.abs(e.age) / 0.3);
      c.strokeStyle = `rgba(255,255,255,${0.9 * k})`; c.lineWidth = 2; c.beginPath(); c.arc(q[0], q[1], 8 + 18 * (1 - k), 0, Math.PI * 2); c.stroke();
      const txt = e.ev === 'hit' ? (e.shot || 'hit') : e.ev === 'wall' ? 'glass' : e.ev;
      c.font = '600 14px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
      const w = c.measureText(txt).width + 12; c.fillStyle = `rgba(0,0,0,${0.6 * k})`; c.fillRect(q[0] - w / 2, q[1] - 40, w, 20);
      c.fillStyle = `rgba(255,255,255,${k})`; c.fillText(txt, q[0], q[1] - 23);
    }
    drawOverlay(st, t) {
      const c = this.ctx, W = this.canvas.width, H = this.canvas.height;
      c.font = '600 15px system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillStyle = 'rgba(255,255,255,.92)';
      c.fillText(this.play.title || 'Untitled play', 14, 10);
      c.font = '12px system-ui,sans-serif'; c.fillStyle = 'rgba(255,255,255,.6)'; c.textAlign = 'right';
      c.fillText(`Padel Studio · ${t.toFixed(1)} s`, W - 14, 12);
      if (st.caption) {
        c.font = '15px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        const lines = wrap(c, st.caption, W - 80); const h = 22 * lines.length + 12;
        c.fillStyle = 'rgba(0,0,0,.62)'; c.fillRect(20, H - h - 8, W - 40, h);
        c.fillStyle = '#fff'; lines.forEach((l, i) => c.fillText(l, W / 2, H - h - 8 + 17 + i * 22));
      }
    }
    // which player or the ball is under a canvas point (top view only)
    hit(X, Y, t) {
      if (!this.play || !this.v) return null; const st = sample(this.play, t), v = this.v; let best = null, bd = 1e9;
      const reach = Math.max(18, (v.s || 30) * 0.6);
      for (const [id, p] of Object.entries(st.players)) { const q = v.p(p.x, p.y, 0); const d = Math.hypot(q[0] - X, q[1] - Y); if (d < reach && d < bd) { bd = d; best = id; } }
      if (st.ball) { const q = v.p(st.ball.x, st.ball.y, st.ball.z); const d = Math.hypot(q[0] - X, q[1] - Y); if (d < 14 && d < bd) best = 'ball'; }
      return best;
    }
  }
  function wrap(c, text, max) { const words = String(text).split(/\s+/); const lines = []; let cur = ''; for (const w of words) { const n = cur ? cur + ' ' + w : w; if (c.measureText(n).width > max && cur) { lines.push(cur); cur = w; } else cur = n; } if (cur) lines.push(cur); return lines.slice(0, 3); }

  // ---------- the player (time, play, pause, step, speed) ----------
  class Controller {
    constructor(renderer, onTick) { this.r = renderer; this.onTick = onTick || (() => {}); this.t = 0; this.speed = 1; this.playing = false; this.onEnd = null; this.loop = false; }
    setPlay(play) { this.pause(); this.r.setPlay(play); this.t = 0; this.render(); }
    get duration() { return this.r.play ? duration(this.r.play) : 1; }
    render() { const st = this.r.draw(this.t); this.onTick(this.t, st); }
    play() {
      if (this.playing) return; if (this.t >= this.duration - 0.01) this.t = 0; this.playing = true; let last = performance.now();
      const step = (now) => {
        if (!this.playing) return; this.t += ((now - last) / 1000) * this.speed; last = now;
        if (this.t >= this.duration) { if (this.loop) this.t = 0; else { this.t = this.duration; this.playing = false; this.render(); if (this.onEnd) this.onEnd(); return; } }
        this.render(); requestAnimationFrame(step);
      };
      requestAnimationFrame(step); this.onTick(this.t, null);
    }
    pause() { this.playing = false; this.onTick(this.t, null); }
    toggle() { this.playing ? this.pause() : this.play(); }
    seek(t) { this.t = clamp(t, 0, this.duration); this.render(); }
    next() { this.pause(); const ts = keyTimes(this.r.play); const n = ts.find((x) => x > this.t + 0.001); this.seek(n === undefined ? this.duration : n); }
    prev() { this.pause(); const ts = keyTimes(this.r.play); const p = [...ts].reverse().find((x) => x < this.t - 0.001); this.seek(p === undefined ? 0 : p); }
  }

  // ---------- export: image, video, file, link ----------
  function slug(s) { return String(s || 'padel-play').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'padel-play'; }
  function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  function exportPNG(canvas, name) { canvas.toBlob((b) => download(b, `${slug(name)}.png`), 'image/png'); }
  function videoType() {
    if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) return null;
    for (const t of ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4']) if (MediaRecorder.isTypeSupported(t)) return t;
    return null;
  }
  // Plays the whole play once at normal speed while recording the canvas. Resolves with the file name used.
  function recordVideo(ctrl, name) {
    const type = videoType(); if (!type) return Promise.reject(new Error('This browser cannot record video from a canvas.'));
    return new Promise((resolve) => {
      const stream = ctrl.r.canvas.captureStream(30), rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4e6 }), parts = [];
      rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
      rec.onstop = () => { const ext = type.includes('mp4') ? 'mp4' : 'webm'; const file = `${slug(name)}.${ext}`; download(new Blob(parts, { type: type.split(';')[0] }), file); resolve(file); };
      const speed = ctrl.speed, loop = ctrl.loop; ctrl.pause(); ctrl.speed = 1; ctrl.loop = false; ctrl.seek(0);
      rec.start();
      setTimeout(() => { ctrl.onEnd = () => { ctrl.onEnd = null; ctrl.speed = speed; ctrl.loop = loop; setTimeout(() => rec.stop(), 600); }; ctrl.play(); }, 400);
    });
  }
  function exportJSON(play) { download(new Blob([JSON.stringify(play, null, 1) + '\n'], { type: 'application/json' }), `${slug(play.title)}.padel.json`); }
  const b64u = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (s) => { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/')); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
  // A play in a link: "z" + deflate + base64url where the browser can compress, else "j" + base64url of the JSON.
  async function encode(play) {
    const bytes = new TextEncoder().encode(JSON.stringify(play));
    if (typeof CompressionStream !== 'undefined') { try { return 'z' + b64u(await pipe(bytes, new CompressionStream('deflate-raw'))); } catch (e) { /* fall through */ } }
    return 'j' + b64u(bytes);
  }
  async function decode(s) {
    const kind = s[0], bytes = unb64u(s.slice(1));
    const raw = kind === 'z' ? await pipe(bytes, new DecompressionStream('deflate-raw')) : bytes;
    return JSON.parse(new TextDecoder().decode(raw));
  }
  async function shareURL(play, path) { return `${location.origin}${path || '/studio/play/'}#p=${await encode(play)}`; }
  function round(play) { // keeps links short: positions to centimetres, times to hundredths
    const r = (v) => Math.round(v * 100) / 100; const p = JSON.parse(JSON.stringify(play));
    for (const k of p.keys) { k.t = r(k.t); for (const id in k.p || {}) k.p[id] = k.p[id].map(r); if (k.ball) for (const c of ['x', 'y', 'z', 'arc']) if (typeof k.ball[c] === 'number') k.ball[c] = r(k.ball[c]); }
    return p;
  }
  // Pick up the play a page was opened with: #p=<link> first, then ?id=<library id>.
  async function fromLocation(library) {
    const h = new URLSearchParams(location.hash.slice(1)).get('p');
    if (h) { const play = await decode(h); const e = validate(play); if (e.length) throw new Error('This link holds a play that is not valid: ' + e.slice(0, 3).join('; ')); return { play, from: 'link' }; }
    const id = new URLSearchParams(location.search).get('id');
    if (id && library) { const play = library.find((p) => p.id === id); if (play) return { play, from: 'library' }; throw new Error(`There is no play called "${id}" in the library.`); }
    return null;
  }
  function blank() {
    return { notation: NOTATION, title: 'My play', summary: '', notes: '', source: 'A coach\'s own idea, made in the Padel Studio.',
      players: [{ id: 'A1', team: 'A', label: 'A1' }, { id: 'A2', team: 'A', label: 'A2' }, { id: 'B1', team: 'B', label: 'B1' }, { id: 'B2', team: 'B', label: 'B2' }],
      keys: [{ t: 0, p: { A1: [2.5, 17.5], A2: [7.5, 17.5], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 3.3, y: 17.1, z: 0.9, ev: 'hit', by: 'A1', shot: 'drive' }, caption: 'Start here: drag the players and the ball.' }] };
  }

  window.Padel = { NOTATION, COURT, EVENTS, TEAM, validate, sample, duration, keyTimes, Renderer, Controller, exportPNG, recordVideo, videoType, exportJSON, encode, decode, shareURL, round, fromLocation, blank, slug, download, LIBRARY: window.Padel && window.Padel.LIBRARY || [] };
})();
