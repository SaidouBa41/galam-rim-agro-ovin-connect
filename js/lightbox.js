/* Visionneuse de photos : clic sur une photo → plein écran, zoom (molette, boutons, double-clic, pincement),
   déplacement au doigt/souris, flèches pour passer d'une photo à l'autre. */
(function(){
 const SEL='.sheep-gal img,.market-card img,.detail-gallery img,.sheep-card img,.animal img,.admin-listing img,img[data-zoom]';
 const css=document.createElement('style');
 css.textContent=`${SEL.split(',').join(',')}{cursor:zoom-in}
.lb{position:fixed;inset:0;z-index:100000;background:rgba(8,16,12,.94);display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none}
.lb-stage{width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}
.lb-img{max-width:96vw;max-height:88vh;object-fit:contain;transform-origin:center;transition:transform .12s ease-out;cursor:grab;will-change:transform;border-radius:6px}
.lb-img.drag{transition:none;cursor:grabbing}
.lb button{position:absolute;border:0;background:rgba(255,255,255,.14);color:#fff;font:600 22px/1 system-ui;width:46px;height:46px;border-radius:50%;cursor:pointer;display:grid;place-items:center;padding:0;margin:0;box-shadow:none}
.lb button:hover{background:rgba(255,255,255,.28)}
.lb-x{top:14px;right:14px}.lb-p{left:12px;top:50%;margin-top:-23px}.lb-n{right:12px;top:50%;margin-top:-23px}
.lb-tools{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;color:#fff;font:600 14px system-ui}
.lb-tools button{position:static}
.lb-c{min-width:54px;text-align:center;opacity:.85}
@media(max-width:600px){.lb button{width:42px;height:42px}.lb-p,.lb-n{top:auto;bottom:16px;margin:0}.lb-p{left:12px}.lb-n{right:12px}}`;
 document.head.appendChild(css);
 let ov,img,list=[],idx=0,s=1,tx=0,ty=0;const ptr=new Map();let pinch0=0,s0=1,last=null;
 const clamp=v=>Math.min(6,Math.max(1,v));
 function apply(){img.style.transform=`translate(${tx}px,${ty}px) scale(${s})`}
 function reset(){s=1;tx=0;ty=0;apply()}
 function show(){img.src=list[idx];reset();ov.querySelector('.lb-c').textContent=list.length>1?(idx+1)+' / '+list.length:'';ov.querySelectorAll('.lb-p,.lb-n').forEach(b=>b.style.display=list.length>1?'':'none')}
 function zoom(f,cx,cy){const n=clamp(s*f);if(n===1){tx=0;ty=0}else if(cx!=null){const r=img.getBoundingClientRect();const ox=cx-(r.left+r.width/2),oy=cy-(r.top+r.height/2);tx-=ox*(n/s-1);ty-=oy*(n/s-1)}s=n;apply()}
 function close(){if(!ov)return;document.removeEventListener('keydown',key);ov.remove();ov=null;document.body.style.overflow=''}
 function step(d){if(list.length<2)return;idx=(idx+d+list.length)%list.length;show()}
 function key(e){if(e.key==='Escape')close();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);else if(e.key==='+'||e.key==='=')zoom(1.4);else if(e.key==='-')zoom(1/1.4)}
 function build(){
  ov=document.createElement('div');ov.className='lb';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Photo en grand');
  ov.innerHTML='<div class="lb-stage"><img class="lb-img" alt="" draggable="false"></div><button class="lb-x" aria-label="Fermer">✕</button><button class="lb-p" aria-label="Photo précédente">‹</button><button class="lb-n" aria-label="Photo suivante">›</button><div class="lb-tools"><button data-z="out" aria-label="Zoom arrière">−</button><span class="lb-c"></span><button data-z="in" aria-label="Zoom avant">+</button></div>';
  document.body.appendChild(ov);document.body.style.overflow='hidden';img=ov.querySelector('.lb-img');
  ov.querySelector('.lb-x').onclick=close;ov.querySelector('.lb-p').onclick=()=>step(-1);ov.querySelector('.lb-n').onclick=()=>step(1);
  ov.querySelector('[data-z=in]').onclick=()=>zoom(1.5);ov.querySelector('[data-z=out]').onclick=()=>zoom(1/1.5);
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.classList.contains('lb-stage'))close()});
  ov.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,e.clientX,e.clientY)},{passive:false});
  img.addEventListener('dblclick',e=>{if(s>1){reset()}else{zoom(2.5,e.clientX,e.clientY)}});
  img.addEventListener('pointerdown',e=>{img.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===2){const [a,b]=[...ptr.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);s0=s}last={x:e.clientX,y:e.clientY};img.classList.add('drag')});
  img.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(ptr.size===2){const [a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){s=clamp(s0*d/pinch0);if(s===1){tx=0;ty=0}apply()}}
   else if(s>1&&last){tx+=e.clientX-last.x;ty+=e.clientY-last.y;last={x:e.clientX,y:e.clientY};apply()}});
  const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch0=0;if(!ptr.size){img.classList.remove('drag');last=null}};
  img.addEventListener('pointerup',up);img.addEventListener('pointercancel',up);
  document.addEventListener('keydown',key);
 }
 function openFrom(el){
  const grp=el.closest('.detail-gallery,.sheep-gal');const imgs=grp?[...grp.querySelectorAll('img')]:[el];
  list=imgs.map(x=>x.currentSrc||x.src);idx=Math.max(0,imgs.indexOf(el));
  if(!ov)build();show();
 }
 document.addEventListener('click',e=>{const t=e.target;if(!(t instanceof HTMLImageElement)||t.closest('.lb'))return;if(!t.matches(SEL))return;e.preventDefault();e.stopPropagation();openFrom(t)},true);
 window.RIMLightbox={open:openFrom,close};
})();
