(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const F = (n, f) => `img/dib/${f}.webp`;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* órbita */
const orb = ['Limpieza','Blanqueamiento','Carillas','Coronas','Extracciones','Cáncer oral','Curetaje'];
const enlaces = orb.map(t => { const a = document.createElement('a'); a.href = '#precios'; a.textContent = t; $('#orbita').append(a); return a; });
function girar(t) {
  const r = $('#orbita').clientWidth * .42;
  enlaces.forEach((a, i) => { const k = i / orb.length * 6.283 + t * .15; a.style.transform = `translate(-50%,-50%) translate(${Math.cos(k) * r}px,${Math.sin(k) * r}px)`; });
}
girar(0);

/* frenos */
const frenos = [['Me da miedo','Avísanos al llegar. Podemos explicar cada paso antes de hacerlo y parar cuando levantes la mano.'],['Seguro sale caro','La primera visita empieza en $300 y sabes el costo antes de decidir.'],['No me duele, no hace falta','Muchas caries y problemas de encía avanzan sin dolor. Revisar temprano suele ser más sencillo.'],['Hace años que no voy','Nadie te va a regañar. Se empieza por donde estás.'],['Me van a sacar el diente','Primero se busca conservarlo. La extracción se plantea cuando no hay otra buena opción.'],['No tengo tiempo','Una revisión semestral ocupa menos que atender una urgencia.']];
frenos.forEach(f => { const b = document.createElement('button'); b.textContent = f[0]; b.setAttribute('aria-pressed', false); b.onclick = () => { $$('.nube button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#resp').textContent = f[1]; }; $('#nube').append(b); });

/* dentadura */
const tipos = {
  ic: ['Incisivo central','Corta los alimentos. Es lo primero que se ve al sonreír.','Usa hilo entre ellos: ahí se acumula placa.', 16, 26],
  il: ['Incisivo lateral','Ayuda a cortar y completa la sonrisa.','Cepilla la cara de atrás, se olvida seguido.', 14, 24],
  ca: ['Canino','El colmillo. Desgarra y guía la mordida.','Si notas desgaste puede que aprietes los dientes.', 17, 26],
  p1: ['Primer premolar','Sujeta y tritura.','Sus surcos guardan comida.', 19, 24],
  p2: ['Segundo premolar','Sigue triturando antes de las muelas.','Revisa que el hilo pase sin romperse.', 20, 24],
  m1: ['Primera muela','Hace la mayor fuerza al masticar. Sale hacia los 6 años.','Muy propensa a caries en niños.', 26, 28],
  m2: ['Segunda muela','Termina de moler.','Inclina el cepillo para llegar al fondo.', 25, 26],
  m3: ['Muela del juicio','La última en salir, o nunca sale.','Si duele o sale chueca, se valora su cirugía.', 22, 23] };
const orden = ['ic','il','ca','p1','p2','m1','m2','m3'];
let svg = '';
[[240, -1, 'superior'], [280, 1, 'inferior']].forEach(([cy, dir, arc]) => [-1, 1].forEach(lado => {
  let ang = 0;
  orden.forEach((k, i) => {
    const [n, , , w, h] = tipos[k];
    const paso = w / 117; ang += paso / 2 + (i ? tipos[orden[i - 1]][3] / 234 : 0);
    const a = Math.min(ang, 1.75), x = 200 + lado * Math.sin(a) * 150, y = cy + dir * Math.cos(a) * 205 - dir * 10;
    const giro = -dir * lado * a * 57;
    const W = w / 2, H = h / 2;
    const forma = k[0] === 'i' ? `M${-W} ${-H*.5}Q${-W} ${-H} 0 ${-H}Q${W} ${-H} ${W} ${-H*.5}Q${W*.85} ${H} 0 ${H}Q${-W*.85} ${H} ${-W} ${-H*.5}Z`
      : k === 'ca' ? `M0 ${-H*1.1}Q${W} ${-H*.7} ${W} 0Q${W*.8} ${H} 0 ${H}Q${-W*.8} ${H} ${-W} 0Q${-W} ${-H*.7} 0 ${-H*1.1}Z`
      : `M${-W} ${-H*.45}C${-W} ${-H*1.05} ${-W*.3} ${-H*1.1} 0 ${-H*.8}C${W*.3} ${-H*1.1} ${W} ${-H*1.05} ${W} ${-H*.45}Q${W*.82} 0 ${W} ${H*.45}C${W} ${H*1.05} ${W*.3} ${H*1.1} 0 ${H*.8}C${-W*.3} ${H*1.1} ${-W} ${H*1.05} ${-W} ${H*.45}Q${-W*.82} 0 ${-W} ${-H*.45}Z`;
    const surco = k[0] === 'i' ? `M${-W*.65} ${-H*.45}Q0 ${-H*.7} ${W*.65} ${-H*.45}` : k === 'ca' ? `M0 ${-H*.7}V${H*.3}M${-W*.45} 0Q0 ${H*.4} ${W*.45} 0`
      : k[0] === 'p' ? `M${-W*.55} 0Q0 ${H*.2} ${W*.55} 0M0 ${-H*.45}V${H*.45}` : `M${-W*.6} 0Q0 ${H*.18} ${W*.6} 0M0 ${-H*.6}V${H*.6}M${-W*.45} ${-H*.45}L0 0L${W*.45} ${-H*.45}M${-W*.45} ${H*.45}L0 0L${W*.45} ${H*.45}`;
    svg += `<g class="d" tabindex="0" role="button" aria-label="${n} ${arc}" data-k="${k}" transform="translate(${x} ${y}) rotate(${giro}) scale(1.5)"><path class="base" d="${forma}"/><path class="surco" d="${surco}"/></g>`;
    ang += 2 / 117;
  });
}));
$('#arco').innerHTML = `<defs><radialGradient id="marfil" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE4F7"/></radialGradient></defs>
<path d="M62 245C55 95 110 32 200 32S345 95 338 245Z" fill="#F7B4C0"/><path d="M62 275C55 425 110 488 200 488S345 425 338 275Z" fill="#F7B4C0"/>
<path d="M108 235C110 140 145 90 200 90S290 140 292 235Z" fill="#EE93A6"/><path d="M200 110V225M165 140q35 14 70 0M155 172q45 16 90 0M150 204q50 16 100 0" fill="none" stroke="#DD7C92" stroke-width="4" stroke-linecap="round"/>
<path d="M120 285C118 390 150 430 200 430S282 390 280 285Q200 260 120 285Z" fill="#E5677F"/><path d="M200 292V400" stroke="#C94C66" stroke-width="5" stroke-linecap="round"/>` + svg;
function diente(p) { $$('#arco .d').forEach(x => x.classList.toggle('on', x === p)); const t = tipos[p.dataset.k]; $('#d-n').textContent = p.getAttribute('aria-label'); $('#d-f').textContent = t[1]; $('#d-c').textContent = t[2]; }
$$('#arco .d').forEach(p => { p.onclick = p.onmouseenter = p.onfocus = () => diente(p); });

/* corte del diente */
const partes = [['Esmalte','La capa blanca de fuera y el tejido más duro del cuerpo. No se regenera: lo que se pierde hay que protegerlo o reponerlo.'],['Dentina','Debajo del esmalte. Es más blanda y tiene canales diminutos; cuando queda expuesta aparece la sensibilidad.'],['Pulpa','El centro vivo del diente. Si la caries llega aquí suele doler fuerte y se trata con pulpectomía o pulpotomía.'],['Nervios y vasos','Entran por la punta de la raíz. Dan sensibilidad y alimentan al diente.'],['Encía','Sella y protege la raíz. Si sangra, hay inflamación que conviene revisar.'],['Hueso','Sostiene las raíces. La enfermedad de encías avanzada lo va perdiendo, muchas veces sin dolor.']];
function parte(i) { $('#corte').classList.add('sel'); $$('#corte g[data-p]').forEach(g => g.classList.toggle('on', +g.dataset.p === i)); $$('#partes button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#parte-p').textContent = partes[i][1]; }
partes.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p[0]; b.onclick = () => parte(i); $('#partes').append(b); });
$$('#corte g[data-p]').forEach(g => g.onclick = g.onmouseenter = () => parte(+g.dataset.p));
parte(0);

/* tratamientos */
const tr = [
 ['Higiene bucodental','Quita placa y sarro que el cepillo no alcanza.',['Dura aproximadamente una sesión','Puede haber sensibilidad ligera','Recomendada cada seis meses'],'$500','Toothbrush','toothbrush','#8EF0CF'],
 ['Blanqueamiento dental','Aclara el tono de tus dientes naturales.',['Primero se revisan caries y encías','No cambia el color de resinas ni coronas','Evita café y tabaco los primeros días'],'desde $2,000','Sparkles','sparkles','#D9E8FF'],
 ['Carillas de porcelana','Láminas delgadas que cambian forma y color.',['Se diseña según tu cara y mordida','Requiere preparar un poco el diente','Se cuidan como un diente: hilo y revisión'],'$3,000 a $4,000','Tooth','tooth','#FFD3C4'],
 ['Coronas y reconstrucción','Devuelven forma y fuerza a un diente dañado.',['Reconstrucción cuando queda buen diente','Corona cuando hay que cubrirlo completo','Se ajusta tu mordida al colocarla'],'$650 a $4,000','Crown','crown','#FFE89A'],
 ['Cirugía del tercer molar','Retiro de la muela del juicio.',['Valoración y radiografía antes','Frío y comida blanda después','No uses popote los primeros días'],'$800','Magnifying glass tilted left','magnifying_glass_tilted_left','#C9B8FF']];
$('#cartas').innerHTML = tr.map((t, i) => `<article class="carta" style="--i:${i};--c:${t[6]}"><div><h3>${t[0]}</h3><p>${t[1]}</p><ul>${t[2].map(x => `<li>${x}</li>`).join('')}</ul><a class="btn" target="_blank" rel="noopener" href="https://wa.me/529995014177?text=${encodeURIComponent('Hola, quiero informes de: ' + t[0].toLowerCase() + '.')}">Preguntar por esto</a></div><figure><img src="${F(t[4], t[5])}" alt=""><figcaption>${t[3]}</figcaption></figure></article>`).join('');

/* cronómetro */
let reloj;
$('#iniciar').onclick = () => {
  if (reloj) { clearInterval(reloj); reloj = 0; fin('Detenido', 'Iniciar cronómetro'); return; }
  const z = ['Arriba a la derecha','Arriba a la izquierda','Abajo a la izquierda','Abajo a la derecha'];
  const t0 = Date.now(); $('#iniciar').textContent = 'Detener'; $('#cepillo').classList.add('va');
  reloj = setInterval(() => {
    const s = Math.min(120, (Date.now() - t0) / 1000), q = Math.ceil(120 - s);
    $('#seg').textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`;
    $('#zona').textContent = z[Math.min(3, Math.floor(s / 30))];
    $('.esfera').style.setProperty('--p', s / 1.2);
    if (s >= 120) { clearInterval(reloj); reloj = 0; fin('¡Listo! Ahora el hilo dental', 'Empezar de nuevo'); }
  }, 250);
};
function fin(msg, btn) { $('#zona').textContent = msg; $('#iniciar').textContent = btn; $('#cepillo').classList.remove('va'); }

/* precios */
const precios = [['Primera visita','desde $300'],['Visitas sucesivas','desde $200'],['Prevención en salud bucal','$200'],['Higiene bucodental','$500'],['Curetaje','$500'],['Reconstrucción dental','$650'],['Pulpectomía o pulpotomía','$400'],['Exodoncia','desde $600'],['Cirugía del tercer molar','$800'],['Blanqueamiento dental','desde $2,000'],['Carillas de porcelana','$3,000 a $4,000'],['Coronas estéticas','$3,000 a $4,000'],['Alargamiento de corona','$500'],['Cirugía mucogingival','$500'],['Cirugía de quistes dentarios','$2,000'],['Detección de cáncer oral','$500'],['Biopsia oral','$1,000'],['Diagnóstico histopatológico','$2,000']];
const pintar = q => $('#dl').innerHTML = precios.filter(p => p[0].toLowerCase().includes(q.toLowerCase())).map(p => `<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join('') || '<div><dt>No está en la lista. Pregúntanos por WhatsApp.</dt></div>';
$('#buscar').oninput = e => pintar(e.target.value); pintar('');

if (quieto) return;
gsap.registerPlugin(ScrollTrigger);
gsap.ticker.add(girar);
const lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));
/* carga */
const c = $('#carga'), o = { v: 0 }; c.style.display = 'grid';
gsap.to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => c.querySelector('b').textContent = String(Math.round(o.v)).padStart(3, '0') + ' %',
  onComplete: () => { gsap.to(c, { yPercent: -100, duration: .7, ease: 'power4.inOut' }); gsap.from('h1', { y: 90, autoAlpha: 0, duration: 1, delay: .3 }); gsap.from('.centro', { scale: 0, rotate: -40, transformOrigin: '50% 50%', duration: 1.4, delay: .4, ease: 'elastic.out(1,.5)' }); } });
const palabras = ['sonrisa', 'mordida', 'salud', 'sonrisa']; let n = 0;
setInterval(() => { n = (n + 1) % 3; gsap.to('#palabra', { rotateX: 90, duration: .25, onComplete: () => { $('#palabra').textContent = palabras[n]; gsap.to('#palabra', { rotateX: 0, duration: .35 }); } }); }, 2600);
$$('h2').forEach(x => gsap.from(x, { y: 60, autoAlpha: 0, duration: .9, scrollTrigger: { trigger: x, start: 'top 90%' } }));
const pop = (sel, trig, v) => gsap.from(sel, { ...v, stagger: .07, duration: .9, ease: 'back.out(1.5)', scrollTrigger: { trigger: trig, start: 'top 85%' } });
pop('.nube button', '.nube', { scale: 0 }); pop('.visita li', '.visita ol', { y: 160, rotate: 8, autoAlpha: 0 }); pop('.fotos img', '.fotos', { scale: .6, autoAlpha: 0 }); pop('details', '.preguntas', { x: -80, autoAlpha: 0 });
gsap.from('#arco .d', { autoAlpha: 0, stagger: .025, scrollTrigger: { trigger: '#arco', start: 'top 80%' } });
$$('.carta figure img').forEach(i => gsap.fromTo(i, { rotate: -25, y: 90 }, { rotate: 12, y: -20, ease: 'none', scrollTrigger: { trigger: i.closest('.carta'), start: 'top bottom', end: 'top top', scrub: true } }));
pop('.bento article', '.bento', { y: 120, scale: .9, autoAlpha: 0 }); gsap.from('#corte g[data-p]', { y: -90, stagger: .1, duration: .9, ease: 'back.out(1.5)', scrollTrigger: { trigger: '#corte', start: 'top 85%' } });
gsap.from('.enorme', { yPercent: 80, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
