/* =========================================================
   home.js — sólo la página de inicio
   Hero (foto -> puntos -> logo) · terreno · pasos horizontal
   trayectoria · preloader · reveals propios
   Requiere: three.js, core.js (window.IU)
   ========================================================= */
(function(){
'use strict';
const IU=window.IU;
if(!IU||IU.noMotion||!window.THREE){const p=document.querySelector('#pre');if(p)p.parentNode.removeChild(p);return}
const {$,$$,clamp,sm,trap,loadImg,small,desktop,lenis}=IU;
const pre=$('#pre'),hudsc=$('#hud-sc');
const hs={p:0,tp:0};

/* sedes: acordeón táctil / teclado */
$$('.sede').forEach(s=>{const open=()=>{$$('.sede').forEach(x=>x.classList.remove('open'));s.classList.add('open')};s.addEventListener('click',open);s.addEventListener('focus',open)});
IU.dgrid&&IU.dgrid();


/* ---------- HERO LITE (teléfonos): sin WebGL; sólo opacidad/escala al hacer scroll ---------- */
function initHeroLite(){
  const st=$('#inicio .stick'),pf=$('.photo-fb',st),t1=$('.t1',st),t2=$('.t2',st),t3=$('.t3',st),lf=$('#logo-final'),hph=$('#hud-ph');
  let last=-1;const h2=$('h2',t2);if(h2)h2.textContent='Cada joven abrió su propio camino.';
  ScrollTrigger.create({trigger:'#inicio',start:'top top',end:'bottom bottom',onUpdate:s=>{
    const p=s.progress;
    pf.style.opacity=.8*(1-.65*sm(.1,.55,p));pf.style.transform='scale('+(1+.14*p).toFixed(3)+')';
    t1.style.opacity=1-sm(.06,.22,p);t1.style.transform='translateY('+(-26*sm(0,.22,p)).toFixed(1)+'px)';t1.style.visibility=p>.23?'hidden':'visible';
    t2.style.opacity=trap(.24,.34,.5,.6,p);
    lf.style.opacity=sm(.58,.78,p);
    t3.style.opacity=sm(.7,.86,p);t3.style.pointerEvents=p>.8?'auto':'none';
    const ph=p<.25?0:p<.62?1:2;if(ph!==last){last=ph;hph.innerHTML='fase 0'+(ph+1)+' / 03 · '+['la foto','cada joven','el camino'][ph]}
    hudsc.textContent=String(Math.round(p*100)).padStart(3,'0');
  }});
}

/* ---------- HERO: foto -> puntos -> logo ---------- */

async function initHero(){
  const stage=$('#inicio .stick'),cv=$('#gl-hero');
  const [photo,logo]=await Promise.all([loadImg('assets/img/hero.jpg'),loadImg('assets/img/marca/logo-iu-blanco.png')]);
  if(!photo||!logo)return;
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'low-power'})}catch(e){return}
  const PR=Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(PR);renderer.setClearColor(0x050505,0);
  const scene=new THREE.Scene(),cam=new THREE.Camera();
  const U={uDis:{value:0},uMorph:{value:0},uGray:{value:1},uBright:{value:.8},uAlpha:{value:1},uTime:{value:0},uSize:{value:6},uRes:{value:new THREE.Vector2(1,1)},uMouse:{value:new THREE.Vector2(-9999,-9999)},uPR:{value:PR}};
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,
  vertexShader:`attribute vec2 aBase;attribute vec2 aTarget;attribute vec3 aColor;attribute vec3 aRnd;
  uniform float uDis,uMorph,uTime,uSize,uPR;uniform vec2 uRes,uMouse;
  varying vec3 vC;varying float vBrand;varying float vR;
  void main(){
    float d=smoothstep(0.,1.,uDis);
    vec2 dir=(aRnd.xy-.5)*2.;
    vec2 pos=aBase+dir*d*(60.+520.*aRnd.z)+vec2(sin(uTime*.6+aRnd.x*6.283),cos(uTime*.5+aRnd.y*6.283))*d*22.;
    float m=smoothstep(aRnd.z*.5,aRnd.z*.5+.5,uMorph);
    pos=mix(pos,aTarget+vec2(sin(uTime*1.3+aRnd.y*9.),cos(uTime*1.1+aRnd.x*9.))*.8*m*(1.-smoothstep(.97,1.,uMorph)),m);
    vec2 dm=pos-uMouse;float dist=length(dm);
    pos+=normalize(dm+vec2(1e-4))*smoothstep(170.,0.,dist)*(26.+34.*m);
    gl_Position=vec4(pos.x/uRes.x*2.-1.,1.-pos.y/uRes.y*2.,0.,1.);
    float sz=mix(uSize,uSize*.42,d);sz=mix(sz,2.7+aRnd.z*.7,m);
    gl_PointSize=sz*uPR;
    vBrand=m;vR=aRnd.x;vC=aColor;
  }`,
  fragmentShader:`precision mediump float;uniform float uGray,uBright,uAlpha;varying vec3 vC;varying float vBrand;varying float vR;
  void main(){
    vec2 c=gl_PointCoord-.5;float r=length(c);
    float a=smoothstep(.5,.34,r);if(a<.01)discard;
    float l=dot(vC,vec3(.299,.587,.114));
    vec3 col=mix(vC*1.08,vec3(l),uGray)*uBright;
    vec3 brand=vR<.16?vec3(1.,.808,0.):(vR<.22?vec3(.153,.373,.988):vec3(1.));
    col=mix(col,brand,vBrand);
    gl_FragColor=vec4(col,a*uAlpha);
  }`});
  let pts=null,N=0;
  const lc=document.createElement('canvas'),lx=lc.getContext('2d',{willReadFrequently:true});
  const lf=$('#logo-final');
  function build(){
    const W=stage.clientWidth,H=stage.clientHeight;renderer.setSize(W,H,false);U.uRes.value.set(W,H);
    const cols=small?120:280,cell=W/cols,rows=Math.ceil(H/cell);N=cols*rows;
    const sc=document.createElement('canvas');sc.width=cols;sc.height=rows;const sx=sc.getContext('2d');
    const k=Math.max(cols/photo.width,rows/photo.height),pw=photo.width*k,ph=photo.height*k;
    sx.drawImage(photo,(cols-pw)/2,(rows-ph)*.3,pw,ph);const px=sx.getImageData(0,0,cols,rows).data;
    const LW=Math.min(W*(small?.8:.46),680),LH=LW*logo.height/logo.width;lc.width=Math.round(LW);lc.height=Math.round(LH);
    lx.clearRect(0,0,lc.width,lc.height);lx.drawImage(logo,0,0,lc.width,lc.height);const ld=lx.getImageData(0,0,lc.width,lc.height).data;
    const op=[];for(let i=3;i<ld.length;i+=4)if(ld[i]>140)op.push((i-3)/4);
    const order=op.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[order[i],order[j]]=[order[j],order[i]]}
    const base=new Float32Array(N*2),tg=new Float32Array(N*2),col=new Float32Array(N*3),rnd=new Float32Array(N*3);
    const ox=(W-lc.width)/2,oy=H*(small?.36:.4)-lc.height/2;
    lf.style.width=lc.width+'px';lf.style.left=ox+'px';lf.style.top=oy+'px';
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=y*cols+x;
      base[i*2]=(x+.5)*cell;base[i*2+1]=(y+.5)*cell;
      col[i*3]=px[i*4]/255;col[i*3+1]=px[i*4+1]/255;col[i*3+2]=px[i*4+2]/255;
      rnd[i*3]=Math.random();rnd[i*3+1]=Math.random();rnd[i*3+2]=Math.random();
      const o=op[order[i%order.length]];tg[i*2]=ox+(o%lc.width)+.5;tg[i*2+1]=oy+Math.floor(o/lc.width)+.5;}
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));
    g.setAttribute('aBase',new THREE.BufferAttribute(base,2));g.setAttribute('aTarget',new THREE.BufferAttribute(tg,2));
    g.setAttribute('aColor',new THREE.BufferAttribute(col,3));g.setAttribute('aRnd',new THREE.BufferAttribute(rnd,3));
    if(pts){scene.remove(pts);pts.geometry.dispose()}
    pts=new THREE.Points(g,mat);pts.frustumCulled=false;scene.add(pts);U.uSize.value=cell*1.22;
  }
  build();document.documentElement.classList.add('gl-on');
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();ScrollTrigger.refresh()},200)});
  stage.addEventListener('pointermove',e=>{if(hs.p<.05){U.uMouse.value.set(-9999,-9999);return}const r=stage.getBoundingClientRect();U.uMouse.value.set(e.clientX-r.left,e.clientY-r.top)});
  stage.addEventListener('pointerleave',()=>U.uMouse.value.set(-9999,-9999));
  const t1=$('.t1',stage),t2=$('.t2',stage),t3=$('.t3',stage),hph=$('#hud-ph'),pf=$('.photo-fb',stage);
  let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(stage.parentElement);
  let lastPh=-1;
  gsap.ticker.add(t=>{
    if(!vis)return;
    hs.p+=(hs.tp-hs.p)*.12;const p=hs.p;
    U.uTime.value=t;
    U.uDis.value=sm(.06,.42,p);
    U.uGray.value=1-sm(.08,.3,p);U.uBright.value=.8+.2*sm(.03,.3,p);
    U.uMorph.value=sm(.64,.9,p);
    U.uAlpha.value=sm(.02,.1,p)*(1-.6*sm(.9,.985,p));pf.style.opacity=.8*(1-sm(.04,.18,p));
    lf.style.opacity=sm(.88,.97,p);
    t1.style.opacity=1-sm(.06,.16,p);t1.style.transform='translateY('+(-30*sm(0,.16,p))+'px)';t1.style.visibility=p>.17?'hidden':'visible';
    t2.style.opacity=trap(.26,.34,.5,.58,p);t2.style.transform='translateY(calc(-50% + '+(24*(1-sm(.26,.34,p)))+'px))';
    t3.style.opacity=sm(.88,.96,p);t3.style.pointerEvents=p>.9?'auto':'none';
    const ph=p<.25?0:p<.7?1:2;if(ph!==lastPh){lastPh=ph;hph.innerHTML='fase 0'+(ph+1)+' / 03 · '+['la foto','cada punto','el camino'][ph]}
    hudsc.textContent=String(Math.round(p*100)).padStart(3,'0');
    renderer.render(scene,cam);
  });
  ScrollTrigger.create({trigger:'#inicio',start:'top top',end:'bottom bottom',onUpdate:s=>hs.tp=s.progress});
}

/* ---------- TERRENO ---------- */
function initTerrain(){
  const stage=$('#camino .stick'),cv=$('#gl-terrain');
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'low-power'})}catch(e){return}
  const PR=IU.lite?1:Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(PR);renderer.setClearColor(0x050505,1);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,100);
  const cols=small?72:190,rows=small?40:110,X=16,Z=9;
  const pos=new Float32Array(cols*rows*3),rn=new Float32Array(cols*rows);
  let k=0;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){pos[k*3]=(i/(cols-1)-.5)*X;pos[k*3+1]=0;pos[k*3+2]=(j/(rows-1)-.5)*Z;rn[k]=Math.random();k++}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aR',new THREE.BufferAttribute(rn,1));
  const U={uP:{value:0},uT:{value:0},uPR:{value:PR},uM:{value:new THREE.Vector2(9,9)}};
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,
  vertexShader:`attribute float aR;uniform float uP,uT,uPR;uniform vec2 uM;varying vec3 vC;varying float vA;
  float h(vec2 q){return sin(q.x*1.1+uT*.6)*.5+sin(q.y*1.7-uT*.5)*.4+sin((q.x+q.y)*2.3+uT*.9)*.25+sin(q.x*3.7-q.y*2.9+uT*1.3)*.15;}
  void main(){
    vec3 p=position;
    float noise=h(p.xz)*(1.-uP*.92)*1.15;
    float t=(p.x/16.+.5);
    float st=floor(t*6.)/6.;float sw=smoothstep(.0,.16,fract(t*6.));
    float stair=(st+sw/6.)*3.6-1.2;
    p.y=mix(noise,stair,smoothstep(.0,1.,uP));
    p.y+=(aR-.5)*.12*(1.-uP);
    float dm=distance(p.xz,uM);p.y+=smoothstep(2.2,0.,dm)*.55;
    vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    gl_PointSize=(1.6+aR*1.4)*uPR*(8./-mv.z)*1.6;
    vec3 cian=vec3(.137,.706,.996),am=vec3(1.,.808,0.),ro=vec3(.988,.369,.816);
    float hh=clamp((p.y+1.2)/3.6,0.,1.);
    vC=mix(vec3(.65,.7,.78)*.55,mix(cian,mix(am,ro,smoothstep(.7,1.,hh)),smoothstep(.2,.7,hh)),uP);
    vA=.35+.65*smoothstep(-5.,2.,-p.z*.4+hh*2.);
  }`,
  fragmentShader:`precision mediump float;varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.3,r);if(a<.01)discard;gl_FragColor=vec4(vC,a*vA);}`});
  const pts=new THREE.Points(g,mat);pts.frustumCulled=false;const grp=new THREE.Group();grp.add(pts);scene.add(grp);
  function size(){const W=stage.clientWidth,H=stage.clientHeight;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();cam.position.set(0,small?5.6:4.6,small?15:11.5);cam.lookAt(0,.4,0)}
  size();addEventListener('resize',size);
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();U.uM.value.set(((e.clientX-r.left)/r.width-.5)*14,((e.clientY-r.top)/r.height-.5)*8)});
  const st={p:0,tp:0};let vis=false;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(stage.parentElement);
  const caps=$$('.cap',stage),bar=$('.tr-bar i',stage),htr=$('#hud-tr');let cur=-1;
  gsap.ticker.add(t=>{
    if(!vis)return;st.p+=(st.tp-st.p)*.1;const p=st.p;
    U.uT.value=t;U.uP.value=sm(.12,.72,p);
    grp.rotation.y=-.5+.62*p;
    const c=p<.33?0:p<.68?1:2;if(c!==cur){cur=c;caps.forEach((e,i)=>e.classList.toggle('on',i===c));htr.textContent='paso 0'+(c+1)+' / 03'}
    bar.style.transform='scaleX('+p+')';
    renderer.render(scene,cam);
  });
  ScrollTrigger.create({trigger:'#camino',start:'top top',end:'bottom bottom',onUpdate:s=>st.tp=s.progress});
}


/* ---------- REVEALS propios de la home ---------- */
function homeReveals(){
  document.fonts.ready.then(()=>{
    const ai=$('.about .frame img');
    gsap.fromTo('.about .frame',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.6,ease:'iu',scrollTrigger:{trigger:'.about',start:'top 70%'}});
    ai&&gsap.to(ai,{scale:1,yPercent:-6,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});
    gsap.from('.spin',{scale:0,rotation:-120,duration:1.4,ease:'iu',scrollTrigger:{trigger:'.about',start:'top 60%'}});
    gsap.from('.stat',{opacity:0,y:50,duration:1,ease:'iu',stagger:.08,scrollTrigger:{trigger:'.stats',start:'top 90%'}});
    gsap.from('.values div',{opacity:0,y:24,duration:.9,ease:'iu',stagger:.08,scrollTrigger:{trigger:'.values',start:'top 92%'}});
    gsap.from('.row',{opacity:0,x:60,duration:1,ease:'iu',stagger:.1,scrollTrigger:{trigger:'.list',start:'top 85%'}});
    gsap.fromTo('.feat .im',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.5,ease:'iu',scrollTrigger:{trigger:'.feat',start:'top 85%'}});
    gsap.from('.jc',{opacity:0,y:60,duration:1.1,ease:'iu',stagger:.12,scrollTrigger:{trigger:'.join',start:'top 70%'}});
    gsap.from('.bx',{opacity:0,y:40,scale:.96,duration:1,ease:'iu',stagger:.09,scrollTrigger:{trigger:'.bento',start:'top 85%'}});
    gsap.from('.sede',{opacity:0,y:60,duration:1.1,ease:'iu',stagger:.1,scrollTrigger:{trigger:'.sacc',start:'top 85%'}});
    gsap.from('.wordmark',{yPercent:60,opacity:0,duration:1.6,ease:'iu',scrollTrigger:{trigger:'.wordmark',start:'top 100%'}});
    gsap.to('#ringfg',{strokeDashoffset:314*(1-160/275),duration:2.2,ease:'iu',scrollTrigger:{trigger:'.bento',start:'top 80%'}});
    if(IU.dgridLight)IU.dgridLight();
    gsap.to('.orbit',{rotation:360,transformOrigin:'40px 40px',duration:5,repeat:-1,ease:'none'});
    gsap.to('.spinsq',{rotation:360,transformOrigin:'40px 40px',duration:9,repeat:-1,ease:'none'});
    gsap.to('.pulse',{scale:1.25,transformOrigin:'40px 50px',duration:1.2,repeat:-1,yoyo:true,ease:'sine.inOut'});
    ScrollTrigger.refresh();
  });
}

/* ---------- PASOS: scroll horizontal fijado ---------- */
function horizontal(){
  if(!desktop)return;
  const sec=$('#pasos'),track=$('#track'),bar=$('#hbar');
  const dist=()=>track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingRight||0);
  gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),pin:'.pin',scrub:.8,invalidateOnRefresh:true,onUpdate:s=>bar.style.transform='scaleX('+s.progress+')'}});
}

/* ---------- TRAYECTORIA: año que rueda + foto que cambia ---------- */
function timeline(){
  const yrs=['1999','2008','2010','2011','2024'],lbl=['Mérida · 1999','Valladolid · 2008','Oxkutzcab · 2010','Tizimín · 2011','25 aniversario · 2024'];
  const yr=$('#yr'),descs=$$('#tdesc p'),dots=$$('#tdots i'),imgs=$$('#timgs img'),tl=$('#tlbl');let cur=0;
  const ys=yrs.map(y=>{const e=document.createElement('span');e.textContent=y;yr.appendChild(e);return e});
  gsap.set(ys,{yPercent:i=>i*135});
  function go(n){
    if(n===cur)return;
    ys.forEach((e,i)=>gsap.to(e,{yPercent:(i-n)*135,duration:.9,ease:'iu',overwrite:true}));
    descs.forEach((d,i)=>d.classList.toggle('on',i===n));dots.forEach((d,i)=>d.classList.toggle('on',i<=n));imgs.forEach((d,i)=>d.classList.toggle('on',i===n));tl.textContent=lbl[n];cur=n;
  }
  ScrollTrigger.create({trigger:'#trayectoria',start:'top top',end:'bottom bottom',onUpdate:s=>go(Math.min(4,Math.floor(s.progress*5*.999)))});
}


/* ---------- PRELOADER (1a visita de la sesión) / entrada rápida (siguientes) ---------- */
function preload(){
  const seen=sessionStorage.getItem('iu_seen')==='1';
  lenis.stop();
  const num=$('#pnum'),bar=$('#pbar'),txt=$('#ptxt');
  const msgs=['Cargando…','Becas integrales','Cuatro sedes en Yucatán','Listo'];
  const o={v:0},ready=Promise.all([document.fonts.ready,loadImg(IU.lite?'assets/img/hero-800.jpg':'assets/img/hero.jpg'),loadImg('assets/img/marca/logo-iu-blanco.png')]);
  let done=false;ready.then(()=>done=true);
  gsap.to(o,{v:100,duration:seen?.5:1.6,ease:'power2.inOut',onUpdate:()=>{
    if(!done&&o.v>92)o.v=92;
    num.textContent=String(Math.round(o.v)).padStart(3,'0');bar.style.transform='scaleX('+o.v/100+')';txt.textContent=msgs[Math.min(3,Math.floor(o.v/26))];
  },onComplete:()=>ready.then(()=>{num.textContent='100';bar.style.transform='scaleX(1)';txt.textContent=msgs[3];enter()})});
  function enter(){
    sessionStorage.setItem('iu_seen','1');
    gsap.timeline({delay:seen?0:.35,onComplete:()=>{pre.parentNode.removeChild(pre);lenis.start();ScrollTrigger.refresh()}})
      .to(pre,{yPercent:-100,duration:1.2,ease:'iu'})
      .add(()=>IU.curtainOut(0),0)
      .from('.t1 h1',{yPercent:40,opacity:0,duration:1.5,ease:'iu'},'-=.7')
      .from('.t1 .lede,.t1 .btns',{y:30,opacity:0,duration:1.1,ease:'iu',stagger:.12},'-=1.2')
      .from('.chip',{x:60,opacity:0,duration:1,ease:'iu',stagger:.12},'-=1.1')
      .from('.hud',{opacity:0,duration:1},'-=.8')
      .add(()=>$$('.chip b').forEach(b=>b._run&&b._run()),'-=1');
  }
}

homeReveals();horizontal();timeline();(IU.lite?initHeroLite:initHero)();initTerrain();preload();
})();
