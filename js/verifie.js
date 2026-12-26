/* Badge « Vérifié » de l'annuaire (vétérinaires, prestataires). Nécessite le script SQL 29. */
window.rimVerify=(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mru=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const dt=d=>new Date(d).toLocaleDateString('fr-FR');
 const $=id=>document.getElementById(id);
 let db=null,user=null;
 const cli=()=>db||(typeof supabaseClient!=='undefined'?supabaseClient:null);

 /* ---------- Annuaire public : fiches vérifiées en premier ---------- */
 async function mark(list){
  try{
   const c=cli();if(!c||!list.length)return list;
   const r=await c.from('rim_directory_verified').select('directory_id,verified_until');
   if(r.error)return list;
   const m={};(r.data||[]).forEach(x=>{if(new Date(x.verified_until)>new Date())m[x.directory_id]=1});
   list.forEach(a=>{a._verified=!!m[a.id]});
   const idx=new Map(list.map((a,i)=>[a,i]));
   list.sort((a,b)=>(b._verified?1:0)-(a._verified?1:0)||idx.get(a)-idx.get(b));
  }catch(e){}
  return list;
 }
 const badge=p=>p._verified?'<span class="verified-tag"><i data-ic="check"></i>Vérifié par RIM AgroOvin</span>':'';

 /* ---------- Professionnel ---------- */
 async function renderSeller(){
  const box=$('verifyBox');if(!box)return;const c=cli();if(!c)return;
  const {data:s}=await c.auth.getSession();user=s.session&&s.session.user;
  if(!user){box.innerHTML='';return}
  const r=await c.rpc('rim_verify_info');const a=r.error?null:r.data;
  const entries=(a&&Array.isArray(a.entries))?a.entries.filter(e=>e.status==='approved'):[];
  if(!a||!a.enabled||!entries.length){box.innerHTML='';return}
  box.innerHTML=`<div class="card" style="margin:0 0 16px"><h3 style="color:var(--green);margin-top:0"><i data-ic="check"></i>Badge « Vérifié »</h3>
  <p class="small">Le badge rassure vos clients : votre fiche passe en haut de l’annuaire avec la mention « Vérifié par RIM AgroOvin ». L’équipe contrôle d’abord votre identité et vos documents (diplôme, autorisation). Prix : ${mru(a.price_year)} pour 12 mois.</p>
  ${entries.map(e=>`<div style="padding:8px 0;border-top:1px solid #e1e9e3"><b>${esc(e.full_name)}</b> <span class="muted">${esc(e.professional_type||'')}</span><br>
   ${e.verified_until?`<span class="pill"><i data-ic="check"></i>Vérifié jusqu’au ${dt(e.verified_until)}</span> `:''}
   ${e.pending?'<span class="pill"><i data-ic="clock"></i>Demande en cours de vérification</span>':`${!e.verified_until&&e.rejected_note?`<span class="small" style="color:#a33">Dernière demande refusée : ${esc(e.rejected_note)}</span> `:''}<button type="button" onclick="rimVerify.open('${e.id}')">${e.verified_until?'Renouveler le badge':'Demander le badge'}</button>`}</div>`).join('')}</div>`;
  window.__verifyInfo=a;
 }
 async function open(id){
  const c=cli(),a=window.__verifyInfo;if(!c||!a)return;
  const ms=await c.from('rim_pay_methods').select('*').eq('active',true).order('sort');const methods=ms.data||[];
  const m=document.createElement('div');m.id='verifyM';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(10,30,20,.7);display:flex;align-items:center;justify-content:center;padding:14px';
  m.innerHTML=`<div class="card" style="max-width:520px;width:100%;max-height:94vh;overflow:auto;margin:0"><h3 style="margin-top:0;color:var(--green)">Demander le badge « Vérifié »</h3>
  <p class="small">Montant : <b>${mru(a.price_year)}</b> pour 12 mois. Après votre paiement, RIM AgroOvin vous contactera si un document est nécessaire, puis activera le badge.</p>
  ${!methods.length?'<p class="small">Aucun moyen de paiement n’est encore disponible dans l’application.</p>':`
  <h4 style="margin:10px 0 6px">Payez avec l’un de ces moyens</h4>${methods.map(x=>`<div class="notice" style="margin:0 0 6px"><b>${esc(x.label)}</b>${x.details?`<br><span style="white-space:pre-line">${esc(x.details)}</span>`:''}</div>`).join('')}
  <h4 style="margin:10px 0 6px">Envoyez votre capture de paiement</h4>
  <form id="vForm" style="display:grid;gap:8px"><label>Moyen utilisé</label><select id="vMethod">${methods.map(x=>`<option value="${x.id}">${esc(x.label)}</option>`).join('')}</select>
  <label>Référence ou numéro de transaction (facultatif)</label><input id="vRef" maxlength="120">
  <label>Capture d’écran ou photo du reçu</label><input id="vProof" type="file" accept="image/jpeg,image/png,image/webp" required>
  <button id="vSend" type="submit">J’ai payé : envoyer ma capture</button></form>`}
  <div id="vMsg" class="small" role="status"></div><p style="text-align:right;margin:8px 0 0"><button type="button" class="secondary" id="vClose">Fermer</button></p></div>`;
  document.body.appendChild(m);const close=()=>m.remove();$('vClose').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
  const f=$('vForm');if(f)f.onsubmit=e=>{e.preventDefault();send(id,close)};
 }
 async function send(id,close){
  const c=cli(),msg=(t,e)=>{const x=$('vMsg');x.textContent=t;x.style.color=e?'#a33':'#176b42'},btn=$('vSend'),file=$('vProof').files[0];
  if(!file){msg('Ajoutez la capture de votre paiement.',true);return}
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){msg('La capture doit être une image (JPG, PNG ou WebP).',true);return}
  btn.disabled=true;btn.textContent='Envoi en cours…';let path=null;
  try{
   const f=window.RIMPhoto?await window.RIMPhoto.compress(file):file;
   if(f.size>5*1024*1024)throw new Error('Image trop lourde (5 Mo maximum).');
   path=user.id+'/badge-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+(f.type==='image/png'?'.png':f.type==='image/webp'?'.webp':'.jpg');
   const up=await c.storage.from('subscription-proofs').upload(path,f,{contentType:f.type,upsert:false});if(up.error)throw new Error(up.error.message);
   const r=await c.rpc('rim_verify_submit',{p_directory:id,p_method_id:Number($('vMethod').value),p_reference:$('vRef').value.trim()||null,p_proof_path:path});
   if(r.error){await c.storage.from('subscription-proofs').remove([path]).catch(()=>{});throw new Error(r.error.message)}
   msg('Demande envoyée. RIM AgroOvin vérifie votre paiement et votre fiche.');setTimeout(()=>{close();renderSeller()},1500);
  }catch(e){msg(e.message||'Envoi impossible.',true);btn.disabled=false;btn.textContent='J’ai payé : envoyer ma capture'}
 }
 function auto(){
  if(!$('verifyBox')||typeof supabaseClient==='undefined')return;
  supabaseClient.auth.onAuthStateChange(()=>{setTimeout(renderSeller,0)});renderSeller();
  document.addEventListener('rim:directory-saved',renderSeller);
 }

 /* ---------- Administrateur ---------- */
 async function renderAdmin(ctx){
  const rb=$('verifyRulesBox'),pb=$('verifyPayBox'),eb=$('verifyEntriesBox');if(!ctx||(!rb&&!pb&&!eb))return;const {db:d}=ctx;
  const g=await d.rpc('rim_verify_get_rules');
  if(g.error){if(rb)rb.innerHTML='<p class="muted">Badge « Vérifié » : lancez d’abord le script SQL 29 dans Supabase.</p>';if(pb)pb.innerHTML='';if(eb)eb.innerHTML='';return}
  const r=g.data;
  if(rb){
   rb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 4px">Badge « Vérifié » de l’annuaire</h3><p class="muted" style="margin:0 0 10px">Le professionnel peut demander le badge (paiement annuel). <b>Validez seulement après avoir vérifié son identité et ses documents</b> : le badge n’a de valeur que si vous le contrôlez. Vous pouvez aussi l’accorder ou le retirer vous-même plus bas, gratuitement.</p>
   <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="vrEnabled"${r.enabled?' checked':''}> Demandes payantes ouvertes</label>
   <div><label>Prix pour 12 mois (MRU)</label><input id="vrPrice" type="number" min="0" step="100" value="${r.price_year==null?'':esc(r.price_year)}" style="max-width:150px"></div>
   <button type="button" id="vrSave">Enregistrer</button></div></div>`;
   $('vrSave').onclick=async()=>{const p=$('vrPrice').value;const x=await d.rpc('rim_verify_set_rules',{p_enabled:$('vrEnabled').checked,p_price_year:p===''?null:Number(p)});if(x.error)ctx.msg(x.error.message,true);else ctx.msg('Réglages du badge enregistrés.')};
  }
  const [l,en]=await Promise.all([d.rpc('rim_verify_admin_list'),d.rpc('rim_verify_admin_entries')]);
  if(pb){
   const rows=l.error?[]:(l.data||[]);const pend=rows.filter(x=>x.status==='pending'),done=rows.filter(x=>x.status!=='pending').slice(0,8);
   const urls={};const paths=rows.filter(x=>x.proof_path).map(x=>x.proof_path);
   if(paths.length){try{const s=await d.storage.from('subscription-proofs').createSignedUrls(paths,3600);(s.data||[]).forEach(x=>{if(x.signedUrl)urls[x.path]=x.signedUrl})}catch(e){}}
   const line=x=>`<tr><td><b>${esc(x.entry_name||'Fiche')}</b><br><span class="muted">${esc(x.professional_type||'')} · ${esc(x.full_name||x.email||'')} ${esc(x.phone||'')}</span></td><td>${dt(x.created_at)}</td><td><b>${mru(x.amount)}</b></td><td>${esc(x.method_label)}${x.reference?`<br><span class="muted">${esc(x.reference)}</span>`:''}</td><td>${urls[x.proof_path]?`<a href="${esc(urls[x.proof_path])}" target="_blank" rel="noopener">Voir la capture</a>`:'—'}</td>`;
   pb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Demandes de badge à vérifier ${pend.length?`<span class="badge">${pend.length}</span>`:''}</h3>`+
    (pend.length?`<div class="scroll"><table style="min-width:680px"><thead><tr><th>Fiche</th><th>Date</th><th>Montant</th><th>Moyen</th><th>Capture</th><th>Action</th></tr></thead><tbody>${pend.map(x=>line(x)+`<td><button type="button" data-ok="${x.id}" data-a="${x.amount}">Valider</button> <button type="button" class="red" data-no="${x.id}">Refuser</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucune demande à vérifier.</p>')+
    (done.length?`<details style="margin-top:8px"><summary>Dernières demandes traitées</summary><div class="scroll"><table style="min-width:680px"><tbody>${done.map(x=>line(x)+`<td><span class="pill">${x.status==='approved'?'Validé':'Refusé'}</span>${x.note?`<br><span class="muted">${esc(x.note)}</span>`:''}</td></tr>`).join('')}</tbody></table></div></details>`:'')+'</div>';
   pb.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{if(!confirm(`Avez-vous vérifié l’identité et les documents de ce professionnel ?\nValider ce paiement de ${mru(b.dataset.a)} active le badge « Vérifié » pour 12 mois.`))return;const x=await d.rpc('rim_verify_decide',{p_id:b.dataset.ok,p_approve:true,p_note:null});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Badge accordé pour 12 mois.');renderAdmin(ctx)}});
   pb.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const n=prompt('Motif du refus (le professionnel le verra) :','Documents manquants');if(n===null)return;const x=await d.rpc('rim_verify_decide',{p_id:b.dataset.no,p_approve:false,p_note:n});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Demande refusée.');renderAdmin(ctx)}});
  }
  if(eb){
   const rows=en.error?[]:(en.data||[]);
   eb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Fiches de l’annuaire : accorder ou retirer le badge</h3>`+(rows.length?`<div class="scroll"><table style="min-width:560px"><tbody>${rows.map(x=>`<tr><td><b>${esc(x.full_name)}</b><br><span class="muted">${esc(x.professional_type||'')} · ${esc(x.city||'')}</span></td><td>${x.verified_until?`<span class="pill"><i data-ic="check"></i>Vérifié jusqu’au ${dt(x.verified_until)}</span>`:'<span class="muted">Sans badge</span>'}</td><td><button type="button" data-g="${x.directory_id}" data-m="12">Accorder 12 mois</button> ${x.verified_until?`<button type="button" class="red" data-g="${x.directory_id}" data-m="0">Retirer</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucune fiche approuvée dans l’annuaire.</p>')+'</div>';
   eb.querySelectorAll('[data-g]').forEach(b=>b.onclick=async()=>{const m=Number(b.dataset.m);if(!confirm(m?'Accorder le badge « Vérifié » pendant 12 mois ? (vérifiez d’abord le professionnel)':'Retirer le badge « Vérifié » ?'))return;const x=await d.rpc('rim_verify_grant',{p_directory:b.dataset.g,p_months:m});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg(m?'Badge accordé.':'Badge retiré.');renderAdmin(ctx)}});
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
 return{mark,badge,open,renderSeller,renderAdmin};
})();
