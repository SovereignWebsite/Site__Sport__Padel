/* The Padel Studio film player, edition 3 (film3.js): film2.js plus a scene of kind "still", a picture ("image") drawn to fill
   the frame with a slow push-in, and its own small label ("image_label", e.g. an AI-made clip). film2.js stays as it is.
   (From here, edition 2:) The Padel Studio film player, edition 2 (film2.js): film.js plus, for long chapters, a play that loops for the length
   of its talk ("loop": true, with "views" alternating each time round), captions that show the sentence being spoken
   rather than the whole paragraph, and audio paths that may be absolute (a talk shared with the tactics library).
   film.js stays as it is, so films made with it keep their digests.
   (From here, edition 1:) The Padel Studio film player, edition 1 (film.js). Frozen once a version is approved: a change makes film2.js.
   A film is data, in the shape of the Sovereign Web Studio's scenes.json: format, label, voice, and scenes, each
   with seconds, narration, on_screen text and one audio file. A scene of kind "play" is drawn by the studio's
   renderer (a library play, a time range, a look, a view); "title", "card" and "end" are drawn as text. The voice
   plays through WebAudio, so "Record" captures picture and sound together (MediaRecorder). No network calls but the
   film's own files. Made by b.padel.studio. */
(function () {
  'use strict';
  const el = Padel.el;
  async function mount(root, url) {
    const base = new URL('.', new URL(url, location.href)).href;
    const film = await (await fetch(url)).json();
    const W = film.format.w, H = film.format.h;
    const canvas = el('canvas', { width: W, height: H, role: 'img', 'aria-label': `${film.title}, a film` });
    const stage = el('div', { class: 'stage' }, canvas); root.append(stage);
    const c = canvas.getContext('2d');
    const off = document.createElement('canvas'); off.width = W; off.height = H; // the court, drawn by the renderer
    const R = new Padel.Renderer(off, { overlay: false });
    // timeline: each scene starts after the last; its length is its own seconds
    let t0 = 0; const scenes = film.scenes.map((s) => { const o = { ...s, start: t0 }; t0 += s.seconds; return o; });
    const total = t0;
    const ac = new (window.AudioContext || window.webkitAudioContext)(); const dest = ac.createMediaStreamDestination();
    const buffers = await Promise.all(scenes.map(async (s) => s.audio ? ac.decodeAudioData(await (await fetch(new URL(s.audio, base).href)).arrayBuffer()) : null));
    const plays = scenes.map((s) => s.kind === 'play' ? Padel.LIBRARY.find((p) => p.id === s.play) : null);
    const stills = await Promise.all(scenes.map(async (s) => { if (s.kind !== 'still' || !s.image) return null; const img = new Image(); img.src = new URL(s.image, base).href; await img.decode(); return img; }));
    const T = film.theme_colours || { bg: '#0b1420', ink: '#f4f1e8', dim: '#b9c3cc', accent: '#d7ff1f' };
    const wrap = (txt, max, font) => { c.font = font; const words = String(txt).split(' '); const out = []; let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
    function text(lines, y, size, colour, weight) { c.fillStyle = colour; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${weight || 700} ${size}px system-ui,sans-serif`; lines.forEach((l, i) => c.fillText(l, W / 2, y + i * size * 1.25)); }
    function frame(t) {
      const i = Math.max(0, scenes.findIndex((s) => t >= s.start && t < s.start + s.seconds)), s = scenes[i < 0 ? scenes.length - 1 : i], tl = t - s.start;
      const fade = Math.min(1, tl / 0.4, (s.seconds - tl) / 0.4);
      c.fillStyle = T.bg; c.fillRect(0, 0, W, H);
      if (s.kind === 'play' && plays[i]) {
        R.theme = s.themes ? s.themes[Math.min(s.themes.length - 1, Math.floor(tl / (s.seconds / s.themes.length)))] : (s.theme || 'studio'); R.view = s.view || 'behind'; if (R.play !== plays[i]) R.setPlay(plays[i]);
        const d = Padel.duration(plays[i]), lapLen = d + 1.2, raw = (s.from || 0) + tl * (s.speed || 1);
        const lap = s.loop ? Math.floor(raw / lapLen) : 0, pt = s.loop ? Math.min(raw - lap * lapLen, d) : Math.min(raw, d);
        if (s.views) R.view = s.views[lap % s.views.length];
        R.draw(pt); c.drawImage(off, 0, 0);
      } else if (s.kind === 'still' && stills[i]) {
        const img = stills[i], z = 1 + 0.08 * (tl / s.seconds), k = Math.max(W / img.naturalWidth, H / img.naturalHeight) * z;
        const dw = img.naturalWidth * k, dh = img.naturalHeight * k; c.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        if (s.image_label) { c.font = `600 ${H * 0.024}px system-ui,sans-serif`; c.textAlign = 'left'; c.textBaseline = 'top'; const tw = c.measureText(s.image_label).width; c.fillStyle = 'rgba(5,10,20,.78)'; c.fillRect(H * 0.02, H * 0.19, tw + H * 0.03, H * 0.045); c.fillStyle = '#fff'; c.fillText(s.image_label, H * 0.035, H * 0.2); }
      } else {
        const g = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7); g.addColorStop(0, '#173452'); g.addColorStop(1, T.bg); c.fillStyle = g; c.fillRect(0, 0, W, H);
      }
      c.globalAlpha = Math.max(0, fade);
      if (s.kind === 'title' || s.kind === 'end' || s.kind === 'card') {
        const big = s.kind === 'card' ? H * 0.07 : H * 0.11;
        const lines = wrap(s.on_screen || '', W * 0.8, `800 ${big}px system-ui,sans-serif`);
        text(lines, H * 0.42 - (lines.length - 1) * big * 0.6, big, T.ink, 800);
        if (s.sub) text(wrap(s.sub, W * 0.8, `500 ${H * 0.04}px system-ui,sans-serif`), H * 0.42 + lines.length * big * 0.7 + H * 0.04, H * 0.04, T.accent, 600);
        if (s.items) s.items.forEach((it, k) => { const a = Math.min(1, Math.max(0, (tl - 0.5 - k * 0.45) / 0.4)); c.globalAlpha = a * Math.max(0, fade); text([it], H * 0.58 + k * H * 0.075, H * 0.045, T.accent, 700); });
        c.globalAlpha = Math.max(0, fade);
      } else if (s.on_screen) {
        c.fillStyle = 'rgba(5,10,20,.72)'; c.fillRect(0, H * 0.06, W, H * 0.11);
        text([s.on_screen], H * 0.115, H * 0.05, T.ink, 800);
      }
      // captions: the narration, in frame, as it is spoken
      if (s.narration && tl > (s.lead || 0)) {
        // the sentence being spoken: sentences share the voice's length in proportion to their letters
        const sent = s.narration.match(/[^.!?]+[.!?]?/g).map((x) => x.trim()).filter(Boolean), tot = sent.join('').length;
        const spoken = buffers[i] ? Math.min(1, (tl - (s.lead || 0)) / buffers[i].duration) : 1; let acc = 0, now = sent[sent.length - 1];
        for (const x of sent) { acc += x.length; if (acc / tot >= spoken) { now = x; break; } }
        const lines = wrap(sent.length > 1 ? now : s.narration, W * 0.84, `500 ${H * 0.036}px system-ui,sans-serif`), h = lines.length * H * 0.045 + H * 0.03;
        c.fillStyle = 'rgba(5,10,20,.78)'; c.fillRect(W * 0.06, H * 0.95 - h, W * 0.88, h);
        text(lines, H * 0.95 - h + H * 0.035, H * 0.036, T.ink, 500);
      }
      c.globalAlpha = 1;
      if (film.label) { c.font = `600 ${H * 0.024}px system-ui,sans-serif`; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = 'rgba(255,255,255,.82)'; c.fillText(film.label, W - H * 0.03, H * 0.025); }
      return i;
    }
    // playback
    let playing = false, startAt = 0, offset = 0, srcs = [];
    const now = () => playing ? ac.currentTime - startAt : offset;
    function schedule(from) {
      srcs.forEach((x) => { try { x.stop(); } catch (e) { /* already stopped */ } }); srcs = [];
      scenes.forEach((s, i) => { const b = buffers[i]; if (!b) return; const at = s.start + (s.lead || 0); if (at + b.duration < from) return;
        const src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.connect(dest);
        const when = Math.max(0, at - from), skip = Math.max(0, from - at); src.start(ac.currentTime + when, skip); srcs.push(src); });
    }
    function loop() { if (!playing) return; const t = now(); if (t >= total) { stop(); frame(total - 0.01); if (onEnd) onEnd(); return; } frame(t); time.textContent = `${t.toFixed(1)} / ${total.toFixed(1)} s`; requestAnimationFrame(loop); }
    async function play() { await ac.resume(); if (offset >= total - 0.05) offset = 0; startAt = ac.currentTime - offset; playing = true; schedule(offset); btn.textContent = 'Pause'; loop(); }
    function stop() { offset = Math.min(total, now()); playing = false; srcs.forEach((x) => { try { x.stop(); } catch (e) { /* done */ } }); srcs = []; btn.textContent = 'Play'; }
    let onEnd = null;
    const btn = el('button', { type: 'button', class: 'primary', onclick: () => (playing ? stop() : play()) }, 'Play');
    const time = el('span', { class: 'time' }, `0.0 / ${total.toFixed(1)} s`);
    const status = el('p', { class: 'status', role: 'status' });
    const rec = el('button', { type: 'button', onclick: async () => {
      const type = ['video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4'].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported(x)); if (!type) { status.textContent = 'This browser cannot record video.'; return; }
      const stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const r = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 5e6 }), parts = []; r.ondataavailable = (e) => e.data.size && parts.push(e.data);
      r.onstop = () => { Padel.download(new Blob(parts, { type: type.split(';')[0] }), `${film.id}-${film.version}.${type.includes('mp4') ? 'mp4' : 'webm'}`); status.textContent = 'Recorded in your browser, with its sound.'; };
      stop(); offset = 0; status.textContent = 'Recording the film once through. Keep this tab open.'; r.start(); onEnd = () => { onEnd = null; setTimeout(() => r.stop(), 400); }; play();
    } }, 'Record the film');
    stage.after(el('div', { class: 'controls' }, btn, time, rec), status);
    frame(0);
    return { film, total, frame };
  }
  window.Padel.film = { mount };
})();
