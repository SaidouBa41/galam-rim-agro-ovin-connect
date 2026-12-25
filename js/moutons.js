/* Espace public : catalogue des moutons, réservation et suivi pour tout membre connecté.
   Les moutons « clients d'abord » ne sont renvoyés par la base qu'aux clients validés. */
(function(){
 const db=supabaseClient;let user=null,member=null,acc=null,list=[],orders=[];
 const el=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=n=>Number(n||0).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const lab={pending:'En attente',confirmed:'Confirmée',refused:'Refusée',preparing:'Préparation',ready:'Prête au retrait',delivering:'En livraison',completed:'Terminée',cancelled:'Annulée'};
 const active=()=>acc&&typeof acc.eligible==='boolean'?acc.eligible:!!(member&&member.status==='approved'&&(!member.expires_at||new Date(member.expires_at)>new Date()));
 const ruleTxt=()=>acc&&window.rimAccess?window.rimAccess.ruleText(acc):'Les moutons exclusifs sont réservés aux clients.';
 function msg(t,err){const m=el('sheepMsg');m.innerHTML=t?`<div class="status ${err?'err':''}" style="display:block">${esc(t)}</div>`:''}
 let HEALTH={};
 function healthLine(id){const o=HEALTH[id];if(!o)return '';const L={'Vaccination':'Vacciné','Déparasitage':'Déparasité','Consultation vétérinaire':'Contrôle vétérinaire'};const f=d=>new Date(d+'T00:00:00').toLocaleDateString('fr-FR');const parts=Object.keys(L).filter(k=>o[k]).map(k=>L[k]+' le '+f(o[k]));return parts.length?'<p class="small" style="color:#176b42"><i data-ic="check"></i>'+parts.join(' · ')+'</p>':''}
 async function load(){
  const {data:s}=await db.auth.getSession();user=s.session?.user||null;
  const PH=await RIMPhoto.cols(db);const pub=await db.from('rim_catalogue_public').select('id,animal_code,breed,sex,current_weight,public_price,photo_url,public_description,created_at,reserved'+PH).order('created_at',{ascending:false});
  if(pub.error){el('sheepGrid').innerHTML='<p class="small">Catalogue indisponible pour le moment.</p>';return}
  const map=new Map((pub.data||[]).map(a=>[a.id,{...a,exclusive:false}]));
  member=null;acc=null;orders=[];
  if(user){
   const [cl,mb,od,ai]=await Promise.all([db.from('rim_catalogue_clients').select('id,animal_code,breed,sex,current_weight,public_price,photo_url,public_description,created_at,clients_only,reserved'+PH),db.from('rim_client_memberships').select('*').eq('user_id',user.id).maybeSingle(),db.from('rim_client_orders').select('*').eq('client_id',user.id).order('created_at',{ascending:false}),db.rpc('rim_access_info')]);
   acc=ai&&!ai.error?ai.data:null;
   (cl.data||[]).forEach(a=>map.set(a.id,{...a,exclusive:!!a.clients_only}));
   member=mb.data||null;orders=od.data||[];
  }
  list=[...map.values()].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
  HEALTH={};try{const hh=await db.rpc('rim_catalogue_health');(hh.data||[]).forEach(x=>{const o=HEALTH[x.animal_id]=HEALTH[x.animal_id]||{};if(!o[x.health_type])o[x.health_type]=x.record_date})}catch(e){}
  render();
 }
 function box(){
  if(!user)return '<div class="notice">Connectez-vous dans « Mon espace » pour réserver un mouton.</div>';
  if(active()){const cb=acc&&window.rimAccess?(window.rimAccess.banner(acc)||window.rimAccess.renewal(acc)):'';return '<div class="notice"><i data-ic="check"></i>Vous êtes client : vous voyez aussi les moutons exclusifs.'+(cb?'<br><i data-ic="clock"></i>'+esc(cb):'')+' <a href="html/client.html">Ouvrir l’espace client →</a></div>'}
  const st=member&&member.status;
  if(st==='pending')return '<div class="notice"><i data-ic="clock"></i>Votre demande pour devenir client est en cours d’examen. Vous pouvez déjà réserver les moutons publics.</div>';
  return '<div class="notice"><span>Vous pouvez réserver les moutons publics.</span> <span>'+esc(ruleTxt())+'</span>'+(acc&&(acc.mode==='purchases'||acc.mode==='off')?'':' <a class="btn" href="html/client.html#abonnement" style="margin:6px 0 0">Choisir mon abonnement</a>')+'</div>';
 }
 const wa=a=>{const n=String(window.RIM_CONFIG.whatsapp||'').replace(/\D/g,'');if(!n)return '';const t=`Bonjour RIM AgroOvin, je suis intéressé par le mouton ${a.animal_code}${a.breed?' ('+a.breed+')':''}.`;return `<a class="sheep-wa" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent(t)}"><i data-ic="chat"></i>Écrire sur WhatsApp</a>`};
 function render(){
  el('sheepMember').innerHTML=box();
  const q=(el('sheepSearch').value||'').toLowerCase();
  const rows=list.filter(a=>`${a.animal_code} ${a.breed||''} ${a.sex||''}`.toLowerCase().includes(q));
  el('sheepGrid').innerHTML=rows.length?rows.map(a=>`<article class="sheep-card${a.reserved?' reserved':''}">${RIMPhoto.gallery(a,'Mouton '+a.animal_code,'<div class="sheep-ph"></div>')}<h3>${esc(a.breed||'Mouton')} · ${esc(a.animal_code)} ${a.exclusive?'<span class="sheep-tag">Exclusif clients</span>':''} ${a.reserved?'<span class="sheep-tag sheep-res">Réservé</span>':''}</h3><p class="small">${esc(a.sex||'')}${a.current_weight?' · '+esc(a.current_weight)+' kg':''}</p><p class="small">${esc(a.public_description||'')}</p>${healthLine(a.id)}<div class="sheep-row"><b>${a.public_price==null?'Prix sur demande':money(a.public_price)}</b><button type="button" data-id="${a.id}" ${(a.public_price==null||a.reserved)?'disabled':''}>${a.reserved?'Déjà réservé':'Réserver'}</button></div>${wa(a)}<button type="button" class="sheep-share" data-share="${esc(a.animal_code)}"><i data-ic="share"></i>Partager</button></article>`).join(''):'<p class="small">Aucun mouton disponible pour le moment.</p>';
  el('sheepOrders').innerHTML=!user?'':'<h3>Mes réservations</h3>'+(orders.length?orders.map(o=>`<div class="sheep-o"><span><b>${esc(o.animal_code_snapshot)}</b> · ${money(o.price_snapshot)} · ${new Date(o.created_at).toLocaleDateString('fr-FR')}</span><span><span class="sheep-tag">${lab[o.status]||esc(o.status)}</span> ${o.status==='pending'?`<button type="button" class="secondary" data-cancel="${o.id}" style="margin:0 0 0 6px;padding:6px 10px">Annuler</button>`:''}</span></div>`).join(''):'<p class="small">Aucune réservation pour le moment.</p>');
 }
 async function reserve(id){
  const a=list.find(x=>x.id===id);if(!a)return;if(a.reserved){msg('Ce mouton est déjà réservé par un autre client.',true);return}
  if(!user){msg('Connectez-vous dans « Mon espace » pour réserver.',true);return}
  if(!confirm('Réserver '+(a.breed||'Mouton')+' '+a.animal_code+' à '+money(a.public_price)+' ?\nLa réservation reste en attente jusqu’à confirmation par RIM AgroOvin.'))return;
  const {error}=await db.from('rim_client_orders').insert({client_id:user.id,animal_id:a.id,animal_code_snapshot:a.animal_code,price_snapshot:a.public_price,status:'pending'});
  if(error){msg(/row-level security|duplicate key/i.test(error.message||'')?'Ce mouton n’est plus disponible : il vient d’être réservé.':error.message,true);load()}else{msg('Demande envoyée. Suivez-la dans « Mes réservations » ci-dessous.');load()}
 }
 async function cancel(id){if(!confirm('Annuler cette demande ?'))return;const {error}=await db.from('rim_client_orders').update({status:'cancelled'}).eq('id',id);if(error)msg(error.message,true);else{msg('Demande annulée.');load()}}
 el('sheepSection').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b)reserve(b.dataset.id);const c=e.target.closest('button[data-cancel]');if(c)cancel(c.dataset.cancel)});
 el('sheepSearch').addEventListener('input',render);
 el('sheepSection').addEventListener('click',async e=>{const s=e.target.closest('button[data-share]');if(!s)return;const u=new URL('html/mouton.html',location.href);u.search='?c='+encodeURIComponent(s.dataset.share);const url=u.href,tx='Mouton '+s.dataset.share+' — RIM AgroOvin';
  if(navigator.share){try{await navigator.share({title:tx,text:tx,url})}catch(_){}}else if(navigator.clipboard){try{await navigator.clipboard.writeText(url);msg('Lien copié : collez-le dans WhatsApp ou Facebook.')}catch(_){prompt('Copiez ce lien :',url)}}else prompt('Copiez ce lien :',url)});
 try{const q0=new URLSearchParams(location.search).get('mouton');if(q0)el('sheepSearch').value=q0}catch(_){}
 el('refreshSheepBtn').addEventListener('click',load);
 document.querySelectorAll('button[data-view="sheep"]').forEach(b=>b.addEventListener('click',load));
 db.auth.onAuthStateChange(()=>{load();if(window.RIMNotif&&RIMNotif.refresh)RIMNotif.refresh()});
 load();
 RIMNotif.start(db,el('notifBox'));
})();
