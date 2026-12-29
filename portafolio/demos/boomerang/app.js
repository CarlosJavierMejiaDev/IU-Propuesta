(() => {
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const COLORES = ['#FFC61A', '#FF4D2E', '#12B886', '#FFFFFF', '#8B46E8', '#E6397F'];
if (quieto) $$('svg').forEach(s => s.pauseAnimations && s.pauseAnimations());

/* ---------- confeti ---------- */
const cf = $('#confeti'), cx = cf.getContext('2d');
let papeles = [];
const medirCf = () => { cf.width = innerWidth; cf.height = innerHeight; };
addEventListener('resize', medirCf); medirCf();
function confeti(x, y, n = 60) {
  if (quieto) return;
  for (let i = 0; i < n; i++) papeles.push({ x, y, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 2, a: Math.random() * 6, c: COLORES[i % COLORES.length], v: 90 });
}
gsap.ticker.add(() => {
  if (!papeles.length) return;
  cx.clearRect(0, 0, cf.width, cf.height);
  papeles = papeles.filter(p => --p.v > 0);
  papeles.forEach(p => {
    p.vy += .45; p.vx *= .98; p.x += p.vx; p.y += p.vy; p.a += .25;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-6, -4, 12, 8 * Math.abs(Math.cos(p.a))); cx.restore();
  });
});

/* ---------- alberca de pelotas ---------- */
function alberca() {
  const cv = $('#pelotas'), render = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const escena = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -1000, 1000);
  escena.add(new THREE.HemisphereLight(0xffffff, 0x333377, .85));
  const luz = new THREE.DirectionalLight(0xffffff, .55); luz.position.set(-1, 2, 2); escena.add(luz);
  const N = innerWidth < 850 ? 110 : 230;
  const malla = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshPhongMaterial({ shininess: 70, specular: 0x555555 }), N);
  escena.add(malla);
  let W, H, R;
  const b = [];
  function medir() {
    W = cv.clientWidth; H = cv.clientHeight;
    render.setSize(W, H, false); cam.right = W; cam.top = H; cam.updateProjectionMatrix();
    R = Math.max(14, Math.min(46, Math.sqrt(W * H * .3 / (N * 3.14))));
  }
  addEventListener('resize', medir); medir();
  for (let i = 0; i < N; i++) {
    const x = Math.random() * W, y = quieto ? Math.random() * H * .3 : H + Math.random() * H * 1.6;
    b.push({ x, y, ax: x, ay: y, r: .72 + Math.random() * .38 });
    malla.setColorAt(i, new THREE.Color(COLORES[i % COLORES.length]));
  }
  const raton = { x: -999, y: -999 };
  const situar = e => { const c = cv.getBoundingClientRect(); raton.x = e.clientX - c.left; raton.y = H - (e.clientY - c.top); };
  cv.addEventListener('pointermove', situar);
  cv.addEventListener('pointerleave', () => raton.x = -999);
  cv.addEventListener('pointerdown', e => {
    situar(e);
    b.forEach(p => { const dx = p.x - raton.x, dy = p.y - raton.y, d = Math.hypot(dx, dy) || 1; if (d < 240) { const f = (1 - d / 240) * 34; p.ax -= dx / d * f; p.ay -= dy / d * f + f * .7; } });
    confeti(e.clientX, e.clientY, 40);
  });
  let visible = true;
  new IntersectionObserver(x => visible = x[0].isIntersecting).observe(cv);
  const m = new THREE.Matrix4();
  function paso() {
    for (const p of b) {
      const vx = (p.x - p.ax) * .985, vy = (p.y - p.ay) * .985;
      p.ax = p.x; p.ay = p.y; p.x += vx; p.y += vy - .55;
      const dx = p.x - raton.x, dy = p.y - raton.y, d = Math.hypot(dx, dy), min = p.r * R + 55;
      if (d < min && d > 0) { p.x += dx / d * (min - d) * .2; p.y += dy / d * (min - d) * .2; }
    }
    for (let k = 0; k < 3; k++) {
      for (let i = 0; i < N; i++) {
        const p = b[i], rp = p.r * R;
        for (let j = i + 1; j < N; j++) {
          const q = b[j], min = rp + q.r * R, dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
          if (d2 < min * min && d2 > 0) { const d = Math.sqrt(d2), s = (min - d) / d * .45; p.x -= dx * s; p.y -= dy * s; q.x += dx * s; q.y += dy * s; }
        }
        if (p.x < rp) p.x = rp; if (p.x > W - rp) p.x = W - rp; if (p.y < rp) p.y = rp;
      }
    }
  }
  if (quieto) for (let i = 0; i < 200; i++) paso();
  gsap.ticker.add(() => {
    if (!visible) return;
    if (!quieto) paso();
    b.forEach((p, i) => { const r = p.r * R; malla.setMatrixAt(i, m.makeScale(r, r, r).setPosition(p.x, p.y, 0)); });
    malla.instanceMatrix.needsUpdate = true;
    render.render(escena, cam);
  });
}
try { alberca(); } catch (e) { console.error(e); }

/* ---------- letras sueltas ---------- */
const partir = el => { el.innerHTML = [...el.textContent].map(c => `<i aria-hidden="true">${c}</i>`).join(''); };
$('h1').setAttribute('aria-label', '¡Aquí es la fiesta!');
$$('h1 span').forEach(partir); partir($('.enorme'));

/* ---------- globos ---------- */
$$('.globos li').forEach((li, i) => {
  const texto = li.textContent;
  li.style.setProperty('--c', ['#2B3BF0', '#FF4D2E', '#12B886', '#8B46E8', '#F08C00', '#E6397F'][i % 6]);
  li.style.setProperty('--d', `${-i * .7}s`);
  li.innerHTML = `<button class="globo" aria-label="Reventar globo ${i + 1}"></button><span class="premio" aria-live="polite">${texto}</span>`;
  li.firstChild.onclick = () => reventar(li);
});
function reventar(li) {
  if (li.classList.contains('reventado')) return;
  const c = li.getBoundingClientRect();
  confeti(c.left + c.width / 2, c.top + c.height / 2, 45);
  li.classList.add('reventado');
}
$('#todos').onclick = () => $$('.globos li').forEach((li, i) => setTimeout(() => reventar(li), i * 130));

/* ---------- invitación ---------- */
const form = $('#form'), gente = $('#gente');
gente.innerHTML = Array.from({ length: 100 }, (_, i) => `<i style="--c:${COLORES.filter(c => c !== '#FFFFFF')[i % 5]}"></i>`).join('');
function boleto() {
  const d = new FormData(form), n = +d.get('n'), f = d.get('f');
  $('#cuantos').textContent = n;
  $('#b-tipo').textContent = d.get('t');
  $('#b-nombre').textContent = d.get('q').trim() || '¡Te invito!';
  $('#b-fecha').textContent = f ? new Date(f + 'T12:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Elige la fecha';
  [...gente.children].forEach((x, i) => x.classList.toggle('si', i < n));
}
form.f.min = new Date().toLocaleDateString('en-CA');
form.oninput = boleto; boleto();
form.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(form), c = (e.submitter || form.querySelector('button')).getBoundingClientRect();
  confeti(c.left + c.width / 2, c.top, 140);
  const quien = d.get('q').trim();
  open('https://wa.me/529991961466?text=' + encodeURIComponent(`Hola, quiero consultar disponibilidad en Boomerang el ${d.get('f').split('-').reverse().join('/')}: ${d.get('t').toLowerCase()}${quien ? ' de ' + quien : ''}, ${d.get('n')} invitados.`), '_blank', 'noopener');
};

/* ---------- lista ---------- */
const casillas = $$('#pendientes input');
casillas.forEach(c => c.onchange = () => {
  const n = casillas.filter(x => x.checked).length;
  $('#cuenta').textContent = n === 10 ? '¡Todo listo!' : `${n} de 10`;
  $('#barra').style.width = n * 10 + '%';
  if (n === 10) confeti(innerWidth / 2, innerHeight * .6, 180);
});

/* ---------- scroll ---------- */
if (quieto) { $('.volador').style.display = 'none'; return; }
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ lerp: .09 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));

gsap.from('h1 i', { y: -220, rotate: () => gsap.utils.random(-60, 60), autoAlpha: 0, stagger: .045, duration: 1.3, ease: 'bounce.out' });
gsap.from('.rotulo p, .rotulo .btn', { scale: 0, delay: .9, stagger: .15, duration: .7, ease: 'back.out(2)' });
gsap.to('.rotulo', { yPercent: -35, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.alberca', start: 'top top', end: '70% top', scrub: true } });

/* cintas sin fin, aceleran con el scroll */
const cintas = $$('.cinta p').map((p, i) => {
  p.textContent = p.textContent.repeat(4);
  return gsap.fromTo(p, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 30, ease: 'none', repeat: -1 });
});
let empuje = 1;
lenis.on('scroll', e => empuje = 1 + Math.min(8, Math.abs(e.velocity) * .25));
gsap.ticker.add(() => { empuje += (1 - empuje) * .04; cintas.forEach(t => t.timeScale(empuje)); });

const riel = $('.riel'), largo = () => riel.scrollWidth - document.documentElement.clientWidth;
const lado = gsap.to(riel, { x: () => -largo(), ease: 'none', scrollTrigger: { trigger: '.juegos', start: 'top top', end: () => '+=' + largo(), pin: true, scrub: .6, invalidateOnRefresh: true } });
$$('.juego').forEach(c => gsap.fromTo(c, { rotate: 9, y: 90, scale: .85 }, { rotate: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: lado, start: 'left right', end: 'left 45%', scrub: true } }));

$$('h2').filter(h => !h.closest('.riel')).forEach(h => gsap.from(h, { scale: .5, rotate: -4, autoAlpha: 0, duration: 1, ease: 'elastic.out(1,.55)', scrollTrigger: { trigger: h, start: 'top 90%' } }));
gsap.from('.globos li', { y: 260, autoAlpha: 0, stagger: .08, duration: 1.4, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.globos', start: 'top 85%' } });
$$('.mural img').forEach(i => gsap.fromTo(i, { yPercent: -i.dataset.v, rotate: i.dataset.v / 3 }, { yPercent: +i.dataset.v, rotate: -i.dataset.v / 5, ease: 'none', scrollTrigger: { trigger: '.mural', start: 'top bottom', end: 'bottom top', scrub: true } }));
gsap.from('.boleto', { rotate: -25, x: 200, autoAlpha: 0, duration: 1.3, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.boleto', start: 'top 85%' } });
gsap.from('iframe', { clipPath: 'circle(0% at 50% 50%)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: 'iframe', start: 'top 80%' } });
gsap.from('.enorme i', { yPercent: 120, rotate: 40, stagger: .05, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: 'footer', start: 'top 80%' } });

gsap.from('.rueda article', { y: 220, rotate: 14, autoAlpha: 0, stagger: .1, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.rueda', start: 'top 85%' } });
$$('.tarde li').forEach((li, i) => gsap.from(li, { x: i % 2 ? 300 : -300, autoAlpha: 0, scrollTrigger: { trigger: li, start: 'top 95%', end: 'top 65%', scrub: true } }));
gsap.from('#pendientes li', { x: 200, autoAlpha: 0, stagger: .06, scrollTrigger: { trigger: '#pendientes', start: 'top 80%' } });
gsap.from('.invitados img', { scale: 0, delay: 1.2, stagger: .15, duration: 1, ease: 'elastic.out(1,.5)' });

gsap.from('.mosaico article', { scale: .7, y: 100, autoAlpha: 0, stagger: .08, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.mosaico', start: 'top 85%' } });

/* el boomerang va y vuelve mientras bajas */
const vol = $('.volador');
gsap.ticker.add(() => {
  const s = scrollY, w = document.documentElement.clientWidth, h = innerHeight, k = s / h * 1.3;
  const x = (w - vol.clientWidth) * (.5 - .5 * Math.cos(k * 1.7)), y = h * .5 + Math.sin(k * 3.1) * h * .34;
  vol.style.transform = `translate(${x}px,${y}px) rotate(${s * .7}deg)`;
  vol.style.opacity = Math.min(1, Math.max(0, (s - h * .5) / (h * .3)));
});
})();
