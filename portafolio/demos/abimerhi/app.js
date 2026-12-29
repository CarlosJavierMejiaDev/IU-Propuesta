(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const F = (n, f) => `img/dib/${f}.webp`;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

$('#nieve').innerHTML = Array.from({ length: 50 }, () => { const s = 3 + Math.random() * 7; return `<i style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${4 + Math.random() * 7}s;animation-delay:${-Math.random() * 10}s"></i>`; }).join('');

/* casa isométrica */
const P = (x, y, z) => [300 + (x - y) * .866, 330 + (x + y) * .5 - z];
const cara = (pts, fill, extra = '') => `<polygon points="${pts.map(p => P(...p).join(',')).join(' ')}" fill="${fill}" stroke="#08182B" stroke-width="1.5" ${extra}/>`;
const caja = (x, y, z, w, d, h, top, izq, der) => cara([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]], izq) + cara([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]], der) + cara([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]], top);
const nombre = (t, z) => `<text x="20" y="${330 - z}">${t}</text>`;
/* planta */
let planta = caja(-130,-130,-20,260,260,20,'#2C4A6B','#1B3350','#142841') + caja(-130,-130,0,260,12,56,'#9FB6CC','#C8D9E8','#8CA5BE') + caja(-130,-118,0,12,248,56,'#9FB6CC','#C8D9E8','#8CA5BE') + caja(0,-118,0,10,120,56,'#9FB6CC','#C8D9E8','#8CA5BE')
 + caja(-105,-90,0,80,100,22,'#F2F7FB','#D5E2EE','#BCCEDF') + caja(-105,-90,22,80,28,9,'#47D7FF','#2FB7DD','#249BBD') + caja(35,30,0,70,70,30,'#FFB000','#D99500','#B87E00') + caja(45,-100,0,60,34,44,'#6C8BAA','#54718E','#425B74');
/* clima */
let clima = caja(-105,-116,62,86,18,24,'#FFFFFF','#E8F1F8','#C9D8E6') + caja(24,-116,62,70,18,24,'#FFFFFF','#E8F1F8','#C9D8E6') + caja(140,20,0,28,58,44,'#E8F1F8','#C9D8E6','#AFC2D4');
[-92,-70,-48,-28,36,58,78].forEach((x, i) => { const [a, b] = P(x, -94, 58); clima += `<path class="aire" style="animation-delay:${i * -.2}s" d="M${a} ${b}q-14 16 -6 32t-8 30" fill="none" stroke="#47D7FF" stroke-width="4" stroke-linecap="round"/>`; });
/* techo */
const techo = caja(-140,-140,0,280,280,14,'#D5E2EE','#AFC2D4','#8CA5BE');
/* paneles */
let paneles = '';
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = -112 + i * 78, y = -112 + j * 80; paneles += cara([[x,y,26],[x+68,y,26],[x+68,y+62,8],[x,y+62,8]], '#1F55C4') + cara([[x+22,y,26],[x+24,y,26],[x+24,y+62,8],[x+22,y+62,8]], '#7FA8FF') + cara([[x+45,y,26],[x+47,y,26],[x+47,y+62,8],[x+45,y+62,8]], '#7FA8FF'); }
/* detalles de la casa */
const elip = (x, y, z, rx, ry, f) => { const [a, b] = P(x, y, z); return `<ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" fill="${f}" stroke="#08182B" stroke-width="1.5"/>`; };
const linea = (a, b, col, w = 2) => { const p = P(...a), q = P(...b); return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
/* jardín, piso y ventanas */
let jardin = caja(-175,-175,-34,350,350,14,'#3E8E5A','#2F6F47','#265C3A');
for (let k = -110; k < 130; k += 24) planta = planta.replace('</polygon>', '</polygon>');
let piso = ''; for (let k = -118; k < 128; k += 22) piso += linea([k,-118,0.5],[k,130,0.5],'#3D5F84',1);
for (const x of [-80, 45]) { planta += cara([[x,-117.5,12],[x+48,-117.5,12],[x+48,-117.5,44],[x,-117.5,44]],'#8FE3FF') + linea([x+24,-117,12],[x+24,-117,44],'#fff') + linea([x,-117,28],[x+48,-117,28],'#fff') + cara([[x-6,-117,10],[x+2,-117,10],[x+2,-117,48],[x-6,-117,48]],'#FF7A59') + cara([[x+46,-117,10],[x+54,-117,10],[x+54,-117,48],[x+46,-117,48]],'#FF7A59'); }
planta += cara([[-117.5,10,0],[-117.5,50,0],[-117.5,50,48],[-117.5,10,48]],'#8A5A36') + elip(-117,42,24,2,2,'#FFD34D');
/* muebles */
let muebles = caja(-105,-90,22,36,22,7,'#fff','#E6EEF6','#CFDCEA') + caja(-62,-90,22,36,22,7,'#fff','#E6EEF6','#CFDCEA') + caja(-105,-98,0,80,8,48,'#7A4E2D','#8F5C36','#6B4327')
 + caja(-18,-90,0,18,18,20,'#8A5A36','#A06A40','#754B2D') + elip(-9,-81,34,8,6,'#FFD34D') + linea([-9,-81,20],[-9,-81,32],'#08182B')
 + caja(35,88,0,70,14,44,'#E09A00','#FFB000','#C58600') + caja(35,30,30,10,58,8,'#FFC440','#E09A00','#C58600') + caja(46,40,30,8,26,14,'#47D7FF','#2FB7DD','#249BBD') + caja(46,68,30,8,20,14,'#FF7A59','#E5603F','#C94F31')
 + caja(-30,45,0,34,44,14,'#8A5A36','#A06A40','#754B2D') + elip(-13,66,18,6,4,'#fff') + caja(118,-20,0,6,80,8,'#425B74','#54718E','#35495F') + caja(122,-20,8,4,80,40,'#10233A','#1B3350','#0B1A2C');
const mata = (x, y) => caja(x-8,y-8,0,16,16,16,'#C96A45','#B45A38','#9C4C2F') + elip(x,y,30,13,15,'#2F9E5B') + elip(x-7,y+2,24,9,10,'#46B872') + elip(x+7,y-2,38,8,10,'#57C983');
const persona = (x, y, col) => linea([x-4,y,0],[x-4,y,16],'#10233A',5) + linea([x+4,y,0],[x+4,y,16],'#10233A',5) + linea([x,y,18],[x,y,36],col,15) + linea([x-9,y,34],[x-13,y,20],col,5) + linea([x+9,y,34],[x+13,y,20],col,5) + elip(x,y,50,8,9,'#E8B48A') + elip(x,y,56,8,5,'#3A2618');
muebles += mata(-100,108) + mata(108,108) + persona(20,-20,'#FF7A59') + persona(-55,55,'#47D7FF');
planta = jardin + planta.replace(caja(-105,-90,22,80,28,9,'#47D7FF','#2FB7DD','#249BBD'), '') + piso + caja(-105,-90,0,80,100,22,'#F2F7FB','#D5E2EE','#BCCEDF') + caja(-105,-55,22,80,66,6,'#47D7FF','#2FB7DD','#249BBD') + muebles;
for (const [x, y] of [[-150,40],[-150,110],[150,-120],[-40,155],[70,155]]) planta += elip(x,y,-8,14,11,'#2F9E5B') + elip(x+6,y,-2,9,8,'#57C983');
/* unidad exterior con ventilador y medidor */
{ const [a, b] = P(169, 49, 22); clima += `<g transform="translate(${a} ${b}) skewY(-30)"><circle r="17" fill="#10233A"/><g class="aspas"><path d="M0 0C-4-16 10-17 6-2ZM0 0C16-4 17 10 2 6ZM0 0C4 16-10 17-6 2ZM0 0C-16 4-17-10-2-6Z" fill="#9FB6CC"/></g><circle r="4" fill="#fff"/></g>`; }
clima += linea([150,20,44],[120,-100,70],'#D9A066',4);
/* tinaco y detalles del techo */
let extra = caja(-132,96,14,34,34,6,'#8CA5BE','#7590AA','#5E7A95') + caja(-130,98,20,30,30,34,'#3A4F66','#2C3E52','#22313F') + elip(-115,113,56,22,11,'#54718E');
/* sol y cables */
paneles += caja(100,104,12,28,20,26,'#F2F7FB','#D5E2EE','#BCCEDF') + elip(128,112,30,3,3,'#3BE07A') + linea([100,112,24],[60,120,18],'#FFB000',4);

$('#iso').innerHTML = `<g class="capa" id="c0">${planta}</g><g class="capa" id="c1">${clima}</g><g class="capa" id="c2">${techo}${extra}</g><g class="capa" id="c3">${paneles}</g>`;
const est = document.createElement('style'); est.textContent = '.aspas{animation:aspas .7s linear infinite}@keyframes aspas{to{rotate:360deg}}.aire{stroke-dasharray:14 10;animation:sopla .9s linear infinite}@keyframes sopla{to{stroke-dashoffset:-48}}'; document.head.append(est);
let paso = -1;
function capas(i) {
  if (i === paso) return; paso = i;
  const pos = [ {y:40,o:1}, {y:40,o:i>=1?1:0}, {y:i>=3?-95:i>=2?-120:-330,o:i>=2?1:0}, {y:i>=3?-95:-420,o:i>=3?1:0} ];
  if (i === 0) pos[1].y = -180; if (i === 1) pos[1].y = 40;
  pos.forEach((p, k) => gsap.to('#c' + k, { y: p.y, opacity: p.o, duration: quieto ? 0 : 1, ease: 'back.out(1.2)', overwrite: true }));
  $$('#pasos li').forEach((l, k) => l.classList.toggle('on', k === i));
}

/* calculadoras */
function clima_() {
  const m = +$('#m').value; let btu = m * 650; if ($('#m-sol').checked) btu *= 1.15; if ($('#m-gente').checked) btu *= 1.15;
  const t = [1, 1.5, 2, 2.5, 3, 4, 5].find(v => v * 12000 >= btu * .95) || 5;
  $('#m-v').textContent = m; $('#r-t').textContent = `${t} ${t === 1 ? 'tonelada' : 'toneladas'}`; $('#r-b').textContent = `Alrededor de ${Math.round(btu / 500) * 500} BTU.` + (btu > 36000 ? ' Conviene revisar usar varios equipos.' : '');
}
['m','m-sol','m-gente'].forEach(i => $('#' + i).oninput = clima_); clima_();
function solar() {
  const k = +$('#k').value, n = Math.ceil(k / 130);
  $('#k-v').textContent = k; $('#r-p').textContent = `${n} paneles`;
  const pl = $('#placas'); while (pl.children.length > n) pl.lastChild.remove(); while (pl.children.length < n) pl.append(document.createElement('i'));
}
$('#k').oninput = solar; solar();

/* columnas */
const serv = [['Instalación de minisplit','Snowflake','snowflake','Equipos para casa, oficina y negocio, con tubería, drenaje y conexión cuidados.'],['Mantenimiento','Toolbox','toolbox','Lavado de filtros y serpentines, revisión de gas y drenaje.'],['Reparación','Wrench','wrench','Diagnóstico cuando no enfría, gotea, hace ruido o no prende.'],['Paneles solares','Sun','sun','Diseño e instalación según tu recibo y el espacio de tu techo.'],['Negocios y oficinas','Office building','office_building','Varios equipos, horarios largos y programas de mantenimiento.']];
$('#cols').innerHTML = serv.map((s, i) => `<button class="${i ? '' : 'on'}"><b>${s[0]}</b><img src="${F(s[1], s[2])}" alt=""><span>${s[3]}</span></button>`).join('');
$$('#cols button').forEach(b => b.onclick = b.onmouseenter = () => $$('#cols button').forEach(x => x.classList.toggle('on', x === b)));

/* síntomas */
const sin = [['Enfría poco','Snowflake','snowflake','Puede ser filtro sucio, falta de limpieza o poco refrigerante. Lava el filtro y, si sigue igual, hay que revisarlo.'],['Gotea dentro','Sun','sun','Casi siempre es el drenaje tapado o el equipo mal nivelado. Apágalo si el agua cae cerca de algo eléctrico.'],['Huele mal','Toothbrush','toothbrush','Humedad y suciedad en el serpentín. Se resuelve con lavado profundo.'],['Hace ruido','Wrench','wrench','Una pieza suelta, el ventilador sucio o el compresor. Conviene no dejarlo crecer.'],['No prende','High voltage','high_voltage','Revisa control, pilas y pastilla. Si la pastilla se vuelve a botar, no insistas.'],['Sube el recibo','Money bag','money_bag','Un equipo sucio o viejo trabaja más. También puede ser momento de pensar en inverter o paneles.']];
function sintoma(i) { const s = sin[i]; $$('#lista button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#s-img').src = F(s[1], s[2]); $('#s-t').textContent = s[0]; $('#s-p').textContent = s[3]; $('#s-a').href = 'https://wa.me/529999494208?text=' + encodeURIComponent(`Hola, mi aire acondicionado: ${s[0].toLowerCase()}. ¿Pueden revisarlo?`); }
sin.forEach((s, i) => { const b = document.createElement('button'); b.textContent = s[0]; b.onclick = () => sintoma(i); $('#lista').append(b); }); sintoma(0);

$('#form').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target), col = d.get('c').trim(); open('https://wa.me/529999494208?text=' + encodeURIComponent(`Hola, quiero cotizar ${d.get('s')} de ${d.get('e')} para ${d.get('l')}${col ? ' en ' + col : ''}.`), '_blank', 'noopener'); };

/* temperatura y capas según el scroll */
function scroll() {
  const h = $('.termo'), r = h.getBoundingClientRect(), k = quieto ? 1 : Math.max(0, Math.min(1, -r.top / (r.height - innerHeight) / .85));
  h.style.setProperty('--t', k.toFixed(3)); $('#grados').textContent = Math.round(40 - 16 * k);
  let i = 0; $$('#pasos li').forEach((l, n) => { if (l.getBoundingClientRect().top < innerHeight * .6) i = n; }); capas(i);
}
addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', scroll); scroll();

if (quieto) return;
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));
gsap.from('.texto > *', { x: -100, autoAlpha: 0, stagger: .12, duration: 1 });
$$('h2').filter(h => !h.closest('.casa')).forEach(x => gsap.from(x, { clipPath: 'inset(0 100% 0 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: x, start: 'top 88%' } }));
const pop = (sel, trig, v) => gsap.from(sel, { ...v, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: trig, start: 'top 85%' } });
pop('.caja', '.dos', { y: 140, autoAlpha: 0 }); pop('#cols button', '#cols', { y: 200, autoAlpha: 0 }); pop('.cuida li', '.cuida ul', { rotateX: -90, autoAlpha: 0 }); pop('details', '.preguntas', { x: -90, autoAlpha: 0 });
$$('.obra img').forEach((i, n) => gsap.fromTo(i, { yPercent: n % 2 ? -14 : 14 }, { yPercent: n % 2 ? 8 : -8, ease: 'none', scrollTrigger: { trigger: '.obra', start: 'top bottom', end: 'bottom top', scrub: true } }));
pop('.bento article', '.bento', { y: 120, scale: .9, autoAlpha: 0 }); pop('.split dl div', '.split dl', { x: -80, autoAlpha: 0 });
gsap.from('.enorme', { yPercent: 80, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
})();
