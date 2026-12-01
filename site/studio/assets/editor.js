/* The play editor. The play being edited is kept in the page's own link (#p=), and nowhere else. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const ui = Padel.mount($('stage'), { view: 'top', keys: false, onTick: () => syncSelectionToTime(), extra: [] });
  const { ctrl, renderer, canvas, setStatus } = ui;
  let play = null, sel = 0, drag = null;
  const viewerLink = Padel.el('button', { type: 'button', onclick: async () => { location.href = await Padel.shareURL(Padel.round(play)); } }, 'Open in the viewer');
  ui.controls.nextElementSibling.nextElementSibling.append(viewerLink);

  // ---------- load ----------
  const startSel = $('start');
  startSel.append(Padel.el('option', { value: '' }, 'Choose...'), Padel.el('option', { value: 'blank' }, 'A blank court'));
  for (const p of Padel.LIBRARY) startSel.append(Padel.el('option', { value: p.id }, p.title));
  function fromLibrary(p) {
    const c = JSON.parse(JSON.stringify(p)); delete c.id; delete c.explanation; delete c.level;
    c.source = `Based on the Padel Studio library play "${p.title}" (general coaching knowledge), changed by a coach.`; c.notes = c.notes || '';
    return c;
  }
  function load(p, msg) {
    play = p; sel = 0; renderer.selected = null;
    $('ptitle').value = play.title || ''; $('psum').value = play.summary || ''; $('pnotes').value = play.notes || '';
    const who = $('who'), by = $('bby'); who.textContent = ''; by.textContent = '';
    by.append(Padel.el('option', { value: '' }, 'Nobody'));
    for (const pl of play.players) { who.append(Padel.el('option', { value: pl.id }, `Player ${pl.label || pl.id}`)); by.append(Padel.el('option', { value: pl.id }, pl.label || pl.id)); }
    who.append(Padel.el('option', { value: 'ball' }, 'The ball'));
    ui.setPlay(play); select(0); renderChecks(); if (msg) setStatus(msg);
  }
  async function boot() {
    let got = null;
    try { got = await Padel.fromLocation(Padel.LIBRARY); } catch (e) { setStatus(e.message); }
    if (got && got.from === 'library') load(fromLibrary(got.play), `Started from the library play "${got.play.title}". Your changes are yours.`);
    else if (got) load(got.play, 'Opened the play from the link.');
    else load(Padel.blank(), 'A blank court. Drag a player or the ball to begin.');
    save(true);
  }

  // ---------- keep the link up to date ----------
  let timer = null;
  function save(now) {
    clearTimeout(timer);
    const go = async () => { const enc = await Padel.encode(Padel.round(play)); history.replaceState(null, '', location.pathname + '#p=' + enc); };
    if (now) go(); else timer = setTimeout(go, 350);
  }
  function changed(keepTime) {
    const t = keepTime ? ctrl.t : play.keys[sel].t;
    renderer.setPlay(play); ctrl.seek(t); renderKeys(); renderChecks(); save();
    const errs = Padel.validate(play); if (errs.length) setStatus('Check: ' + errs.slice(0, 2).join('; '));
  }

  // ---------- rules of thumb (checks.js) ----------
  function renderChecks() {
    const ul = $('checks'); if (!ul || !Padel.checks) return; ul.textContent = '';
    const found = Padel.checks.check(play);
    if (!found.length) { ul.append(Padel.el('li', { class: 'muted' }, 'Nothing to flag at the moments where the ball is hit.')); return; }
    for (const c of found) ul.append(Padel.el('li', {}, Padel.el('button', { type: 'button', class: 'steplink', onclick: () => select(c.i) }, `${c.t.toFixed(1)} s`), ' ', c.text));
  }
  // ---------- moments (keys) ----------
  function renderKeys() {
    const ul = $('keys'); ul.textContent = '';
    play.keys.forEach((k, i) => {
      const b = Padel.el('button', { type: 'button', 'aria-pressed': String(i === sel), onclick: () => select(i) }, `${k.t.toFixed(1)} s${k.ball && k.ball.ev ? ' ' + (k.ball.ev === 'hit' ? (k.ball.shot || 'hit') : k.ball.ev) : ''}`);
      ul.append(Padel.el('li', {}, b));
    });
    $('del').disabled = play.keys.length < 2;
  }
  function select(i) {
    sel = Math.max(0, Math.min(play.keys.length - 1, i)); const k = play.keys[sel];
    ctrl.pause(); ctrl.seek(k.t); fillFields(); renderKeys();
  }
  function fillFields() {
    const k = play.keys[sel], st = Padel.sample(play, k.t), b = k.ball || {};
    $('kt').value = k.t; $('kcap').value = k.caption || '';
    $('bev').value = b.ev || ''; $('bby').value = b.by || ''; $('bshot').value = b.shot || '';
    $('bz').value = k.ball ? b.z : (st.ball ? st.ball.z : 0); $('bzv').textContent = `${Number($('bz').value).toFixed(1)} m`;
    $('barc').value = b.arc || 0; $('barcv').textContent = `${Number($('barc').value).toFixed(1)} m`;
  }
  function syncSelectionToTime() { /* the selection follows the scrubber when it lands on a moment */
    if (!play || ctrl.playing) return; const i = play.keys.findIndex((k) => Math.abs(k.t - ctrl.t) < 0.001);
    if (i >= 0 && i !== sel) { sel = i; fillFields(); renderKeys(); }
  }
  function keyAtTime() { // the moment at the scrubber's time, made if there is none
    const t = Math.round(ctrl.t * 10) / 10; let i = play.keys.findIndex((k) => Math.abs(k.t - t) < 0.05);
    if (i < 0) { play.keys.push({ t, p: {} }); play.keys.sort((a, b) => a.t - b.t); i = play.keys.findIndex((k) => k.t === t); }
    sel = i; return play.keys[i];
  }
  function ballOf(k) { if (!k.ball) { const s = Padel.sample(play, k.t).ball || { x: 5, y: 15, z: 1 }; k.ball = { x: s.x, y: s.y, z: s.z }; } return k.ball; }
  $('add').addEventListener('click', () => {
    const k = play.keys[sel], next = play.keys[sel + 1];
    const t = next ? Math.round(((k.t + next.t) / 2) * 10) / 10 : Math.round((k.t + 1) * 10) / 10;
    if (next && t <= k.t) { setStatus('There is no room between these two moments. Change their times first.'); return; }
    const st = Padel.sample(play, t), nk = { t, p: {} };
    for (const [id, p] of Object.entries(st.players)) nk.p[id] = [p.x, p.y];
    if (!next && st.ball) nk.ball = { x: st.ball.x, y: st.ball.y, z: st.ball.z, arc: 0.5 };
    play.keys.splice(sel + 1, 0, nk); sel += 1; changed(); fillFields();
    setStatus(`Added a moment at ${t.toFixed(1)} s. Drag the players and the ball to where they are then.`);
  });
  $('del').addEventListener('click', () => { if (play.keys.length < 2) return; play.keys.splice(sel, 1); sel = Math.max(0, sel - 1); changed(); fillFields(); setStatus('Moment deleted.'); });
  $('kt').addEventListener('change', () => {
    const k = play.keys[sel]; const v = Math.max(0, Math.round(Number($('kt').value) * 100) / 100); if (!isFinite(v)) return;
    k.t = v; play.keys.sort((a, b) => a.t - b.t); sel = play.keys.indexOf(k); changed(); fillFields();
  });
  $('kcap').addEventListener('input', () => { const k = play.keys[sel]; const v = $('kcap').value.trim(); if (v) k.caption = v; else delete k.caption; changed(); });
  $('bev').addEventListener('change', () => { const b = ballOf(play.keys[sel]); if ($('bev').value) b.ev = $('bev').value; else delete b.ev; if ($('bev').value === 'bounce') b.z = 0; changed(); fillFields(); });
  $('bby').addEventListener('change', () => { const b = ballOf(play.keys[sel]); if ($('bby').value) b.by = $('bby').value; else delete b.by; changed(); });
  $('bshot').addEventListener('input', () => { const b = ballOf(play.keys[sel]); const v = $('bshot').value.trim(); if (v) b.shot = v; else delete b.shot; changed(); });
  $('bz').addEventListener('input', () => { ballOf(play.keys[sel]).z = Number($('bz').value); $('bzv').textContent = `${Number($('bz').value).toFixed(1)} m`; changed(); });
  $('barc').addEventListener('input', () => { const b = ballOf(play.keys[sel]); b.arc = Number($('barc').value); $('barcv').textContent = `${b.arc.toFixed(1)} m`; changed(); });
  $('ptitle').addEventListener('input', () => { play.title = $('ptitle').value; renderer.draw(ctrl.t); save(); });
  $('psum').addEventListener('input', () => { play.summary = $('psum').value; save(); });
  $('pnotes').addEventListener('input', () => { play.notes = $('pnotes').value; save(); });
  startSel.addEventListener('change', () => {
    const v = startSel.value; if (!v) return;
    if (confirm('Replace the play you are editing? Copy its link first if you want to keep it.')) {
      history.replaceState(null, '', location.pathname);
      if (v === 'blank') load(Padel.blank(), 'A blank court.'); else { const p = Padel.LIBRARY.find((x) => x.id === v); load(fromLibrary(p), `Started from "${p.title}".`); }
      save(true);
    }
    startSel.value = '';
  });
  $('open').addEventListener('change', async () => {
    const f = $('open').files[0]; if (!f) return;
    try { const p = JSON.parse(await f.text()); const e = Padel.validate(p); if (e.length) throw new Error(e.slice(0, 3).join('; ')); load(p, `Opened ${f.name}.`); save(true); }
    catch (e) { setStatus(`That file is not a play in the padel-play/1 notation: ${e.message}`); }
    $('open').value = '';
  });

  // ---------- dragging on the court (top view) ----------
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)]; };
  canvas.addEventListener('pointerdown', (e) => {
    if (renderer.view !== 'top') { setStatus('Switch to the top view to drag the players and the ball.'); return; }
    ctrl.pause(); const [X, Y] = at(e); const who = renderer.hit(X, Y, ctrl.t); if (!who) return;
    drag = who; renderer.selected = who; $('who').value = who; canvas.setPointerCapture(e.pointerId); keyAtTime(); fillFields(); renderKeys(); ctrl.render();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) { if (renderer.view === 'top') { const [X, Y] = at(e); canvas.style.cursor = renderer.hit(X, Y, ctrl.t) ? 'grab' : 'default'; } return; }
    const [X, Y] = at(e); const v = renderer.proj(); let [x, y] = v.inv(X, Y);
    x = Math.max(-1, Math.min(11, x)); y = Math.max(-1, Math.min(21, y)); move(drag, x, y, true);
  });
  const end = () => { if (drag) { drag = null; changed(); } };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  function move(who, x, y, live) {
    const k = play.keys[sel];
    if (who === 'ball') { const b = ballOf(k); if (live) { const v = renderer.proj(); const st = Padel.sample(play, k.t); const zoff = v.name === 'top' ? (st.ball ? st.ball.z : 0) * 0.32 : 0; x += zoff; } b.x = r2(x); b.y = r2(y); }
    else { k.p = k.p || {}; k.p[who] = [r2(x), r2(y)]; }
    renderer.setPlay(play); ctrl.seek(k.t);
  }
  const r2 = (v) => Math.round(v * 100) / 100;
  $('who').addEventListener('change', () => { renderer.selected = $('who').value; ctrl.render(); });
  canvas.addEventListener('keydown', (e) => {
    const dirs = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1 }; if (!dirs[e.key]) { if (e.key === ' ') { e.preventDefault(); ctrl.toggle(); } return; }
    e.preventDefault(); const who = $('who').value; renderer.selected = who; keyAtTime();
    const st = Padel.sample(play, play.keys[sel].t); const cur = who === 'ball' ? st.ball : st.players[who]; if (!cur) return;
    const d = e.shiftKey ? 0.5 : 0.1; let x = cur.x, y = cur.y;
    if (renderer.view === 'top') { if (e.key === 'ArrowLeft') y += d; if (e.key === 'ArrowRight') y -= d; if (e.key === 'ArrowUp') x -= d; if (e.key === 'ArrowDown') x += d; }
    else { if (e.key === 'ArrowLeft') x -= d; if (e.key === 'ArrowRight') x += d; if (e.key === 'ArrowUp') y -= d; if (e.key === 'ArrowDown') y += d; }
    move(who, x, y, false); changed(); fillFields();
    setStatus(`${who === 'ball' ? 'The ball' : 'Player ' + who} at ${x.toFixed(1)} m across, ${y.toFixed(1)} m from the far glass.`);
  });
  boot();
})();
