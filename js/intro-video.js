/* Vidéo de présentation : fenêtre qui s'ouvre quand un visiteur arrive sur l'accueil.
   Il suffit de déposer le fichier  video/presentation.mp4  (et, facultatif, video/presentation-ar.mp4 pour l'arabe,
   video/presentation.jpg pour l'image de départ). Sans fichier, rien ne s'affiche. La vidéo ne se télécharge
   qu'au moment où le visiteur appuie sur lecture (économie de données). */
(function(){
 if(!document.getElementById('homeSearch'))return;
 const BASE=(document.currentScript&&document.currentScript.src?new URL('../',document.currentScript.src).href:location.href);
 const lang=()=>{try{return localStorage.getItem('rimLang')==='ar'?'ar':'fr'}catch(e){return 'fr'}};
 const exists=async u=>{try{const r=await fetch(u,{method:'HEAD',cache:'no-store'});return r.ok}catch(e){return false}};
 let src=null,poster=null,open=false;
 const T={fr:{title:'Découvrez RIM AgroOvin en vidéo',skip:'Passer',never:'Ne plus me montrer cette vidéo',close:'Fermer'},
          ar:{title:'تعرّفوا على RIM AgroOvin بالفيديو',skip:'تخطّي',never:'عدم عرض هذا الفيديو مرة أخرى',close:'إغلاق'}};
 const css=document.createElement('style');
 css.textContent='#introV{position:fixed;inset:0;z-index:9999;background:rgba(10,30,20,.82);display:flex;align-items:center;justify-content:center;padding:14px}#introV .ib{background:#fff;border-radius:16px;max-width:560px;width:100%;max-height:96vh;overflow:auto;padding:12px 12px 14px;box-shadow:0 20px 60px rgba(0,0,0,.4)}#introV h2{font-size:1.05rem;margin:2px 4px 10px;color:#123e2a}#introV video{width:100%;max-height:68vh;border-radius:12px;background:#0f2a1d;display:block;object-fit:contain}#introV .ia{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}#introV input{width:auto;margin:0}#introV label{font-size:.85rem;color:#4a5a50;display:flex;gap:6px;align-items:center}#introV button{border:0;border-radius:10px;padding:10px 16px;font-weight:700;background:#176b42;color:#fff;cursor:pointer}#introV button.ghost{background:#eef2ef;color:#176b42}@media(prefers-reduced-motion:no-preference){#introV{animation:ivf .25s ease}@keyframes ivf{from{opacity:0}to{opacity:1}}}';
 document.head.appendChild(css);
 function close(never){
  const m=document.getElementById('introV');if(!m)return;
  const v=m.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}
  if(never){try{localStorage.setItem('rimIntroOff','1')}catch(e){}}
  m.remove();open=false;document.removeEventListener('keydown',onKey);if(prev&&prev.focus)prev.focus();
 }
 let prev=null;
 const onKey=e=>{if(e.key==='Escape')close(false)};
 function show(){
  if(open||!src)return;open=true;prev=document.activeElement;const t=T[lang()];
  const m=document.createElement('div');m.id='introV';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label',t.title);
  if(lang()==='ar')m.dir='rtl';
  m.innerHTML='<div class="ib"><h2>'+t.title+'</h2><video controls playsinline preload="none" '+(poster?'poster="'+poster+'" ':'')+'src="'+src+'"></video><div class="ia"><label><input type="checkbox" id="introNever"> '+t.never+'</label><span><button type="button" class="ghost" id="introSkip">'+t.skip+'</button></span></div></div>';
  document.body.appendChild(m);
  m.addEventListener('click',e=>{if(e.target===m)close(false)});
  m.querySelector('#introSkip').onclick=()=>close(m.querySelector('#introNever').checked);
  document.addEventListener('keydown',onKey);
  m.querySelector('#introSkip').focus();
 }
 async function prepare(){
  const l=lang();
  let u=null;
  if(l==='ar'&&await exists(BASE+'video/presentation-ar.mp4'))u=BASE+'video/presentation-ar.mp4';
  else if(await exists(BASE+'video/presentation.mp4'))u=BASE+'video/presentation.mp4';
  src=u;poster=u&&await exists(BASE+'video/presentation.jpg')?BASE+'video/presentation.jpg':null;
  return !!u;
 }
 window.rimIntro={show};
 (async function(){
  if(!await prepare())return;
  const b=document.getElementById('introReplay');if(b){b.hidden=false;b.onclick=show}
  let off=false,seen=false;try{off=localStorage.getItem('rimIntroOff')==='1';seen=sessionStorage.getItem('rimIntroSeen')==='1'}catch(e){}
  if(off||seen||['','#','#home','#accueil'].indexOf(location.hash)<0)return;
  try{sessionStorage.setItem('rimIntroSeen','1')}catch(e){}
  show();
 })();
})();
