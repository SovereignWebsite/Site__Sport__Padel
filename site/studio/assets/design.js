/* The five designs: one stage each, drawn in the design's own theme, with a small extra of its own. */
(function () {
  'use strict';
  const stage = document.getElementById('stage'); const theme = stage.dataset.theme;
  const play = Padel.LIBRARY.find((p) => p.id === stage.dataset.play) || Padel.LIBRARY[0];
  const ui = Padel.mount(stage, { play, theme, view: stage.dataset.view || 'behind', loop: true, exports: false });
  ui.controls.append(Padel.el('a', { class: 'btn', href: `/studio/play/?id=${play.id}&theme=${theme}` }, 'Open this play'));
  const hits = play.keys.filter((k) => k.ball && k.ball.ev === 'hit');
  const moves = document.getElementById('moves'); // the board: the play written as a game score
  if (moves) for (const k of hits) moves.append(Padel.el('li', {}, `${k.ball.by} ${k.ball.shot || 'hit'} (${k.t.toFixed(1)} s)`));
  const score = document.getElementById('score'); // insert coin: a shot counter
  if (score) ui.ctrl.onTick = ((orig) => (t, st) => { orig(t, st); score.textContent = `SHOTS ${String(hits.filter((k) => k.t <= t).length).padStart(2, '0')}  TIME ${t.toFixed(1).padStart(4, '0')}`; })(ui.ctrl.onTick);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ui.ctrl.play(); else ui.ctrl.seek(hits[1] ? hits[1].t : 0);
})();
