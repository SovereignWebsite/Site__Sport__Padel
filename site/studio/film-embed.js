/* Padel Studio film embed: one element and one script tag.
     <div data-padel-film="/studio/films/hub-trailer/v0.2/scenes.json"></div>
     <script src="https://padel.sport.sovereignweb.site/studio/film-embed.js" defer></script>
   A film made with edition 4, 5 or 6 also takes data-format="portrait" (or "landscape", the default).
   Loads the studio's renderer and the film player edition named in the film, then mounts each film. No cookies, no
   tracking. Made by b.padel.studio. */
(function () {
  'use strict';
  const me = document.currentScript; const base = new URL('.', me ? me.src : location.href).href;
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  async function main() {
    const els = [...document.querySelectorAll('[data-padel-film]')]; if (!els.length) return;
    if (!window.Padel || !window.Padel.Renderer) { await load(base + 'assets/padel.js'); await load(new URL('../tactics/plays.js', base).href); await load(base + 'assets/ui.js'); }
    const st = document.createElement('style'); st.textContent = '.padel-film .stage{border-radius:10px;overflow:hidden;background:#0b1420}.padel-film canvas{display:block;width:100%;height:auto}.padel-film .stage.portrait{max-width:24rem;margin:0 auto}.padel-film .controls{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;padding:.5rem 0}.padel-film .controls .grow{flex:1 1 8rem;min-width:0;display:flex}.padel-film .controls input[type=range]{width:100%}.padel-film select{max-width:100%}.padel-film button{white-space:nowrap;font:inherit;min-height:32px;padding:.2rem .7rem;border-radius:6px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer}.padel-film .time{font:600 1.15rem/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}.padel-film .credit{font-size:1rem;margin:.2rem 0 0}.padel-film .lessons-head{font-weight:700;margin:.6rem 0 .2rem;font-size:1rem}.padel-film .lessons-head.first{margin-top:0}.padel-film .lessons-head.first+.lessons{font-size:1.15rem;margin-bottom:.8rem}.padel-film .lessons{margin:0 0 .4rem;padding-left:1.6rem;font-size:1rem;line-height:1.5}.padel-film .lessons button{font:inherit;min-height:40px;padding:.1rem .2rem;border:0;background:none;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;text-align:left;white-space:normal;overflow-wrap:anywhere}.padel-film button{font-size:1rem;min-height:40px}'; document.head.append(st);
    for (const el of els) {
      const src = new URL(el.dataset.padelFilm, base).href; const film = await (await fetch(src)).json();
      el.classList.add('padel-film'); let f;
      const ed45 = (/film(4|5|6)\.js/.exec(film.player || '') || [])[1];
      if (ed45) { const k = 'film' + ed45; if (!window.Padel[k]) { if (k !== 'film4' && !(window.Padel.Renderer && window.Padel.Renderer.prototype._figures)) await load(base + 'assets/figures.js'); await load(base + 'assets/' + k + '.js'); } f = await window.Padel[k].mount(el, src, { format: el.dataset.format }); const ov = (film.scenes || [])[0], ra = ov && ov.kind === 'overview' && ov.reveal_at; f.frame(ra && ra.length ? Math.min(ov.seconds - 0.2, ra[ra.length - 1] + 0.9) : 4); } // the poster: the overview once every lesson is lit (design.b round 17)
      else {
        const edition = /film3\.js/.test(film.player || '') ? 'film3.js' : /film2\.js/.test(film.player || '') ? 'film2.js' : 'film.js';
        if (!window.Padel.film || window.Padel.filmEdition !== edition) { await load(base + 'assets/' + edition); window.Padel.filmEdition = edition; }
        f = await window.Padel.film.mount(el, src); f.frame(1.5); // a poster frame: frame 0 is still fading in
      }
      // the lessons as page text under the film, so their titles can be read at any size (design.b round 12); each jumps to its lesson
      let t0 = 0; const lessons = (film.scenes || []).map((x) => { const o = { ...x, start: t0 }; t0 += Number(x.seconds) || 0; return o; }).filter((x) => x.lesson && x.title);
      if (lessons.length) {
        const ol = document.createElement('ol'); ol.className = 'lessons'; ol.setAttribute('aria-label', 'Lessons in this film');
        for (const x of lessons) {
          const li = document.createElement('li');
          if (f && f.seek && t0 > 0) { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: x.title }); b.addEventListener('click', () => f.seek(x.start + 0.01)); li.append(b); }
          else li.textContent = x.title;
          ol.append(li);
        }
        const head = Object.assign(document.createElement('p'), { className: 'lessons-head', textContent: 'In this film' });
        // on a phone the lesson titles in the picture are small (it is the approved film, so it is not redrawn): put the
        // readable list first, above the film (design.b round 19)
        if (el.clientWidth && el.clientWidth < 520) { const stage = el.querySelector('.stage'); if (stage) { stage.before(head, ol); head.classList.add('first'); } else el.append(head, ol); } else el.append(head, ol);
      }
      const page = src.replace(/v[0-9.]+\/scenes\.json$/, '');
      const approved = await fetch(new URL('approval.json', src).href).then((r) => r.ok).catch(() => false); // approved versions carry approval.json
      el.append(Object.assign(document.createElement('p'), { className: 'credit', innerHTML: `${film.title}, a ${approved ? '' : 'draft '}film made as code by the <a href="${page}">Padel Studio</a>. ${film.label || ''}.` }));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main); else main();
})();
