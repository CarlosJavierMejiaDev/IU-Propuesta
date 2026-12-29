(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const N = c => `img/dib/${c}.webp`;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

$('#manada').innerHTML = ['1f415','1f407','1f429','1f422','1f9ae','1f426','1f431','1f98e','1f994','1f415_200d_1f9ba'].map(c => `<img src="${N(c)}" alt="">`).join('');

/* triage */
const especies = [['perro','1f415'],['gato','1f431'],['conejo','1f407'],['ave','1f426'],['tortuga','1f422']];
const motivos = [
 ['No quiere comer','Anota desde cuándo y si bebe agua. Un gato o conejo que deja de comer un día completo necesita revisión pronto.','Su comida habitual y cambios recientes.'],
 ['Vómito o diarrea','Cuenta cuántas veces y si hay sangre. No le des medicamentos de personas.','Una foto y, si puedes, una muestra de heces.'],
 ['Golpe o herida','Muévelo lo menos posible y cubre la herida con una tela limpia. Mejor llama.','Qué pasó y a qué hora.', 1],
 ['Le cuesta respirar','Es urgencia. Llama ahora y ven sin esperar respuesta por mensaje.','Ventílalo y evita apretarle el pecho.', 1],
 ['Le toca vacuna','Debe estar sano el día de la vacuna.','Su cartilla.'],
 ['Baño o corte','Avisa si tiene nudos, alergias o le asusta la secadora.','Su shampoo si usa uno especial.']];
let esp = 0, mot = -1;
function armar() {
  $('#cara').src = N(especies[esp][1]);
  const e = especies[esp][0], m = motivos[mot];
  if (!m) return;
  $('#consejo').textContent = m[1]; $('#lleva').textContent = 'Trae: ' + m[2];
  $('.receta').classList.toggle('grave', !!m[3]);
  $('#enviar').href = 'https://wa.me/529993542059?text=' + encodeURIComponent(`Hola, mi ${e}: ${m[0].toLowerCase()}.`);
}
function grupo(cont, items, html, elegir) {
  items.forEach((it, i) => { const b = document.createElement('button'); b.innerHTML = html(it); b.setAttribute('aria-pressed', 'false'); b.onclick = () => { [...cont.children].forEach(x => x.setAttribute('aria-pressed', x === b)); elegir(i); armar(); }; cont.append(b); });
}
grupo($('#especies'), especies, e => `<img src="${N(e[1])}" alt="">${e[0]}`, i => esp = i);
grupo($('#motivos'), motivos, m => m[0], i => mot = i);

/* expedientes */
const exp = [
 ['Consulta general','1fa7a','Revisión cuando algo no anda bien, o una vez al año aunque se vea perfecto.',['Peso, temperatura y escucha del corazón','Revisión de boca, oídos, piel y ojos','Plan de estudios o tratamiento si hace falta'],'#0F4C43','#fff'],
 ['Vacunas y desparasitación','1f429','Medicina preventiva para cachorros y adultos.',['Calendario según edad y riesgo','Desparasitación interna periódica','Control de pulgas y garrapatas todo el año'],'#FF6B4A','#2b0c04'],
 ['Cirugía y anestesia','2728','Con valoración y estudios previos, y monitoreo.',['Ayuno según indicación médica','Después: collar, reposo y herida seca','Vuelve a revisión para retirar puntos'],'#F4B93E','#231800'],
 ['Hospitalización','1f415_200d_1f9ba','Para quien necesita cuidados continuos.',['Pregunta disponibilidad y horarios de informes','Deja un teléfono que sí contestes','Trae una manta que huela a casa'],'#BFEBD8','#0d2b27'],
 ['Limpieza dental','1f601','Profilaxis con valoración previa.',['Mal aliento y sarro son señales','Encías rojas o que sangran','Cepillado en casa con pasta para mascotas'],'#5B7CFA','#06103d'],
 ['Geriatría y rehabilitación','1f9ae','Para pacientes mayores o en recuperación, con cita.',['Chequeos cada seis meses desde los 7 años aprox.','Atención a peso, articulaciones y sed','Piso antiderrapante en casa ayuda mucho'],'#fff','#0d2b27'],
 ['Estética canina','1f338','Baño y corte.',['Cepíllalo antes para evitar nudos','El pelo corto no sustituye a la sombra','Revisión de uñas y oídos'],'#E9B8FF','#2a0838']];
$('#cajon').innerHTML = exp.map((x, i) => `<article class="folder" style="--i:${i};--c:${x[4]};--f:${x[5]}"><div class="pestana">${x[0].split(' ')[0]}</div><div class="hoja"><img src="${N(x[1])}" alt=""><div><h3>${x[0]}</h3><p>${x[2]}</p></div><ul>${x[3].map(l => `<li>${l}</li>`).join('')}</ul></div></article>`).join('');

/* columnas */
const al = [['Respira con dificultad','1f976','Boca abierta en reposo, lengua morada o esfuerzo al respirar.'],['No puede orinar','1f4a7','Va muchas veces al arenero o hace el intento sin lograrlo. En gatos machos es muy grave.'],['Convulsiones','26a1','Retira objetos, no metas la mano en su boca y toma el tiempo que dura.'],['Comió algo tóxico','1f525','Veneno, chocolate, medicamentos. No provoques el vómito; lleva el empaque.'],['Golpe de calor','1f975','Jadeo intenso y debilidad. Moja con agua fresca, no helada, y ven.']];
$('#columnas').innerHTML = al.map((a, i) => `<button class="${i ? '' : 'on'}"><b>${a[0]}</b><img src="${N(a[1])}" alt=""><span>${a[2]}</span></button>`).join('');
$$('#columnas button').forEach(b => b.onclick = b.onmouseenter = () => $$('#columnas button').forEach(x => x.classList.toggle('on', x === b)));

/* cartas */
const no = [['Chocolate','Contiene teobromina, que no eliminan bien. Puede afectar corazón y sistema nervioso.'],['Uvas y pasas','Pueden dañar los riñones de los perros, incluso en poca cantidad.'],['Cebolla y ajo','Dañan sus glóbulos rojos, crudos o guisados.'],['Xilitol','Edulcorante de chicles y dulces. Puede bajarles el azúcar de golpe.'],['Huesos cocidos','Se astillan y pueden perforar o atorarse.'],['Café y alcohol','Aceleran o deprimen su organismo peligrosamente.']];
$('#cartas').innerHTML = no.map(c => `<button class="carta" aria-pressed="false"><span><i>${c[0]}</i><i>${c[1]}</i></span></button>`).join('');
$$('.carta').forEach(c => c.onclick = () => c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'));

/* edad */
function edad() {
  const a = +$('#ed-a').value, gato = $('#ed-e').value === 'gato';
  $('#ed-n').textContent = a;
  $('#ed-r').textContent = a === 1 ? 15 : 24 + (a - 2) * (gato ? 4 : 5);
  $('#ed-t').textContent = 'Estimación orientativa; en perros cambia mucho según el tamaño.' + (a >= 7 ? ' Ya le tocan chequeos de adulto mayor.' : '');
}
$('#ed-a').oninput = $('#ed-e').onchange = edad; edad();

/* horario de Mérida */
const h = [[10,14],[8,19],[8,19],[8,19],[8,19],[8,19],[9,15]];
const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Merida' })), [ab, ci] = h[d.getDay()], t = d.getHours() + d.getMinutes() / 60, si = t >= ab && t < ci;
$('#estado').textContent = si ? `Abierto ahora, hasta las ${ci}:00` : 'Cerrado ahora. Revisa el horario abajo'; $('#estado').className = si ? 'si' : 'no';

if (quieto) return;
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));
const h1 = $('h1'); h1.setAttribute('aria-label', h1.textContent); h1.innerHTML = h1.textContent.split(' ').map(w => `<span aria-hidden="true">${w}</span>`).join(' ');
gsap.from('h1 span', { y: 80, rotate: 10, autoAlpha: 0, stagger: .07, duration: 1, ease: 'back.out(1.8)' });
gsap.from('.manada img', { y: 200, stagger: .08, delay: .5, duration: .9, ease: 'back.out(1.6)' });
const ci2 = $('.cinta p'); ci2.textContent = ci2.textContent.repeat(4);
gsap.to(ci2, { xPercent: -50, ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 } });
$$('h2').forEach(x => gsap.from(x, { y: 60, autoAlpha: 0, duration: .9, scrollTrigger: { trigger: x, start: 'top 90%' } }));
const pop = (sel, trig, v) => gsap.from(sel, { ...v, stagger: .08, duration: .9, ease: 'back.out(1.5)', scrollTrigger: { trigger: trig, start: 'top 85%' } });
pop('.especies button', '.especies', { scale: 0 }); pop('.columnas button', '.columnas', { y: 180, autoAlpha: 0 });
pop('.carta', '.cartas', { rotate: -12, scale: .4, autoAlpha: 0 }); pop('.fotos img', '.fotos', { y: 160 });
pop('.tablas table', '.tablas', { x: i => i ? 200 : -200, autoAlpha: 0 }); pop('details', '.preguntas', { x: -80, autoAlpha: 0 });
$$('.folder img').forEach(i => gsap.from(i, { scale: .2, rotate: -40, scrollTrigger: { trigger: i.closest('.folder'), start: 'top 75%' }, duration: 1, ease: 'elastic.out(1,.5)' }));
pop('.mosaico article', '.mosaico', { y: 130, scale: .85, autoAlpha: 0 });
gsap.from('.enorme', { yPercent: 80, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
