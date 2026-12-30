const pages={
saturno:{name:'Saturno',category:'Odontología',title:'Ciencia y cuidado.',description:'Mi trayectoria profesional en odontología, con foco en la salud, el cuidado de las personas y la formación continua.',planet:'saturn',cards:[['Odontopediatría','Atención odontológica centrada en las necesidades de niños y adolescentes.'],['Endodoncia','Formación especializada en el cuidado de la pulpa dental y los tejidos asociados.'],['Formación y experiencia','Odontóloga graduada en la Universidad de Buenos Aires. Formación de posgrado y experiencia en el ámbito hospitalario.']]},
neptuno:{name:'Neptuno',category:'Diseño industrial',title:'Ideas que toman forma.',description:'Exploro la intersección entre el diseño, la tecnología y las necesidades humanas, desde el concepto hasta el prototipo.',planet:'neptune',cards:[['Diseño de producto','Desarrollo conceptual, modelado tridimensional y exploración de materiales y procesos.'],['Diseño para la salud','Soluciones que conectan las disciplinas de la salud y el diseño centrado en las personas.'],['Prototipado y tecnología','Experimentación con fabricación digital, impresión 3D, electrónica e interfaces.']]},
jupiter:{name:'Júpiter',category:'Proyectos',title:'Un laboratorio de ideas.',description:'Un espacio para explorar proyectos donde la ciencia, el diseño y la tecnología se encuentran.',planet:'jupiter',cards:[['Rehabita','Sistema de acompañamiento para la recuperación de deportistas amateurs, que explora la integración de sensores y diseño wearable.'],['Simulador pediátrico','Exploración de materiales y prototipos para el entrenamiento de la punción intraósea pediátrica.'],['Diseño y experimentación','Proyectos de producto, fabricación digital y representación de nuevas ideas.']]},
tierra:{name:'Tierra',category:'Sobre mí',title:'Soy Ornella.',description:'Soy odontóloga y diseñadora industrial, formada en la Universidad de Buenos Aires. Me interesa conectar mundos que, a primera vista, parecen muy distintos.',planet:'earth',cards:[['Mi profesión','Odontología, con formación especializada en odontopediatría y endodoncia.'],['Mi mirada','Diseño industrial con interés por la innovación, el desarrollo de productos y la aplicación de tecnología a la salud.'],['Mi universo','Un lugar para reunir lo que hago, lo que aprendo y lo que todavía quiero descubrir.']]}
};
const routes={saturno:'Odontología',neptuno:'Diseño industrial',jupiter:'Proyectos',tierra:'Sobre mí'};
const home=document.querySelector('#home'),detail=document.querySelector('#detail');
const moons={
 saturn:[['Titán',92,38,34,6],['Encélado',70,-78,25,4]],
 neptune:[['Tritón',85,-50,42,6]],
 jupiter:[['Ío',78,30,24,4],['Europa',85,149,33,4],['Ganímedes',93,251,43,6],['Calisto',101,314,56,4]],
 earth:[['Luna',88,38,35,6]]
};
function planetSystem(name){
 const tracks=(moons[name]||[]).map(([label,diam,phase,period,size])=>'<span class="moon-track" style="--diam:'+diam+'%;--phase:'+phase+'deg;--period:'+period+'s;--moon-size:'+size+'px" aria-hidden="true"><span class="moon-dot" title="'+label+'"></span></span>').join('');
 return '<span class="planet-system '+name+'-system" aria-hidden="true">'+tracks+'<span class="planet '+name+'-sphere"></span></span>';
}
document.querySelectorAll('.planet-link').forEach(link=>{
 const name=link.classList.contains('saturn')?'saturn':link.classList.contains('neptune')?'neptune':link.classList.contains('jupiter')?'jupiter':'earth';
 const visual=link.querySelector('.planet');if(visual)visual.outerHTML=planetSystem(name);
});
// The planets are still; calculate their fixed coordinates on four differently
// sized rotated ellipses. Resize changes the geometry, never the orbital phase.
const galaxy=document.querySelector('.galaxy');
const placements=[
 ['earth','a',10,10],
 ['jupiter','b',132,135],
 ['saturn','c',232,235],
 ['neptune','d',325,325],
];
function placePlanets(){
 const map=galaxy.getBoundingClientRect();
 if(!map.width||!map.height)return;
 const tilt=-24*Math.PI/180,co=Math.cos(tilt),si=Math.sin(tilt);
 const compact=window.matchMedia('(max-width:650px)').matches;
 for(const [name,ring,desktopAngle,mobileAngle] of placements){
  const orbit=galaxy.querySelector('.orbit-'+ring),link=galaxy.querySelector('.planet-link.'+name);
  const bounds=orbit.getBoundingClientRect(),theta=(compact?mobileAngle:desktopAngle)*Math.PI/180;
  const x=orbit.offsetWidth/2*Math.cos(theta),y=orbit.offsetHeight/2*Math.sin(theta);
  link.style.left=(bounds.left+bounds.width/2-map.left+x*co-y*si)+'px';
  link.style.top=(bounds.top+bounds.height/2-map.top+x*si+y*co)+'px';
 }
}
placePlanets();
new ResizeObserver(placePlanets).observe(galaxy);
const render=()=>{
const requested=location.hash.slice(1).toLowerCase()||'inicio';
const route=requested==='marte'||requested==='júpiter'?'jupiter':requested;
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+route));
if(route==='inicio'||(!pages[route]&&route!=='compartir')){home.hidden=false;detail.hidden=true;document.title='Ornella Zaccardo — Mi universo';return}
home.hidden=true;detail.hidden=false;
if(route==='compartir'){
 document.title='Compartir — Ornella Zaccardo';
 detail.innerHTML=`<a class="back" href="#inicio">Volver al universo</a><div class="detail-hero qr-hero"><div><div class="eyebrow">COMPARTIR</div><h1>Un QR, infinitos destinos.</h1><p>Un mismo código te permite abrir la página que elijas.</p></div></div>
 <div class="contact-box qr-box"><img src="qr-permanente.png" width="220" height="220" alt="QR permanente para www.ornellazaccardo.com/qr"><div><strong>QR permanente</strong><p>Dirección fija: www.ornellazaccardo.com/qr</p><p>El código requiere que el dominio esté conectado al alojamiento.</p><div class="qr-links"><a class="download" href="qr-permanente.png" download="Ornella-QR-permanente.png">Guardar QR permanente</a><a class="download" href="qr/" target="_blank" rel="noopener">Probar redirección</a></div></div></div>`;
 return;
}
const p=pages[route];
// Medición de ingresos a cada planeta
if (typeof gtag === 'function') {
    gtag('event', 'visita_' + route);
}
document.title=p.name+' — Ornella Zaccardo';
detail.innerHTML='<a class="back" href="#inicio">‹ Volver al universo</a><div class="detail-hero"><div><div class="eyebrow"><span class="status-light"></span> '+p.name.toUpperCase()+' / '+p.category.toUpperCase()+'</div><h1>'+p.title+'</h1><p>'+p.description+'</p></div><div class="planet-stage" aria-hidden="true">'+planetSystem(p.planet)+'</div></div><div class="detail-grid">'+p.cards.map(c=>'<article class="detail-card"><h2>'+c[0]+'</h2><p>'+c[1]+'</p></article>').join('')+'</div><div class="explore-next" aria-label="Explorar otros planetas">'+Object.entries(routes).filter(([k])=>k!==route).map(([k,v])=>'<a href="#'+k+'">'+v+'</a>').join('')+'</div>';
};
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'instant'});});render();
document.querySelector('#year').textContent=new Date().getFullYear();
const canvas=document.querySelector('#stars'),ctx=canvas.getContext('2d');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let stars=[],width=0,height=0,frame=0,previous=0;
function buildStars(){
 const dpr=Math.min(window.devicePixelRatio||1,2);width=innerWidth;height=innerHeight;
 canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 let seed=9482;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 stars=Array.from({length:Math.floor(width*height/4000)},()=>{
  const r=rand(),sparkle=r>.963;
  return {x:rand()*width,y:rand()*height,r:r>.92?1.3+rand()*.55:.35+rand()*.75,alpha:.14+rand()*.52,
   sparkle,twinkle:rand()<.27||sparkle,phase:rand()*6.283,speed:.5+rand()*1.3,size:2.5+rand()*2.5}
 });
 paintStars(performance.now());
}
function paintStars(time){
 ctx.clearRect(0,0,width,height);
 for(const s of stars){
  const shimmer=s.twinkle&&!reducedMotion.matches ? .47+.53*(.5+.5*Math.sin(time*.001*s.speed+s.phase)):1;
  const alpha=Math.min(1,s.alpha*shimmer);
  ctx.fillStyle='rgba(255,255,255,'+alpha+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
  if(s.sparkle){
   const a=s.size;ctx.fillStyle='rgba(255,255,255,'+Math.min(.86,alpha*1.5)+')';ctx.beginPath();
   ctx.moveTo(s.x,s.y-a);ctx.quadraticCurveTo(s.x+.4,s.y-.3,s.x+a,s.y);ctx.quadraticCurveTo(s.x+.4,s.y+.3,s.x,s.y+a);
   ctx.quadraticCurveTo(s.x-.4,s.y+.3,s.x-a,s.y);ctx.quadraticCurveTo(s.x-.4,s.y-.3,s.x,s.y-a);ctx.fill();
  }
 }
}
function animateStars(time){
 if(reducedMotion.matches||document.hidden){frame=0;return}
 if(time-previous>32){previous=time;paintStars(time)}
 frame=requestAnimationFrame(animateStars);
}
function syncStars(){if(frame){cancelAnimationFrame(frame);frame=0}paintStars(performance.now());if(!reducedMotion.matches&&!document.hidden)frame=requestAnimationFrame(animateStars)}
buildStars();syncStars();window.addEventListener('resize',buildStars);document.addEventListener('visibilitychange',syncStars);reducedMotion.addEventListener('change',syncStars);
