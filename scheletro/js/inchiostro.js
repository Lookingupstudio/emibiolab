/* Emi BioLab · inchiostro di alginato (dalla reference vandanar.design, 25/11/2026)
   Una goccia chiara segue il mouse allungandosi; il clic ne lascia cadere altre che si muovono piano.
   Il titolo grande si inverte quando ci passa sopra. */
(function () {
  const box = document.getElementById('vd-inchiostro'); if (!box) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = innerWidth, H = innerHeight, mx = W * .72, my = H * .32;
  const R = Math.max(50, Math.min(W, H) * .085), coda = [], gocce = [];
  const cerchio = r => { const i = document.createElement('i'); i.style.width = i.style.height = r * 2 + 'px'; box.appendChild(i); return i; };
  [1, .82, .68, .55, .44].forEach((f, k) => coda.push({ el: cerchio(R * f), r: R * f, x: mx, y: my, lag: .16 - k * .025 }));
  const goccia = (x, y, r) => { gocce.push({ el: cerchio(r), r, x, y, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, t: Math.random() * 6 }); if (gocce.length > 14) gocce.shift().el.remove(); };
  goccia(W * .86, H * .2, R * .5); goccia(W * .55, H * .55, R * .38); goccia(W * .1, H * .78, R * .45);
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; goccia(e.clientX, e.clientY, R * (.35 + Math.random() * .45)); });
  addEventListener('resize', () => { W = innerWidth; H = innerHeight; });
  (function giro() {
    coda.forEach((c, k) => {
      const px = k ? coda[k - 1].x : mx, py = k ? coda[k - 1].y : my, f = still ? 1 : Math.max(.04, c.lag);
      c.x += (px - c.x) * f; c.y += (py - c.y) * f;
      c.el.style.transform = `translate(${c.x - c.r}px,${c.y - c.r}px)`;
    });
    gocce.forEach(g => {
      if (!still) { g.t += .01; g.x += g.vx + Math.sin(g.t) * .15; g.y += g.vy + Math.cos(g.t * .8) * .15;
        const dx = coda[0].x - g.x, dy = coda[0].y - g.y; if (Math.hypot(dx, dy) < R * 3) { g.x += dx * .004; g.y += dy * .004; } }
      g.el.style.transform = `translate(${g.x - g.r}px,${g.y - g.r}px)`;
    });
    requestAnimationFrame(giro);
  })();
})();
