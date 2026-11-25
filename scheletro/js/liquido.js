/* Emi BioLab · home liquida (25/11/2026)
   1. Sfondo come inchiostro nell'acqua: colori della palette che scorrono e si mescolano
      piano (rumore "piegato" su se stesso); il mouse li sposta appena, come un dito nell'acqua.
   2. Schede "liquid glass": il vetro rifrange lo sfondo (dove il browser lo permette),
      la luce segue il mouse e al passaggio la scheda si gonfia come una goccia.
   Senza WebGL o con "riduci movimento": gradiente fermo. */
(function () {
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.style.background = '#1d2125';
  document.body.style.background = 'transparent';

  /* ---------- 1. sfondo liquido ---------- */
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  Object.assign(cv.style, { position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh', zIndex: '-1', pointerEvents: 'none', display: 'block' });
  document.body.prepend(cv);
  const gl = !ridotto && cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) {
    cv.style.background = 'radial-gradient(90% 80% at 70% 25%,#2f4b53 0%,rgba(47,75,83,0) 70%),radial-gradient(60% 60% at 15% 85%,rgba(183,198,195,.14),rgba(0,0,0,0) 70%),#1d2125';
  } else {
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `precision mediump float;
uniform vec2 ris;uniform float t;uniform vec2 topo;uniform vec2 spinta;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=r*p*2.02+3.1;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/ris; vec2 q=uv; q.x*=ris.x/ris.y;
  vec2 m=topo; m.x*=ris.x/ris.y;
  /* il dito nell'acqua: vicino al mouse il liquido viene trascinato nella direzione del movimento */
  float vicino=exp(-length(q-m)*3.2);
  q-=spinta*vicino*.35;
  float tt=t*.035;
  vec2 a=vec2(fbm(q*1.3+vec2(0.,tt)),fbm(q*1.3+vec2(5.2,-tt*.8)));
  vec2 b=vec2(fbm(q*1.6+a*1.8+vec2(1.7,9.2)+tt*.6),fbm(q*1.6+a*1.8+vec2(8.3,2.8)-tt*.5));
  float f=fbm(q*1.2+b*2.2);
  vec3 laguna=vec3(.114,.129,.145);   /* #1d2125 */
  vec3 petrolio=vec3(.184,.294,.325); /* #2f4b53 */
  vec3 seaglass=vec3(.718,.776,.765); /* #B7C6C3 */
  vec3 lilla=vec3(.659,.631,.733);    /* #A8A1BB */
  vec3 col=laguna;
  col=mix(col,petrolio,smoothstep(.3,.9,f)*.85);
  col=mix(col,seaglass,smoothstep(.62,.95,b.x*f*1.25)*.16);
  col=mix(col,lilla,smoothstep(.6,.95,a.y*f*1.3)*.12);
  /* filamenti chiari sottili dove il liquido si piega */
  col+=seaglass*pow(smoothstep(.02,.0,abs(b.y-.55)),2.)*.012;
  col*=.92+.08*uv.y;
  gl_FragColor=vec4(col,1.);
}`;
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = k => gl.getUniformLocation(pr, k);
    const uRis = u('ris'), uT = u('t'), uTopo = u('topo'), uSp = u('spinta');
    const scala = 0.5;
    const misura = () => { cv.width = Math.max(1, innerWidth * scala); cv.height = Math.max(1, innerHeight * scala); gl.viewport(0, 0, cv.width, cv.height); };
    addEventListener('resize', misura); misura();
    let mx = .5, my = .5, sx = 0, sy = 0, vx = 0, vy = 0;
    addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth, ny = 1 - e.clientY / innerHeight;
      vx += (nx - mx) * 6; vy += (ny - my) * 6; mx = nx; my = ny;
    }, { passive: true });
    const t0 = performance.now();
    (function giro() {
      vx *= .94; vy *= .94; sx += (vx - sx) * .08; sy += (vy - sy) * .08;
      gl.uniform2f(uRis, cv.width, cv.height); gl.uniform1f(uT, (performance.now() - t0) / 1000);
      gl.uniform2f(uTopo, mx, my); gl.uniform2f(uSp, sx, sy);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!document.hidden) requestAnimationFrame(giro); else document.addEventListener('visibilitychange', () => requestAnimationFrame(giro), { once: true });
    })();
  }

  /* ---------- 2. liquid glass ---------- */
  // filtro SVG di rifrazione: deforma quello che c'è dietro al vetro (Chrome/Edge); gli altri browser usano solo la sfocatura
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="vetro-liquido" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="rumore"/>
      <feGaussianBlur in="rumore" stdDeviation="2" result="morbido"/>
      <feDisplacementMap in="SourceGraphic" in2="morbido" scale="38" xChannelSelector="R" yChannelSelector="G"/>
    </filter></svg>`);
  const chromium = !!(navigator.userAgentData && navigator.userAgentData.brands.some(b => /Chromium/.test(b.brand)));
  if (chromium) document.documentElement.classList.add('rifrazione');

  // la luce del vetro segue il mouse
  document.querySelectorAll('.home-porte .porta, .home-striscia .mini').forEach(el => {
    const vetro = el.querySelector('.foto') || el;
    el.addEventListener('pointermove', e => {
      const r = vetro.getBoundingClientRect();
      vetro.style.setProperty('--lx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      vetro.style.setProperty('--ly', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  });
})();
