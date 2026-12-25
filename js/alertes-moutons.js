/* « Je cherche un mouton » : alertes personnalisées (race, sexe, prix maximum). Nécessite le script SQL 26. */
(function(){
 const db=supabaseClient,box=document.getElementById('sheepAlerts');if(!box)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0});
 let user=null,ready=true;
 function note(t,err){const m=document.getElementById('alMsg');if(m){m.textContent=t||'';m.style.color=err?'#a33':'#176b42'}}
 async function load(){
  const {data:s}=await db.auth.getSession();user=s.session?.user||null;
  if(!user||!ready){box.innerHTML='';return}
  const r=await db.from('rim_sheep_alerts').select('id,breed,sex,max_price,created_at').order('created_at',{ascending:false});
  if(r.error){ready=false;box.innerHTML='';return}
  draw(r.data||[]);
 }
 function draw(rows){
  const keep=box.querySelector('details')?.open;
  const li=rows.map(a=>`<li style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid #e1e9e3"><span>${[a.breed?`<b>${esc(a.breed)}</b>`:'',a.sex?`<span>${esc(a.sex)}</span>`:'',a.max_price?`<span>Prix max : ${fmt(a.max_price)} MRU</span>`:''].filter(Boolean).join(' · ')}</span><button type="button" class="alt" style="flex:none;width:auto;min-width:0;padding:8px 12px;font-size:.85rem;margin:0" data-del="${esc(a.id)}">Supprimer</button></li>`).join('');
  box.innerHTML=`<details${keep||rows.length?' open':''} class="card" style="margin:12px 0"><summary style="cursor:pointer;font-weight:700;color:var(--green)"><i data-ic="bell"></i>Je cherche un mouton</summary>
  <p class="small">Dites-nous ce que vous cherchez : nous vous prévenons dès qu’un mouton correspondant est publié (email, et notification sur le téléphone si vous l’avez activée).</p>
  <form id="alForm" style="display:grid;gap:8px"><label>Race (facultatif)</label><input id="alBreed" maxlength="40" placeholder="Ex. Sahélien">
  <label>Sexe</label><select id="alSex"><option value="">Peu importe</option><option value="Mâle">Mâle</option><option value="Femelle">Femelle</option></select>
  <label>Prix maximum en MRU (facultatif)</label><input id="alPrice" type="number" min="0" step="100" inputmode="numeric" placeholder="Ex. 4000">
  <button type="submit">Créer l’alerte</button><div id="alMsg" class="small" role="status"></div></form>
  ${rows.length?`<ul style="list-style:none;margin:12px 0 0;padding:0">${li}</ul>`:''}</details>`;
 }
 box.addEventListener('submit',async e=>{
  if(e.target.id!=='alForm')return;e.preventDefault();
  const b=document.getElementById('alBreed').value.trim(),s=document.getElementById('alSex').value,p=document.getElementById('alPrice').value;
  if(!b&&!s&&!p){note('Indiquez au moins un critère (race, sexe ou prix maximum).',true);return}
  const {error}=await db.rpc('rim_save_sheep_alert',{p_breed:b||null,p_sex:s||null,p_max_price:p?Number(p):null});
  if(error){note(error.message,true);return}
  await load();note('Alerte enregistrée.');
 });
 box.addEventListener('click',async e=>{
  const d=e.target.closest('button[data-del]');if(!d)return;
  if(!confirm('Supprimer cette alerte ?'))return;
  const {error}=await db.rpc('rim_delete_sheep_alert',{p_id:d.dataset.del});
  if(error)note(error.message,true);else load();
 });
 db.auth.onAuthStateChange(()=>{setTimeout(load,0)});
 load();
})();
