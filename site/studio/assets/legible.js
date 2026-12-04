/* Padel Studio: legible text on the drawing (design.b round 9, 2 Dec 2026, for the low-vision tester).
   The court is drawn on a 960-pixel canvas and shown smaller on a phone, so text drawn at 15px became 6px on screen.
   This plug-in keeps every word drawn on the court at 16 CSS pixels (1rem) or more, whatever the displayed width:
   the title, the step caption, the shot labels ("volley", "glass") and the players' names.
   On a narrow screen the step caption is left to the caption under the court (the same words, in the page's own text),
   so the drawing is not covered. padel.js is pinned by film manifests, so this patches its Renderer instead. */
(function () {
  'use strict';
  const P = window.Padel; if (!P || !P.Renderer || P.Renderer.prototype._legible) return;
  const proto = P.Renderer.prototype; proto._legible = true;
  const MIN = 16; // CSS pixels
  // players' names (A1, B2) and the shot tags ("volley", "bounce") are short, so they get more: 1.25rem (design.b round 11), and 1.5rem when the court is shown small (round 12)
  // on an embed with data-size="large" (for readers who need it, design.b round 17) names and tags are larger again,
  // and every word on the court is drawn in a plain bold sans-serif rather than the theme's condensed face
  const isLarge = (r) => !!r.canvas.closest('[data-size="large"]');
  const nameMin = (r) => { const w = r.canvas.clientWidth, small = w > 0 && w < 400; return isLarge(r) ? (small ? 30 : 26) : (small ? 24 : 20); };
  const PLAIN = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  // canvas pixels per CSS pixel, as shown now (1 when the canvas is not on screen, e.g. while recording a film)
  function scale(r) { const w = r.canvas.clientWidth; return w > 0 ? Math.max(1, r.canvas.width / w) : 1; }
  // every font set while drawing gets at least MIN CSS pixels
  function floorFonts(r) {
    const c = r.ctx; if (c._legibleHooked) return; c._legibleHooked = true;
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
    Object.defineProperty(c, 'font', {
      configurable: true,
      get() { return d.get.call(this); },
      set(v) { const k = r._k || 1, min = r._min || MIN; let f = String(v).replace(/(\d+(?:\.\d+)?)px/, (m, n) => `${Math.max(Number(n), Math.ceil(min * k))}px`); if (r._large) f = f.replace(/^(.*?\d+(?:\.\d+)?px)\s.*$/, (m, head) => `${/\b(600|700|800|900|bold)\b/.test(head) ? head : '700 ' + head} ${PLAIN}`); d.set.call(this, f); },
    });
  }
  function wrap(c, text, max, n) { const words = String(text).split(/\s+/); const lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines.slice(0, n); }
  function fit(c, text, max) { if (c.measureText(text).width <= max) return text; let s = text; while (s.length > 1 && c.measureText(s + '…').width > max) s = s.slice(0, -1); return s.trimEnd() + '…'; }
  // is the same caption shown in the page under the court?
  function domCaption(r) { const st = r.canvas.closest('.stage'); const cap = st && st.parentElement && st.parentElement.querySelector(':scope > .caption'); return !!(cap && cap.getClientRects().length); }

  // in the top view a player's name is written inside their disc, so the disc grows with the name
  const token = proto.token;
  proto.token = function (q, r, team, label) { const k = this._k || 1; return token.call(this, q, label ? Math.max(r, (this._name || 20) * k * 0.9) : r, team, label); };
  // while a player is drawn, their name gets the larger minimum
  const drawPlayer = proto.drawPlayer;
  // the Play/Pause button over the drawing, in canvas pixels (null when there is none)
  function toggleBox(r) {
    const st = r.canvas.closest('.stage'), tb = st && st.querySelector('.stage-toggle'); if (!tb || !tb.getClientRects().length) return null;
    const cr = r.canvas.getBoundingClientRect(), br = tb.getBoundingClientRect(), sx = r.canvas.width / (cr.width || 1), sy = r.canvas.height / (cr.height || 1), m = 6 * (r._k || 1);
    return [(br.left - cr.left) * sx - m, (br.top - cr.top) * sy - m, (br.right - cr.left) * sx + m, (br.bottom - cr.top) * sy + m];
  }
  // while a player is drawn, their name gets the larger minimum, and a name that would sit under the Play/Pause
  // button is moved inward, beside the button, or else below it (design.b round 17)
  proto.drawPlayer = function (v, p) {
    this._min = this._name || 20; const c = this.ctx, box = toggleBox(this), own = Object.getOwnPropertyDescriptor(c, 'fillText');
    const behind = v.name !== 'top', placed = this._placed || (this._placed = []), T = this.th, halo = Array.isArray(T.bg) ? T.bg[0] : (T.surround || '#000');
    if (box || behind) c.fillText = function (t, x, y) {
      const m = this.measureText(t), w = m.width, a = (m.actualBoundingBoxAscent || 0) + (m.actualBoundingBoxDescent || 0);
      const left = this.textAlign === 'center' ? x - w / 2 : this.textAlign === 'right' || this.textAlign === 'end' ? x - w : x;
      const top = this.textBaseline === 'bottom' ? y - a : this.textBaseline === 'middle' ? y - a / 2 : y;
      if (box && left < box[2] && left + w > box[0] && top < box[3] && top + a > box[1]) {
        const dx = box[0] - (left + w); // move left until clear of the button
        if (left + dx >= 2) x += dx; else y += box[3] - top + 2;
      }
      if (behind) { // in the 3D views two names can meet: lift a name clear of any drawn before it, and outline it (design.b, hub round 1)
        const g = 3; let L = this.textAlign === 'center' ? x - w / 2 : x, Tp = this.textBaseline === 'bottom' ? y - a : y;
        const clash = () => placed.find((q) => L < q[2] + g && L + w + g > q[0] && Tp < q[3] + g && Tp + a + g > q[1]);
        let hit = clash(); if (hit) { const dy = Math.min(a * 0.9, Tp + a + g - hit[1]); y -= dy; Tp -= dy; hit = clash(); } /* a small lift only, so a name stays by its own player */
        if (hit) { const dx = (L + w / 2 < (hit[0] + hit[2]) / 2 ? -1 : 1) * (Math.min(L + w, hit[2]) - Math.max(L, hit[0]) + g); x += dx; L += dx; } /* then step aside */
        placed.push([L, Tp, L + w, Tp + a]);
        this.save(); this.lineJoin = 'round'; this.lineWidth = Math.max(3, a * 0.28); this.strokeStyle = halo; this.globalAlpha *= 0.85; this.strokeText(t, x, y); this.restore();
      }
      return CanvasRenderingContext2D.prototype.fillText.call(this, t, x, y);
    };
    try { return drawPlayer.call(this, v, p); } finally { this._min = MIN; if (box || behind) { if (own) Object.defineProperty(c, 'fillText', own); else delete c.fillText; } }
  };

  // design.b's held notes, made once the hub pause lifted (4 Dec): Arcade's yellow caption becomes white for low-vision
  // readers, and Chalk's trails and ball path get stronger. Only pages that load legible.js change: films do not.
  const TH = P.THEMES || {};
  if (TH.arcade) TH.arcade.capInk = '#ffffff';
  if (TH.print) { TH.print.team.A.trail = 'rgba(228,0,43,.85)'; TH.print.team.B.trail = 'rgba(17,17,17,.8)'; TH.print.ballPath = 'rgba(17,17,17,.6)'; } /* print trails were faint grey on cream (design.b, Richard round 1) */
  if (TH.chalk) { TH.chalk.team.A.trail = 'rgba(255,224,138,.9)'; TH.chalk.team.B.trail = 'rgba(247,247,239,.85)'; TH.chalk.ballPath = 'rgba(255,179,199,.9)'; }
  const draw = proto.draw;
  proto.draw = function (t) { this._placed = []; this._k = scale(this); this._name = nameMin(this); this._large = isLarge(this); this._t = t; floorFonts(this); return draw.call(this, t); };

  proto.drawEvent = function (v, e) {
    const c = this.ctx, T = this.th, k = this._k || 1, q = v.p(e.x, e.y, e.z), a = 1 - Math.min(1, Math.abs(e.age) / 0.3);
    c.globalAlpha = 0.9 * a; c.strokeStyle = T.marks; c.lineWidth = 2 * Math.min(k, 2); c.beginPath(); c.arc(q[0], q[1], 8 + 18 * (1 - a), 0, Math.PI * 2); c.stroke();
    const txt = e.ev === 'hit' ? (e.shot || 'hit') : e.ev === 'wall' ? 'glass' : e.ev;
    const fs = Math.max(14, Math.ceil((this._name || 20) * k)); c.font = `600 ${fs}px ${T.font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(txt).width + fs * 0.8, h = fs * 1.35;
    // put the label where it covers no player (their name, head, body or disc): try beside the ball on each side, then above and below
    const W = this.canvas.width, H = this.canvas.height, st = P.sample && this.play ? P.sample(this.play, this._t || 0) : null, boxes = [];
    if (st) for (const p of Object.values(st.players || {})) {
      if (v.name === 'top') { const pq = v.p(p.x, p.y, 0), R = Math.max(10, v.s * 0.42, (this._name || 20) * k * 0.9) + Math.max(6, 8 * k); /* a clear gap, not just no overlap (design.b, Richard round 3) */ boxes.push([pq[0] - R, pq[1] - R, pq[0] + R, pq[1] + R]); }
      else { const f = v.p(p.x, p.y, 0), hd = v.p(p.x, p.y, 1.75), r = Math.max(5, v.r(p.x, p.y, 1.75) * 0.24), half = Math.max((this._name || 20) * k * 0.75, r * 2.2); boxes.push([hd[0] - half, hd[1] - r - 4 - (this._name || 20) * k * 1.2, hd[0] + half, f[1] + 4]); }
    }
    // and keep clear of the Play/Pause button drawn over the court (design.b round 14)
    const stg = this.canvas.closest('.stage'), tb = stg && stg.querySelector('.stage-toggle');
    if (tb && tb.getClientRects().length) { const cr = this.canvas.getBoundingClientRect(), br = tb.getBoundingClientRect(), sx = W / (cr.width || W), sy = H / (cr.height || H); boxes.push([(br.left - cr.left) * sx - 6 * k, (br.top - cr.top) * sy - 6 * k, (br.right - cr.left) * sx + 6 * k, (br.bottom - cr.top) * sy + 6 * k]); }
    // search the whole drawing for the spot nearest the ball that covers nothing (design.b round 16); overlap always
    // costs more than distance, so the tag only sits on something when no clear spot exists
    const over = (cx, cy) => { let s = 0; for (const [x1, y1, x2, y2] of boxes) { const ox = Math.min(x2, cx + w / 2) - Math.max(x1, cx - w / 2), oy = Math.min(y2, cy + h / 2) - Math.max(y1, cy - h / 2); if (ox > 0 && oy > 0) s += ox * oy; } return s; };
    const sx0 = w / 2 + 2, sx1 = W - w / 2 - 2, sy0 = h / 2 + 2, sy1 = H - h / 2 - 2, stepX = Math.max(8, w / 4), stepY = Math.max(6, h / 3);
    let best = [Math.min(sx1, Math.max(sx0, q[0])), Math.min(sy1, Math.max(sy0, q[1] - h))], bs = Infinity, bo = 0;
    for (let cy = sy0; cy <= sy1; cy += stepY) for (let cx = sx0; cx <= sx1; cx += stepX) {
      const o = over(cx, cy), d = Math.hypot(cx - q[0], cy - q[1]), sc = o * 1000 + d;
      if (sc < bs) { bs = sc; best = [cx, cy]; bo = o; }
    }
    this._tagCover = bo; // 0 when the tag covers no player, name or button (for checks)
    const x = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, best[0])), y = Math.min(H - h / 2 - 2, Math.max(h / 2 + 2, best[1]));
    c.globalAlpha = a; c.fillStyle = T.labelBg; c.fillRect(x - w / 2, y - h / 2, w, h);
    c.fillStyle = T.labelInk; c.fillText(txt, x, y + 1); c.globalAlpha = 1;
  };

  proto.drawOverlay = function (st, t) {
    const c = this.ctx, T = this.th, W = this.canvas.width, H = this.canvas.height, k = this._k || 1;
    const fs = Math.max(15, Math.ceil(MIN * k)), pad = Math.round(14 * Math.min(k, 1.6)), title = this.play.title || 'Untitled play';
    const st0 = this.canvas.closest('.stage'), toggle = !!(st0 && st0.querySelector('.stage-toggle')); // the on-drawing Play/Pause sits top right
    const narrow = k > 1.3 || toggle;
    c.textBaseline = 'top';
    if (!narrow) { c.font = `12px ${T.font}`; c.fillStyle = T.muted; c.textAlign = 'right'; c.fillText(`Padel Studio · ${t.toFixed(1)} s`, W - pad, pad - 2); }
    const room = narrow ? W - 2 * pad - 100 * k : W - 2 * pad - c.measureText('Padel Studio · 00.0 s').width - 20;
    const shown = st0 && st0.parentElement && st0.parentElement.querySelector(':scope > .play-title');
    if (!(k > 1.3 && shown && shown.getClientRects().length)) { // the page shows the title above the court: do not draw it twice
      c.font = `600 ${fs}px ${T.font}`; c.textAlign = 'left'; c.fillStyle = T.text;
      const words = wrap(c, T.upper ? title.toUpperCase() : title, room, 99), lines = words.slice(0, 2); // wrap to two lines rather than cut
      if (words.length > 2) lines[1] = fit(c, words.slice(1).join(' '), room);
      lines.forEach((l, i) => c.fillText(l, pad, pad - 4 + i * Math.round(fs * 1.15)));
    }
    if (!st.caption || (k > 1.3 && domCaption(this))) return;
    const cf = Math.max(15, Math.ceil(MIN * k)), lh = Math.round(cf * 1.4);
    c.font = `${cf}px ${T.font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const lines = wrap(c, st.caption, W - 80, 3), h = lh * lines.length + Math.round(cf * 0.7);
    c.fillStyle = T.capBg; c.fillRect(20, H - h - 8, W - 40, h);
    if (T.capBar) { c.fillStyle = T.capBar; c.fillRect(20, H - h - 8, 6, h); }
    c.fillStyle = T.capInk; lines.forEach((l, i) => c.fillText(l, W / 2, H - h - 8 + Math.round(cf * 0.35) + lh / 2 + i * lh));
  };
})();
