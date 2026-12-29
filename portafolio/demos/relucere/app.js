(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = m => 'https://wa.me/529995071873?text=' + encodeURIComponent(m);

/* anillo de fotos en 3D, se puede arrastrar */
const fotos = ['piel','mascarilla','rostro','brocha','descanso'], N = 10, anillo = $('#anillo');
anillo.innerHTML = Array.from({ length: N }, (_, i) => `<img src="./img/${fotos[i % 5]}.jpg" alt="" draggable="false">`).join('');
let giro = 0, vel = .12, x0 = null;
function acomodar() { const R = innerWidth < 900 ? 270 : 620; [...anillo.children].forEach((im, i) => im.style.transform = `rotateY(${i * 36}deg) translateZ(${R}px)`); anillo.style.transform = `translateZ(${-R * .7}px) rotateX(-7deg) rotateY(${giro}deg)`; }
acomodar();
$('.portada').addEventListener('pointerdown', e => x0 = e.clientX);
addEventListener('pointerup', () => x0 = null);
addEventListener('pointermove', e => { if (x0 !== null) { vel = (e.clientX - x0) * .25; x0 = e.clientX; } });

/* tratamientos */
const tr = [
 ['Faciales','mascarilla','Limpieza, hidratación y cuidado de la piel.','Relajante; puede haber presión al hacer extracciones.','Piel fresca. Usa protector solar.'],
 ['Láser','rostro','Rejuvenecimiento de textura y apariencia.','Calor y pequeños piquetes, según la intensidad.','Enrojecimiento temporal. Cero sol directo.'],
 ['Microneedling','brocha','Microcanales que estimulan la piel para mejorar su textura.','Presión y cosquilleo; se puede usar anestesia tópica.','Rojez de uno a tres días, sin maquillaje el primero.'],
 ['Rellenos dérmicos','piel','Volumen y contorno, previa valoración.','Piquetes breves en puntos precisos.','Puede haber inflamación o moretón unos días.'],
 ['Reafirmación de piel','descanso','Para flacidez en rostro o cuerpo.','Calor gradual en la zona.','Cambios progresivos en semanas.'],
 ['Corporales','descanso','Según tu objetivo, previa valoración.','Depende de la técnica que se elija.','Te indican cuidados e hidratación.']];
function ver(i) { const t = tr[i]; $$('#lista button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#t-img').src = `./img/${t[1]}.jpg`; $('#t-p').textContent = t[2]; $('#t-s').textContent = t[3]; $('#t-d').textContent = t[4]; $('#t-a').href = wa(`Hola, quiero información de: ${t[0].toLowerCase()}.`); if (!quieto) gsap.fromTo('#t-img', { clipPath: 'inset(100% 0 0 0)', scale: 1.2 }, { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: .8, ease: 'power3.out', overwrite: true }); }
tr.forEach((t, i) => { const li = document.createElement('li'); li.innerHTML = `<button>${t[0]}</button>`; const b = li.firstChild; b.onclick = b.onmouseenter = () => { if (b.getAttribute('aria-pressed') !== 'true') ver(i); }; $('#lista').append(li); }); ver(0);

/* test de piel */
const preg = [['¿Qué te gustaría mejorar?', ['Se ve apagada o reseca','Poros, marcas o textura','Líneas o falta de volumen','Flacidez']], ['¿Cuántos días puedes estar con la piel roja?', ['Ninguno','Uno o dos','Los que hagan falta']], ['¿Te has hecho algo antes?', ['Es mi primera vez','Solo faciales','Sí, varios tratamientos']]];
let r = [];
function quiz() {
  const q = $('#quiz'), n = r.length;
  if (n < 3) q.innerHTML = `<div class="avance"><i style="width:${n / 3 * 100 + 8}%"></i></div><h3>${preg[n][0]}</h3>` + preg[n][1].map((o, i) => `<button class="opc" data-i="${i}">${o}</button>`).join('');
  else {
    let s = ['Facial de hidratación','Microneedling','Valoración para rellenos','Tratamiento reafirmante'][r[0]];
    if (r[1] === 0 && r[0] === 1) s = 'Facial de limpieza profunda';
    if (r[1] === 2 && r[0] === 1) s = 'Valoración para láser';
    q.innerHTML = `<p>Puedes empezar preguntando por</p><h3>${s}</h3><p>${r[2] === 0 ? 'Como es tu primera vez, pide que te expliquen cada paso.' : 'Cuenta qué te hiciste y hace cuánto.'} La recomendación final sale de la valoración.</p><p><a class="btn" target="_blank" rel="noopener" href="${wa(`Hola, hice el test de piel y quiero preguntar por: ${s.toLowerCase()}.`)}">Enviar por WhatsApp</a></p><button class="opc" data-i="-1">Volver a empezar</button>`;
  }
  q.querySelectorAll('.opc').forEach(b => b.onclick = () => { if (+b.dataset.i < 0) r = []; else r.push(+b.dataset.i); quiz(); if (!quieto) gsap.from('#quiz > *', { x: 60, autoAlpha: 0, stagger: .05 }); });
}
quiz();

const m = $('#manifiesto'); m.innerHTML = m.textContent.split(' ').map(p => `<span>${p}</span>`).join(' ');
const pal = [...m.children];
function capas() {
  let i = 0; $$('.capas li').forEach((l, n) => { if (l.getBoundingClientRect().top < innerHeight * .55) i = n; });
  $$('#corte g[data-c]').forEach(g => g.classList.toggle('on', +g.dataset.c === i));
  const rc = m.getBoundingClientRect(), k = (innerHeight * .85 - rc.top) / (rc.height + innerHeight * .2);
  if (!quieto) pal.forEach((s, n) => s.style.opacity = n / pal.length < k ? 1 : .14);
}
addEventListener('scroll', capas, { passive: true }); capas();

if (quieto) return;
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ lerp: .09 }); lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
gsap.ticker.add(() => { giro += vel; vel += (.12 - vel) * .05; acomodar(); });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));
gsap.from('#anillo img', { autoAlpha: 0, y: 200, stagger: .07, duration: 1.2, ease: 'power3.out' });
gsap.from('.portada h1', { letterSpacing: '.4em', autoAlpha: 0, duration: 1.8, ease: 'power3.out' });
$$('h2').filter(h => !h.closest('.marea')).forEach(x => gsap.from(x, { y: 80, autoAlpha: 0, filter: 'blur(14px)', duration: 1.1, scrollTrigger: { trigger: x, start: 'top 90%' } }));
gsap.fromTo('.marea', { clipPath: 'circle(8% at 50% 50%)' }, { clipPath: 'circle(100% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: '.marea', start: 'top bottom', end: 'top 10%', scrub: true } });
$$('.marea span').forEach((s, i) => gsap.fromTo(s, { xPercent: i % 2 ? -35 : 35 }, { xPercent: i % 2 ? 12 : -12, ease: 'none', scrollTrigger: { trigger: '.marea', start: 'top bottom', end: 'bottom top', scrub: true } }));
const pop = (sel, trig, v) => gsap.from(sel, { ...v, stagger: .09, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: trig, start: 'top 85%' } });
pop('#lista li', '#lista', { x: -120, autoAlpha: 0 }); pop('.cols>div', '.cols', { y: 180, autoAlpha: 0 }); pop('.franja img', '.franja', { scaleY: 0 }); pop('details', '.preguntas', { y: 50, autoAlpha: 0 });
pop('.mosaico article', '.mosaico', { y: 130, scale: .85, autoAlpha: 0 });
gsap.from('.enorme', { yPercent: 80, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
