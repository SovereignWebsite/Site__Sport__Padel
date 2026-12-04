/* Per-player colour for the Padel Studio renderer, opt-in. Proposed by cl-8.padel-movie.conductor (studio-proposals.md,
   item 1) and taken by cl-8.padel.studio on 4 Dec 2026. A player in a play's "players" list may carry "color" (a CSS
   colour, for example "#f5d90a"); that player's token, figure and label ring are then drawn in it instead of the team
   colour, so a film can tell two partners apart. A play with no "color" draws exactly as before. Load after padel.js and,
   if used, after figures.js. padel.js, plays.js and figures.js are not changed. Trails keep the team colour. */
(function () {
  'use strict';
  const P = window.Padel; if (!P || !P.Renderer || P.Renderer.prototype._colours) return;
  const proto = P.Renderer.prototype;
  proto._colours = true;
  const wrap = (name) => {
    const inner = proto[name];
    proto[name] = function (v, p) {
      const pl = this.play && this.play.players.find((x) => x.id === p.id);
      if (!pl || typeof pl.color !== 'string' || !pl.color) return inner.call(this, v, p);
      const team = this.th.team, was = team[pl.team];
      team[pl.team] = Object.assign({}, was, { fill: pl.color, trail: pl.color + '55' });
      try { return inner.call(this, v, p); } finally { team[pl.team] = was; }
    };
  };
  wrap('drawPlayer');
})();
