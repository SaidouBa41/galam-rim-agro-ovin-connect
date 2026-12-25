/* Abonnement client : choix de la formule, instructions de paiement, envoi de la capture, suivi.
   Côté administrateur : paiements à vérifier (avec capture), validation, moyens de paiement.
   Tout le calcul (prix, durée, accès) est fait par la base de données ; ce fichier affiche et envoie. */
window.rimSub=(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mru=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const dt=d=>new Date(d).toLocaleDateString('fr-FR');
 const PLAN={monthly:'Mensuel',annual:'Annuel'};
 const ST={pending:'En attente',approved:'Validé',rejected:'Refusé'};
 const KIND={mobile:'Paiement mobile',bank:'Banque',transfer:'Virement',card:'Carte',online:'Paiement en ligne',other:'Autre'};
 const $=id=>document.getElementById(id);
 let ctx=null;
 function init(c){ctx=c}

 /* ---------- Côté client ---------- */
 async function render(targetId){
  const box=$(targetId);if(!box||!ctx)return;const {db,user,msg}=ctx;
  box.innerHTML='<p class="muted">Chargement…</p>';
  const [ai,ms,pp]=await Promise.all([db.rpc('rim_access_info'),db.from('rim_pay_methods').select('*').eq('active',true).order('sort'),db.from('rim_subscription_payments').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(8)]);
  const a=ai.error?null:ai.data;if(!a){box.innerHTML='<p class="muted">Abonnement indisponible pour le moment.</p>';return}
  ctx.access=a;const methods=ms.data||[],pays=pp.data||[];
  const wa=(window.RIM_CONFIG&&window.RIM_CONFIG.whatsapp)||'';
  const help=wa?` <a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">Nous écrire sur WhatsApp</a>`:'';
  let st='';
  if(a.has_subscription&&a.subscription_expires){const d=Math.ceil((new Date(a.subscription_expires)-Date.now())/864e5);st=`<div class="notice"><i data-ic="check"></i>Abonnement actif jusqu’au ${dt(a.subscription_expires)}${d<=7?` (plus que ${d} jour${d>1?'s':''} : vous pouvez déjà renouveler ci-dessous, la durée s’ajoute à la fin)`:''}.</div>`}
  else if(a.conditional_active)st=`<div class="notice"><i data-ic="clock"></i>Client sous réserve jusqu’au ${dt(a.conditional_until)} : réglez votre abonnement ci-dessous pour garder l’accès.</div>`;
  else st='<div class="notice">Vous n’avez pas d’abonnement actif.</div>';
  if(a.pending_payment)st+='<div class="notice"><i data-ic="clock"></i>Votre paiement a été reçu. RIM AgroOvin le vérifie et valide votre abonnement.</div>';
  else if(a.last_payment_status==='rejected')st+=`<div class="notice" style="background:#fdeceb;border-color:#e3b9b5">Votre dernier paiement a été refusé${a.last_payment_note?' : '+esc(a.last_payment_note):''}. Vous pouvez en envoyer un nouveau.</div>`;
  let form='';
  if(a.price_monthly==null)form=`<p class="muted">Le prix de l’abonnement n’est pas encore défini.${help}</p>`;
  else if(a.pending_payment)form='';
  else if(!methods.length)form=`<p class="muted">Aucun moyen de paiement n’est encore disponible dans l’application.${help}</p>`;
  else{
   const save=Math.max(0,a.price_monthly*12-a.price_annual);
   form=`<h3 style="margin:14px 0 6px">1. Choisissez votre formule</h3>
   <div class="row" style="gap:10px;flex-wrap:wrap">
    <label class="subplan"><input type="radio" name="subPlan" value="monthly" checked> <b>Mensuel</b><br>${mru(a.price_monthly)} pour 1 mois</label>
    <label class="subplan"><input type="radio" name="subPlan" value="annual"> <b>Annuel</b>${a.annual_discount_percent>0?` <span class="pill">−${Number(a.annual_discount_percent)} %</span>`:''}<br>${mru(a.price_annual)} pour 12 mois${save>0?`<br><span class="muted">Vous économisez ${mru(save)}</span>`:''}</label>
   </div>
   <h3 style="margin:14px 0 6px">2. Payez avec l’un de ces moyens</h3>
   <div class="grid" style="gap:8px">${methods.map(m=>`<div class="notice" style="margin:0"><b>${esc(m.label)}</b> <span class="muted">· ${esc(KIND[m.kind]||'')}</span>${m.details?`<br><span style="white-space:pre-line">${esc(m.details)}</span>`:''}</div>`).join('')}</div>
   <h3 style="margin:14px 0 6px">3. Envoyez votre capture de paiement</h3>
   <form id="subForm" class="form"><label>Moyen utilisé</label><select id="subMethod" required>${methods.map(m=>`<option value="${m.id}">${esc(m.label)}</option>`).join('')}</select>
   <label>Référence ou numéro de transaction (facultatif)</label><input id="subRef" maxlength="120">
   <label>Capture d’écran ou photo du reçu</label><input id="subProof" type="file" accept="image/jpeg,image/png,image/webp" required>
   <button id="subSend">J’ai payé : envoyer ma capture</button><p class="small" style="margin:8px 0 0"><a href="conditions.html">Conditions d’abonnement</a></p></form>`;
  }
  const hist=pays.length?`<h3 style="margin:14px 0 6px">Mes paiements</h3><div class="scroll"><table><thead><tr><th>Date</th><th>Formule</th><th>Montant</th><th>Moyen</th><th>Statut</th></tr></thead><tbody>${pays.map(p=>`<tr><td>${dt(p.created_at)}</td><td>${esc(PLAN[p.plan]||p.plan)}</td><td>${mru(p.amount)}</td><td>${esc(p.method_label)}</td><td><span class="pill">${esc(ST[p.status]||p.status)}</span>${p.status==='rejected'&&p.note?`<br><span class="muted">${esc(p.note)}</span>`:''}</td></tr>`).join('')}</tbody></table></div>`:'';
  box.innerHTML=`<div class="pane" style="margin:0">${st}${form}${hist}</div>`;
  const f=$('subForm');if(f)f.onsubmit=e=>{e.preventDefault();send(targetId)};
 }
 async function send(targetId){
  const {db,user,msg}=ctx;const btn=$('subSend');const file=$('subProof').files[0];
  if(!file){msg('Ajoutez la capture de votre paiement.',true);return}
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){msg('La capture doit être une image (JPG, PNG ou WebP).',true);return}
  btn.disabled=true;btn.textContent='Envoi en cours…';
  let path=null;
  try{
   const f=window.RIMPhoto?await window.RIMPhoto.compress(file):file;
   if(f.size>5*1024*1024)throw new Error('Image trop lourde (5 Mo maximum).');
   path=user.id+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+(f.type==='image/png'?'.png':f.type==='image/webp'?'.webp':'.jpg');
   const up=await db.storage.from('subscription-proofs').upload(path,f,{contentType:f.type,upsert:false});
   if(up.error)throw new Error(up.error.message);
   const plan=(document.querySelector('input[name=subPlan]:checked')||{}).value||'monthly';
   const r=await db.rpc('rim_submit_subscription_payment',{p_plan:plan,p_method_id:Number($('subMethod').value),p_reference:$('subRef').value.trim()||null,p_proof_path:path});
   if(r.error){await db.storage.from('subscription-proofs').remove([path]).catch(()=>{});throw new Error(r.error.message)}
   msg('Paiement envoyé. RIM AgroOvin le vérifie et valide votre abonnement.');
   if(ctx.onChange)await ctx.onChange();else await render(targetId);
  }catch(e){msg(e.message||'Envoi impossible.',true);btn.disabled=false;btn.textContent='J’ai payé : envoyer ma capture'}
 }

 /* ---------- Côté administrateur ---------- */
 async function renderAdmin(){
  const pb=$('payBox'),mb=$('methodsBox');if(!ctx||(!pb&&!mb))return;const {db}=ctx;
  const [py,ms]=await Promise.all([db.from('rim_subscription_payments').select('*').order('created_at',{ascending:false}).limit(60),db.from('rim_pay_methods').select('*').order('sort')]);
  if(pb){
   if(py.error){pb.innerHTML='<p class="muted">Paiements d’abonnement : lancez d’abord le script SQL 25 dans Supabase.</p>'}
   else{
    const rows=py.data||[];const pend=rows.filter(r=>r.status==='pending'),done=rows.filter(r=>r.status!=='pending').slice(0,8);
    const names=ctx.names?await ctx.names(rows.map(r=>r.user_id)):{};
    const urls={};const paths=rows.filter(r=>r.proof_path).map(r=>r.proof_path);
    if(paths.length){try{const s=await db.storage.from('subscription-proofs').createSignedUrls(paths,3600);(s.data||[]).forEach(x=>{if(x.signedUrl)urls[x.path]=x.signedUrl})}catch(e){}}
    const who=r=>{const p=names[r.user_id]||{};return `<b>${esc(p.full_name||p.email||'Nom non renseigné')}</b>${p.phone_whatsapp?`<br><span class="muted">${esc(p.phone_whatsapp)}</span>`:''}`};
    const line=r=>`<tr><td>${who(r)}</td><td>${dt(r.created_at)}</td><td>${esc(PLAN[r.plan]||r.plan)}<br><b>${mru(r.amount)}</b></td><td>${esc(r.method_label)}${r.reference?`<br><span class="muted">${esc(r.reference)}</span>`:''}</td><td>${urls[r.proof_path]?`<a href="${esc(urls[r.proof_path])}" target="_blank" rel="noopener">Voir la capture</a>`:'<span class="muted">—</span>'}</td>`;
    pb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Paiements d’abonnement à vérifier ${pend.length?`<span class="badge">${pend.length}</span>`:''}</h3>`+
     (pend.length?`<div class="scroll"><table style="min-width:680px"><thead><tr><th>Client</th><th>Date</th><th>Formule</th><th>Moyen</th><th>Capture</th><th>Action</th></tr></thead><tbody>${pend.map(r=>line(r)+`<td><button type="button" data-ok="${r.id}" data-m="${r.months}" data-a="${r.amount}">Valider</button> <button type="button" class="red" data-no="${r.id}">Refuser</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucun paiement en attente.</p>')+
     (done.length?`<details style="margin-top:8px"><summary>Derniers paiements traités</summary><div class="scroll"><table style="min-width:680px"><tbody>${done.map(r=>line(r)+`<td><span class="pill">${esc(ST[r.status])}</span>${r.note?`<br><span class="muted">${esc(r.note)}</span>`:''}</td></tr>`).join('')}</tbody></table></div></details>`:'')+`</div>`;
    pb.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{if(!confirm(`Valider ce paiement de ${mru(b.dataset.a)} ? L’abonnement sera prolongé de ${b.dataset.m} mois.`))return;const r=await db.rpc('rim_decide_subscription_payment',{p_id:b.dataset.ok,p_approve:true,p_note:null});if(r.error)ctx.msg(r.error.message,true);else{ctx.msg('Paiement validé : abonnement prolongé.');ctx.refresh&&ctx.refresh()}});
    pb.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const n=prompt('Motif du refus (le client le verra) :','Capture illisible');if(n===null)return;const r=await db.rpc('rim_decide_subscription_payment',{p_id:b.dataset.no,p_approve:false,p_note:n});if(r.error)ctx.msg(r.error.message,true);else{ctx.msg('Paiement refusé.');ctx.refresh&&ctx.refresh()}});
   }
  }
  if(mb){
   if(ms.error){mb.innerHTML=''}
   else{
    const kinds=Object.keys(KIND);
    mb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 4px">Moyens de paiement proposés aux clients</h3><p class="muted" style="margin:0 0 10px">Écrivez votre numéro ou votre compte dans « Détails », puis cochez « Actif » : seuls les moyens actifs sont visibles par les clients. Vous pouvez en ajouter d’autres quand vous voulez.</p>`+
    (ms.data||[]).map(m=>`<div class="notice" style="margin:0 0 8px" data-mid="${m.id}"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><div><label>Nom</label><input class="mLabel" value="${esc(m.label)}" maxlength="60" style="max-width:170px"></div><div><label>Type</label><select class="mKind">${kinds.map(k=>`<option value="${k}"${m.kind===k?' selected':''}>${KIND[k]}</option>`).join('')}</select></div><div><label>Ordre</label><input class="mSort" type="number" value="${m.sort}" style="max-width:70px"></div><label style="display:flex;gap:6px;align-items:center"><input class="mActive" type="checkbox"${m.active?' checked':''}> Actif</label></div><label>Détails (numéro, compte, instructions)</label><textarea class="mDetails" maxlength="600" rows="2" style="width:100%">${esc(m.details)}</textarea><div style="margin-top:6px"><button type="button" class="mSave">Enregistrer</button> <button type="button" class="red mDel">Supprimer</button></div></div>`).join('')+
    `<button type="button" id="mAdd" class="secondary">+ Ajouter un moyen de paiement</button></div>`;
    const save=async(card,id)=>{const r=await db.rpc('rim_save_pay_method',{p_id:id,p_label:card.querySelector('.mLabel').value,p_kind:card.querySelector('.mKind').value,p_details:card.querySelector('.mDetails').value,p_active:card.querySelector('.mActive').checked,p_sort:parseInt(card.querySelector('.mSort').value,10)||100});if(r.error)ctx.msg(r.error.message,true);else{ctx.msg('Moyen de paiement enregistré.');renderAdmin()}};
    mb.querySelectorAll('[data-mid]').forEach(card=>{const id=Number(card.dataset.mid);card.querySelector('.mSave').onclick=()=>save(card,id);card.querySelector('.mDel').onclick=async()=>{if(!confirm('Supprimer ce moyen de paiement ?'))return;const r=await db.rpc('rim_delete_pay_method',{p_id:id});if(r.error)ctx.msg(r.error.message,true);else renderAdmin()}});
    $('mAdd').onclick=async()=>{const n=prompt('Nom du moyen de paiement (ex. Bankily, Calbe…) :');if(!n)return;const r=await db.rpc('rim_save_pay_method',{p_id:null,p_label:n,p_kind:'mobile',p_details:'',p_active:false,p_sort:100});if(r.error)ctx.msg(r.error.message,true);else renderAdmin()};
   }
  }
 }
 /* Supprime les captures de la personne (avant la suppression de son compte) */
 async function removeMyProofs(db,uid){try{const l=await db.storage.from('subscription-proofs').list(uid,{limit:200});const p=(l.data||[]).map(x=>uid+'/'+x.name);if(p.length)await db.storage.from('subscription-proofs').remove(p)}catch(e){}}
 return{init,render,renderAdmin,removeMyProofs};
})();
