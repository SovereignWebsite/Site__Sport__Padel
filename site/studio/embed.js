/* Padel Studio embed: show an animated padel play on any page, with one script tag and one element.
     <div data-padel-play="lob-to-take-net" data-theme="chalk" data-view="top"></div>
     <script src="https://padel.sport.sovereignweb.site/studio/embed.js" defer></script>
   data-padel-play: a library play id, or a whole play link (https://.../studio/play/#p=...).
   data-theme: studio (default), chess, broadcast, chalk, print or arcade.  data-view: behind (default) or top.
   data-figures="on" draws the players as stick figures with a racket (figures.js; on one element, it applies to every play on the page).
   Words drawn on the court stay at 1rem or more on any screen (legible.js).
   data-render="3d" draws the play on a 3D court with WebGL (court3d.js): drag to turn it; data-camera orbit (default), behind, side or top;
   data-spin="off" stops the slow turn; data-background="transparent" lets the page show through; data-theme="night" for a floodlit look.
   With reduced motion it shows one still moment and does not play by itself. Without WebGL it falls back to the 2D court.
   data-render="heat" draws a still heat map from above: where each pair stood during the play, with the ball's path.
   data-size="large" makes the controls larger (1.15rem text, 48 px buttons) for readers who need it.
   data-controls="off" hides the buttons; data-autoplay="on" plays it in a loop (not when the visitor prefers reduced motion).
   No cookies, no tracking: the script loads the studio's own files from the same place it came from. Made by b.padel.studio. */
(function () {
  'use strict';
  const me = document.currentScript; const base = new URL('.', me ? me.src : location.href).href; // .../studio/
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const css = `.padel-embed{font:1rem/1.5 system-ui,sans-serif;max-width:100%;container-type:inline-size}
.padel-embed .play-title{margin:0 0 .35rem;font-weight:700;font-size:1.05rem;line-height:1.3}@container (min-width:520px){.padel-embed .play-title{display:none}}
.padel-embed .stage{border-radius:10px;overflow:hidden;background:#0d1b24}.padel-embed canvas{display:block;width:100%;height:auto}
.padel-embed .controls{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .5rem;padding:.5rem 0}
.padel-embed .controls .grow{flex:1 1 10rem;display:flex;align-items:center;gap:.4rem}.padel-embed input[type=range]{width:100%;font-size:1rem}
.padel-embed label{font-size:1rem}.padel-embed button,.padel-embed select,.padel-embed .btn{white-space:nowrap;font:inherit;font-size:1rem;min-height:40px;padding:.2rem .6rem;border-radius:6px;border:1px solid rgba(127,127,127,.5);background:transparent;color:inherit;cursor:pointer;text-decoration:none}
.padel-embed .time{font:600 1.15rem/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}.padel-embed .caption,.padel-embed .status{margin:.2rem 0;font-size:1rem}
.padel-embed .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.padel-embed .credit{font-size:1rem;margin:.2rem 0 0}.padel-embed .stage.has-toggle{position:relative}.padel-embed .stage.has-toggle.toggle-moved{padding-top:0!important}.padel-embed .stage.has-toggle .stage-toggle{position:absolute;margin:0;width:auto;height:auto;max-width:none;text-transform:none;letter-spacing:normal;box-shadow:none;text-shadow:none;top:.5rem;right:.5rem;min-height:40px;padding:.15rem .7rem;border-radius:6px;border:1px solid rgba(255,255,255,.55);background:rgba(5,10,20,.78);color:#fff;font:600 1rem/1.2 system-ui,sans-serif;cursor:pointer;z-index:2}.padel-embed .stage.has-toggle .stage-toggle:focus-visible{outline:3px solid #fff;outline-offset:2px}.padel-embed[data-controls=off] .controls,.padel-embed[data-controls=off] .caption{display:none}
.padel-embed .stage.has-toggle .stage-toggle{min-width:6.8em;text-align:center;white-space:nowrap}.padel-embed .stage.has-toggle~.controls button.primary{display:none}.padel-embed input[type=range]{color:inherit;accent-color:currentColor}.padel-embed .controls3d{display:flex;gap:.8rem;align-items:center;flex-wrap:wrap;margin:.5rem 0 0}.padel-embed .btn3d{font:600 1rem/1.2 system-ui,sans-serif;min-height:44px;padding:.3rem .9rem;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer}.padel-embed .btn3d:focus-visible{outline:3px solid currentColor;outline-offset:2px}.padel-embed .hint3d{font-size:1rem;opacity:.85}@container (max-width:520px){.padel-embed .stage.has-toggle{padding-top:2.6rem}.padel-embed .stage.has-toggle .stage-toggle{top:0;right:0}.padel-embed[data-size=large] .stage.has-toggle{padding-top:3.1rem}}.padel-embed .stage.has-toggle.view-top{padding-top:2.6rem}.padel-embed .stage.has-toggle.view-top .stage-toggle{top:0;right:0}.padel-embed[data-size=large] .stage.has-toggle.view-top{padding-top:3.1rem}@container (max-width:400px){.padel-embed .controls .grow{flex-basis:100%}.padel-embed .controls{row-gap:.6rem}}
.padel-embed .controls:empty{display:none}@container (max-width:400px){.padel-embed[data-size=large] .controls{background:#f7f5ef;color:#111;border-radius:10px;padding:.7rem;margin-top:.5rem}.padel-embed[data-size=large] .controls button,.padel-embed[data-size=large] .controls select{background:#fff;color:#111;border:2px solid #333}.padel-embed[data-size=large] .controls .time,.padel-embed[data-size=large] .controls label{color:#111}.padel-embed[data-size=large] .controls input[type=range]{accent-color:#0b5cad}}
.padel-embed[data-size=large] button,.padel-embed[data-size=large] select,.padel-embed[data-size=large] label,.padel-embed[data-size=large] .btn{font-size:1.15rem;min-height:48px;padding:.25rem .8rem}.padel-embed[data-size=large] .time{font-size:1.3rem}.padel-embed[data-size=large] .caption,.padel-embed[data-size=large] .status,.padel-embed[data-size=large] .credit{font-size:1.15rem}.padel-embed[data-size=large] .stage.has-toggle .stage-toggle{font-size:1.15rem;min-height:48px}.padel-embed[data-size=large] input[type=checkbox]{width:1.4rem;height:1.4rem}`;
  async function main() {
    const els = [...document.querySelectorAll('[data-padel-play]')]; if (!els.length) return;
    if (!window.Padel || !window.Padel.Renderer) { await load(base + 'assets/padel.js'); await load(new URL('../tactics/plays.js', base).href); await load(base + 'assets/ui.js'); }
    if (!window.Padel.LIBRARY.some((p) => p.id === 'vibora')) await load(new URL('../tactics/plays-more.js', base).href); // plays added after the films pinned plays.js
    if (els.some((e) => e.dataset.render === '3d') && !window.Padel.Court3D) await load(base + 'assets/court3d.js');
    if (els.some((e) => e.dataset.render === 'heat') && !window.Padel.Heat) await load(base + 'assets/heat.js');
    if (els.some((e) => e.dataset.figures === 'on') && !window.Padel.Renderer.prototype._figures) await load(base + 'assets/figures.js');
    if (!window.Padel.Renderer.prototype._legible) await load(base + 'assets/legible.js'); // words on the court stay 1rem or more on phones (design.b round 9)
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    for (const el of els) {
      const ref = el.dataset.padelPlay; let play = Padel.LIBRARY.find((p) => p.id === ref);
      if (!play && /#p=/.test(ref)) { try { play = await Padel.decode(ref.split('#p=')[1]); if (Padel.validate(play).length) play = null; } catch (e) { play = null; } }
      el.classList.add('padel-embed');
      if (!play) { el.textContent = 'This padel play could not be found.'; continue; }
      // on a small embed the play's title is shown above the court, where it can wrap, instead of on the drawing (design.b round 12)
      el.append(Object.assign(document.createElement('p'), { className: 'play-title', textContent: play.title || 'Untitled play' }));
      const stage = document.createElement('div'); stage.className = 'stage'; el.append(stage);
      if (el.dataset.render === 'heat' && window.Padel.Heat) { // a still heat map of the play, from above
        Padel.Heat(stage, play, { theme: ['print', 'night'].includes(el.dataset.theme) ? el.dataset.theme : 'studio' }); stage.style.cssText = 'background:transparent;box-shadow:none;border:0;aspect-ratio:auto';
        el.append(Object.assign(document.createElement('p'), { className: 'caption', textContent: 'Where each pair stood during the play: the stronger the colour, the longer they were there. A1 and A2 share one colour, B1 and B2 the other. The dashed line is the ball; the circles show where each player ended.' }));
        el.append(Object.assign(document.createElement('p'), { className: 'credit', innerHTML: `Drawn with the <a href="${play.id ? `${base}play/?id=${encodeURIComponent(play.id)}` : base}">Padel Studio</a>. ${play.id ? 'General coaching knowledge, not a claim about a real player.' : ''}` }));
        continue;
      }
      if (el.dataset.render === '3d' && window.Padel.Court3D) { // a 3D court with WebGL; the 2D court below if WebGL is missing
        if (el.dataset.background === 'transparent') stage.style.cssText = 'background:transparent;box-shadow:none;border:0';
        const cap = Object.assign(document.createElement('p'), { className: 'caption' }); cap.setAttribute('aria-live', 'off');
        const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn3d', textContent: '\u25B6 Play' });
        const view = Padel.Court3D(stage, play, { autoplay: el.dataset.autoplay === 'on', loop: el.dataset.loop !== 'off', transparent: el.dataset.background === 'transparent', camera: el.dataset.camera || 'orbit', spin: el.dataset.spin !== 'off', theme: el.dataset.theme === 'night' ? 'night' : 'studio',
          onCaption: (c) => { if (cap.textContent !== c) cap.textContent = c; }, onState: (on) => { btn.textContent = on ? '\u23F8 Pause' : '\u25B6 Play'; btn.setAttribute('aria-label', on ? 'Pause the animation' : 'Play the animation'); } });
        if (view) {
          btn.setAttribute('aria-label', 'Play the animation'); btn.addEventListener('click', () => (view.isPlaying() ? view.pause() : view.play()));
          const row = Object.assign(document.createElement('div'), { className: 'controls3d' }); row.append(btn, Object.assign(document.createElement('span'), { className: 'hint3d', textContent: 'Drag the court to turn it.' }));
          if (el.dataset.controls !== 'off') el.append(row, cap);
          if (view.isPlaying()) btn.textContent = '\u23F8 Pause';
          const link3 = `${base}play/?id=${encodeURIComponent(play.id || '')}`;
          el.append(Object.assign(document.createElement('p'), { className: 'credit', innerHTML: `Animated in 3D with the <a href="${play.id ? link3 : base}">Padel Studio</a>. ${play.id ? 'General coaching knowledge, not a claim about a real player.' : ''}` }));
          continue;
        }
      }
      const ui = Padel.mount(stage, { play, theme: el.dataset.theme, view: el.dataset.view || 'behind', loop: el.dataset.autoplay === 'on', exports: false });
      const link = play.id ? `${base}play/?id=${play.id}` : `${base}play/#p=${ref.split('#p=')[1]}`;
      el.append(Object.assign(document.createElement('p'), { className: 'credit', innerHTML: `Animated with the <a href="${link}">Padel Studio</a>. ${play.id ? 'General coaching knowledge, not a claim about a real player.' : ''}` }));
      if (el.dataset.autoplay === 'on' && !matchMedia('(prefers-reduced-motion: reduce)').matches) ui.ctrl.play();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', main); else main();
})();
