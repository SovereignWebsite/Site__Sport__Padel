/* Variations on the library's plays: the same play up to a moment ("at"), then another line ("if they lob instead").
   Kept apart from plays.js, whose digest the films name. Each variation is general coaching knowledge, drawn as a
   teaching diagram, like the plays: positions and timings are illustrative. Made by b.padel.studio. */
(function () {
  'use strict';
  const V = [
    {
      id: 'short-lob', of: 'lob-to-take-net', at: 1.6, title: 'If the lob falls short',
      summary: 'A short lob gives the net player an easy overhead. Do not walk into it: stay back and defend.',
      explanation: [
        'The main line works only if the lob is high and deep. If it falls short, around the service line, the net player is under it and can hit down.',
        'Walking forward then is the worst choice: you run into the smash. Stop, step back and let the ball come off the glass, then lob again, deeper.',
        'Coaching points: watch the lob before you move; if it is short, hold the back of the court; defend off the glass and wait for the next, better lob.'
      ],
      keys: [
        { t: 2.8, p: { A1: [3, 16.2], A2: [7, 16.2], B1: [3.2, 7], B2: [7.1, 5.6] }, ball: { x: 7, y: 5.8, z: 2.9, ev: 'hit', by: 'B2', shot: 'smash', arc: 3.2 }, caption: 'The lob is short. B2 is under it and smashes down.' },
        { t: 3.3, p: { A1: [3, 17.2], A2: [7, 17.2] }, ball: { x: 3.5, y: 15, z: 0, ev: 'bounce', arc: 0.2 }, caption: 'Seeing it short, you stop and step back, instead of walking into the smash.' },
        { t: 3.9, p: { A1: [2.8, 18.2] }, ball: { x: 2.6, y: 20, z: 1.6, ev: 'wall', arc: 0.5 } },
        { t: 4.6, p: { A1: [2.8, 18.4], A2: [7, 17.6], B1: [3, 7], B2: [7, 7] }, ball: { x: 2.8, y: 18.4, z: 1, ev: 'hit', by: 'A1', shot: 'lob', arc: 0.3 }, caption: 'Off the glass, A1 has time to lob again, higher and deeper.' },
        { t: 6.4, p: { A1: [3, 14], A2: [7, 14], B1: [3.4, 3.5], B2: [7.2, 2.5] }, ball: { x: 7.4, y: 2, z: 0, ev: 'bounce', arc: 6 }, caption: 'This one is deep. Now you move up together.' }
      ]
    },
    {
      id: 'flat-smash', of: 'bandeja-and-recovery', at: 1.6, title: 'If you smash it flat instead',
      summary: 'A flat, hard smash off a lob often bounces high off the back glass and comes back, and you lose the net.',
      explanation: [
        'Facing a deep lob, a hard flat smash feels like the attacking choice. But it bounces high, comes off the back glass with pace, and gives the far pair an easy ball.',
        'While you are still recovering from the smash, they lob again, and you are pushed back. The bandeja in the main line keeps the ball low and keeps you at the net.',
        'Coaching points: save the flat smash for a short lob you can hit out of the court or into the side; from deep, play the bandeja.'
      ],
      keys: [
        { t: 1.8, p: { B1: [2.8, 2.5] }, ball: { x: 3, y: 15.3, z: 2.8, ev: 'hit', by: 'A1', shot: 'smash', arc: 4.5 }, caption: 'A1 smashes the lob flat and hard instead.' },
        { t: 2.3, p: { A1: [3.1, 15.3] }, ball: { x: 4.5, y: 4, z: 0, ev: 'bounce', arc: 0.3 } },
        { t: 2.7, p: { B2: [5.6, 2.2] }, ball: { x: 5, y: 0, z: 2.6, ev: 'wall', arc: 1.2 }, caption: 'The flat smash bounces high off the back glass.' },
        { t: 3.5, p: { A1: [3, 14.6], A2: [7, 13.5], B1: [2.8, 2.6], B2: [5.4, 2.9] }, ball: { x: 5.4, y: 2.8, z: 1.3, ev: 'hit', by: 'B2', shot: 'lob', arc: 0.4 }, caption: 'It comes back with time to spare: B2 lobs again while A1 is still recovering.' },
        { t: 5.3, p: { A1: [3.2, 17.5], A2: [6.8, 16.5], B1: [3, 5], B2: [7, 5] }, ball: { x: 3, y: 19, z: 0, ev: 'bounce', arc: 6 }, caption: 'You are pushed back. The bandeja would have kept the net.' }
      ]
    }
  ];
  // The whole play for a variation: the base play's moments up to "at", then the variation's own.
  function build(base, v) {
    const keys = base.keys.filter((k) => k.t <= v.at + 1e-9).map((k) => JSON.parse(JSON.stringify(k))).concat(v.keys.map((k) => JSON.parse(JSON.stringify(k))));
    return { ...base, id: `${base.id}--${v.id}`, title: `${base.title}: ${v.title.charAt(0).toLowerCase() + v.title.slice(1)}`, summary: v.summary, explanation: v.explanation, keys, variation: { of: base.id, id: v.id, at: v.at } };
  }
  window.Padel = window.Padel || {};
  window.Padel.VARIATIONS = V; window.Padel.variationsOf = (id) => V.filter((v) => v.of === id); window.Padel.buildVariation = build;
})();
