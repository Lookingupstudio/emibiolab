/* Filo che si tesse lungo la pagina mentre si scorre.
   Corre nei margini e attraversa la pagina solo tra una sezione e l'altra,
   come una cucitura. Si disegna con lo scorrimento, niente animazioni automatiche. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var riduci = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg, filo, alone, perla, lunghezza = 0;

  function crea() {
    svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'filo');
    svg.setAttribute('aria-hidden', 'true');
    alone = document.createElementNS(NS, 'path');
    alone.setAttribute('class', 'filo-alone');
    filo = document.createElementNS(NS, 'path');
    filo.setAttribute('class', 'filo-linea');
    perla = document.createElementNS(NS, 'circle');
    perla.setAttribute('class', 'filo-perla');
    perla.setAttribute('r', '3.2');
    svg.appendChild(alone); svg.appendChild(filo); svg.appendChild(perla);
    document.body.appendChild(svg);
  }

  // numeri "a caso" ma sempre uguali, cosi' il filo non cambia a ogni visita
  var seme = 7;
  function caso() { seme = (seme * 16807) % 2147483647; return (seme - 1) / 2147483646; }

  // curva morbida che passa per tutti i punti (Catmull-Rom → Bezier)
  function curva(pt) {
    var d = 'M' + pt[0][0].toFixed(1) + ' ' + pt[0][1].toFixed(1);
    for (var i = 0; i < pt.length - 1; i++) {
      var p0 = pt[i - 1] || pt[i], p1 = pt[i], p2 = pt[i + 1], p3 = pt[i + 2] || p2;
      d += ' C ' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ', ' +
           (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ', ' +
           p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }

  function disegna() {
    seme = 7;
    var W = document.documentElement.clientWidth;
    var H = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var stretto = W < 700;
    var margine = stretto ? 14 : Math.max(36, (W - 1180) / 2 - 20);
    var ampio = stretto ? 10 : 46;

    var tagli = [];
    document.querySelectorAll('main > section, main > header, .site-footer').forEach(function (el) {
      var y = el.getBoundingClientRect().top + window.scrollY;
      if (y > 160 && y < H - 80) tagli.push(y);
    });
    tagli.sort(function (a, b) { return a - b; });
    tagli.push(H + 40);

    var pt = [[W * 0.72, -20]], lato = 1, y = 60, nodi = 0;
    tagli.forEach(function (t, i) {
      var base = lato > 0 ? W - margine : margine;
      // scende nel margine ondeggiando, con passo irregolare
      while (y < t - 120) {
        pt.push([base + (caso() - 0.5) * 2 * ampio * (lato > 0 ? 1 : 1), y]);
        y += 150 + caso() * 140;
      }
      if (t > H) return;
      // a volte fa un piccolo nodo, come un filo vero
      if (!stretto && nodi < 2 && caso() > 0.55) {
        var cx = base - lato * 30, cy = t - 90;
        pt.push([cx + lato * 10, cy - 26], [cx - lato * 22, cy - 6], [cx - lato * 4, cy + 22], [cx + lato * 22, cy + 2]);
        nodi++;
      }
      // attraversa tra due sezioni, con un'ansa larga
      var verso = lato > 0 ? margine : W - margine;
      var meta = (base + verso) / 2;
      pt.push([meta + (caso() - 0.5) * W * 0.3, t + (caso() - 0.5) * 40]);
      pt.push([verso, t + 110 + caso() * 60]);
      y = t + 260; lato = -lato;
    });
    pt.push([pt[pt.length - 1][0], H - 20]);

    var d = curva(pt);
    filo.setAttribute('d', d); alone.setAttribute('d', d);
    lunghezza = filo.getTotalLength();
    [filo, alone].forEach(function (p) { p.style.strokeDasharray = lunghezza + ' ' + lunghezza; });
    aggiorna();
  }

  function aggiorna() {
    if (!lunghezza) return;
    var H = svg.height.baseVal.value || 1;
    var vista = window.scrollY + window.innerHeight * 0.62;
    var quota = riduci ? 1 : Math.min(1, Math.max(0.02, vista / H));
    // il filo arriva fino a poco sotto il centro dello schermo
    var lo = lunghezza * quota;
    [filo, alone].forEach(function (p) { p.style.strokeDashoffset = lunghezza - lo; });
    var pt = filo.getPointAtLength(Math.max(0, lo - 1));
    perla.setAttribute('cx', pt.x); perla.setAttribute('cy', pt.y);
    perla.style.opacity = quota >= 1 ? 0 : 1;
  }

  var attesa;
  function ridisegna() { clearTimeout(attesa); attesa = setTimeout(disegna, 150); }

  function avvia() {
    crea(); disegna();
    window.addEventListener('scroll', function () { window.requestAnimationFrame(aggiorna); }, { passive: true });
    window.addEventListener('resize', ridisegna);
    window.addEventListener('load', ridisegna);
    if (window.ResizeObserver) new ResizeObserver(ridisegna).observe(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
