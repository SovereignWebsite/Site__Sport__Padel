/* Stick figures for the Padel Studio renderer. Asked by Dinis on 1 Dec 2026: "the proper stick figure and the holding,
   the racket ... all of those changes you propose". Loaded after padel.js, it draws each player in the behind view as a
   figure with a head, body, arms, legs and a racket in the right hand:
   - moving, the figure leans into its run and strides with it;
   - as someone on the other side hits, it does a split-step (a small crouch with the feet apart);
   - on its own hits it swings: a wind-up, the racket meeting the ball where the play says it is hit, and a follow-through,
     high for an overhead (smash, bandeja, vibora, or any ball above 1.8 m) and low for the rest.
   The top view keeps the theme's tokens. padel.js itself is not changed, so films made without this file keep their
   digests. Court metres as in padel.js: x across, y along (team A near, facing the far side), z up. Made by b.padel.studio. */
(function () {
  'use strict';
  const P = window.Padel; if (!P || !P.Renderer || P.Renderer.prototype._figures) return;
  const proto = P.Renderer.prototype, drawTop = proto.drawPlayer, draw = proto.draw;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]), unit = (a) => { const l = len(a) || 1; return mul(a, 1 / l); }, mix = (a, b, k) => add(a, mul(sub(b, a), k));
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const OVER = /^(smash|bandeja|vibora|víbora|overhead|remate)$/i;
  proto._figures = true;
  proto.draw = function (t) { this._t = t; return draw.call(this, t); };

  // the figure's joints in court metres at time t
  function pose(play, id, t) {
    const pl = play.players.find((x) => x.id === id), A = pl.team === 'A', fy = A ? -1 : 1, rx = A ? 1 : -1;
    const at = (tt) => P.sample(play, tt).players[id] || null, here = at(t); if (!here) return null;
    const a = at(Math.max(0, t - 0.06)) || here, b = at(t + 0.06) || here;
    const vel = [(b.x - a.x) / 0.12, (b.y - a.y) / 0.12, 0], sp = Math.hypot(vel[0], vel[1]), dir = sp > 0.05 ? unit(vel) : [0, fy, 0];
    // split-step as the other side hits; own hits for the swing
    let crouch = 0, hit = null, hu = 9;
    for (const k of play.keys || []) {
      if (!k.ball || k.ball.ev !== 'hit') continue; const d = t - k.t, by = play.players.find((x) => x.id === k.ball.by);
      if (by && by.team !== pl.team && Math.abs(d) < 0.22) crouch = Math.max(crouch, 1 - Math.abs(d) / 0.22);
      if (k.ball.by === id && d > -0.6 && d < 0.55 && Math.abs(d) < Math.abs(hu)) { hit = k; hu = d; }
    }
    const stride = Math.min(0.32, sp * 0.085), ph = t * Math.PI * 2 * 2.1, wide = 0.16 + 0.12 * crouch;
    const hipZ = 0.9 - 0.04 - 0.14 * crouch - Math.min(0.05, sp * 0.012), base = [here.x, here.y, 0];
    const hip = add(base, [0, 0, hipZ]), lean = mul(dir, Math.min(0.14, sp * 0.04));
    const sh = add(add(hip, lean), [0, 0, 0.52]), side = [rx, 0, 0];
    const footL = add(add(base, mul(side, -wide)), add(mul(dir, stride * Math.sin(ph)), [0, 0, Math.max(0, Math.cos(ph)) * stride * 0.45]));
    const footR = add(add(base, mul(side, wide)), add(mul(dir, -stride * Math.sin(ph)), [0, 0, Math.max(0, -Math.cos(ph)) * stride * 0.45]));
    const hipL = add(hip, mul(side, -0.12)), hipR = add(hip, mul(side, 0.12));
    const knee = (h, f) => add(mix(h, f, 0.5), add([0, fy * (0.1 + 0.12 * crouch), 0], [0, 0, 0.02]));
    const shL = add(sh, mul(side, -0.2)), shR = add(sh, mul(side, 0.2)), head = add(sh, [0, 0, 0.24]);
    // the free (left) arm swings against the stride
    const handL = add(shL, [-rx * 0.08, fy * (0.18 - 0.25 * stride * Math.sin(ph)), -0.42]);
    // the racket (right) arm: ready in front, or swinging through a hit
    const ready = add(shR, [rx * 0.12, fy * 0.34, -0.3]);
    let hand = ready;
    if (hit) {
      const ball = [hit.ball.x, hit.ball.y, hit.ball.z || 1], over = OVER.test(hit.ball.shot || '') || (hit.ball.z || 0) > 1.8;
      let toBall = sub(ball, shR); const reach = Math.min(0.62, Math.max(0.3, len(toBall) - 0.42)); toBall = unit(toBall);
      const contact = add(shR, mul(toBall, reach));
      const wind = over ? add(shR, [rx * 0.08, -fy * 0.22, 0.42]) : add(shR, [rx * 0.42, -fy * 0.28, -0.22]);
      const follow = over ? add(hip, [-rx * 0.28, fy * 0.28, 0.12]) : add(shL, [-rx * 0.18, fy * 0.28, 0.02]);
      const u = hu;
      hand = u < -0.35 ? mix(ready, wind, ease((u + 0.6) / 0.25)) : u < 0 ? mix(wind, contact, ease((u + 0.35) / 0.35)) : u < 0.3 ? mix(contact, follow, ease(u / 0.3)) : mix(follow, ready, ease((u - 0.3) / 0.25));
    }
    const rdir = unit(add(sub(hand, shR), [0, 0, 0.22]));
    const elbow = (s, h) => add(mix(s, h, 0.5), [0, 0, -0.07]);
    return { team: pl.team, base, hip, hipL, hipR, footL, footR, kneeL: knee(hipL, footL), kneeR: knee(hipR, footR), sh, shL, shR, head, handL, elbowL: elbow(shL, handL), hand, elbowR: elbow(shR, hand), racket: add(hand, mul(rdir, 0.3)), rdir };
  }

  proto.drawPlayer = function (v, p) {
    if (v.name !== 'behind' || !this.play || this._t == null) return drawTop.call(this, v, p);
    const J = pose(this.play, p.id, this._t); if (!J) return drawTop.call(this, v, p);
    const c = this.ctx, T = this.th, pl = this.play.players.find((x) => x.id === p.id), col = T.team[pl.team], label = (pl.label || pl.id).slice(0, 3);
    const q = (a) => v.p(a[0], a[1], a[2]), px = v.r(p.x, p.y, 1.2), lw = Math.max(2.2, px * (T.style === 'chalk' ? 0.05 : 0.075));
    const f = q(J.base);
    if (T.shadow) { c.fillStyle = T.shadow; c.beginPath(); c.ellipse(f[0], f[1], px * 0.38, px * 0.13, 0, 0, Math.PI * 2); c.fill(); }
    this.glow(T.glow ? col.fill : null);
    c.lineCap = T.style === 'pixel' ? 'square' : 'round'; c.lineJoin = 'round'; c.strokeStyle = col.fill; c.lineWidth = lw;
    const line = (...pts) => { c.beginPath(); pts.forEach((a, i) => { const s = q(a); if (i) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.stroke(); };
    line(J.footL, J.kneeL, J.hipL); line(J.footR, J.kneeR, J.hipR); line(J.hipL, J.hipR);
    c.lineWidth = lw * 1.25; line(J.hip, J.sh); c.lineWidth = lw;
    line(J.shL, J.shR); line(J.shL, J.elbowL, J.handL); line(J.shR, J.elbowR, J.hand);
    // the head
    const h = q(J.head), hr = Math.max(4, px * 0.13);
    c.fillStyle = col.fill; c.beginPath(); if (T.style === 'pixel') c.rect(h[0] - hr, h[1] - hr, 2 * hr, 2 * hr); else c.arc(h[0], h[1], hr, 0, Math.PI * 2);
    if (T.style === 'chalk') c.stroke(); else c.fill();
    // the racket: a short handle and an oval head facing the way it swings
    const grip = q(J.hand), top = q(J.racket), headC = q(add(J.racket, mul(J.rdir, 0.15)));
    const ang = Math.atan2(headC[1] - grip[1], headC[0] - grip[0]), rr = Math.max(3.5, px * 0.14);
    c.strokeStyle = T.racket || T.text || '#f4f4f4'; c.lineWidth = Math.max(1.6, lw * 0.55); c.beginPath(); c.moveTo(grip[0], grip[1]); c.lineTo(top[0], top[1]); c.stroke();
    c.beginPath(); c.ellipse(headC[0], headC[1], rr * 1.15, rr * 0.85, ang, 0, Math.PI * 2); c.fillStyle = T.racketFill || 'rgba(20,20,20,.55)'; c.fill(); c.stroke();
    this.glow(null);
    if (this.selected === p.id) { c.strokeStyle = T.select; c.lineWidth = 2; c.beginPath(); c.arc(h[0], h[1], hr + 4, 0, Math.PI * 2); c.stroke(); }
    c.fillStyle = T.text; c.font = `700 ${Math.round(Math.max(11, hr * 1.5))}px ${T.font}`; c.textAlign = 'center'; c.textBaseline = 'bottom'; c.fillText(label, h[0], h[1] - hr - 3);
  };
  P.figures = { pose };
})();
