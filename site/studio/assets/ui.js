/* Padel Studio: the controls under a stage (play, pause, step, speed, scrubber, view, trails, exports).
   Padel.mount(stageElement, { play, view, loop, exports, onTick }) builds a canvas and its controls and returns
   { ctrl, renderer, canvas, setPlay, setStatus }. */
(function () {
  'use strict';
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v); } for (const c of kids) e.append(c); return e; };
  let uid = 0;
  function mount(stage, opts = {}) {
    const n = ++uid;
    const canvas = el('canvas', { width: 960, height: 540, role: 'img', 'aria-label': 'Animated padel court' });
    stage.append(canvas);
    // a Play/Pause on the drawing itself, so it can be stopped without scrolling to the controls (WCAG 2.2.2)
    const onStage = el('button', { type: 'button', class: 'stage-toggle', 'aria-label': 'Play the animation' }, '▶ Play');
    stage.append(onStage); stage.classList.add('has-toggle');
    const renderer = new Padel.Renderer(canvas, { view: opts.view || 'behind', theme: opts.theme });
    // in the top view the court fills the frame, so the Play/Pause sits in a strip above it, not over a player (design.b)
    stage.classList.toggle('view-top', renderer.view === 'top');
    stage.style.background = renderer.th.bg[0]; // the strip above the court takes the theme's own ground, not a dark band
    // a site that places Play elsewhere with its own CSS (not position:absolute) gets no empty strip above the court (design.b)
    const placed = () => stage.classList.toggle('toggle-moved', getComputedStyle(onStage).position !== 'absolute');
    requestAnimationFrame(placed); addEventListener('resize', placed);
    const playBtn = el('button', { type: 'button', class: 'primary', 'aria-label': 'Play' }, 'Play');
    const prev = el('button', { type: 'button', 'aria-label': 'Step back to the previous moment' }, '◀ Step');
    const next = el('button', { type: 'button', 'aria-label': 'Step on to the next moment' }, 'Step ▶');
    const scrub = el('input', { type: 'range', min: '0', max: '1000', value: '0', step: '1', id: `scrub${n}`, 'aria-label': 'Time in the play' });
    const time = el('span', { class: 'time', 'aria-hidden': 'true' }, '0.0 s');
    const speed = el('select', { id: `speed${n}` }); for (const s of [0.25, 0.5, 1, 1.5, 2]) speed.append(el('option', { value: String(s), ...(s === 1 ? { selected: '' } : {}) }, `${s}×`));
    const view = el('select', { id: `view${n}` }); for (const [v, l] of [['behind', 'Behind view'], ['top', 'Top view']]) view.append(el('option', { value: v, ...(v === renderer.view ? { selected: '' } : {}) }, l));
    const trails = el('input', { type: 'checkbox', id: `trails${n}`, checked: '' });
    const caption = el('p', { class: 'caption', 'aria-live': 'polite' });
    const status = el('p', { class: 'status', role: 'status' });
    const controls = el('div', { class: 'controls' },
      playBtn, prev, next,
      el('div', { class: 'grow' }, scrub, time),
      el('label', { for: `speed${n}` }, 'Speed '), speed,
      el('label', { for: `view${n}` }, el('span', { class: 'sr' }, 'View'), ''), view,
      el('label', {}, trails, ' Trails'));
    const exportsRow = el('div', { class: 'controls' });
    stage.after(controls); controls.after(caption); caption.after(exportsRow); exportsRow.after(status);
    let lastCaption = '';
    const ctrl = new Padel.Controller(renderer, (t, st) => {
      const d = ctrl.duration; if (document.activeElement !== scrub || ctrl.playing) scrub.value = String(Math.round((t / d) * 1000));
      time.textContent = `${t.toFixed(1)} / ${d.toFixed(1)} s`;
      playBtn.textContent = ctrl.playing ? 'Pause' : 'Play'; playBtn.setAttribute('aria-label', ctrl.playing ? 'Pause' : 'Play');
      onStage.textContent = ctrl.playing ? '❚❚ Pause' : '▶ Play'; onStage.setAttribute('aria-label', ctrl.playing ? 'Pause the animation' : 'Play the animation');
      if (st && st.caption !== lastCaption) { lastCaption = st.caption; caption.textContent = st.caption; }
      if (opts.onTick) opts.onTick(t, st);
    });
    ctrl.loop = !!opts.loop;
    playBtn.addEventListener('click', () => ctrl.toggle());
    onStage.addEventListener('click', () => ctrl.toggle());
    prev.addEventListener('click', () => ctrl.prev()); next.addEventListener('click', () => ctrl.next());
    scrub.addEventListener('input', () => { ctrl.pause(); ctrl.seek((Number(scrub.value) / 1000) * ctrl.duration); });
    speed.addEventListener('change', () => { ctrl.speed = Number(speed.value); });
    view.addEventListener('change', () => { renderer.view = view.value; stage.classList.toggle('view-top', view.value === 'top'); ctrl.render(); if (opts.onView) opts.onView(view.value); });
    trails.addEventListener('change', () => { renderer.trails = trails.checked; ctrl.render(); });
    canvas.addEventListener('keydown', (e) => { if (opts.keys === false) return; if (e.key === ' ') { e.preventDefault(); ctrl.toggle(); } });
    const setStatus = (s) => { status.textContent = s; };
    if (opts.exports !== false) {
      exportsRow.append(
        el('button', { type: 'button', onclick: () => { Padel.exportPNG(canvas, renderer.play.title); setStatus('Image saved: the frame you see now, as a PNG.'); } }, 'Save image'),
        el('button', { type: 'button', onclick: async (e) => {
          const b = e.currentTarget; b.disabled = true; setStatus('Recording the play once through at normal speed. Keep this tab open.');
          try { const f = await Padel.recordVideo(ctrl, renderer.play.title); setStatus(`Video saved as ${f}. It was made in your browser.`); } catch (err) { setStatus(err.message); }
          b.disabled = false;
        } }, 'Save video'),
        el('button', { type: 'button', onclick: () => { Padel.exportJSON(renderer.play); setStatus('The play saved as a .padel.json file, in the padel-play/1 notation.'); } }, 'Save as file'),
        el('button', { type: 'button', onclick: async () => {
          const url = await Padel.shareURL(Padel.round(renderer.play));
          try { await navigator.clipboard.writeText(url); setStatus('Link copied. The whole play is inside the link: nothing is stored on a server.'); }
          catch (e) { setStatus('Copy this link: ' + url); }
        } }, 'Copy link'),
        ...(opts.extra || []));
      if (!Padel.videoType()) exportsRow.children[1].disabled = true;
    }
    canvas.tabIndex = 0;
    const setPlay = (p) => { ctrl.setPlay(p); canvas.setAttribute('aria-label', `Animated padel court: ${p.title || 'a play'}. ${p.summary || ''} Press space to play or pause.`); };
    if (opts.play) setPlay(opts.play);
    return { ctrl, renderer, canvas, setPlay, setStatus, el, controls };
  }
  window.Padel.mount = mount; window.Padel.el = el;
})();
