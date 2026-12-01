/* The session sheet: a few plays as still frames at their key moments, with the coach's notes, made to print.
   Plays come from the library (ticked boxes) or from play links pasted in. The sheet's choices are kept in the
   page's own link (#s=), so a coach can bookmark or share a sheet. Nothing is sent anywhere. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id), el = Padel.el;
  const state = { title: 'Session plan', notes: '', ids: ['lob-to-take-net', 'bandeja-and-recovery'], links: [], view: 'top', theme: 'print' };
  const pick = $('pick');
  for (const p of Padel.LIBRARY) {
    const id = `c-${p.id}`;
    pick.append(el('li', {}, el('input', { type: 'checkbox', id, value: p.id }), ' ', el('label', { for: id }, p.title)));
  }
  // the stills: the moments where the ball is hit, or every moment if none is
  function stills(play, max) {
    const hits = play.keys.filter((k) => k.ball && k.ball.ev === 'hit').map((k) => k.t);
    const ts = (hits.length ? hits : play.keys.map((k) => k.t)).slice(0, max);
    return ts.map((t) => { const s = Padel.sample(play, t); return { t, caption: s.caption, shot: (play.keys.find((k) => k.t === t && k.ball) || {}).ball }; });
  }
  async function render() {
    const out = $('sheet'); out.textContent = '';
    $('stitle').textContent = state.title || 'Session plan';
    if (state.notes) for (const para of state.notes.split(/\n{2,}/)) out.append(el('p', { class: 'snotes' }, para));
    const plays = state.ids.map((id) => Padel.LIBRARY.find((p) => p.id === id)).filter(Boolean);
    for (const l of state.links) { try { const p = await Padel.decode(l.split('#p=')[1]); if (!Padel.validate(p).length) plays.push(p); } catch (e) { /* skipped: not a play link */ } }
    if (!plays.length) { out.append(el('p', { class: 'muted' }, 'Tick a play, or paste a play link, to start the sheet.')); return; }
    const c = document.createElement('canvas'); c.width = 640; c.height = 360;
    const r = new Padel.Renderer(c, { view: state.view, theme: state.theme, overlay: false });
    plays.forEach((p, n) => {
      const sec = el('section', { class: 'splay' }, el('h2', {}, `${n + 1}. ${p.title}`));
      if (p.summary) sec.append(el('p', {}, p.summary));
      r.setPlay(p);
      const grid = el('div', { class: 'sgrid' });
      stills(p, 4).forEach((s, i) => {
        r.draw(s.t);
        const cap = [s.shot && s.shot.ev === 'hit' ? `${s.shot.by || ''} ${s.shot.shot || 'hit'}`.trim() : '', s.caption].filter(Boolean).join(': ');
        grid.append(el('figure', {}, el('img', { src: c.toDataURL('image/png'), alt: `${p.title}, moment ${i + 1}${cap ? ': ' + cap : ''}`, width: '640', height: '360' }), el('figcaption', {}, `${i + 1}. ${cap || `at ${s.t.toFixed(1)} s`}`)));
      });
      sec.append(grid);
      if (p.notes) sec.append(el('p', { class: 'snotes' }, p.notes));
      sec.append(el('p', { class: 'ssource' }, p.source || ''));
      out.append(sec);
    });
  }
  async function save() { const enc = await Padel.encode(state); history.replaceState(null, '', location.pathname + '#s=' + enc); }
  function sync() {
    state.ids = [...pick.querySelectorAll('input:checked')].map((i) => i.value);
    state.links = $('links').value.split(/\s+/).filter((x) => /#p=/.test(x));
    state.title = $('title').value; state.notes = $('notes').value; state.view = $('sview').value; state.theme = $('stheme').value;
    render(); save();
  }
  async function boot() {
    const s = new URLSearchParams(location.hash.slice(1)).get('s');
    if (s) { try { Object.assign(state, await Padel.decode(s)); } catch (e) { /* a broken link: start fresh */ } }
    for (const i of pick.querySelectorAll('input')) i.checked = state.ids.includes(i.value);
    $('links').value = state.links.join('\n'); $('title').value = state.title; $('notes').value = state.notes; $('sview').value = state.view; $('stheme').value = state.theme;
    render();
  }
  for (const id of ['links', 'title', 'notes']) $(id).addEventListener('input', sync);
  for (const id of ['sview', 'stheme']) $(id).addEventListener('change', sync);
  pick.addEventListener('change', sync);
  $('print').addEventListener('click', () => window.print());
  boot();
})();
