/* Annonce mise en avant (payante) : en haut du marché pendant 7 ou 15 jours. Nécessite le script SQL 28. */
window.rimBoost=(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mru=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const dt=d=>new Date(d).toLocaleDateString('fr-FR');
 const $=id=>document.getElementById(id);
 let info=null,mine={},db=null,user=null;
 const cli=()=>db||(typeof supabaseClient!=='undefined'?supabaseClient:null);

 /* ---------- Marché : annonces mises en avant d'abord ---------- */
 async function mark(list){
  try{
   const c=cli();if(!c||!list.length)return list;
   const r=await c.from('rim_listing_boosts').select('listing_id,boosted_until');
   if(r.error)return list;
   const m={};(r.data||[]).forEach(x=>{if(new Date(x.boosted_until)>new Date())m[x.listing_id]=x.boosted_until});
   list.forEach(a=>{a._boost=!!m[a.id]});
   const idx=new Map(list.map((a,i)=>[a,i]));
   list.sort((a,b)=>(b._boost?1:0)-(a._boost?1:0)||idx.get(a)-idx.get(b));
  }catch(e){}
  return list;
 }

 /* ---------- Vendeur ---------- */
 async function load(ids){
  try{
   const c=cli();if(!c)return;
   const {data:s}=await c.auth.getSession();user=s.session&&s.session.user;if(!user){info=null;return}
   const r=await c.rpc('rim_boost_info');info=r.error?null:r.data;
   mine={};
   if(info&&info.enabled&&ids&&ids.length){
    const b=await c.from('rim_listing_boosts').select('listing_id,boosted_until').in('listing_id',ids);
    (b.data||[]).forEach(x=>{mine[x.listing_id]=x.boosted_until});
   }
  }catch(e){info=null}
 }
 function btn(a){
  if(!info||!info.enabled)return '';
  if(a.moderation_status!=='approved'||a.status==='sold')return '';
  let h='';
  const until=mine[a.id];
  if(until&&new Date(until)>new Date())h+=`<span class="pill"><i data-ic="star"></i>En avant jusqu’au ${dt(until)}</span> `;
  if((info.pending||[]).indexOf(a.id)>=0)return h+'<span class="pill"><i data-ic="clock"></i>Paiement en cours de vérification</span>';
  const rej=(info.rejected||[]).find(x=>x.listing_id===a.id);
  if(rej&&!until)h+=`<span class="small" style="color:#a33">Dernier paiement refusé${rej.note?' : '+esc(rej.note):''}</span> `;
  return h+`<button type="button" onclick="rimBoost.open('${a.id}')"><i data-ic="star"></i>${until?'Prolonger la mise en avant':'Mettre en avant'}</button>`;
 }
 async function open(id){
  const c=cli();if(!c||!info)return;
  const ms=await c.from('rim_pay_methods').select('*').eq('active',true).order('sort');const methods=ms.data||[];
  const opts=[[7,info.price_7],[15,info.price_15]].filter(x=>x[1]!=null);
  const m=document.createElement('div');m.id='boostM';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.style.cssText='position:fixed;inset:0;z-index:9998;background:rgba(10,30,20,.7);display:flex;align-items:center;justify-content:center;padding:14px';
  m.innerHTML=`<div class="card" style="max-width:520px;width:100%;max-height:94vh;overflow:auto;margin:0"><h3 style="margin-top:0;color:var(--green)"><i data-ic="star"></i>Mettre mon annonce en avant</h3>
  <p class="small">Votre annonce apparaît en haut du marché avec l’étiquette « Mis en avant ».</p>
  ${!opts.length?'<p>Aucune durée n’est disponible pour le moment.</p>':!methods.length?'<p class="small">Aucun moyen de paiement n’est encore disponible dans l’application.</p>':`
  <h4 style="margin:10px 0 6px">1. Durée</h4><div class="row" style="gap:10px;flex-wrap:wrap">${opts.map((o,i)=>`<label class="subplan"><input type="radio" name="bDays" value="${o[0]}"${i?'':' checked'}> <b>${o[0]} jours</b><br>${mru(o[1])}</label>`).join('')}</div>
  <h4 style="margin:10px 0 6px">2. Payez avec l’un de ces moyens</h4>${methods.map(x=>`<div class="notice" style="margin:0 0 6px"><b>${esc(x.label)}</b>${x.details?`<br><span style="white-space:pre-line">${esc(x.details)}</span>`:''}</div>`).join('')}
  <h4 style="margin:10px 0 6px">3. Envoyez votre capture de paiement</h4>
  <form id="bForm" style="display:grid;gap:8px"><label>Moyen utilisé</label><select id="bMethod">${methods.map(x=>`<option value="${x.id}">${esc(x.label)}</option>`).join('')}</select>
  <label>Référence ou numéro de transaction (facultatif)</label><input id="bRef" maxlength="120">
  <label>Capture d’écran ou photo du reçu</label><input id="bProof" type="file" accept="image/jpeg,image/png,image/webp" required>
  <button id="bSend" type="submit">J’ai payé : envoyer ma capture</button></form>`}
  <div id="bMsg" class="small" role="status"></div><p style="text-align:right;margin:8px 0 0"><button type="button" class="secondary" id="bClose">Fermer</button></p></div>`;
  document.body.appendChild(m);
  const close=()=>m.remove();$('bClose').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
  const f=$('bForm');if(f)f.onsubmit=e=>{e.preventDefault();send(id,close)};
 }
 async function send(id,close){
  const c=cli(),msg=(t,e)=>{const x=$('bMsg');x.textContent=t;x.style.color=e?'#a33':'#176b42'},btn=$('bSend'),file=$('bProof').files[0];
  if(!file){msg('Ajoutez la capture de votre paiement.',true);return}
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){msg('La capture doit être une image (JPG, PNG ou WebP).',true);return}
  btn.disabled=true;btn.textContent='Envoi en cours…';let path=null;
  try{
   const f=window.RIMPhoto?await window.RIMPhoto.compress(file):file;
   if(f.size>5*1024*1024)throw new Error('Image trop lourde (5 Mo maximum).');
   path=user.id+'/boost-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+(f.type==='image/png'?'.png':f.type==='image/webp'?'.webp':'.jpg');
   const up=await c.storage.from('subscription-proofs').upload(path,f,{contentType:f.type,upsert:false});if(up.error)throw new Error(up.error.message);
   const days=Number((document.querySelector('input[name=bDays]:checked')||{}).value||7);
   const r=await c.rpc('rim_boost_submit',{p_listing:id,p_days:days,p_method_id:Number($('bMethod').value),p_reference:$('bRef').value.trim()||null,p_proof_path:path});
   if(r.error){await c.storage.from('subscription-proofs').remove([path]).catch(()=>{});throw new Error(r.error.message)}
   msg('Paiement envoyé. RIM AgroOvin le vérifie puis met votre annonce en avant.');
   setTimeout(async()=>{close();if(typeof loadMyListings==='function')loadMyListings()},1500);
  }catch(e){msg(e.message||'Envoi impossible.',true);btn.disabled=false;btn.textContent='J’ai payé : envoyer ma capture'}
 }

 /* ---------- Administrateur ---------- */
 async function renderAdmin(ctx){
  const rb=$('boostRulesBox'),pb=$('boostPayBox');if(!ctx||(!rb&&!pb))return;const {db:d}=ctx;
  const g=await d.rpc('rim_boost_get_rules');
  if(g.error){if(rb)rb.innerHTML='<p class="muted">Annonces mises en avant : lancez d’abord le script SQL 28 dans Supabase.</p>';if(pb)pb.innerHTML='';return}
  const r=g.data;
  if(rb){
   rb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 4px">Annonces mises en avant</h3><p class="muted" style="margin:0 0 10px">Le vendeur paie pour que son annonce reste en haut du marché pendant 7 ou 15 jours. Tant que la case est décochée, rien ne change pour personne.</p>
   <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="bEnabled"${r.enabled?' checked':''}> Activé</label>
   <div><label>Prix 7 jours (MRU)</label><input id="bP7" type="number" min="0" step="50" value="${r.price_7==null?'':esc(r.price_7)}" style="max-width:130px"></div>
   <div><label>Prix 15 jours (MRU)</label><input id="bP15" type="number" min="0" step="50" value="${r.price_15==null?'':esc(r.price_15)}" style="max-width:130px"></div>
   <button type="button" id="bSave">Enregistrer</button></div></div>`;
   $('bSave').onclick=async()=>{const a=$('bP7').value,b=$('bP15').value;const x=await d.rpc('rim_boost_set_rules',{p_enabled:$('bEnabled').checked,p_price_7:a===''?null:Number(a),p_price_15:b===''?null:Number(b)});if(x.error)ctx.msg(x.error.message,true);else ctx.msg('Réglages de la mise en avant enregistrés.')};
  }
  if(pb){
   const l=await d.rpc('rim_boost_admin_list');const rows=l.error?[]:(l.data||[]);
   const pend=rows.filter(x=>x.status==='pending'),done=rows.filter(x=>x.status!=='pending').slice(0,8);
   const urls={};const paths=rows.filter(x=>x.proof_path).map(x=>x.proof_path);
   if(paths.length){try{const s=await d.storage.from('subscription-proofs').createSignedUrls(paths,3600);(s.data||[]).forEach(x=>{if(x.signedUrl)urls[x.path]=x.signedUrl})}catch(e){}}
   const line=x=>`<tr><td><b>${esc(x.listing_title||'Annonce')}</b><br><span class="muted">${esc(x.full_name||x.email||'')} ${esc(x.phone||'')}</span></td><td>${dt(x.created_at)}</td><td>${x.days} jours<br><b>${mru(x.amount)}</b></td><td>${esc(x.method_label)}${x.reference?`<br><span class="muted">${esc(x.reference)}</span>`:''}</td><td>${urls[x.proof_path]?`<a href="${esc(urls[x.proof_path])}" target="_blank" rel="noopener">Voir la capture</a>`:'—'}</td>`;
   pb.innerHTML=`<div class="pane" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Mises en avant à vérifier ${pend.length?`<span class="badge">${pend.length}</span>`:''}</h3>`+
    (pend.length?`<div class="scroll"><table style="min-width:680px"><thead><tr><th>Annonce</th><th>Date</th><th>Durée</th><th>Moyen</th><th>Capture</th><th>Action</th></tr></thead><tbody>${pend.map(x=>line(x)+`<td><button type="button" data-ok="${x.id}" data-d="${x.days}" data-a="${x.amount}">Valider</button> <button type="button" class="red" data-no="${x.id}">Refuser</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucune mise en avant à vérifier.</p>')+
    (done.length?`<details style="margin-top:8px"><summary>Derniers traités</summary><div class="scroll"><table style="min-width:680px"><tbody>${done.map(x=>line(x)+`<td><span class="pill">${x.status==='approved'?'Validé':'Refusé'}</span>${x.note?`<br><span class="muted">${esc(x.note)}</span>`:''}</td></tr>`).join('')}</tbody></table></div></details>`:'')+'</div>';
   pb.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{if(!confirm(`Valider ce paiement de ${mru(b.dataset.a)} ? L’annonce sera mise en avant ${b.dataset.d} jours.`))return;const x=await d.rpc('rim_boost_decide',{p_id:b.dataset.ok,p_approve:true,p_note:null});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Paiement validé : annonce mise en avant.');renderAdmin(ctx)}});
   pb.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const n=prompt('Motif du refus (le vendeur le verra) :','Capture illisible');if(n===null)return;const x=await d.rpc('rim_boost_decide',{p_id:b.dataset.no,p_approve:false,p_note:n});if(x.error)ctx.msg(x.error.message,true);else{ctx.msg('Paiement refusé.');renderAdmin(ctx)}});
  }
 }
 return{mark,load,btn,open,renderAdmin};
})();
