/* Récapitulatif financier (admin) : totaux par mois et export Excel (CSV). */
(function(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mru=n=>Number(n||0).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 let rows=[],lastCtx=null,period='';
 function range(v){ // v = "2026-12" ou "" (tout)
  if(v==='all')return ['2000-01-01','2999-12-31'];
  const [y,m]=v.split('-').map(Number);const last=new Date(Date.UTC(y,m,0)).getUTCDate();
  const p=n=>String(n).padStart(2,'0');return [y+'-'+p(m)+'-01',y+'-'+p(m)+'-'+p(last)];
 }
 function csvCell(x){let s=String(x==null?'':x);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
 function exportCsv(){
  if(!rows.length)return;
  const head=['Date','Type','Nom','Détail','Mode de paiement','Montant (MRU)'];
  const lines=[head.map(csvCell).join(';')].concat(rows.map(r=>[new Date(r.paid_at).toLocaleDateString('fr-FR'),r.source,r.who,r.detail,r.method,Number(r.amount)].map((x,i)=>i===5?x:csvCell(x)).join(';')));
  const tot=rows.reduce((t,r)=>t+Number(r.amount),0);lines.push(['','','','','TOTAL',tot].map((x,i)=>i===5?x:csvCell(x)).join(';'));
  const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='RIM_recap_financier_'+period+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
 }
 async function load(){
  const box=$('financeBox'),out=$('financeOut');if(!box||!lastCtx)return;
  const v=$('financeMonth').value||new Date().toISOString().slice(0,7);period=v;
  const [f,t]=range(v);out.innerHTML='<p class="muted">Chargement…</p>';
  const x=await lastCtx.db.rpc('rim_finance_report',{p_from:f,p_to:t});
  if(x.error){out.innerHTML='<p class="muted">'+esc(/function|find/i.test(x.error.message)?'Récapitulatif : lancez d’abord le script SQL 32 dans Supabase.':x.error.message)+'</p>';rows=[];return}
  rows=Array.isArray(x.data)?x.data:[];
  if(!rows.length){out.innerHTML='<p class="muted">Aucun encaissement sur cette période.</p>';return}
  const by={};rows.forEach(r=>{by[r.source]=(by[r.source]||{n:0,s:0});by[r.source].n++;by[r.source].s+=Number(r.amount)});
  const tot=rows.reduce((t,r)=>t+Number(r.amount),0);
  out.innerHTML=`<div style="font-size:1.5rem;font-weight:700;margin:6px 0">${mru(tot)} <span class="muted" style="font-size:.9rem;font-weight:400">encaissés · ${rows.length} paiement(s)</span></div>
  <div class="scroll"><table><thead><tr><th>Type</th><th>Nombre</th><th>Total</th></tr></thead><tbody>${Object.keys(by).map(k=>`<tr><td>${esc(k)}</td><td>${by[k].n}</td><td>${mru(by[k].s)}</td></tr>`).join('')}</tbody></table></div>
  <details style="margin-top:10px"><summary>Voir le détail (${rows.length})</summary><div class="scroll"><table><thead><tr><th>Date</th><th>Type</th><th>Nom</th><th>Détail</th><th>Mode</th><th>Montant</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${new Date(r.paid_at).toLocaleDateString('fr-FR')}</td><td>${esc(r.source)}</td><td>${esc(r.who)}</td><td>${esc(r.detail)}</td><td>${esc(r.method)}</td><td>${mru(r.amount)}</td></tr>`).join('')}</tbody></table></div></details>
  <p><button id="financeCsv">Exporter pour Excel</button></p>`;
  $('financeCsv').onclick=exportCsv;
 }
 function render(ctx){
  const box=$('financeBox');if(!box||!ctx)return;lastCtx=ctx;
  if(!$('financeMonth')){
   box.innerHTML=`<h3 style="margin:0 0 6px">Récapitulatif financier</h3><p class="muted">Tout l’argent encaissé : abonnements, annonces mises en avant, badges, paiements de réservations.</p>
   <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><label>Mois</label><input type="month" id="financeMonth" value="${new Date().toISOString().slice(0,7)}" style="max-width:180px"><button class="alt" id="financeAll">Toute la période</button></div><div id="financeOut"></div>`;
   $('financeMonth').onchange=load;$('financeAll').onclick=allTime;
  }
  load();
 }
 async function allTime(){const out=$('financeOut');out.innerHTML='<p class="muted">Chargement…</p>';const x=await lastCtx.db.rpc('rim_finance_report',{p_from:'2000-01-01',p_to:'2999-12-31'});if(x.error){out.innerHTML='<p class="muted">'+esc(x.error.message)+'</p>';return}rows=Array.isArray(x.data)?x.data:[];period='total';
  const by={};rows.forEach(r=>{by[r.source]=(by[r.source]||{n:0,s:0});by[r.source].n++;by[r.source].s+=Number(r.amount)});const tot=rows.reduce((t,r)=>t+Number(r.amount),0);
  out.innerHTML=rows.length?`<div style="font-size:1.5rem;font-weight:700;margin:6px 0">${mru(tot)} <span class="muted" style="font-size:.9rem;font-weight:400">depuis le début · ${rows.length} paiement(s)</span></div><div class="scroll"><table><thead><tr><th>Type</th><th>Nombre</th><th>Total</th></tr></thead><tbody>${Object.keys(by).map(k=>`<tr><td>${esc(k)}</td><td>${by[k].n}</td><td>${mru(by[k].s)}</td></tr>`).join('')}</tbody></table></div><p><button id="financeCsv">Exporter pour Excel</button></p>`:'<p class="muted">Aucun encaissement.</p>';
  const b=$('financeCsv');if(b)b.onclick=exportCsv}
 window.rimFinance={render};
})();
