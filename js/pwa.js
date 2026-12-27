/* Installation sur l'écran d'accueil : enregistre le service worker et propose un bouton « Installer ». */
(function(){
 const root=document.currentScript?new URL('../',document.currentScript.src).href:'./';
 if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register(root+'sw.js',{scope:root}).catch(()=>{}));
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
 let ev=null;const KEY='rimPwaHide';
 const hidden=()=>{try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}};
 function bar(html,onclick){
  if(hidden()||document.getElementById('pwaBar'))return;
  const b=document.createElement('div');b.id='pwaBar';
  b.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9000;max-width:420px;margin:auto;background:#166534;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 8px 24px rgba(0,0,0,.25);font:600 14px system-ui';
  b.innerHTML='<span style="flex:1">'+html+'</span>'+(onclick?'<button id="pwaGo" style="border:0;border-radius:9px;padding:9px 14px;background:#fff;color:#166534;font:700 14px system-ui">Installer</button>':'')+'<button id="pwaX" aria-label="Fermer" style="border:0;background:transparent;color:#fff;font-size:20px">✕</button>';
  document.body.appendChild(b);
  document.getElementById('pwaX').onclick=()=>{b.remove();try{sessionStorage.setItem(KEY,'1')}catch(e){}};
  if(onclick)document.getElementById('pwaGo').onclick=onclick;
 }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;bar('Installez Ngalam RIM AgroOvin sur votre téléphone',async()=>{ev.prompt();await ev.userChoice.catch(()=>{});ev=null;const b=document.getElementById('pwaBar');if(b)b.remove()})});
 if(/iphone|ipad|ipod/i.test(navigator.userAgent))setTimeout(()=>bar('Pour installer : touchez <b>Partager</b> puis <b>Sur l’écran d’accueil</b>'),2500);
 window.addEventListener('appinstalled',()=>{const b=document.getElementById('pwaBar');if(b)b.remove()});
})();
