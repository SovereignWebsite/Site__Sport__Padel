/* Watch page: a video plays in place only when the visitor presses play. Until then nothing is loaded from YouTube.
   On press, the card becomes a youtube-nocookie.com iframe with referrerpolicy="no-referrer", so YouTube is not told
   which page it is on, and any cookies belong to the frame, never to this site. Without JavaScript each card is a plain
   link to the video on YouTube. Kept by b.site.padel. */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.yt[data-yt]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute('data-yt');
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = a.getAttribute('data-title') || 'Padel video';
    f.width = '560'; f.height = '315';
    f.referrerPolicy = 'no-referrer';
    f.setAttribute('referrerpolicy', 'no-referrer');
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', '');
    f.className = 'yt-frame';
    a.replaceWith(f);
    f.focus();
  });
})();
