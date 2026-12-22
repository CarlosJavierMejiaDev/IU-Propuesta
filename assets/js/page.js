/* =========================================================
   page.js — sólo subpáginas
   Filtro de noticias · lightbox de galería · botón volver
   (la entrada de página, ondas y reveals viven en core.js)
   ========================================================= */
(function(){
'use strict';
const IU=window.IU;if(!IU)return;
const {$,$$}=IU;

/* ---------- Filtro de noticias por categoría ---------- */
const grid=$('#ngrid');
if(grid){
  const chips=$$('.chipf'),cards=$$('.ncard',grid),empty=$('.empty');
  chips.forEach(c=>c.addEventListener('click',()=>{
    chips.forEach(x=>x.classList.toggle('on',x===c));
    const f=c.dataset.f;let n=0;
    cards.forEach(card=>{const show=f==='Todas'||card.dataset.cat===f;card.hidden=!show;if(show)n++});
    /* la primera visible es la destacada */
    cards.forEach(x=>x.classList.remove('big'));const first=cards.find(x=>!x.hidden);first&&f==='Todas'&&first.classList.add('big');
    empty&&(empty.hidden=n>0);
    if(window.gsap&&!IU.noMotion){gsap.fromTo(cards.filter(x=>!x.hidden),{opacity:0,y:24},{opacity:1,y:0,duration:.7,ease:'iu',stagger:.05});window.ScrollTrigger&&ScrollTrigger.refresh()}
  }));
}

/* ---------- Lightbox ([data-lb]) ---------- */
const targets=$$('[data-lb]');
if(targets.length){
  const lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Imagen ampliada');
  lb.innerHTML='<button aria-label="Cerrar">✕</button><img alt="">';document.body.appendChild(lb);
  const im=$('img',lb);
  const open=src=>{im.src=src;lb.classList.add('open');IU.lenis&&IU.lenis.stop()};
  const close=()=>{lb.classList.remove('open');IU.lenis&&IU.lenis.start()};
  targets.forEach(t=>t.addEventListener('click',()=>open(t.dataset.lb)));
  lb.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}

/* ---------- 32 entidades (21 encendidas), si la página lo usa ---------- */
const dg=$('#dgrid');
if(dg&&!dg.children.length){const lit=new Set();while(lit.size<21)lit.add(Math.floor(Math.random()*32));for(let i=0;i<32;i++){const e=document.createElement('i');e.dataset.l=lit.has(i)?1:0;dg.appendChild(e)}}
})();
