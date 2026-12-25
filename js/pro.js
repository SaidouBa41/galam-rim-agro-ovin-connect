/* Abonnement professionnel (vendeurs) : annonces gratuites limitées, puis abonnement payé par capture d'écran.
   Côté administrateur : réglages (activer, annonces gratuites, prix, remise) et paiements à valider. Nécessite le script SQL 27. */
window.rimPro=(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mru=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const dt=d=>new Date(d).toLocaleDateString('fr-FR');
 const $=id=>document.getElementById(id);
 const PLAN={monthly:'Mensuel',annual:'Annuel'},ST={pending:'En attente',approved:'Validé',rejected:'Refusé'};
 const say=(t,err)=>{const m=$('proMsg');if(m){m.textContent=t||'';m.style.color=err?'#a33':'#176b42'}};

 /* ---------- Vendeur ---------- */
 async function renderSeller(db,user){
  const box=$('proBox');if(!box)return;
  if(!user){box.innerHTML='';return}
  const r=await db.rpc('rim_pro_info');const a=r.error?null:r.data;
  if(!a||!a.enabled){box.innerHTML='';return}
  const ms=await db.from('rim_pay_methods').select('*').eq('active',true).order('sort');
  const methods=ms.data||[];
  let st=`<p style="margin:0 0 6px"><b>Annonces actives : ${a.used} / ${a.active?'illimitées':a.free_listings}</b></p>`;
  if(a.active)st+=`<div class="notice"><i data-ic="check"></i>Abonnement professionnel actif jusqu’au ${dt(a.expires_at)}.</div>`;
  else st+=`<p class="small">Vous pouvez avoir ${a.free_listings} annonce(s) active(s) gratuitement. Pour en publier davantage, passez à l’abonnement professionnel.</p>`;
  if(a.pending_payment)st+='<div class="notice"><i data-ic="clock"></i>Votre paiement a été reçu. RIM AgroOvin le vérifie et active votre abonnement.</div>';
  else if(a.last_payment_status==='rejected')st+=`<div class="notice" style="background:#fdeceb;border-color:#e3b9b5">Votre dernier paiement a été refusé${a.last_payment_note?' : '+esc(a.last_payment_note):''}. Vous pouvez en envoyer un nouveau.</div>`;
  let form='';
  if(!a.pending_payment){
   if(!methods.length)form='<p class="small">Aucun moyen de paiement n’est encore disponible dans l’application.</p>';
   else{
    const save=Math.max(0,a.price_monthly*12-a.price_annual);
    form=`<details${a.active?'':' open'} style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">${a.active?'Renouveler mon abonnement':'Passer à l’abonnement professionnel'}</summary>
    <h4 style="margin:12px 0 6px">1. Choisissez votre formule</h4>
    <div class="row" style="gap:10px;flex-wrap:wrap"><label class="subplan"><input type="radio" name="proPlan" value="monthly" checked> <b>Mensuel</b><br>${mru(a.price_monthly)} pour 1 mois</label>
    <label class="subplan"><input type="radio" name="proPlan" value="annual"> <b>Annuel</b>${a.annual_discount_percent>0?` <span class="pill">−${Number(a.annual_discount_percent)} %</span>`:''}<br>${mru(a.price_annual)} pour 12 mois${save>0?`<br><span class="muted">Vous économisez ${mru(save)}</span>`:''}</label></div>
    <h4 style="margin:12px 0 6px">2. Payez avec l’un de ces moyens</h4>
    ${methods.map(m=>`<div class="notice" style="margin:0 0 6px"><b>${esc(m.label)}</b>${m.details?`<br><span style="white-space:pre-line">${esc(m.details)}</span>`:''}</div>`).join('')}
    <h4 style="margin:12px 0 6px">3. Envoyez votre capture de paiement</h4>
    <form id="proForm" style="display:grid;gap:8px"><label>Moyen utilisé</label><select id="proMethod" required>${methods.map(m=>`<option value="${m.id}">${esc(m.label)}</option>`).join('')}</select>
    <label>Référence ou numéro de transaction (facultatif)</label><input id="proRef" maxlength="120">
    <label>Capture d’écran ou photo du reçu</label><input id="proProof" type="file" accept="image/jpeg,image/png,image/webp" required>
    <button id="proSend" type="submit">J’ai payé : envoyer ma capture</button></form></details>`;
   }
  }
  box.innerHTML=`<div class="card" style="margin:0 0 16px"><h3 style="color:var(--green);margin-top:0">Abonnement professionnel</h3>${st}${form}<div id="proMsg" class="small" role="status"></div></div>`;
  const f=$('proForm');if(f)f.onsubmit=e=>{e.preventDefault();send(db,user)};
 }
 async function send(db,user){
  const btn=$('proSend'),file=$('proProof').files[0];
  if(!file){say('Ajoutez la capture de votre paiement.',true);return}
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){say('La capture doit être une image (JPG, PNG ou WebP).',true);return}
  btn.disabled=true;btn.textContent='Envoi en cours…';let path=null;
  try{
   const f=window.RIMPhoto?await window.RIMPhoto.compress(file):file;
   if(f.size>5*1024*1024)throw new Error('Image trop lourde (5 Mo maximum).');
   path=user.id+'/pro-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+(f.type==='image/png'?'.png':f.type==='image/webp'?'.webp':'.jpg');
   const up=await db.storage.from('subscription-proofs').upload(path,f,{contentType:f.type,upsert:false});
   if(up.error)throw new Error(up.error.message);
   const plan=(document.querySelector('input[name=proPlan]:checked')||{}).value||'monthly';
   const r=await db.rpc('rim_pro_submit_payment',{p_plan:plan,p_method_id:Number($('proMethod').value),p_reference:$('proRef').value.trim()||null,p_proof_path:path});
   if(r.error){await db.storage.from('subscription-proofs').remove([path]).catch(()=>{});throw new Error(r.error.message)}
   await renderSeller(db,user);say('Paiement envoyé. RIM AgroOvin le vérifie et active votre abonnement.');
  }catch(e){say(e.message||'Envoi impossible.',true);btn.disabled=false;btn.textContent='J’ai payé : envoyer ma capture'}
 }
 function autoSeller(){
  if(!$('proBox')||typeof supabaseClient==='undefined')return;const db=supabaseClient;
  const go=async()=>{const {data}=await db.auth.getSession();renderSeller(db,data.session&&data.session.user)};
  db.auth.onAuthStateChange(()=>{setTimeout(go,0)});go();
  document.addEventListener('rim:listing-saved',go);
 }

 /* ---------- Administrateur ---------- */
 async function renderAdmin(ctx){
  const rb=$('proRulesBox'),pb=$('proPayBox');if(!ctx||(!rb&&!pb))return;const {db}=ctx;
  const g=await db.rpc('rim_pro_get_rules');
  if(g.error){if(rb)rb.innerHTML='<p class="muted">Abonnement professionnel : lancez d’abord le script SQL 27 dans Supabase.</p>';if(pb)pb.innerHTML='';return}
  const r=g.data;
  if(rb){
   rb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 4px">Abonnement professionnel (vendeurs)</h3><p class="muted" style="margin:0 0 10px">Un vendeur publie gratuitement quelques annonces à la fois ; au-delà, il s’abonne. Tant que la case est décochée, rien ne change pour personne.</p>
   <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="prEnabled"${r.enabled?' checked':''}> Activé</label>
   <div><label>Annonces gratuites</label><input id="prFree" type="number" min="0" max="100" value="${esc(r.free_listings)}" style="max-width:90px"></div>
   <div><label>Prix par mois (MRU)</label><input id="prPrice" type="number" min="0" step="100" value="${r.price_monthly==null?'':esc(r.price_monthly)}" style="max-width:130px"></div>
   <div><label>Remise annuelle (%)</label><input id="prDisc" type="number" min="0" max="90" value="${esc(r.annual_discount_percent)}" style="max-width:90px"></div>
   <button type="button" id="prSave">Enregistrer</button></div></div>`;
   $('prSave').onclick=async()=>{const p=$('prPrice').value;const x=await db.rpc('rim_pro_set_rules',{p_enabled:$('prEnabled').checked,p_free:parseInt($('prFree').value,10),p_price:p===''?null:Number(p),p_discount:Number($('prDisc').value)});if(x.error)ctx.msg(x.error.message,true);else ctx.msg('Réglages de l’abonnement professionnel enregistrés.')};
  }
  if(pb){
   const l=await db.rpc('rim_pro_admin_list');const rows=l.error?[]:(l.data||[]);
   const pend=rows.filter(x=>x.status==='pending'),done=rows.filter(x=>x.status!=='pending').slice(0,8);
   const urls={};const paths=rows.filter(x=>x.proof_path).map(x=>x.proof_path);
   if(paths.length){try{const s=await db.storage.from('subscription-proofs').createSignedUrls(paths,3600);(s.data||[]).forEach(x=>{if(x.signedUrl)urls[x.path]=x.signedUrl})}catch(e){}}
   const line=x=>`<tr><td><b>${esc(x.full_name||x.email||'Nom non renseigné')}</b><br><span class="muted">${esc(x.phone||x.email||'')}</span></td><td>${dt(x.created_at)}</td><td>${esc(PLAN[x.plan]||x.plan)}<br><b>${mru(x.amount)}</b></td><td>${esc(x.method_label)}${x.reference?`<br><span class="muted">${esc(x.reference)}</span>`:''}</td><td>${urls[x.proof_path]?`<a href="${esc(urls[x.proof_path])}" target="_blank" rel="noopener">Voir la capture</a>`:'—'}</td>`;
   pb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Paiements professionnels à vérifier ${pend.length?`<span class="badge">${pend.length}</span>`:''}</h3>`+
    (pend.length?`<div class="scroll"><table style="min-width:680px"><thead><tr><th>Vendeur</th><th>Date</th><th>Formule</th><th>Moyen</th><th>Capture</th><th>Action</th></tr></thead><tbody>${pend.map(x=>line(x)+`<td><button type="button" data-ok="${x.id}" data-m="${x.months}" data-a="${x.amount}">Valider</button> <button type="button" class="red" data-no="${x.id}">Refuser</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucun paiement à vérifier.</p>')+
    (done.length?`<details style="margin-top:8px"><summary>Derniers paiements traités</summary><div class="scroll"><table style="min-width:680px"><tbody>${done.map(x=>line(x)+`<td><span class="pill">${esc(ST[x.status])}</span>${x.note?`<br><span class="muted">${esc(x.note)}</span>`:''}</td></tr>`).join('')}</tbody></table></div></details>`:'')+'</div>';
   pb.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{if(!confirm(`Valider ce paiement de ${mru(b.dataset.a)} ? L’abonnement professionnel sera prolongé de ${b.dataset.m} mois.`))return;const x=await db.rpc('rim_pro_decide_payment',{p_id:b.dataset.ok,p_approve:true,p_note:null});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Paiement validé : abonnement professionnel prolongé.');renderAdmin(ctx)}});
   pb.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const n=prompt('Motif du refus (le vendeur le verra) :','Capture illisible');if(n===null)return;const x=await db.rpc('rim_pro_decide_payment',{p_id:b.dataset.no,p_approve:false,p_note:n});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Paiement refusé.');renderAdmin(ctx)}});
  }
 }
 return{renderSeller,autoSeller,renderAdmin};
})();
window.rimPro.autoSeller();
