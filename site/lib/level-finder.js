/* Padel level finder: four questions, seven levels, an estimate. Kept by the Padel UK hub (b.site.padel).
     <div data-padel-levels></div>
     <script src="https://padel.sport.sovereignweb.site/lib/level-finder.js" defer></script>
   data-lang="en" or "pt" (default: the page's lang). data-heading="2" to "6" sets the title's heading level (default 3). data-next="https://.../coaches/" sets the "find a coach" link.
   Words and levels: /data/levels.json, from the padel coach template, general guidance only. No cookies, no tracking. */
(function () {
  'use strict';
  const me = document.currentScript; const base = new URL('..', me ? me.src : location.href).href;
  const W = { en: { title: 'Find your level', intro: 'Four questions. Your answers give an estimate on a seven-step ladder; a coach will place you properly.', est: 'Your estimate', lvl: 'Level {n}: {name}', next: 'Find a coach near you', note: 'An estimate only, from general guidance; not a rating.' },
              pt: { title: 'Descubra o seu nível', intro: 'Quatro perguntas. As respostas dão uma estimativa numa escada de sete degraus; um treinador avalia-o a sério.', est: 'A sua estimativa', lvl: 'Nível {n}: {name}', next: 'Encontre um treinador perto de si', note: 'Apenas uma estimativa, a partir de orientação geral; não é uma classificação.' } };
  const css = `.plf{font:inherit;max-width:44rem}.plf fieldset{border:1px solid rgba(127,127,127,.4);border-radius:10px;margin:0 0 .7rem;padding:.5rem .9rem .7rem}
.plf legend{font-weight:700;padding:0 .3rem}.plf label{display:flex;align-items:center;gap:.5rem;min-height:44px;cursor:pointer}
.plf input{width:1.2rem;height:1.2rem;flex:none}.plf .res{border-left:6px solid #d6f23a;padding:.6rem 1rem;margin:1rem 0;background:rgba(127,127,127,.08);border-radius:8px}
.plf .res strong{display:block;font-size:1.15rem}.plf .res{font-size:1rem}.plf ol{list-style:none;margin:.6rem 0;padding:0;display:grid;gap:.25rem}
.plf ol li{display:grid;grid-template-columns:2rem 1fr;gap:.6rem;align-items:start;padding:.4rem .5rem;border-radius:8px}
.plf ol li b{display:inline-grid;place-items:center;width:2rem;height:2rem;border-radius:50%;border:2px solid currentColor;font-weight:700}
.plf ol li[aria-current]{background:rgba(214,242,58,.25);outline:2px solid #6b7d00}.plf .small{font-size:1rem}`;
  async function mount(el) {
    const lang = (el.dataset.lang || document.documentElement.lang || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en';
    const t = W[lang], L = (o) => o[lang] || o.en;
    let D; try { D = await (await fetch(base + 'data/levels.json')).json(); } catch (e) { el.textContent = 'The level finder could not load.'; return; }
    const hn = /^[2-6]$/.test(el.dataset.heading || '') ? 'h' + el.dataset.heading : 'h3';
    const id = 'plf' + Math.random().toString(36).slice(2, 7);
    el.classList.add('plf');
    el.innerHTML = `<${hn} id="${id}-h">${t.title}</${hn}><p>${t.intro}</p><form aria-labelledby="${id}-h"></form><div class="res" role="status" aria-live="polite"></div><ol aria-label="${t.title}"></ol><p class="small">${t.note}</p>`;
    const f = el.querySelector('form'), res = el.querySelector('.res'), ol = el.querySelector('ol');
    D.quiz.forEach((q, qi) => {
      const fs = document.createElement('fieldset'); fs.innerHTML = `<legend>${L(q.q)}</legend>`;
      q.options.forEach((o, oi) => { const lab = document.createElement('label'); lab.innerHTML = `<input type="radio" name="${id}-q${qi}" value="${o.v}"${oi === (qi ? 1 : 0) ? ' checked' : ''}> ${L(o.label)}`; fs.append(lab); });
      f.append(fs);
    });
    D.levels.forEach((l, i) => { const li = document.createElement('li'); li.dataset.l = i + 1; li.innerHTML = `<b aria-hidden="true">${i + 1}</b><span><strong>${L(l.name)}.</strong> ${L(l.text)}</span>`; ol.append(li); });
    const next = el.dataset.next || (base + 'coaches/');
    const score = () => {
      const v = D.quiz.map((_, i) => Number((f.querySelector(`input[name="${id}-q${i}"]:checked`) || { value: 1 }).value));
      const n = Math.max(1, Math.min(D.levels.length, Math.round(v.reduce((a, b) => a + b, 0) / v.length)));
      ol.querySelectorAll('li').forEach((li) => { if (+li.dataset.l === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      res.innerHTML = `<span class="small">${t.est}</span><strong>${t.lvl.replace('{n}', n).replace('{name}', L(D.levels[n - 1].name))}</strong>${L(D.levels[n - 1].text)} <a href="${next}">${t.next}</a>`;
    };
    f.addEventListener('change', score); score();
  }
  function main() { const els = document.querySelectorAll('[data-padel-levels]'); if (!els.length) return; const st = document.createElement('style'); st.textContent = css; document.head.append(st); els.forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main); else main();
})();
