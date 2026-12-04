/* More plays for the Padel Studio's library, in the padel-play/1 notation (docs/studio/notation.md).
   Kept apart from plays.js, whose digest the films name. Like the library, every play is general coaching
   knowledge, drawn as a teaching diagram: positions and timings are illustrative, not measured, and no play
   is a claim about any real player or match. Made by b.padel.studio. */
(function () {
  'use strict';
  const SOURCE = 'General coaching knowledge, drawn as a teaching diagram. Positions and timings are illustrative. Not a claim about any real player or match.';
  const four = () => [{ id: 'A1', team: 'A', label: 'A1' }, { id: 'A2', team: 'A', label: 'A2' }, { id: 'B1', team: 'B', label: 'B1' }, { id: 'B2', team: 'B', label: 'B2' }];
  const play = (o) => ({ notation: 'padel-play/1', source: SOURCE, players: four(), ...o });
  const MORE = [
    play({
      id: 'vibora', title: 'The vibora', level: 'Intermediate', tags: ['vibora', 'overhead', 'net', 'side glass'],
      summary: 'A lob that is not quite deep enough: answer with a vibora, an overhead with sidespin that keeps you at the net.',
      explanation: [
        'When the other pair lob and the ball is not deep enough to let it go, you can still keep the net. Step back, turn side on and play the vibora: an overhead cut across the back of the ball, with sidespin and some slice.',
        'The vibora is not a smash. It is played at about shoulder height or a little above, with control rather than power, and aimed deep into the far corner.',
        'The sidespin is the point: after the bounce the ball runs into the side glass and comes out low and close to it. The far pair can only dig it out, and you have time to close the net again.',
        'Coaching points: side on early, contact a little in front and to the side; cut across the ball rather than hitting through it; aim for the corner, not the middle; recover forward with your partner straight away.'
      ],
      keys: [
        { t: 0, p: { A1: [3, 12.8], A2: [7, 12.8], B1: [2.5, 2], B2: [7.5, 2] }, ball: { x: 2.6, y: 2.3, z: 0.8, ev: 'hit', by: 'B1', shot: 'lob' }, caption: 'You hold the net. B1 lobs, but not deep enough to let it go.' },
        { t: 1.4, p: { A1: [3.3, 13.4], A2: [7.4, 14.9], B1: [2.8, 3.5], B2: [7.3, 3.2] }, ball: { x: 7.5, y: 14.7, z: 2.3, ev: 'hit', by: 'A2', shot: 'vibora', arc: 3.4 }, caption: 'A2 steps back, side on, and plays the vibora: an overhead cut across the ball, at shoulder height.' },
        { t: 2.25, p: { B2: [7.6, 3] }, ball: { x: 8.4, y: 3.3, z: 0, ev: 'bounce', arc: 0.5 }, caption: 'Deep into the far corner, with sidespin and slice.' },
        { t: 2.6, p: { A1: [3.1, 13.1], A2: [7.1, 13.5], B2: [8.1, 2.4] }, ball: { x: 10, y: 2.7, z: 0.6, ev: 'wall', arc: 0.2 }, caption: 'The spin pulls it into the side glass, and it comes out low.' },
        { t: 3.2, p: { A1: [3, 12.7], A2: [6.9, 12.8], B1: [3, 2.6], B2: [8.6, 2] }, ball: { x: 8.7, y: 2.3, z: 0.4, ev: 'hit', by: 'B2', shot: 'defensive return', arc: 0.1 }, caption: 'B2 can only dig it out. You are both back at the net.' },
        { t: 4.4, p: { A1: [3.4, 12.6], A2: [6.6, 12.7], B1: [3.2, 2.4], B2: [8.2, 2.2] }, ball: { x: 6.6, y: 12.9, z: 1.2, ev: 'hit', by: 'A2', shot: 'volley', arc: 0.9 }, caption: 'The return is soft and high. A2 volleys it away.' },
        { t: 5.1, ball: { x: 1.6, y: 5.4, z: 0, ev: 'bounce', arc: 0.2 } },
        { t: 5.4, ball: { x: 0, y: 4.6, z: 0.5, ev: 'wall', arc: 0.1 } }
      ]
    })
  ];
  window.Padel = window.Padel || {};
  const L = window.Padel.LIBRARY || (window.Padel.LIBRARY = []);
  for (const p of MORE) if (!L.some((q) => q.id === p.id)) L.push(p);
})();
