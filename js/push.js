/* Notifications sur le téléphone (Web Push) : abonnement de l'appareil. */
window.RIMPush=(function(){
 const key=()=>window.RIM_CONFIG&&RIM_CONFIG.vapidPublicKey;
 const supported=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&!!key();
 const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=(s+p).replace(/-/g,'+').replace(/_/g,'/'),raw=atob(r);return Uint8Array.from([...raw].map(c=>c.charCodeAt(0)))};
 const buf=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 async function state(){
  if(!supported())return 'unavailable';
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!(navigator.standalone||matchMedia('(display-mode: standalone)').matches))return 'unavailable'; // iPhone : seulement l'application installée
  if(Notification.permission==='denied')return 'denied';
  try{const r=await Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(no,3000))]);return (await r.pushManager.getSubscription())?'on':'off'}catch(e){return 'unavailable'}
 }
 async function enable(db){
  if(!supported())throw new Error("Les notifications ne sont pas disponibles sur ce navigateur.");
  const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error("Notifications refusées. Autorisez-les dans les réglages du navigateur.");
  const r=await navigator.serviceWorker.ready;
  let sub=await r.pushManager.getSubscription();
  if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key())});
  const j=sub.toJSON();
  const res=await db.rpc('rim_push_subscribe',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});
  if(res.error)throw new Error(res.error.message);
 }
 async function disable(db){
  const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();
  if(sub){await db.rpc('rim_push_unsubscribe',{p_endpoint:sub.endpoint});await sub.unsubscribe()}
 }
 return{supported,state,enable,disable};
})();
