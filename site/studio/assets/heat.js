/* Padel Studio: a heat map of a play, seen from above. Where each pair stood during the play (the warmer and
   stronger the colour, the longer they were there), with the ball's path over it as a thin line.
   A still picture: no motion, so nothing to pause. Padel.Heat(host, play, { theme }) draws it and returns the
   canvas. Court metres follow padel.js: x 0..10 across, y 0..20 along, net at 10. Made by b.padel.studio. */
(function () {
  'use strict';
  const P = window.Padel; if (!P) return;
  const C = P.COURT || { w: 10, l: 20, net: 10, service: 6.95 };
  const THEMES = {
    studio: { bg: '#0b1a33', court: '#16408a', line: 'rgba(255,255,255,.9)', A: [232, 96, 60], B: [255, 214, 64], ball: 'rgba(220,255,80,.9)', ink: '#fff' },
    print: { bg: '#f7f5ef', court: '#e9e4d6', line: 'rgba(20,20,20,.85)', A: [200, 40, 50], B: [20, 90, 200], ball: 'rgba(20,20,20,.75)', ink: '#111' },
    night: { bg: '#05070d', court: '#0c1f44', line: 'rgba(235,240,255,.85)', A: [255, 110, 70], B: [120, 190, 255], ball: 'rgba(230,255,90,.9)', ink: '#fff' }
  };
  function Heat(host, play, opts = {}) {
    const th = THEMES[opts.theme] || THEMES.studio;
    const canvas = document.createElement('canvas'); canvas.style.cssText = 'width:100%;height:auto;display:block;border-radius:12px';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `${play.title || 'A padel play'}: a heat map seen from above, showing where each pair stood during the play and the path of the ball.`);
    host.append(canvas);
    let lastW = 0; const ro = new ResizeObserver(() => { const w = Math.round(host.getBoundingClientRect().width); if (w && Math.abs(w - lastW) > 8) { lastW = w; draw(w); } }); ro.observe(host);
    draw(Math.round(host.getBoundingClientRect().width) || 600);
    return canvas;
  function draw(cssW) {
    const k = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(cssW * k); canvas.height = Math.round(cssW * 0.6 * k);
    const c = canvas.getContext('2d'), Wd = canvas.width, Ht = canvas.height, pad = 14 * k;
    // the court lies along the width: y (0..20) runs left to right, x (0..10) top to bottom
    const s = Math.min((Wd - 2 * pad) / C.l, (Ht - 2 * pad) / C.w), ox = (Wd - C.l * s) / 2, oy = (Ht - C.w * s) / 2;
    const px = (x, y) => [ox + y * s, oy + x * s];
    c.fillStyle = th.bg; c.fillRect(0, 0, Wd, Ht); c.fillStyle = th.court; c.fillRect(ox, oy, C.l * s, C.w * s);
    // heat: one layer per team, summed from the play sampled every 0.05 s
    const dur = P.duration(play), team = {}; for (const pl of play.players || []) team[pl.id] = pl.team || 'A';
    const grid = { A: new Float32Array(Wd * Ht), B: new Float32Array(Wd * Ht) }, R = 1.1 * s; let peak = { A: 0, B: 0 };
    for (let t = 0; t <= dur; t += 0.05) {
      const st = P.sample(play, t);
      for (const id in st.players) {
        const q = st.players[id], g = grid[team[id] === 'B' ? 'B' : 'A'], [cx, cy] = px(q.x, q.y);
        const x0 = Math.max(0, Math.floor(cx - 2 * R)), x1 = Math.min(Wd - 1, Math.ceil(cx + 2 * R)), y0 = Math.max(0, Math.floor(cy - 2 * R)), y1 = Math.min(Ht - 1, Math.ceil(cy + 2 * R));
        for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) { const d2 = ((x - cx) ** 2 + (y - cy) ** 2) / (R * R); if (d2 < 4) g[y * Wd + x] += Math.exp(-d2); }
      }
    }
    for (const k of ['A', 'B']) for (let i = 0; i < grid[k].length; i++) if (grid[k][i] > peak[k]) peak[k] = grid[k][i];
    const img = c.getImageData(0, 0, Wd, Ht), d = img.data;
    for (let y = 0; y < Ht; y += 2) for (let x = 0; x < Wd; x += 2) {
      let r = 0, g = 0, b = 0, a = 0;
      for (const k of ['A', 'B']) { const v = peak[k] ? grid[k][y * Wd + x] / peak[k] : 0; if (v > 0.02) { const al = Math.min(0.85, Math.pow(v, 0.6) * 0.9); r += th[k][0] * al; g += th[k][1] * al; b += th[k][2] * al; a += al; } }
      if (!a) continue; const al = Math.min(1, a);
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const i = ((y + dy) * Wd + (x + dx)) * 4; if (i >= d.length) continue; d[i] = d[i] * (1 - al) + (r / a) * al; d[i + 1] = d[i + 1] * (1 - al) + (g / a) * al; d[i + 2] = d[i + 2] * (1 - al) + (b / a) * al; }
    }
    c.putImageData(img, 0, 0);
    // lines over the heat
    c.strokeStyle = th.line; c.lineWidth = 2 * k; c.strokeRect(ox, oy, C.l * s, C.w * s);
    const ln = (x0, y0, x1, y1) => { const a = px(x0, y0), b = px(x1, y1); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
    ln(0, C.net, C.w, C.net); c.lineWidth = 1.5 * k; ln(0, C.l / 2 - C.service, C.w, C.l / 2 - C.service); ln(0, C.l / 2 + C.service, C.w, C.l / 2 + C.service); ln(C.w / 2, C.l / 2 - C.service, C.w / 2, C.l / 2 + C.service);
    // the ball's path
    c.strokeStyle = th.ball; c.lineWidth = 2 * k; c.setLineDash([6 * k, 5 * k]); c.beginPath(); let started = false;
    for (let t = 0; t <= dur; t += 0.04) { const b = P.sample(play, t).ball; if (!b) continue; const [x, y] = px(b.x, b.y); if (!started) { c.moveTo(x, y); started = true; } else c.lineTo(x, y); }
    c.stroke(); c.setLineDash([]);
    // where each player ended, with a name at 16 css px or more
    const end = P.sample(play, dur), fs = Math.max(16, Math.min(22, cssW / 30)) * k; c.font = `700 ${fs}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const id in end.players) { const q = end.players[id], [x, y] = px(q.x, q.y); c.fillStyle = 'rgba(5,10,20,.78)'; c.beginPath(); c.arc(x, y, fs * 0.95, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillText(id, x, y + 1); }
  }
  }
  P.Heat = Heat;
})();
