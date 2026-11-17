/* Emi BioLab · Bio Archive
   Per aggiungere l'esperimento del mese basta copiare un blocco qui sotto e cambiare i testi.
   Campi: anno, mese, titolo, foto (in img/), testo (2-4 righe), substack, youtube, materiali (link, anche vuoti). */
var ESPERIMENTI = [
  { anno: 2026, mese: 'October', titolo: 'Pearl yarn', foto: 'img/filato-perlato.jpg',
    testo: 'Example entry. A softer bath and a longer rest gave a thread with a pearly shine.',
    substack: '', youtube: '', materiali: '' },
  { anno: 2026, mese: 'September', titolo: 'Green from the lagoon', foto: 'img/filato-verde.jpg',
    testo: 'Example entry. First tests with natural green pigments: what held and what faded.',
    substack: '', youtube: '', materiali: '' },
  { anno: 2026, mese: 'June', titolo: 'The blue bowl', foto: 'img/filato-ciotola-blu.jpg',
    testo: 'Example entry. Thickness and speed: how the hand changes the thread.',
    substack: '', youtube: '', materiali: '' },
  { anno: 2025, mese: 'November', titolo: 'Branches and light', foto: 'img/laguna-ramo-luce.jpg',
    testo: 'Example entry. Alginate on branches from the lagoon, left to dry in the sun.',
    substack: '', youtube: '', materiali: '' },
  { anno: 2025, mese: 'July', titolo: 'Hands in the bath', foto: 'img/mani-filato.jpg',
    testo: 'Example entry. Why the yarn stiffens, and the step that keeps it soft.',
    substack: '', youtube: '', materiali: '' },
  { anno: 2025, mese: 'March', titolo: 'First mixture', foto: 'img/mani-ciotola.jpg',
    testo: 'Example entry. Back to the basic recipe, measured again from zero.',
    substack: '', youtube: '', materiali: '' }
];

(function () {
  function scheda(e, i) {
    var a = document.createElement('a');
    a.className = 'exp-card';
    a.href = 'bio-archive.html#exp-' + i;
    a.setAttribute('data-i', i);
    a.innerHTML = '<div class="exp-img"><img loading="lazy" alt=""></div><p class="card-tag"></p><h3></h3>';
    a.querySelector('img').src = e.foto;
    a.querySelector('img').alt = e.titolo;
    a.querySelector('.card-tag').textContent = e.mese + ' ' + e.anno;
    a.querySelector('h3').textContent = e.titolo;
    return a;
  }

  // anteprima (pagina Research): le ultime N
  document.querySelectorAll('[data-archive]').forEach(function (box) {
    var n = +box.getAttribute('data-archive') || 3;
    ESPERIMENTI.slice(0, n).forEach(function (e, i) { box.appendChild(scheda(e, i)); });
  });

  // archivio completo, diviso per anno
  var arch = document.getElementById('archivio');
  if (!arch) return;
  var anni = [];
  ESPERIMENTI.forEach(function (e) { if (anni.indexOf(e.anno) < 0) anni.push(e.anno); });
  anni.forEach(function (y) {
    var h = document.createElement('h2'); h.className = 'archive-year'; h.textContent = y;
    var g = document.createElement('div'); g.className = 'archive-grid';
    ESPERIMENTI.forEach(function (e, i) { if (e.anno === y) g.appendChild(scheda(e, i)); });
    arch.appendChild(h); arch.appendChild(g);
  });

  var modal = document.getElementById('expModal');
  function link(href, testo) {
    var a = document.createElement('a');
    a.className = 'text-link'; a.textContent = testo;
    if (href) { a.href = href; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.href = '#'; a.setAttribute('data-placeholder', 'Link to add'); }
    return a;
  }
  function apri(i) {
    var e = ESPERIMENTI[i]; if (!e) return;
    document.getElementById('expImg').src = e.foto;
    document.getElementById('expImg').alt = e.titolo;
    document.getElementById('expWhen').textContent = e.mese + ' ' + e.anno;
    document.getElementById('expTitle').textContent = e.titolo;
    document.getElementById('expText').textContent = e.testo;
    var l = document.getElementById('expLinks'); l.innerHTML = '';
    l.appendChild(link(e.substack, 'Read the article on Substack'));
    l.appendChild(link(e.youtube, 'Watch the video on YouTube'));
    var m = document.getElementById('expMat');
    if (e.materiali) { m.href = e.materiali; m.removeAttribute('data-placeholder'); }
    modal.hidden = false; document.body.style.overflow = 'hidden';
  }
  function chiudi() { modal.hidden = true; document.body.style.overflow = ''; history.replaceState(null, '', location.pathname); }
  arch.addEventListener('click', function (ev) {
    var c = ev.target.closest('.exp-card'); if (!c) return;
    ev.preventDefault(); history.replaceState(null, '', '#exp-' + c.getAttribute('data-i')); apri(+c.getAttribute('data-i'));
  });
  modal.addEventListener('click', function (ev) { if (ev.target === modal || ev.target.closest('.exp-close')) chiudi(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !modal.hidden) chiudi(); });
  var m = location.hash.match(/^#exp-(\d+)$/); if (m) apri(+m[1]);
})();
