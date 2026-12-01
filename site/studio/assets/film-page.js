/* Mounts the film named by the page's #film element. */
(function () { const el = document.getElementById('film'); Padel.film.mount(el, el.dataset.src).then((f) => { window.PadelFilm = f; }).catch((e) => { el.textContent = 'The film could not be loaded: ' + e.message; }); })();
