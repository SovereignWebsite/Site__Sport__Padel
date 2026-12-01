/* Rules of thumb for a padel play, as gentle prompts in the editor, not as rules of the game. Each is checked at the
   moments where the other pair hits the ball (not the serve), when the receiving pair's position matters most. General coaching knowledge; a coach may well
   break one on purpose. Court metres as in padel.js: x 0..10 across, y 0..20 along, the net at y = 10.
   Made by b.padel.studio. */
(function () {
  'use strict';
  const NET = 10, f1 = (v) => v.toFixed(1);
  const side = (y) => (y > NET ? 'A' : 'B'), fromNet = (y) => Math.abs(y - NET);
  function check(play) {
    const out = []; const keys = play.keys || [];
    keys.forEach((k, i) => {
      if (!k.ball || k.ball.ev !== 'hit' || k.ball.shot === 'serve') return;
      const hitter = (play.players || []).find((p) => p.id === k.ball.by);
      const st = Padel.sample(play, k.t), by = k.ball.by ? ` (as ${k.ball.by} hits)` : '';
      for (const team of ['A', 'B'].filter((x) => !hitter || x !== hitter.team)) {
        const ids = (play.players || []).filter((p) => p.team === team).map((p) => p.id).filter((id) => st.players[id]);
        if (ids.length !== 2) continue;
        const [a, b] = ids.map((id) => st.players[id]);
        if (side(a.y) !== team || side(b.y) !== team) continue;
        const dx = Math.abs(a.x - b.x), da = fromNet(a.y), db = fromNet(b.y);
        if (dx > 6.5) out.push({ i, t: k.t, rule: 'gap', text: `${ids[0]} and ${ids[1]} are ${f1(dx)} m apart across the court${by}: the middle is open.` });
        if (Math.min(da, db) < 4 && Math.max(da, db) > 7) { const [up, back] = da < db ? ids : [ids[1], ids[0]]; out.push({ i, t: k.t, rule: 'split', text: `${up} is at the net and ${back} at the back${by}: the diagonal gap between them is easy to hit into.` }); }
        ids.forEach((id, j) => { const d = j ? db : da; if (d > 4.5 && d < 6.5) out.push({ i, t: k.t, rule: 'middle-zone', text: `${id} is ${f1(d)} m from the net, between the volley zone and the service line${by}: a low ball lands at the feet there. Keep moving in or back, and split-step as they hit.` }); });
      }
    });
    return out;
  }
  window.Padel.checks = { check };
})();
