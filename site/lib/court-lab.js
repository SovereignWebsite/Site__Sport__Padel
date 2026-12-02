/* Padel court lab: pick a shot and watch the ball's path on a court seen from above. Kept by the Padel UK hub.
     <div data-padel-shots></div>
     <script src="https://padel.sport.sovereignweb.site/lib/court-lab.js" defer></script>
   data-lang="en" or "pt" (default: the page's lang). data-heading="2" to "6" sets the title's heading level (default 3). The ball moves only when Play is pressed, runs once and stops;
   with reduced motion it is shown at rest. Shots: /data/shots.json, from the padel coach template. No cookies. */
(function () {
  'use strict';
  const me = document.currentScript; const base = new URL('..', me ? me.src : location.href).href;
  const W = { en: { title: 'Court lab: four shots', pick: 'Choose a shot', play: 'Play the shot', again: 'Play it again', pace: 'Pace', height: 'Height', still: 'Your device asks for less motion, so the ball is shown where it ends.', svg: 'A padel court from above, 20 by 10 metres, with the chosen shot\'s path. Your pair is orange, on the left; the opponents are white.', legend: 'Orange circles, Y: your pair. White squares, O: the opponents. A cross marks a bounce or the glass.', you: 'Y', opp: 'O' },
              pt: { title: 'Laboratório do campo: quatro pancadas', pick: 'Escolha uma pancada', play: 'Jogar a pancada', again: 'Jogar outra vez', pace: 'Ritmo', height: 'Altura', still: 'O seu dispositivo pede menos movimento, por isso a bola aparece onde acaba.', svg: 'Um campo de padel visto de cima, 20 por 10 metros, com o percurso da pancada escolhida. A sua dupla é laranja, à esquerda; os adversários são brancos.', legend: 'Círculos laranja, N: a sua dupla (nós). Quadrados brancos, A: os adversários. Uma cruz marca um ressalto ou o vidro.', you: 'N', opp: 'A' } };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };
  const css = `.pcl{font:inherit;max-width:48rem}.pcl .shots{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0 .8rem}
.pcl button{font:inherit;min-height:44px;padding:.35rem .9rem;border-radius:999px;border:2px solid currentColor;background:transparent;color:inherit;cursor:pointer}
.pcl .shots button[aria-pressed=true]{background:#d6f23a;color:#14201c;border-color:#d6f23a;font-weight:700}
.pcl svg{width:100%;height:auto;display:block;border-radius:10px;background:#1b4f9c}.pcl svg.tall{width:auto;max-width:100%;height:min(70vh,36rem);aspect-ratio:108/208;margin:0 auto}.pcl .nm{font-weight:700;font-size:1.1rem;margin:.8rem 0 .2rem}.pcl .meta{display:grid;grid-template-columns:auto 1fr;gap:.2rem .7rem;align-items:center;margin:.6rem 0;max-width:22rem}
.pcl .bar{height:.6rem;border-radius:4px;background:rgba(127,127,127,.25);overflow:hidden}.pcl .bar i{display:block;height:100%;background:#d6f23a}
.pcl .small{font-size:1rem}.pcl .go{margin:.5rem 0}`;
  function seg(g, u) { const [x0, y0] = g.from, [x1, y1] = g.to, c = g.curve || 0; const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + c * 4 * u * (1 - u);
    const bu = g.bounceAt ? Math.min(u / g.bounceAt, 1) : u; const h = g.h * 4 * bu * (1 - bu); return [x, y, h]; }
  async function mount(el) {
    const lang = (el.dataset.lang || document.documentElement.lang || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en';
    const t = W[lang], L = (o) => o[lang] || o.en, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let D; try { D = await (await fetch(base + 'data/shots.json')).json(); } catch (e) { el.textContent = 'The court lab could not load.'; return; }
    const hn = /^[2-6]$/.test(el.dataset.heading || '') ? 'h' + el.dataset.heading : 'h3';
    const id = 'pcl' + Math.random().toString(36).slice(2, 7);
    el.classList.add('pcl');
    el.innerHTML = `<${hn} id="${id}-h">${t.title}</${hn}><div class="court"></div><div class="shots" role="group" aria-label="${t.pick}"></div><p class="small">${t.legend}</p><p><button type="button" class="go"></button></p><div class="meta"><span>${t.pace}</span><span class="bar"><i class="p"></i></span><span>${t.height}</span><span class="bar"><i class="h"></i></span></div><p class="nm"></p><p class="tx"></p><p class="rt"></p>${reduce ? `<p class="small">${t.still}</p>` : ''}`;
    // On a phone the court stands upright, so the drawing is about twice the size (design.b round 7).
    const tall = el.dataset.orient !== 'wide' && matchMedia('(max-width: 36rem)').matches;
    const svg = sv('svg', { viewBox: tall ? '-4 -4 108 208' : '-4 -4 208 108', role: 'img', 'aria-label': t.svg, class: tall ? 'tall' : 'wide' });
    const cv = sv('g', tall ? { transform: 'translate(100 0) rotate(90)' } : {}); svg.append(cv);
    const line = (a) => cv.append(sv('line', { stroke: '#fff', 'stroke-width': .8, ...a }));
    cv.append(sv('rect', { x: 0, y: 0, width: 200, height: 100, fill: '#2a64bd', stroke: '#bcd7f2', 'stroke-width': 2.5 }));
    line({ x1: 30.5, y1: 0, x2: 30.5, y2: 100 }); line({ x1: 169.5, y1: 0, x2: 169.5, y2: 100 }); line({ x1: 30.5, y1: 50, x2: 169.5, y2: 50 });
    cv.append(sv('line', { x1: 100, y1: -3, x2: 100, y2: 103, stroke: '#14201c', 'stroke-width': 2, 'stroke-dasharray': '2 1.2' }));
    const trail = sv('path', { fill: 'none', stroke: '#d6f23a', 'stroke-width': 1.8, 'stroke-dasharray': '3.5 2', opacity: 1 }); cv.append(trail);
    const marks = sv('g'), pl = sv('g'); cv.append(marks, pl);
    const shadow = sv('ellipse', { rx: 2, ry: 1, fill: 'rgba(0,0,0,.35)' }), ball = sv('circle', { r: 1.8, fill: '#d6f23a', stroke: '#14201c', 'stroke-width': .4 }); cv.append(shadow, ball);
    el.querySelector('.court').append(svg);
    const go = el.querySelector('.go'), box = el.querySelector('.shots'); let cur = D.shots[0], raf = 0;
    const place = (x, y, h) => { ball.setAttribute('cx', tall ? x - h * 6 : x); ball.setAttribute('cy', tall ? y : y - h * 6); ball.setAttribute('r', (1.6 + h * 2.2).toFixed(2)); shadow.setAttribute('cx', x); shadow.setAttribute('cy', y + 1); };
    const end = () => { const g = cur.path[cur.path.length - 1]; place(g.to[0], g.to[1], 0); };
    function draw() {
      cancelAnimationFrame(raf); pl.innerHTML = ''; marks.innerHTML = '';
      const dot = (x, y, fill, ink, ch, sq) => { pl.append(sq ? sv('rect', { x: x - 7.4, y: y - 7.4, width: 14.8, height: 14.8, rx: 1.2, fill, stroke: ink, 'stroke-width': .7 }) : sv('circle', { cx: x, cy: y, r: 6.6, fill, stroke: ink, 'stroke-width': .6 }));
        const tx = sv('text', { x, y: y + 2.7, 'text-anchor': 'middle', 'font-size': 7.8, 'font-weight': 700, fill: ink, 'font-family': 'system-ui,sans-serif', transform: tall ? `rotate(-90 ${x} ${y})` : '' }); tx.textContent = ch; pl.append(tx); };
      cur.us.forEach(([x, y]) => dot(x, y, '#f08a43', '#3a1a05', t.you));
      cur.them.forEach(([x, y]) => dot(x, y, '#f1f6f4', '#0a3b3a', t.opp, true));
      let d = ''; cur.path.forEach((g, i) => { for (let k = 0; k <= 24; k++) { const [x, y] = seg(g, k / 24); d += `${i || k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `; } }); trail.setAttribute('d', d);
      cur.path.forEach((g) => { if (g.bounce || g.glass) { const p = g.bounceAt ? seg(g, g.bounceAt) : g.to; marks.append(sv('path', { d: `M${p[0] - 2} ${p[1] - 2}L${p[0] + 2} ${p[1] + 2}M${p[0] + 2} ${p[1] - 2}L${p[0] - 2} ${p[1] + 2}`, stroke: '#f7c56a', 'stroke-width': 1.6 })); } });
      const g0 = cur.path[0]; place(g0.from[0], g0.from[1], 0);
      el.querySelector('.p').style.width = cur.pace + '%'; el.querySelector('.h').style.width = cur.height + '%';
      el.querySelector('.nm').textContent = `${L(cur.name)}: ${L(cur.kind)}`; el.querySelector('.tx').textContent = L(cur.text); el.querySelector('.rt').textContent = L(cur.route);
      go.textContent = t.play; go.disabled = false; if (reduce) { end(); go.hidden = true; }
      box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === cur.id)));
    }
    function run() { // runs the shot once, then stops where it ends (WCAG 2.2.2)
      cancelAnimationFrame(raf); const total = cur.path.reduce((a, g) => a + g.t, 0); let t0 = null; go.disabled = true;
      const step = (ts) => { if (t0 === null) t0 = ts; const e = (ts - t0) / 1000; if (e >= total) { end(); go.textContent = t.again; go.disabled = false; return; }
        let acc = 0; for (const g of cur.path) { if (e <= acc + g.t) { const [x, y, h] = seg(g, (e - acc) / g.t); place(x, y, h); break; } acc += g.t; } raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    D.shots.forEach((s) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = s.id; b.textContent = L(s.name); b.addEventListener('click', () => { cur = s; draw(); }); box.append(b); });
    go.addEventListener('click', run); draw();
  }
  function main() { const els = document.querySelectorAll('[data-padel-shots]'); if (!els.length) return; const st = document.createElement('style'); st.textContent = css; document.head.append(st); els.forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main); else main();
})();
