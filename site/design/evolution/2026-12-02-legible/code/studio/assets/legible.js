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
  // canvas pixels per CSS pixel, as shown now (1 when the canvas is not on screen, e.g. while recording a film)
  function scale(r) { const w = r.canvas.clientWidth; return w > 0 ? Math.max(1, r.canvas.width / w) : 1; }
  // every font set while drawing gets at least MIN CSS pixels
  function floorFonts(r) {
    const c = r.ctx; if (c._legibleHooked) return; c._legibleHooked = true;
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
    Object.defineProperty(c, 'font', {
      configurable: true,
      get() { return d.get.call(this); },
      set(v) { const k = r._k || 1; d.set.call(this, String(v).replace(/(\d+(?:\.\d+)?)px/, (m, n) => `${Math.max(Number(n), Math.ceil(MIN * k))}px`)); },
    });
  }
  function wrap(c, text, max, n) { const words = String(text).split(/\s+/); const lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines.slice(0, n); }
  function fit(c, text, max) { if (c.measureText(text).width <= max) return text; let s = text; while (s.length > 1 && c.measureText(s + '…').width > max) s = s.slice(0, -1); return s.trimEnd() + '…'; }
  // is the same caption shown in the page under the court?
  function domCaption(r) { const st = r.canvas.closest('.stage'); const cap = st && st.parentElement && st.parentElement.querySelector(':scope > .caption'); return !!(cap && cap.getClientRects().length); }

  // in the top view a player's name is written inside their disc, so the disc grows with the name
  const token = proto.token;
  proto.token = function (q, r, team, label) { const k = this._k || 1; return token.call(this, q, label ? Math.max(r, MIN * k * 0.9) : r, team, label); };

  const draw = proto.draw;
  proto.draw = function (t) { this._k = scale(this); floorFonts(this); return draw.call(this, t); };

  proto.drawEvent = function (v, e) {
    const c = this.ctx, T = this.th, k = this._k || 1, q = v.p(e.x, e.y, e.z), a = 1 - Math.min(1, Math.abs(e.age) / 0.3);
    c.globalAlpha = 0.9 * a; c.strokeStyle = T.marks; c.lineWidth = 2 * Math.min(k, 2); c.beginPath(); c.arc(q[0], q[1], 8 + 18 * (1 - a), 0, Math.PI * 2); c.stroke();
    const txt = e.ev === 'hit' ? (e.shot || 'hit') : e.ev === 'wall' ? 'glass' : e.ev;
    const fs = Math.max(14, Math.ceil(MIN * k)); c.font = `600 ${fs}px ${T.font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(txt).width + fs * 0.8, h = fs * 1.35, y = q[1] - 30 - h / 2;
    c.globalAlpha = a; c.fillStyle = T.labelBg; c.fillRect(q[0] - w / 2, y - h / 2, w, h);
    c.fillStyle = T.labelInk; c.fillText(txt, q[0], y + 1); c.globalAlpha = 1;
  };

  proto.drawOverlay = function (st, t) {
    const c = this.ctx, T = this.th, W = this.canvas.width, H = this.canvas.height, k = this._k || 1;
    const fs = Math.max(15, Math.ceil(MIN * k)), pad = Math.round(14 * Math.min(k, 1.6)), title = this.play.title || 'Untitled play';
    const st0 = this.canvas.closest('.stage'), toggle = !!(st0 && st0.querySelector('.stage-toggle')); // the on-drawing Play/Pause sits top right
    const narrow = k > 1.3 || toggle;
    c.textBaseline = 'top';
    if (!narrow) { c.font = `12px ${T.font}`; c.fillStyle = T.muted; c.textAlign = 'right'; c.fillText(`Padel Studio · ${t.toFixed(1)} s`, W - pad, pad - 2); }
    const room = narrow ? W - 2 * pad - 100 * k : W - 2 * pad - c.measureText('Padel Studio · 00.0 s').width - 20;
    c.font = `600 ${fs}px ${T.font}`; c.textAlign = 'left'; c.fillStyle = T.text;
    c.fillText(fit(c, T.upper ? title.toUpperCase() : title, room), pad, pad - 4);
    if (!st.caption || (k > 1.3 && domCaption(this))) return;
    const cf = Math.max(15, Math.ceil(MIN * k)), lh = Math.round(cf * 1.4);
    c.font = `${cf}px ${T.font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const lines = wrap(c, st.caption, W - 80, 3), h = lh * lines.length + Math.round(cf * 0.7);
    c.fillStyle = T.capBg; c.fillRect(20, H - h - 8, W - 40, h);
    if (T.capBar) { c.fillStyle = T.capBar; c.fillRect(20, H - h - 8, 6, h); }
    c.fillStyle = T.capInk; lines.forEach((l, i) => c.fillText(l, W / 2, H - h - 8 + Math.round(cf * 0.35) + lh / 2 + i * lh));
  };
})();
