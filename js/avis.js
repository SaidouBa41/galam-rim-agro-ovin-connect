/* Avis clients vérifiés : affichage public, dépôt par le client (réservation terminée), validation admin. */
(function(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const stars=n=>'<span aria-label="'+n+'/5" style="color:#c9a227;letter-spacing:2px">'+'★'.repeat(n)+'<span style="color:#cfd8d2">'+'★'.repeat(5-n)+'</span></span>';
 let mine={};
 function anonClient(){try{if(window.supabase&&window.RIM_CONFIG)return window.supabase.createClient(RIM_CONFIG.url,RIM_CONFIG.key)}catch(e){}return null}
 async function showPublic(){
  const box=$('homeReviews');if(!box)return;const d=window.supabaseClient||anonClient();if(!d)return;
  try{
   const [l,s]=await Promise.all([d.rpc('rim_reviews_public',{p_limit:8}),d.rpc('rim_reviews_summary')]);
   const rows=Array.isArray(l.data)?l.data:[];if(l.error||!rows.length)return;
   const sm=Array.isArray(s.data)?s.data[0]:s.data;
   box.innerHTML=`<h2 class="home-title">Avis de nos clients</h2>${sm&&sm.total?`<p class="small" style="margin:-4px 0 10px">${stars(Math.round(Number(sm.average)))} <b>${Number(sm.average).toLocaleString('fr-FR')}/5</b> · ${sm.total} avis vérifié(s)</p>`:''}
   <div class="reviews-list">${rows.map(r=>`<article class="review-card">${stars(r.rating)}<p>« ${esc(r.comment)} »</p><small>${esc(r.who)} · client vérifié</small></article>`).join('')}</div>`;
   box.hidden=false;
  }catch(e){}
 }
 async function load(db){try{const x=await db.from('rim_reviews').select('id,order_id,status,note');mine={};(x.data||[]).forEach(r=>mine[r.order_id]=r)}catch(e){mine={}}}
 function btn(orderId){
  const r=mine[orderId];
  if(r&&r.status==='pending')return '<span class="muted">Avis en attente de validation</span>';
  if(r&&r.status==='approved')return '<span class="muted">Avis publié, merci !</span>';
  return `<button class="alt" onclick="rimReviews.open('${orderId}')">${r&&r.status==='rejected'?'Modifier mon avis':'Donner mon avis'}</button>`+(r&&r.status==='rejected'&&r.note?`<br><small class="muted">Refusé : ${esc(r.note)}</small>`:'');
 }
 let ctx=null;
 function open(orderId){
  if(!ctx)return;let rating=5;
  let m=$('reviewModal');if(m)m.remove();
  m=document.createElement('div');m.id='reviewModal';m.className='modal open';
  m.innerHTML=`<div><div class="row" style="justify-content:space-between"><h2>Votre avis</h2><button class="alt" id="rvClose">Fermer</button></div>
  <p class="muted">Votre avis sera publié après validation par RIM AgroOvin. Seul votre prénom et l’initiale de votre nom seront visibles.</p>
  <div id="rvStars" style="font-size:2rem;cursor:pointer;color:#c9a227"></div>
  <textarea id="rvText" rows="4" maxlength="600" placeholder="Comment s’est passé votre achat ? (10 caractères minimum)" style="width:100%"></textarea>
  <p><button id="rvSend">Envoyer mon avis</button></p></div>`;
  document.body.appendChild(m);
  const draw=()=>{$('rvStars').innerHTML=[1,2,3,4,5].map(i=>`<span data-s="${i}" role="button" aria-label="${i}">${i<=rating?'★':'☆'}</span>`).join('')};draw();
  $('rvStars').onclick=e=>{const s=e.target.closest('[data-s]');if(s){rating=Number(s.dataset.s);draw()}};
  $('rvClose').onclick=()=>m.remove();
  $('rvSend').onclick=async()=>{const b=$('rvSend');b.disabled=true;
   const x=await ctx.db.rpc('rim_review_submit',{p_order:orderId,p_rating:rating,p_comment:$('rvText').value});
   b.disabled=false;if(x.error){ctx.msg(/function|find/i.test(x.error.message)?'Avis : lancez d’abord le script SQL 33 dans Supabase.':x.error.message,true);return}
   m.remove();ctx.msg('Merci ! Votre avis sera publié après validation.');await load(ctx.db);ctx.refresh&&ctx.refresh()};
 }
 async function renderAdmin(c){
  const box=$('reviewsAdminBox');if(!box||!c)return;
  const x=await c.db.rpc('rim_review_admin_list');
  if(x.error){box.innerHTML='<p class="muted">Avis clients : lancez d’abord le script SQL 33 dans Supabase.</p>';return}
  const rows=Array.isArray(x.data)?x.data:[];const lab={pending:'À valider',approved:'Publié',rejected:'Refusé'};
  box.innerHTML=`<h3 style="margin:0 0 6px">Avis clients</h3>`+(rows.length?rows.map(r=>`<div style="padding:8px 0;border-top:1px solid #e1e9e3">${stars(r.rating)} <b>${esc(r.who)}</b> · Mouton ${esc(r.animal_code)} <span class="pill">${lab[r.status]||esc(r.status)}</span><p style="margin:4px 0">${esc(r.comment)}</p>
   ${r.status!=='approved'?`<button data-ok="${r.id}">Publier</button> `:''}${r.status!=='rejected'?`<button class="red" data-no="${r.id}">Refuser</button> `:''}</div>`).join(''):'<p class="muted">Aucun avis pour le moment.</p>');
  box.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{const y=await c.db.rpc('rim_review_decide',{p_id:b.dataset.ok,p_approve:true,p_note:null});if(y.error)c.msg(y.error.message,true);else{c.msg('Avis publié.');renderAdmin(c)}});
  box.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const n=prompt('Motif du refus (le client le verra) :','Avis non conforme');if(n===null)return;const y=await c.db.rpc('rim_review_decide',{p_id:b.dataset.no,p_approve:false,p_note:n});if(y.error)c.msg(y.error.message,true);else{c.msg('Avis refusé.');renderAdmin(c)}});
 }
 function setCtx(c){ctx=c}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(showPublic,300));else setTimeout(showPublic,300);
 window.rimReviews={load,btn,open,renderAdmin,setCtx};
})();
