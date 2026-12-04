// Esc closes an open menu ("Choose a design", "Sovereign Website", the phone "Menu"), the coach help, a news fold or a Studio "more" fold, and puts focus back on its button.
// A tap outside closes the menus too. The pattern of Oscar's and Dima's sites. No cookies, no storage, no requests.
// The phone menu (design.b coach round 1, fix 5): without this script the links simply stay visible.
'use strict';
(() => {
  const btn = document.querySelector('.menubtn');
  const nav = document.getElementById('mainnav');
  const setNav = (open) => { if (!btn) return; btn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); };
  if (btn && nav) {
    document.documentElement.classList.add('menujs');
    btn.hidden = false;
    btn.addEventListener('click', () => setNav(btn.getAttribute('aria-expanded') !== 'true'));
  }
  const menus = () => document.querySelectorAll('details.picker[open], details.family-credit[open]');
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    for (const d of [...menus(), ...document.querySelectorAll('details.coachfold[open], details.handover[open], details.newsfold[open], details.more[open]')]) {
      const inside = d.contains(document.activeElement);
      d.open = false;
      const s = d.querySelector('summary');
      if (s && inside) s.focus();
    }
    if (btn && btn.getAttribute('aria-expanded') === 'true') { const inside = nav.contains(document.activeElement); setNav(false); if (inside) btn.focus(); }
  });
  document.addEventListener('click', (e) => {
    for (const d of menus()) if (!d.contains(e.target)) d.open = false;
    if (btn && btn.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !btn.contains(e.target)) setNav(false);
  });
})();
