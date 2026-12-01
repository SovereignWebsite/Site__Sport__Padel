/* Studio home: a looping demo of one library play. Still, if the visitor prefers reduced motion. */
(function () {
  'use strict';
  const play = Padel.LIBRARY.find((p) => p.id === 'lob-to-take-net');
  const ui = Padel.mount(document.getElementById('demo'), { play, loop: true, exports: false });
  ui.controls.append(Padel.el('a', { class: 'btn', href: '/studio/play/?id=' + play.id }, 'Open this play'));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ui.ctrl.play(); else ui.ctrl.seek(1.6);
})();
