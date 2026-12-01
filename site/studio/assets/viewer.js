/* The play viewer: a library play (?id=) or a play carried in the link (#p=). */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const AUDIO = ['lob-to-take-net', 'bandeja-and-recovery', 'chiquita', 'back-glass-defence', 'serve-and-move-in', 'through-the-middle'];
  const theme = new URLSearchParams(location.search).get('theme');
  const ui = Padel.mount($('stage'), { theme: Padel.THEMES[theme] ? theme : undefined });
  async function load() {
    let got = null;
    try { got = await Padel.fromLocation(Padel.LIBRARY); } catch (e) { $('summary').textContent = e.message; return; }
    if (!got) got = { play: Padel.LIBRARY[0], from: 'library' };
    const p = got.play;
    document.title = `${p.title}: Padel Studio`;
    $('title').textContent = p.title; $('summary').textContent = p.summary || '';
    $('kind').textContent = got.from === 'link' ? 'A shared play' : `Tactics library${p.level ? ' · ' + p.level : ''}`;
    const about = $('about'); about.textContent = '';
    if (got.from === 'library' && AUDIO.includes(p.id)) {
      const a = Padel.el('audio', { controls: '', preload: 'none', src: `/tactics/audio/${p.id}.mp3`, 'aria-label': `The coach's talk on ${p.title}` });
      about.append(Padel.el('h2', {}, 'Listen to the coach'), a, Padel.el('p', { class: 'muted' }, 'An AI voice (ElevenLabs, voice "Alice") reading the explanation below. Play the animation alongside it, or step through it while you listen.'));
    }
    for (const para of p.explanation || []) about.append(Padel.el('p', {}, para));
    if (p.notes) { about.append(Padel.el('h2', {}, 'Coach\'s notes')); for (const para of String(p.notes).split(/\n{2,}/)) about.append(Padel.el('p', {}, para)); }
    about.append(Padel.el('p', { class: 'note' }, got.from === 'link' ? 'This play came inside the link you opened. It was made by whoever shared it; the studio has not checked it. ' + (p.source ? 'Its source note: ' + p.source : '') : p.source || ''));
    ui.setPlay(p);
    ui.ctrl.seek(0);
    $('edit').href = got.from === 'link' ? '/studio/editor/' + location.hash : '/studio/editor/?id=' + encodeURIComponent(p.id);
  }
  addEventListener('hashchange', load);
  load();
})();
