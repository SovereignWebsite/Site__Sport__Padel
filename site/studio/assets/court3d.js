/* Padel Studio: a play on a 3D court, drawn with WebGL (no libraries, nothing loaded from elsewhere).
   Padel.Court3D(host, play, opts) builds a canvas in host and returns { play(), pause(), destroy() }.
   opts: { autoplay, loop, transparent, camera: 'orbit' | 'behind' | 'side' | 'top', spin: true|false }
   Court metres follow padel.js: x 0..10 across, y 0..20 along (net at 10, team A near at y > 10), z up.
   Reduced motion: no autoplay and no spinning camera; one still frame of the play's key moment. Dragging
   with a finger or mouse turns the court (the reader's own motion). Made by b.padel.studio. */
(function () {
  'use strict';
  const P = window.Padel; if (!P) return;
  const C = P.COURT || { w: 10, l: 20, net: 10, service: 6.95, netH: 0.88, glassBack: 3, top: 4 };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- small matrix kit (column-major, as WebGL wants) ----------
  const M = {
    persp(fy, a, n, f) { const t = 1 / Math.tan(fy / 2), r = 1 / (n - f); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (n + f) * r, -1, 0, 0, 2 * n * f * r, 0]; },
    look(e, c, u) {
      const z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x);
      return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1];
    },
    mul(a, b) { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  // court metres to world: X across (centred), Y up, Z along (centred, near team towards +Z)
  const W = (x, y, z) => [x - C.w / 2, z, y - C.l / 2];

  // ---------- geometry ----------
  function box(x0, y0, z0, x1, y1, z1) { // in world units
    const p = [], n = [];
    const f = (a, b, c, d, nn) => { for (const v of [a, b, c, a, c, d]) { p.push(...v); n.push(...nn); } };
    const v = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0];
    f(v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]); f(v(1, 0, 0), v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), [0, 0, -1]);
    f(v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), v(0, 1, 0), [0, 1, 0]); f(v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
    f(v(1, 0, 1), v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), [1, 0, 0]); f(v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
    return { p, n };
  }
  function sphere(r, seg) {
    const p = [], n = [];
    const pt = (i, j) => { const th = (i / seg) * Math.PI, ph = (j / seg) * 2 * Math.PI; const d = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; return d; };
    for (let i = 0; i < seg; i++) for (let j = 0; j < seg; j++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      for (const q of [a, b, c, a, c, d]) { p.push(q[0] * r, q[1] * r, q[2] * r); n.push(...q); }
    }
    return { p, n };
  }
  function cylinder(r, h, seg) {
    const p = [], n = [];
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * 2 * Math.PI, b = ((j + 1) / seg) * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      for (const [x, y, z, nx, nz] of [[ca, 0, sa, ca, sa], [cb, 0, sb, cb, sb], [cb, h, sb, cb, sb], [ca, 0, sa, ca, sa], [cb, h, sb, cb, sb], [ca, h, sa, ca, sa]]) { p.push(x * r, y, z * r); n.push(nx, 0, nz); }
      for (const [x, z] of [[0, 0], [cb, sb], [ca, sa]]) { p.push(x * r, h, z * r); n.push(0, 1, 0); }
    }
    return { p, n };
  }
  function disc(r, seg) { const p = [], n = []; for (let j = 0; j < seg; j++) { const a = (j / seg) * 2 * Math.PI, b = ((j + 1) / seg) * 2 * Math.PI; p.push(0, 0, 0, Math.cos(b) * r, 0, Math.sin(b) * r, Math.cos(a) * r, 0, Math.sin(a) * r); n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); } return { p, n }; }
  const join = (...gs) => ({ p: gs.flatMap((g) => g.p), n: gs.flatMap((g) => g.n) });

  // ---------- the court's parts, in world units ----------
  function courtParts() {
    const hw = C.w / 2, hl = C.l / 2, lw = 0.05, e = 0.004, T = C.top || 4, G = C.glassBack || 3;
    const line = (x0, z0, x1, z1) => box(x0, 0, z0, x1, e, z1);
    const lines = join(
      line(-hw, -hl, hw, -hl + lw), line(-hw, hl - lw, hw, hl), line(-hw, -hl, -hw + lw, hl), line(hw - lw, -hl, hw, hl),
      line(-hw, -(hl - C.service) - lw / 2, hw, -(hl - C.service) + lw / 2), line(-hw, (hl - C.service) - lw / 2, hw, (hl - C.service) + lw / 2),
      line(-lw / 2, -(hl - C.service), lw / 2, hl - C.service)
    );
    const floor = box(-hw - 0.6, -0.06, -hl - 0.6, hw + 0.6, 0, hl + 0.6);
    const net = box(-hw, 0, -0.01, hw, C.netH, 0.01);
    const netTape = box(-hw, C.netH - 0.05, -0.02, hw, C.netH, 0.02);
    // glass: the back walls 3 m and the first 2 m of each side; mesh above and along the rest
    const glass = join(
      box(-hw, 0, -hl - 0.02, hw, G, -hl), box(-hw, 0, hl, hw, G, hl + 0.02),
      box(-hw - 0.02, 0, -hl, -hw, G, -hl + 2), box(hw, 0, -hl, hw + 0.02, G, -hl + 2),
      box(-hw - 0.02, 0, hl - 2, -hw, G, hl), box(hw, 0, hl - 2, hw + 0.02, G, hl)
    );
    const mesh = join(
      box(-hw, G, -hl - 0.015, hw, T, -hl), box(-hw, G, hl, hw, T, hl + 0.015),
      box(-hw - 0.015, 0, -hl + 2, -hw, 3, hl - 2), box(hw, 0, -hl + 2, hw + 0.015, 3, hl - 2)
    );
    const posts = []; for (const z of [-hl, -hl + 2, -hl + 6, hl - 6, hl - 2, hl]) for (const x of [-hw, hw]) posts.push(box(x - 0.04, 0, z - 0.04, x + 0.04, z === -hl || z === hl ? T : 3, z + 0.04));
    return { floor, lines, net, netTape, glass, mesh, posts: join(...posts) };
  }

  const THEMES = {
    studio: { bg: [0.03, 0.06, 0.12], floor: [0.07, 0.11, 0.2], court: [0.12, 0.36, 0.78], line: [1, 1, 1], glass: [0.7, 0.85, 1, 0.13], mesh: [0.55, 0.65, 0.75, 0.10], post: [0.15, 0.18, 0.22], net: [0.9, 0.92, 0.95], A: [0.91, 0.38, 0.24], B: [0.18, 0.44, 0.84], ball: [0.85, 1, 0.2], trail: [0.85, 1, 0.2], ink: '#ffffff' },
    night: { bg: [0.01, 0.015, 0.03], floor: [0.03, 0.04, 0.07], court: [0.08, 0.22, 0.5], line: [0.95, 0.97, 1], glass: [0.6, 0.8, 1, 0.12], mesh: [0.4, 0.5, 0.6, 0.08], post: [0.1, 0.11, 0.14], net: [0.85, 0.88, 0.92], A: [0.95, 0.42, 0.28], B: [0.35, 0.6, 1], ball: [0.9, 1, 0.25], trail: [0.9, 1, 0.25], ink: '#ffffff' }
  };

  function Court3D(host, play, opts = {}) {
    const th = THEMES[opts.theme] || THEMES.studio, transparent = !!opts.transparent;
    const wrap = document.createElement('div'); wrap.className = 'court3d';
    wrap.style.cssText = 'position:relative;width:100%;aspect-ratio:16/10;touch-action:none;border-radius:12px;overflow:hidden;' + (transparent ? '' : `background:radial-gradient(ellipse at 50% 30%,rgb(${th.floor.map((v) => Math.round(v * 255 * 2.2)).join(',')}),rgb(${th.bg.map((v) => Math.round(v * 255)).join(',')}))`);
    const canvas = document.createElement('canvas'); canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab';
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `${play.title || 'A padel play'}, on a 3D court. Drag to turn the court.`);
    const labels = document.createElement('canvas'); labels.setAttribute('aria-hidden', 'true'); labels.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    wrap.append(canvas, labels); host.append(wrap);
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false }); // see-through: the page or the gradient shows behind
    if (!gl) { wrap.remove(); return null; }
    const lc = labels.getContext('2d');

    const vs = `attribute vec3 p;attribute vec3 n;uniform mat4 mvp;uniform vec3 off;uniform vec3 scl;varying vec3 vn;void main(){vn=n;gl_Position=mvp*vec4(p*scl+off,1.0);}`;
    const fs = `precision mediump float;varying vec3 vn;uniform vec4 col;uniform float lit;void main(){vec3 l=normalize(vec3(0.35,0.9,0.45));float d=max(dot(normalize(vn),l),0.0);vec3 c=col.rgb*mix(1.0,0.45+0.65*d,lit);gl_FragColor=vec4(c,col.a);}`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog); gl.useProgram(prog);
    const loc = { p: gl.getAttribLocation(prog, 'p'), n: gl.getAttribLocation(prog, 'n'), mvp: gl.getUniformLocation(prog, 'mvp'), off: gl.getUniformLocation(prog, 'off'), scl: gl.getUniformLocation(prog, 'scl'), col: gl.getUniformLocation(prog, 'col'), lit: gl.getUniformLocation(prog, 'lit') };
    const mesh = (g) => { const pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.p), gl.STATIC_DRAW); const nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.n), gl.STATIC_DRAW); return { pb, nb, count: g.p.length / 3 }; };
    const parts = courtParts(); const G = {};
    for (const k of Object.keys(parts)) G[k] = mesh(parts[k]);
    G.court = mesh(box(-C.w / 2, -0.002, -C.l / 2, C.w / 2, 0.001, C.l / 2));
    G.ball = mesh(sphere(1, 12)); G.body = mesh(cylinder(1, 1, 14)); G.head = mesh(sphere(1, 10)); G.shadow = mesh(disc(1, 20));
    let mvp = null;
    const draw = (m, col, off = [0, 0, 0], scl = [1, 1, 1], lit = 1) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.vertexAttribPointer(loc.p, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(loc.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.vertexAttribPointer(loc.n, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(loc.n);
      gl.uniformMatrix4fv(loc.mvp, false, mvp); gl.uniform3fv(loc.off, off); gl.uniform3fv(loc.scl, scl); gl.uniform4fv(loc.col, col.length === 4 ? col : [...col, 1]); gl.uniform1f(loc.lit, lit);
      gl.drawArrays(gl.TRIANGLES, 0, m.count);
    };

    // the ball's path, sampled once
    const dur = P.duration(play), path = []; for (let t = 0; t <= dur; t += 0.04) { const s = P.sample(play, t); if (s.ball) path.push({ t, b: s.ball }); }
    const team = {}; for (const pl of play.players || []) team[pl.id] = pl;
    // the moment shown when motion is reduced: the key with a caption nearest the middle of the play
    const still = (() => { const ks = (play.keys || []).filter((k) => k.caption); return ks.length ? ks[Math.floor(ks.length / 2)].t + 0.25 : dur / 2; })();

    // camera
    const presets = { orbit: [0.6, 0.55, 27], behind: [0, 0.42, 26], side: [Math.PI / 2, 0.38, 24], top: [0, 1.45, 30] };
    let [yaw, pitch, dist] = presets[opts.camera] || presets.orbit;
    const spin = opts.spin !== false && (opts.camera || 'orbit') === 'orbit';
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
    canvas.addEventListener('pointermove', (e) => { if (!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * 0.008; pitch = Math.max(0.12, Math.min(1.5, drag.pitch + (e.clientY - drag.y) * 0.006)); if (!running) frame(); });
    const end = () => { drag = null; canvas.style.cursor = 'grab'; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

    let t = reduce() ? still : 0, running = false, last = 0, raf = 0, visible = true, k = 1;
    function size() {
      const r = wrap.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      k = dpr; for (const c of [canvas, labels]) { c.width = Math.max(1, Math.round(r.width * dpr)); c.height = Math.max(1, Math.round(r.height * dpr)); }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    function project(m, v) { const x = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], y = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], w = m[3] * v[0] + m[7] * v[1] + m[11] * v[2] + m[15]; return w > 0 ? [(x / w * 0.5 + 0.5) * labels.width, (1 - (y / w * 0.5 + 0.5)) * labels.height] : null; }
    function frame() {
      const aspect = canvas.width / canvas.height, fov = aspect < 1 ? 0.95 : 0.7;
      const d = dist * (aspect < 1.2 ? 1.25 : 1), eye = [Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d];
      mvp = M.mul(M.persp(fov, aspect, 0.5, 200), M.look(eye, [0, 0.6, 0], [0, 1, 0]));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
      draw(G.floor, th.floor); draw(G.court, th.court, [0, 0, 0], [1, 1, 1], 0.6); draw(G.lines, th.line, [0, 0, 0], [1, 1, 1], 0); draw(G.posts, th.post); draw(G.netTape, th.net, [0, 0, 0], [1, 1, 1], 0.3);
      const s = P.sample(play, t);
      // shadows and players
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      for (const id in s.players) { const q = s.players[id], w = W(q.x, q.y, 0); draw(G.shadow, [0, 0, 0, 0.35], [w[0], 0.006, w[2]], [0.42, 1, 0.42], 0); }
      if (s.ball) { const w = W(s.ball.x, s.ball.y, 0); draw(G.shadow, [0, 0, 0, Math.max(0.08, 0.35 - s.ball.z * 0.05)], [w[0], 0.007, w[2]], [0.12, 1, 0.12], 0); }
      gl.depthMask(true); gl.disable(gl.BLEND);
      for (const id in s.players) {
        const q = s.players[id], w = W(q.x, q.y, 0), col = (team[id] && team[id].team === 'B') ? th.B : th.A;
        draw(G.body, col, [w[0], 0, w[2]], [0.26, 1.42, 0.26]); draw(G.head, [0.96, 0.84, 0.72], [w[0], 1.62, w[2]], [0.17, 0.17, 0.17]);
      }
      // the ball's trail: where it has been, as small dots, brighter near the ball
      for (const pt of path) { if (pt.t > t || pt.t < t - 2.2) continue; const a = 1 - (t - pt.t) / 2.2, w = W(pt.b.x, pt.b.y, pt.b.z); draw(G.ball, [...th.trail.slice(0, 3)], w, [0.03 + 0.03 * a, 0.03 + 0.03 * a, 0.03 + 0.03 * a], 0); }
      if (s.ball) draw(G.ball, th.ball, W(s.ball.x, s.ball.y, s.ball.z), [0.09, 0.09, 0.09], 0.5);
      // see-through parts last
      gl.enable(gl.BLEND); gl.depthMask(false);
      draw(G.net, [th.net[0], th.net[1], th.net[2], 0.35], [0, 0, 0], [1, 1, 1], 0);
      draw(G.mesh, th.mesh, [0, 0, 0], [1, 1, 1], 0); draw(G.glass, th.glass, [0, 0, 0], [1, 1, 1], 0.4);
      gl.depthMask(true);
      // names, at 16 px or more, above each player
      lc.clearRect(0, 0, labels.width, labels.height); const fs = Math.max(16, Math.min(22, labels.width / k / 28)) * k;
      lc.font = `700 ${fs}px system-ui,sans-serif`; lc.textAlign = 'center'; lc.textBaseline = 'bottom';
      for (const id in s.players) {
        const q = s.players[id], sp = project(mvp, W(q.x, q.y, 2.05)); if (!sp) continue; const lab = (team[id] && team[id].label) || id, tw = lc.measureText(lab).width;
        lc.fillStyle = 'rgba(5,10,20,.72)'; lc.fillRect(sp[0] - tw / 2 - 5 * k, sp[1] - fs - 2 * k, tw + 10 * k, fs + 4 * k); lc.fillStyle = th.ink; lc.fillText(lab, sp[0], sp[1]);
      }
      if (opts.onCaption) opts.onCaption(s.caption || '');
    }
    function tick(now) {
      raf = 0; if (!running || !visible) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; t += dt;
      if (t > dur + 1) { if (opts.loop === false) { t = dur; pause(); } else t = 0; }
      if (spin && !drag) yaw += dt * 0.12;
      frame(); raf = requestAnimationFrame(tick);
    }
    function start() { if (running) return; running = true; last = 0; if (!raf) raf = requestAnimationFrame(tick); if (opts.onState) opts.onState(true); }
    function pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (opts.onState) opts.onState(false); }
    const ro = new ResizeObserver(() => { size(); frame(); }); ro.observe(wrap);
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && running && !raf) { last = 0; raf = requestAnimationFrame(tick); } }); io.observe(wrap);
    size(); frame();
    if (opts.autoplay && !reduce()) start();
    return { play: start, pause, isPlaying: () => running, seek(v) { t = v; frame(); }, duration: dur, destroy() { pause(); ro.disconnect(); io.disconnect(); wrap.remove(); } };
  }
  P.Court3D = Court3D;
})();
