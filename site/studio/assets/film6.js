/* The Padel Studio film player, edition 6 (film6.js): edition 5 with Dinis's notes on the tour v0.4 (1 Dec 2026):
   - the overview no longer starts empty: every lesson is there from the first frame, faint, and lights up as it is named;
   - the transition starts in the scene before a lesson (the panel sweeps in over its last moments), so the next lesson
     is never seen before the panel covers it, then the panel sweeps out;
   - player controls: previous and next lesson, back and forward 5 s, a slider, play and pause, and keys (space, the
     arrows, and Shift with the arrows for the lessons).
   film5.js stays as it is. (From here, edition 5:) The Padel Studio film player, edition 5 (film5.js): edition 4 plus both views at once. Dinis on v0.3 (1 Dec 2026):
   "I really like that when you actually show both at the same time" (the video desk lesson: the picture and the court
   map side by side). So each play is shown from behind, with a live map from above of the same moment beside it: an
   inset in landscape, a panel under the court in portrait. A scene may set "map": false to show one view only. An overview
   may carry a voice and "reveal_at" (seconds into the scene, one per lesson), so each lesson appears as it is named.
   film4.js stays as it is. (From here, edition 4:) The Padel Studio film player, edition 4 (film4.js). Asked by Dinis on 1 Dec 2026 for the guided tour v0.3: an intro
   that shows every lesson, a transition between lessons, a progress bar (which lesson, and how much of each has been
   seen), and a portrait cut. film.js, film2.js and film3.js stay as they are, so films made with them keep their digests.
   A film is data (scenes.json). New here:
   - "formats": { landscape: {w, h}, portrait: {w, h} }; mount(root, url, { format }) picks one. In portrait the court
     is drawn as a panel across the middle, with the lesson's title and the progress bar above it and the captions below.
   - a scene of kind "overview": the film's lessons as a list, each with a small picture, revealed one by one.
   - a scene with "lesson": n is a lesson. Its first "lead" seconds carry a wipe with "Lesson n of N" and its title.
   - "cues": [{ t0, t1, text }] times from the start of the scene's audio, so captions follow the voice exactly. Cues for
     the library's talks come from the word-timed cues of account A's padel-plays film (credited in scenes.json).
   Kept from edition 3: kinds "play" (looping, with alternating views), "still", "title", "card" and "end"; the voice is
   played through WebAudio, so "Record" captures picture and sound together. No network calls but the film's own files.
   Made by b.padel.studio. */
(function () {
  'use strict';
  const el = Padel.el;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (x) => x * x * (3 - 2 * x);
  async function mount(root, url, opts) {
    opts = opts || {};
    const base = new URL('.', new URL(url, location.href)).href;
    const film = await (await fetch(url)).json();
    const fmtName = film.formats && film.formats[opts.format] ? opts.format : 'landscape';
    const fmt = film.formats ? film.formats[fmtName] : film.format, W = fmt.w, H = fmt.h, portrait = H > W;
    const canvas = el('canvas', { width: W, height: H, role: 'img', 'aria-label': `${film.title}, a film${portrait ? ' (portrait)' : ''}` });
    const stage = el('div', { class: 'stage' + (portrait ? ' portrait' : '') }, canvas); root.append(stage);
    const c = canvas.getContext('2d');
    // the court panel: the whole frame in landscape, a 16:9 band in portrait
    const CW = W, CH = portrait ? Math.round(W * 0.64) : H, CY = portrait ? Math.round(H * 0.225) : 0;
    // the map from above: an inset at the top right in landscape, a panel under the court in portrait
    const MW = portrait ? Math.round(W * 0.86) : Math.round(W * 0.3), MH = Math.round(MW * 9 / 16), MX = portrait ? Math.round((W - MW) / 2) : W - MW - Math.round(W * 0.02), MY = portrait ? CY + CH + Math.round(H * 0.018) : Math.round(H * 0.1);
    const offM = document.createElement('canvas'); offM.width = MW; offM.height = MH; const RM = new Padel.Renderer(offM, { overlay: false }); RM.view = 'top';
    const off = document.createElement('canvas'); off.width = CW; off.height = CH;
    const R = new Padel.Renderer(off, { overlay: false });
    let t0 = 0; const scenes = film.scenes.map((s) => { const o = { ...s, start: t0 }; t0 += s.seconds; return o; });
    const total = t0, lessons = scenes.filter((s) => s.lesson);
    const ac = new (window.AudioContext || window.webkitAudioContext)(); const dest = ac.createMediaStreamDestination();
    const buffers = await Promise.all(scenes.map(async (s) => s.audio ? ac.decodeAudioData(await (await fetch(new URL(s.audio, base).href)).arrayBuffer()) : null));
    const plays = scenes.map((s) => s.kind === 'play' ? Padel.LIBRARY.find((p) => p.id === s.play) : null);
    const stills = await Promise.all(scenes.map(async (s) => { if (s.kind !== 'still' || !s.image) return null; const img = new Image(); img.src = new URL(s.image, base).href; await img.decode(); return img; }));
    const T = film.theme_colours || { bg: '#0b1420', ink: '#f4f1e8', dim: '#b9c3cc', accent: '#d7ff1f', panel: '#122236' };
    // a small picture of each lesson, for the overview
    const thumbs = lessons.map((s) => {
      const tc = document.createElement('canvas'); tc.width = 384; tc.height = 216; const i = scenes.indexOf(s);
      if (s.kind === 'play' && plays[i]) { const r = new Padel.Renderer(tc, { overlay: false }); r.theme = (s.themes && s.themes[0]) || s.theme || 'studio'; r.view = (s.views && s.views[0]) || s.view || 'behind'; r.setPlay(plays[i]); r.draw(s.thumb_t != null ? s.thumb_t : Padel.duration(plays[i]) * 0.45); }
      else if (stills[i]) { const g = tc.getContext('2d'), img = stills[i], k = Math.max(384 / img.naturalWidth, 216 / img.naturalHeight); g.drawImage(img, (384 - img.naturalWidth * k) / 2, (216 - img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k); }
      return tc;
    });
    const font = (w, px) => `${w} ${Math.round(px)}px system-ui,-apple-system,"Segoe UI",sans-serif`;
    const wrap = (txt, max, f) => { c.font = f; const words = String(txt).split(' '); const out = []; let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
    function text(lines, x, y, px, colour, weight, align) { c.fillStyle = colour; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.font = font(weight || 700, px); lines.forEach((l, i) => c.fillText(l, x, y + i * px * 1.25)); }
    function round(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    const U = portrait ? W / 720 : H / 720; // one unit of type size

    function background() { const g = c.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H / 2, Math.max(W, H) * 0.75); g.addColorStop(0, '#173452'); g.addColorStop(1, T.bg); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    function court(i, s, tl) {
      if (s.kind === 'play' && plays[i]) {
        R.theme = s.themes ? s.themes[Math.min(s.themes.length - 1, Math.floor(tl / (s.seconds / s.themes.length)))] : (s.theme || 'studio'); R.view = s.view || 'behind'; if (R.play !== plays[i]) R.setPlay(plays[i]);
        const d = Padel.duration(plays[i]), lapLen = d + 1.2, raw = (s.from || 0) + Math.max(0, tl - (s.lead || 0) * 0.5) * (s.speed || 1);
        const lap = s.loop ? Math.floor(raw / lapLen) : 0, pt = s.loop ? Math.min(raw - lap * lapLen, d) : Math.min(raw, d);
        const both = s.map !== false; if (s.views && !both) R.view = s.views[lap % s.views.length]; if (both) R.view = s.view || 'behind';
        R.draw(pt); c.drawImage(off, 0, CY);
        if (both) { RM.theme = R.theme; if (RM.play !== plays[i]) RM.setPlay(plays[i]); RM.draw(pt); c.save(); round(MX - 3 * U, MY - 3 * U, MW + 6 * U, MH + 6 * U, 10 * U); c.fillStyle = 'rgba(5,10,20,.85)'; c.fill(); round(MX, MY, MW, MH, 8 * U); c.clip(); c.drawImage(offM, MX, MY); c.restore();
          c.font = font(700, 14 * U); c.textAlign = 'left'; c.textBaseline = 'top'; const lab = 'From above'; const lw = c.measureText(lab).width; c.fillStyle = 'rgba(5,10,20,.8)'; c.fillRect(MX + 8 * U, MY + 8 * U, lw + 14 * U, 22 * U); c.fillStyle = '#fff'; c.fillText(lab, MX + 15 * U, MY + 12 * U); }
      } else if (s.kind === 'still' && stills[i]) {
        // in portrait a still may name the part of the picture to show ("portrait_crop": [x, y, w, h] in its pixels)
        const img = stills[i], z = 1 + 0.06 * (tl / s.seconds), [sx, sy, sw, sh] = portrait && s.portrait_crop ? s.portrait_crop : [0, 0, img.naturalWidth, img.naturalHeight];
        const k = (portrait ? Math.min(CW / sw, CH / sh) : Math.max(CW / sw, CH / sh)) * z, dw = sw * k, dh = sh * k;
        c.save(); c.beginPath(); c.rect(0, CY, CW, CH); c.clip(); c.drawImage(img, sx, sy, sw, sh, (CW - dw) / 2, CY + (CH - dh) / 2, dw, dh); c.restore();
        if (s.image_label) { c.font = font(600, 17 * U); c.textAlign = 'left'; c.textBaseline = 'top'; const tw = c.measureText(s.image_label).width; c.fillStyle = 'rgba(5,10,20,.8)'; c.fillRect(14 * U, CY + CH - 46 * U, tw + 20 * U, 32 * U); c.fillStyle = '#fff'; c.fillText(s.image_label, 24 * U, CY + CH - 39 * U); }
      }
    }
    // the progress bar: one segment per lesson, as long as the lesson, filled as far as it has been seen
    function progress(t, y, h, labels) {
      if (!lessons.length) return; const gap = 6 * U, x0 = portrait ? 36 * U : 0, x1 = portrait ? W - 36 * U : W, free = x1 - x0 - gap * (lessons.length - 1);
      const sum = lessons.reduce((n, s) => n + s.seconds, 0); let x = x0;
      lessons.forEach((s, k) => {
        const w = free * s.seconds / sum, f = clamp((t - s.start) / s.seconds, 0, 1), cur = t >= s.start && t < s.start + s.seconds, hh = cur ? h * 1.6 : h, yy = y - (hh - h) / 2;
        c.fillStyle = 'rgba(255,255,255,.22)'; round(x, yy, w, hh, hh / 2); c.fill();
        if (f > 0) { c.fillStyle = T.accent; round(x, yy, Math.max(hh, w * f), hh, hh / 2); c.fill(); }
        if (labels) text([String(s.lesson)], x + w / 2, y + h + 16 * U, 15 * U, cur ? T.accent : 'rgba(255,255,255,.6)', 700);
        x += w + gap;
      });
    }
    function caption(i, s, tl) {
      if (!s.cues || !buffers[i]) return; const a = tl - (s.lead || 0); if (a < 0 || a > buffers[i].duration + 0.3) return;
      let cue = null; for (const q of s.cues) if (a >= q.t0 - 0.05) cue = q; if (!cue) return;
      const txt = cue.text.charAt(0).toUpperCase() + cue.text.slice(1), px = (portrait ? 34 : 27) * U, f = font(600, px);
      const lines = wrap(txt, W * (portrait ? 0.84 : 0.8), f), lh = px * 1.25, h = lines.length * lh + px * 0.9;
      const y = portrait ? (s.kind === 'play' && s.map !== false ? MY + MH + 22 * U : CY + CH + 70 * U) : H - 34 * U - h;
      c.fillStyle = 'rgba(5,10,20,.8)'; round(W * (portrait ? 0.05 : 0.08), y, W * (portrait ? 0.9 : 0.84), h, 10 * U); c.fill();
      text(lines, W / 2, y + px * 0.45 + lh / 2, px, T.ink, 600);
    }
    function lessonHead(s) { // the lesson's number and title: a chip in landscape, a heading in portrait
      if (portrait) { text([`Lesson ${s.lesson} of ${lessons.length}`], W / 2, H * 0.075, 26 * U, T.accent, 700); text(wrap(s.title, W * 0.86, font(800, 44 * U)), W / 2, H * 0.125, 44 * U, T.ink, 800); return; }
      const label = `${s.lesson} / ${lessons.length}  ·  ${s.title}`; c.font = font(700, 22 * U); const tw = c.measureText(label).width;
      c.fillStyle = 'rgba(5,10,20,.78)'; round(18 * U, 18 * U, tw + 32 * U, 44 * U, 22 * U); c.fill(); text([label], 34 * U, 40 * U, 22 * U, T.ink, 700, 'left');
    }
    const IN = 0.5; // seconds the panel takes to sweep in, at the end of the scene before a lesson
    function panelAt(s, x) {
      c.fillStyle = T.panel || '#122236'; c.fillRect(x, 0, W, H); c.fillStyle = T.accent; c.fillRect(x - 10 * U, 0, 10 * U, H);
      const cx = x + W / 2; text([`Lesson ${s.lesson} of ${lessons.length}`], cx, H * 0.42, (portrait ? 34 : 30) * U, T.accent, 700);
      text(wrap(s.title, W * 0.8, font(800, (portrait ? 58 : 60) * U)), cx, H * 0.42 + 70 * U, (portrait ? 58 : 60) * U, T.ink, 800);
    }
    function wipe(i, s, tl) { // the transition into a lesson: in over the scene before, hold, then out as the lesson starts
      const next = scenes[i + 1];
      if (next && next.lesson && tl > s.seconds - IN) { panelAt(next, W * (1 - ease((tl - (s.seconds - IN)) / IN))); return; }
      const L = s.lead || 0; if (!s.lesson || !L || tl > L) return;
      panelAt(s, -W * ease(clamp((tl / L - 0.55) / 0.45, 0, 1)));
    }
    function overview(s, tl) {
      background(); const fade = clamp(0.35 + tl / 0.6, 0, 1); c.globalAlpha = fade;
      if (portrait) {
        const tl2 = wrap(s.on_screen || film.title, W * 0.86, font(800, 56 * U)); text(tl2, W / 2, H * 0.08, 56 * U, T.ink, 800);
        if (s.sub) text([s.sub], W / 2, H * 0.08 + tl2.length * 70 * U + 10 * U, 28 * U, T.accent, 700);
        const top = H * 0.25, rowH = (H * 0.66) / lessons.length;
        lessons.forEach((L, k) => { const ra = s.reveal_at ? s.reveal_at[k] : 0.8 + k * 0.45, a = 0.3 + 0.7 * clamp((tl - ra) / 0.35, 0, 1), hot = tl >= ra && tl < ra + 1.1; c.globalAlpha = a * fade; const y = top + k * rowH, th = rowH * 0.78, tw = th * 16 / 9;
          text([String(L.lesson)], 52 * U, y + th / 2, 54 * U, T.accent, 800); c.drawImage(thumbs[k], 100 * U, y, tw, th); c.strokeStyle = hot ? T.accent : 'rgba(255,255,255,.35)'; c.lineWidth = (hot ? 5 : 2) * U; c.strokeRect(100 * U, y, tw, th);
          text(wrap(L.title, W - 140 * U - tw, font(700, 30 * U)), 124 * U + tw, y + th / 2 - 10 * U, 30 * U, T.ink, 700, 'left'); });
      } else {
        text([s.on_screen || film.title], W / 2, H * 0.12, 52 * U, T.ink, 800); if (s.sub) text([s.sub], W / 2, H * 0.12 + 52 * U, 24 * U, T.accent, 700);
        const cols = 3, gx = 30 * U, top = H * 0.25, lab = 56 * U, ch = (H - top - 30 * U - 2 * lab - 16 * U) / 2, cw = ch * 16 / 9, left = (W - cols * cw - gx * (cols - 1)) / 2;
        lessons.forEach((L, k) => { const ra = s.reveal_at ? s.reveal_at[k] : 0.8 + k * 0.45, a = 0.3 + 0.7 * clamp((tl - ra) / 0.35, 0, 1), hot = tl >= ra && tl < ra + 1.1; c.globalAlpha = a * fade; const col = k % cols, row = Math.floor(k / cols), x = left + col * (cw + gx), y = top + row * (ch + lab + 16 * U);
          c.drawImage(thumbs[k], x, y, cw, ch); c.strokeStyle = hot ? T.accent : 'rgba(255,255,255,.35)'; c.lineWidth = (hot ? 5 : 2) * U; c.strokeRect(x, y, cw, ch);
          text([String(L.lesson)], x + 18 * U, y + ch + 30 * U, 30 * U, T.accent, 800, 'left'); text([L.title], x + 50 * U, y + ch + 30 * U, 22 * U, T.ink, 700, 'left'); });
      }
      c.globalAlpha = 1;
    }
    function frame(t) {
      t = clamp(t, 0, total - 0.001); const i = Math.max(0, scenes.findIndex((s) => t >= s.start && t < s.start + s.seconds)), s = scenes[i], tl = t - s.start;
      c.fillStyle = T.bg; c.fillRect(0, 0, W, H);
      if (s.kind === 'overview') overview(s, tl);
      else if (s.kind === 'play' || s.kind === 'still') { if (portrait) background(); court(i, s, tl); if (s.lesson) lessonHead(s); caption(i, s, tl); }
      else { // title, card, end
        background(); const fade = clamp(Math.min(tl / 0.4, (s.seconds - tl) / 0.4), 0, 1); c.globalAlpha = fade;
        const big = (portrait ? 64 : 76) * U, lines = wrap(s.on_screen || '', W * 0.84, font(800, big)); text(lines, W / 2, H * 0.42 - (lines.length - 1) * big * 0.6, big, T.ink, 800);
        if (s.sub) text(wrap(s.sub, W * 0.84, font(600, 26 * U)), W / 2, H * 0.42 + lines.length * big * 0.7 + 30 * U, 26 * U, T.accent, 600);
        c.globalAlpha = 1;
      }
      if (s.kind !== 'overview') { if (portrait) progress(t, H * 0.19, 8 * U, true); else progress(t, H - 14 * U, 7 * U, false); }
      wipe(i, s, tl);
      if (film.label) { c.font = font(600, 16 * U); c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(film.label, W - 20 * U, portrait ? 20 * U : 26 * U); }
      return i;
    }
    // playback, as in edition 3
    let playing = false, startAt = 0, offset = 0, srcs = [];
    const now = () => playing ? ac.currentTime - startAt : offset;
    function schedule(from) {
      srcs.forEach((x) => { try { x.stop(); } catch (e) { /* already stopped */ } }); srcs = [];
      scenes.forEach((s, i) => { const b = buffers[i]; if (!b) return; const at = s.start + (s.lead || 0); if (at + b.duration < from) return;
        const src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.connect(dest);
        const when = Math.max(0, at - from), skip = Math.max(0, from - at); src.start(ac.currentTime + when, skip); srcs.push(src); });
    }
    function loop() { if (!playing) return; const t = now(); if (t >= total) { stop(); frame(total - 0.01); if (onEnd) onEnd(); return; } frame(t); show(t); requestAnimationFrame(loop); }
    async function play() { await ac.resume(); if (offset >= total - 0.05) offset = 0; startAt = ac.currentTime - offset; playing = true; schedule(offset); btn.textContent = 'Pause'; loop(); }
    function stop() { offset = Math.min(total, now()); playing = false; srcs.forEach((x) => { try { x.stop(); } catch (e) { /* done */ } }); srcs = []; btn.textContent = 'Play'; }
    function seek(t) { const was = playing; if (was) stop(); offset = clamp(t, 0, total - 0.01); frame(offset); show(offset); if (was) play(); }
    const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
    function show(t) { time.textContent = `${mmss(t)} / ${mmss(total)}`; if (!dragging) slider.value = String(t.toFixed(1)); const k = lessons.filter((x) => x.start <= t + 0.01).length; jump.value = k ? String(lessons[k - 1].start) : '0'; }
    const cur = () => (playing ? now() : offset);
    function lessonStep(d) { // to the start of the next lesson, or of this one (or the one before, if just started)
      const t = cur(), starts = [0, ...lessons.map((x) => x.start)];
      if (d > 0) { const n = starts.find((x) => x > t + 0.05); seek(n == null ? total - 0.01 : n); }
      else { const before = starts.filter((x) => x < t - 1.5); seek(before.length ? before[before.length - 1] : 0); }
    }
    let onEnd = null;
    const btn = el('button', { type: 'button', class: 'primary', onclick: () => (playing ? stop() : play()) }, 'Play');
    const time = el('span', { class: 'time' }, '0:00');
    let dragging = false;
    const slider = el('input', { type: 'range', min: '0', max: String(total.toFixed(1)), step: '0.1', value: '0', 'aria-label': 'Position in the film', oninput: (e) => { dragging = true; offset = Number(e.target.value); if (playing) seek(offset); else { frame(offset); time.textContent = `${mmss(offset)} / ${mmss(total)}`; } }, onchange: (e) => { dragging = false; seek(Number(e.target.value)); } });
    const ctl = (label, aria, fn) => el('button', { type: 'button', 'aria-label': aria, title: aria, onclick: fn }, label);
    const prevL = ctl('⏮', 'Previous lesson (Shift and the left arrow)', () => lessonStep(-1)), back5 = ctl('−5 s', 'Back 5 seconds (left arrow)', () => seek(cur() - 5));
    const fwd5 = ctl('+5 s', 'Forward 5 seconds (right arrow)', () => seek(cur() + 5)), nextL = ctl('⏭', 'Next lesson (Shift and the right arrow)', () => lessonStep(1));
    canvas.tabIndex = 0; canvas.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? stop() : play(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.shiftKey ? lessonStep(-1) : seek(cur() - 5); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); e.shiftKey ? lessonStep(1) : seek(cur() + 5); }
      else if (e.key === 'Home') { e.preventDefault(); seek(0); }
    });
    const status = el('p', { class: 'status', role: 'status' });
    const jump = el('select', { 'aria-label': 'Go to a lesson', onchange: (e) => seek(Number(e.target.value)) }, el('option', { value: '0' }, 'Start'), ...lessons.map((s) => el('option', { value: String(s.start) }, `Lesson ${s.lesson}: ${s.title}`)));
    const rec = el('button', { type: 'button', onclick: async () => {
      const type = ['video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4'].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported(x)); if (!type) { status.textContent = 'This browser cannot record video.'; return; }
      const stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const r = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 6e6 }), parts = []; r.ondataavailable = (e) => e.data.size && parts.push(e.data);
      r.onstop = () => { Padel.download(new Blob(parts, { type: type.split(';')[0] }), `${film.id}-${film.version}-${fmtName}.${type.includes('mp4') ? 'mp4' : 'webm'}`); status.textContent = 'Recorded in your browser, with its sound.'; };
      stop(); offset = 0; status.textContent = 'Recording the film once through. Keep this tab open.'; r.start(); onEnd = () => { onEnd = null; setTimeout(() => r.stop(), 400); }; play();
    } }, 'Record the film');
    const controls = el('div', { class: 'controls' }, prevL, back5, btn, fwd5, nextL, el('span', { class: 'grow' }, slider), time, jump, rec); stage.after(controls, status); show(0);
    frame(0);
    return { film, total, frame, seek, format: fmtName, destroy: () => { stop(); ac.close(); stage.remove(); controls.remove(); status.remove(); } };
  }
  window.Padel.film6 = { mount };
  // a page with #film6: a switcher between the landscape and portrait cuts
  const host = document.getElementById('film6');
  if (host) {
    let cur = null; const box = el('div');
    const pick = async (f) => { if (cur) cur.destroy(); [...sw.querySelectorAll('button')].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f))); cur = await mount(box, host.dataset.src, { format: f }); window.PadelFilm = cur; cur.frame(4); };
    const sw = el('div', { class: 'row', role: 'group', 'aria-label': 'Format' }, el('button', { type: 'button', 'data-f': 'landscape', onclick: () => pick('landscape') }, 'Landscape 16:9'), el('button', { type: 'button', 'data-f': 'portrait', onclick: () => pick('portrait') }, 'Portrait 9:16'));
    host.append(sw, box); pick(new URLSearchParams(location.search).get('format') === 'portrait' ? 'portrait' : 'landscape').catch((e) => { host.textContent = 'The film could not be loaded: ' + e.message; });
  }
})();
