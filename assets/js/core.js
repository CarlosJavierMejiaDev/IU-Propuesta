/* =========================================================
   core.js — compartido por TODAS las páginas
   Lenis (scroll suave) · GSAP · cabecera · menú móvil · cursor orbe
   botones magnéticos · polvo · ondas de puntos · marquesinas
   reveals · contadores · transiciones entre páginas
   Expone window.IU para home.js / page.js
   ========================================================= */
(function(){
'use strict';
const IU=window.IU={};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const trap=(a,b,c,d,x)=>sm(a,b,x)*(1-sm(c,d,x));
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
Object.assign(IU,{$,$$,clamp,sm,trap,loadImg,
  lite:(innerWidth<760&&!/[?&]lite=0/.test(location.search))||/[?&]lite=1/.test(location.search),
  reduce:matchMedia('(prefers-reduced-motion:reduce)').matches,
  small:innerWidth<760, desktop:innerWidth>=900});

/* ---------- Cabecera: clara/oscura según la sección que tiene debajo ---------- */
const hdr=$('#hdr'),darks=$$('[data-dark]');
function hdrState(){const y=34;hdr&&hdr.classList.toggle('light',!darks.some(d=>{const r=d.getBoundingClientRect();return r.top<=y&&r.bottom>=y}))}
addEventListener('scroll',hdrState,{passive:true});addEventListener('resize',hdrState);hdrState();

/* ---------- Menú móvil ---------- */
const burger=$('.burger'),menu=$('#menu');
function toggleMenu(open){
  if(!burger||!menu)return;open=open??!menu.classList.contains('open');
  menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);
  document.documentElement.style.overflow=open?'hidden':'';IU.lenis&&(open?IU.lenis.stop():IU.lenis.start());
}
burger&&burger.addEventListener('click',()=>toggleMenu());
$$('#menu a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});

/* ---------- Pestañas genéricas [data-tabs] ---------- */
$$('[data-tabs]').forEach(w=>{
  const btns=$$('[data-t]',w),bodies=$$('[data-p]',w);
  btns.forEach(b=>b.addEventListener('click',()=>{btns.forEach(x=>x.classList.toggle('on',x===b));bodies.forEach(p=>p.classList.toggle('on',p.dataset.p===b.dataset.t))}));
});

/* ---------- Sin GSAP (sin conexión / movimiento reducido): contenido visible ---------- */
document.documentElement.classList.add('js');
if(IU.lite)document.documentElement.classList.add('lite');
if(!window.gsap||IU.reduce){
  $$('[data-n]').forEach(b=>{const n=Number(b.dataset.n);b.textContent=(b.dataset.p||'')+(b.dataset.dec?(n/10).toFixed(1):(b.dataset.raw?b.dataset.n:n.toLocaleString('en-US')))});
  document.documentElement.classList.remove('cover');IU.noMotion=true;
  const c=$('#curtain');c&&c.remove();const pre=$('#pre');pre&&pre.remove();
  return;
}
gsap.registerPlugin(ScrollTrigger,SplitText,CustomEase);
ScrollTrigger.config({ignoreMobileResize:true});
CustomEase.create('iu','.16,1,.3,1');

/* ---------- Lenis ---------- */
const lenis=IU.lenis=new Lenis({lerp:.085,smoothWheel:true});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
const prog=$('#prog');
lenis.on('scroll',({scroll,limit})=>{prog&&(prog.style.transform='scaleX('+(limit?scroll/limit:0)+')')});
function goTo(id){const t=$(id);t&&lenis.scrollTo(t,{offset:-70,duration:1.6})}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();goTo(id)}}));
if(location.hash&&$(location.hash))setTimeout(()=>goTo(location.hash),900);

/* ---------- Transición de página (cortina amarillo + negro) ---------- */
const cur=$('#curtain');
IU.curtainIn=(href)=>{
  if(!cur)return location.href=href;
  const t=$('b',cur);
  gsap.timeline({onComplete:()=>{location.href=href}})
    .set(cur,{pointerEvents:'auto'})
    .fromTo($$('i',cur),{yPercent:0,y:'100%'},{y:'0%',duration:.7,ease:'iu',stagger:.09})
    .to(t,{opacity:1,duration:.3},'-=.4');
};
IU.curtainOut=(delay=0)=>{
  if(!cur)return;
  document.documentElement.classList.remove('cover');
  gsap.set($$('i',cur),{y:'0%'});
  gsap.to($$('i',cur),{y:'-100%',duration:.9,ease:'iu',stagger:.08,delay,onComplete:()=>gsap.set(cur,{pointerEvents:'none'})});
};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html$|\/$/.test(u.pathname))return;
  e.preventDefault();IU.curtainIn(a.href);
});
addEventListener('pageshow',e=>{if(e.persisted){cur&&gsap.set($$('i',cur),{y:'100%'});lenis.start()}});

/* ---------- Cursor orbe + botones magnéticos ---------- */
(function(){
  if(matchMedia('(pointer:coarse)').matches)return;
  const o=$('#orb');if(!o)return;
  const qx=gsap.quickTo(o,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(o,'y',{duration:.5,ease:'power3'});
  addEventListener('pointermove',e=>{o.style.opacity=1;qx(e.clientX);qy(e.clientY)});
  document.addEventListener('pointerleave',()=>o.style.opacity=0);
  document.addEventListener('pointerover',e=>{o.classList.toggle('hov',!!e.target.closest('a,button,summary,.sede,.stat,[data-hover]'))});
  $$('.btn,.btn-nav').forEach(b=>{
    const x=gsap.quickTo(b,'x',{duration:.6,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.6,ease:'power3'});
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.28);y((e.clientY-r.top-r.height/2)*.4)});
    b.addEventListener('pointerleave',()=>{x(0);y(0)});
  });
})();

/* ---------- Polvo flotante (canvas 2D) ---------- */
IU.dust=function(cv,color){
  const x=cv.getContext('2d'),sec=cv.parentElement;let W,H,P=[],vis=false,mx=-999,my=-999;
  const size=()=>{W=cv.width=sec.clientWidth;H=cv.height=sec.clientHeight;P=Array.from({length:Math.min(140,Math.round(W*H/16000))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,vx:(Math.random()-.5)*.2,vy:-Math.random()*.3-.05,a:Math.random()*.6+.2,c:Math.random()<.14?color:'#fff'}))};
  size();addEventListener('resize',size);
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);
  sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  gsap.ticker.add(()=>{if(!vis)return;x.clearRect(0,0,W,H);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<120){p.x+=dx/d*1.2;p.y+=dy/d*1.2}
      if(p.y<-5){p.y=H+5;p.x=Math.random()*W}if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;
      x.globalAlpha=p.a;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}});
};
$$('canvas.dust').forEach(c=>IU.dust(c,'#FFCE00'));

/* ---------- Ondas de puntos (hero de subpáginas, estilo Cassian/uixmat) ---------- */
IU.wave=function(cv){
  const x=cv.getContext('2d'),sec=cv.parentElement;let W,H,vis=true,mx=-999,my=-999,cols,rows,cell;
  const pal=['#FFCE00','#23B4FE','#FC5ED0','#FFFFFF'];
  const size=()=>{const pr=IU.small?1:Math.min(devicePixelRatio||1,2);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*pr;cv.height=H*pr;x.setTransform(pr,0,0,pr,0,0);cell=IU.small?30:24;cols=Math.ceil(W/cell)+1;rows=Math.ceil(H/cell)+1};
  size();addEventListener('resize',size);
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);
  sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  sec.addEventListener('pointerleave',()=>{mx=my=-999});
  gsap.ticker.add(t=>{if(!vis)return;x.clearRect(0,0,W,H);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const px=i*cell,py=j*cell;
      const w=Math.sin(i*.28+t*.9)+Math.sin(j*.34-t*.7)+Math.sin((i+j)*.18+t*.5);
      const dx=px-mx,dy=py-my,d=Math.hypot(dx,dy),bump=d<170?(1-d/170):0;
      const h=(w/3+1)/2,r=.6+h*1.5+bump*3.4,fade=clamp(1-py/H*.55,.18,1);
      x.globalAlpha=(.12+h*.5+bump*.6)*fade;
      x.fillStyle=bump>.15?pal[(i+j)%3]:(h>.82?pal[0]:'#fff');
      x.beginPath();x.arc(px+dx/(d+1)*bump*10,py+dy/(d+1)*bump*10,r,0,6.283);x.fill()}
  });
};
$$('canvas.wave').forEach(c=>IU.wave(c));

/* ---------- Marquesinas: velocidad ligada al scroll ---------- */
$$('.mq .tk').forEach(tk=>{
  const dir=Number(tk.dataset.dir)||-1,third=()=>tk.scrollWidth/3;let x=0;
  gsap.ticker.add(()=>{const v=Math.abs(lenis.velocity||0);x+=dir*(.6+v*.35);const h=third();if(x<=-h)x+=h;if(x>=0&&dir>0)x-=h;tk.style.transform='translate3d('+x+'px,0,0)'});
  if(dir>0)x=-third();
});

/* ---------- Contadores [data-n] ---------- */
IU.counters=function(root=document,skipChips=true){
  $$('[data-n][data-raw]',root).forEach(b=>{b.textContent=(b.dataset.p||'')+b.dataset.n});
  $$('[data-n]:not([data-raw])',root).forEach(b=>{
    if(b._c)return;b._c=1;
    const dec=b.dataset.dec?1:0,target=Number(b.dataset.n)/(dec?10:1),pre=b.dataset.p||'',o={v:0};
    const fmt=v=>pre+(dec?v.toFixed(1):(b.dataset.raw?Math.round(v):Math.round(v).toLocaleString('en-US')));
    const run=()=>gsap.to(o,{v:target,duration:2.2,ease:'power3.out',onUpdate:()=>{b.textContent=fmt(o.v)},onComplete:()=>{b.textContent=fmt(target)}});
    if(b.closest('[data-manual]')){b._run=run}else ScrollTrigger.create({trigger:b,start:'top 92%',once:true,onEnter:run});
  });
};

/* ---------- Reveals genéricos ---------- */
IU.reveals=function(){
  document.fonts.ready.then(()=>{
    $$('h2.sp,h2.rv').forEach(el=>{
      el.classList.remove('rv');
      if(el.querySelector('em')||el.querySelector('br')){gsap.from(el,{yPercent:30,opacity:0,duration:1.3,ease:'iu',scrollTrigger:{trigger:el,start:'top 90%'}});return}
      SplitText.create(el,{type:'lines',mask:'lines',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:1.25,ease:'iu',stagger:.09,scrollTrigger:{trigger:el,start:'top 90%'}})});
    });
    $$('.rv').forEach(el=>gsap.from(el,{opacity:0,y:30,duration:1.1,ease:'iu',scrollTrigger:{trigger:el,start:'top 92%'}}));
    /* grupos que entran escalonados */
    $$('[data-stagger]').forEach(g=>gsap.from([...g.children],{opacity:0,y:46,duration:1,ease:'iu',stagger:.08,scrollTrigger:{trigger:g,start:'top 88%'}}));
    /* imágenes que se revelan con clip-path */
    $$('.imgrev').forEach(f=>{
      gsap.fromTo(f,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.5,ease:'iu',scrollTrigger:{trigger:f,start:'top 88%'}});
      const im=$('img',f);im&&gsap.fromTo(im,{scale:1.18},{scale:1,duration:1.8,ease:'iu',scrollTrigger:{trigger:f,start:'top 88%'}});
    });
    /* parallax suave */
    $$('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:Number(el.dataset.parallax)||-8,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
    /* aberración cromática al aparecer (estilo uixmat) */
    $$('[data-chroma]').forEach(h=>gsap.fromTo(h,{textShadow:'-8px 0 #FF4A4A, 8px 0 #23B4FE'},{textShadow:'0px 0 #FF4A4A, 0px 0 #23B4FE',duration:1.6,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
    /* barra de progreso de lectura en artículos */
    const rb=$('#readbar');if(rb)ScrollTrigger.create({trigger:'.article',start:'top top',end:'bottom bottom',onUpdate:s=>rb.style.transform='scaleX('+s.progress+')'});
    ScrollTrigger.refresh();
  });
};


/* ---------- 32 entidades federativas (21 encendidas) ---------- */
IU.dgrid=function(){const dg=$('#dgrid');if(!dg||dg.children.length)return;const lit=new Set();while(lit.size<21)lit.add(Math.floor(Math.random()*32));for(let i=0;i<32;i++){const e=document.createElement('i');e.dataset.l=lit.has(i)?1:0;dg.appendChild(e)}};
IU.dgridLight=function(){ScrollTrigger.create({trigger:'#dgrid',start:'top 90%',once:true,onEnter:()=>{$$('#dgrid i').forEach((e,i)=>{if(e.dataset.l==1)setTimeout(()=>e.classList.add('lit'),i*55)})}})};

/* ---------- Entrada de página (subpáginas); la home usa su preloader ---------- */
IU.enterPage=function(){
  IU.curtainOut(.15);
  const h1=$('.phero h1');
  gsap.from('.phero .crumb,.phero .lede,.phero .meta,.phero .btns',{y:30,opacity:0,duration:1.1,ease:'iu',stagger:.1,delay:.7});
  if(h1)gsap.from(h1,{yPercent:35,opacity:0,duration:1.5,ease:'iu',delay:.55});
  gsap.from('.phero .hud',{opacity:0,duration:1,delay:1});
};
IU.reveals();IU.counters();
if(!$('#pre'))IU.enterPage();
})();
