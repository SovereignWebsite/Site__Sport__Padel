/* The explainer: a play whose captions explain the studio, with the notation of the current moment beside it. */
(function () {
  'use strict';
  const S = 'Made for the "How it was made" page: an explainer of the studio, not a claim about any real player.';
  const play = { notation: 'padel-play/1', title: 'How the studio works', source: S,
    players: [{ id: 'A1', team: 'A', label: 'A1' }, { id: 'A2', team: 'A', label: 'A2' }, { id: 'B1', team: 'B', label: 'B1' }, { id: 'B2', team: 'B', label: 'B2' }],
    keys: [
      { t: 0, p: { A1: [2.5, 18], A2: [7.5, 18], B1: [2.8, 7], B2: [7.2, 7] }, caption: '1. A coach has an idea. The studio writes it down as moments: where everyone stands.' },
      { t: 1.6, ball: { x: 7, y: 7.3, z: 1, ev: 'hit', by: 'B2', shot: 'volley' }, caption: '2. Each moment can say what the ball does: here, a hit by B2.' },
      { t: 2.6, p: { A1: [2.8, 17.6] }, ball: { x: 3, y: 16.5, z: 0, ev: 'bounce', arc: 0.6 }, caption: '3. Between moments the studio fills in the motion: the ball\'s flight, the players\' steps.' },
      { t: 3.2, ball: { x: 2.9, y: 17.4, z: 0.9, ev: 'hit', by: 'A1', shot: 'lob', arc: 0.4 }, caption: '4. "arc" lifts the flight: a lob is a ball with a big arc.' },
      { t: 5, p: { A1: [3, 13.5], A2: [7, 13.5], B1: [3.6, 6], B2: [7.5, 3] }, ball: { x: 7.5, y: 2, z: 0, ev: 'bounce', arc: 6 }, caption: '5. Players move only when a moment says so: here, both walk up to the net.' },
      { t: 5.7, ball: { x: 8, y: 0, z: 1.5, ev: 'wall', arc: 0.6 }, caption: '6. The glass is part of the game: "wall" marks the ball hitting it.' },
      { t: 7.2, caption: '7. The whole play is a few lines of data, so it fits inside a link. Share the link, and the play travels with it.' }
    ] };
  const pre = document.getElementById('json'); let shown = -1;
  const ui = Padel.mount(document.getElementById('stage'), { play, loop: true, exports: false, onTick: (t) => {
    let i = 0; play.keys.forEach((k, j) => { if (k.t <= t) i = j; });
    if (i !== shown) { shown = i; pre.textContent = JSON.stringify(play.keys[i], null, 2); }
  } });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ui.ctrl.play(); else ui.ctrl.seek(0);
})();
