/* ---------- footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
navToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileNav.classList.remove('open'));
});

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

/* ---------- 3D tilt on cards ---------- */
document.querySelectorAll('[data-tilt]').forEach(card => {
  const media = card.querySelector('.card-media');
  const strength = 10;
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    media.style.transform = `rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(px * strength).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    media.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
});

/* ---------- WebGL organic blob hero ---------- */
(function initBlob() {
  const canvas = document.getElementById('blobCanvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) return;

  const vertSrc = `
    attribute vec2 aPos;
    void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }
  `;

  const fragSrc = `
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;

    float ball(vec2 uv, vec2 c, float r){
      float d2 = dot(uv - c, uv - c);
      float t = clamp(1.0 - d2 / (r * r), 0.0, 1.0);
      return t * t * t;
    }

    float field(vec2 uv, float t){
      vec2 c1 = vec2(sin(t * 0.22) * 0.34 + 0.22, cos(t * 0.18) * 0.20 + 0.02);
      vec2 c2 = vec2(cos(t * 0.16 + 2.1) * 0.28 + 0.30, sin(t * 0.27 + 1.3) * 0.24 - 0.06);
      vec2 c3 = vec2(sin(t * 0.20 + 4.2) * 0.24 + 0.16, cos(t * 0.14 + 2.6) * 0.26 + 0.10);
      vec2 c4 = uMouse * 0.35 + vec2(0.20, 0.0);
      float f = 0.0;
      f += ball(uv, c1, 0.30);
      f += ball(uv, c2, 0.24);
      f += ball(uv, c3, 0.20);
      f += ball(uv, c4, 0.16);
      return f;
    }

    void main(){
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      float t = uTime;

      float f = field(uv, t);

      float e = 0.0018;
      float fx = field(uv + vec2(e, 0.0), t) - field(uv - vec2(e, 0.0), t);
      float fy = field(uv + vec2(0.0, e), t) - field(uv - vec2(0.0, e), t);
      vec3 normal = normalize(vec3(-fx * 26.0, -fy * 26.0, 1.0));

      vec3 lightDir = normalize(vec3(0.5, 0.8, 0.6));
      float diff = max(dot(normal, lightDir), 0.0);
      float spec = pow(max(dot(reflect(-lightDir, normal), vec3(0.0, 0.0, 1.0)), 0.0), 30.0);
      float rim = pow(1.0 - clamp(normal.z, 0.0, 1.0), 3.0);

      float shape = smoothstep(0.5, 0.92, f);

      vec3 deep  = vec3(0.086, 0.106, 0.070);
      vec3 mid   = vec3(0.208, 0.250, 0.163);
      vec3 light = vec3(0.360, 0.420, 0.270);
      vec3 amber = vec3(0.741, 0.560, 0.290);
      vec3 cream = vec3(0.949, 0.929, 0.886);

      vec3 blobColor = mix(deep * 1.15, light, diff);
      blobColor = mix(blobColor, mid, 0.25);
      blobColor += amber * rim * 0.38;
      blobColor = mix(blobColor, cream, spec * 0.8);

      vec3 bg = mix(deep, deep * 0.55, length(uv));
      vec3 color = mix(bg, blobColor, shape);

      color *= smoothstep(1.35, 0.15, length(uv));

      gl_FragColor = vec4(color, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  const vert = compile(gl.VERTEX_SHADER, vertSrc);
  const frag = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vert || !frag) return;

  const program = gl.createProgram();
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return;
  }
  gl.useProgram(program);

  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'uRes');
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uMouse = gl.getUniformLocation(program, 'uMouse');

  let mouse = { x: 0, y: 0 };
  let mouseTarget = { x: 0, y: 0 };

  const heroEl = document.querySelector('.hero');
  heroEl.addEventListener('mousemove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    mouseTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseTarget.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const w = Math.floor(heroEl.clientWidth * dpr);
    const h = Math.floor(heroEl.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();

  function frame(now) {
    resize();
    mouse.x += (mouseTarget.x - mouse.x) * 0.04;
    mouse.y += (mouseTarget.y - mouse.y) * 0.04;

    const t = prefersReducedMotion ? 0 : (now - start) / 1000;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
