/* Emi BioLab · sfondo a gradienti leggeri (25/11/2026)
   Fondo scuro con tre macchie di colore morbide (petrolio, sea glass, lilla)
   che si spostano con lo scroll e respirano appena anche da ferme. */
(function () {
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  Object.assign(cv.style, { position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh', zIndex: '-1', pointerEvents: 'none', display: 'block' });
  document.body.prepend(cv);
  document.documentElement.style.background = '#1d2125';
  document.body.style.background = 'transparent';
  const cx = cv.getContext('2d');
  const D = Math.min(1, devicePixelRatio || 1) * 0.6;           // mezza risoluzione: è tutto sfumato
  function size() { cv.width = innerWidth * D; cv.height = innerHeight * D; }
  size(); addEventListener('resize', size);
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const macchie = [
    { c: '47,75,83',    x: [.78, .22, .62], y: [.25, .62, .2],  r: [.75, .9, .65], a: .55 }, // petrolio
    { c: '183,198,195', x: [.18, .7, .35],  y: [.78, .3, .82],  r: [.5, .6, .7],   a: .15 }, // sea glass
    { c: '168,161,187', x: [.55, .88, .15], y: [.08, .85, .45], r: [.45, .55, .5], a: .13 }  // lilla
  ];
  const tra = (v, t) => { const k = t * 2, i = Math.min(1, Math.floor(k)), f = k - i; return v[i] + (v[i + 1] - v[i]) * f; };
  let prog = 0;
  function giro(tempo) {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    prog += (p - prog) * 0.06;                                    // segue lo scroll con calma
    const W = cv.width, H = cv.height;
    cx.globalCompositeOperation = 'source-over'; cx.fillStyle = '#1d2125'; cx.fillRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    macchie.forEach((m, i) => {
      const ond = ridotto ? 0 : Math.sin(tempo * 0.00022 + i * 2.1) * 0.035;
      const x = (tra(m.x, prog) + ond) * W, y = (tra(m.y, prog) - ond) * H, r = tra(m.r, prog) * Math.max(W, H);
      const g = cx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${m.c},${m.a})`); g.addColorStop(1, `rgba(${m.c},0)`);
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    });
    cx.globalCompositeOperation = 'source-over';
    if (!ridotto) requestAnimationFrame(giro);
  }
  requestAnimationFrame(giro);
  if (ridotto) addEventListener('scroll', () => requestAnimationFrame(giro), { passive: true });
})();
