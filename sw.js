/* Service worker minimal : l'app s'installe, mais RIEN n'est gardé en cache (pas de problème de version).
   Seule une page « hors connexion » s'affiche si le téléphone n'a pas de réseau. */
const OFF='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hors connexion</title><body style="font-family:system-ui;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;color:#14301f"><div><div style="font-size:56px">🐑</div><h2>Pas de connexion</h2><p>Vérifiez votre internet puis réessayez.</p><button onclick="location.reload()" style="padding:12px 20px;border:0;border-radius:10px;background:#166534;color:#fff;font-size:16px">Réessayer</button></div>';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});

/* Notifications reçues même quand le site est fermé */
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'RIM AgroOvin',body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||'RIM AgroOvin',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/icon-192.png',data:{url:d.url||''},tag:d.tag||undefined}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const target=new URL((e.notification.data&&e.notification.data.url)||'',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const c of list){if(c.url.split('#')[0]===target.split('#')[0]&&'focus' in c)return c.focus()}
  return self.clients.openWindow(target);
 }));
});
