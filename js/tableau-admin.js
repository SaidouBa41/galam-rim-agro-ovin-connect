/* Tableau de bord de l'administrateur : à faire, chiffres clés, encaissements, animaux demandés, abonnements. */
(function(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Math.round(Number(n)||0).toLocaleString('fr-FR');
 const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const COL=['#1f7a4a','#c9a227','#4aa37a','#8b6f1c','#7bbf9e'];
 const CSS=`.dash{--g:#0f3d24;--go:#c9a227;margin-bottom:22px;border-radius:22px;padding:14px;background:linear-gradient(160deg,#eef6f0 0%,#f8f4e6 100%)}
 .dash .hero{background:linear-gradient(135deg,#0f3d24,#1c5c39);color:#fff;border-radius:18px;padding:18px 18px 16px}
 .dash .hero h2{margin:0 0 4px;font-size:1.25rem;color:#fff}.dash .hero em{font-family:Georgia,serif;color:#e6c566;font-style:italic}
 .dash .hero p{margin:0 0 10px;opacity:.85;font-size:.92rem}
 .dash .chips{display:flex;flex-wrap:wrap;gap:8px}.dash .chip{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:999px;padding:6px 12px;font-size:.85rem;cursor:pointer}
 .dash .chip b{background:#e6c566;color:#0f3d24;border-radius:999px;padding:1px 8px;margin-inline-end:6px}
 .dash .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}
 .dash .card2{background:rgba(255,255,255,.86);border:1px solid #e3ece6;border-radius:16px;padding:12px 14px;box-shadow:0 6px 18px rgba(20,60,35,.06)}
 .dash .card2 small{color:#5b6b61;display:block}.dash .big{font-size:1.5rem;font-weight:700;color:#0f3d24;margin:2px 0}
 .dash .up{color:#1f7a4a;font-size:.8rem}.dash .down{color:#b3402f;font-size:.8rem}
 .dash .row2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-bottom:10px}
 .dash h4{margin:0 0 8px;color:#0f3d24}
 .dash .bars{display:flex;align-items:flex-end;gap:6px;height:90px}.dash .bars i{flex:1;background:linear-gradient(#4aa37a,#1f7a4a);border-radius:6px 6px 2px 2px;min-height:3px;transform-origin:bottom}
 .dash .bars span{display:block;text-align:center;font-size:.65rem;color:#7a877f}
 .dash .donut{width:96px;height:96px;border-radius:50%;flex:none;position:relative}.dash .donut:after{content:"";position:absolute;inset:20px;background:#fff;border-radius:50%}
 .dash .leg{font-size:.82rem;display:grid;gap:4px}.dash .leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:6px}
 .dash .tops{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.dash .top{min-width:130px;background:#fff;border:1px solid #e3ece6;border-radius:14px;overflow:hidden}
 .dash .top .ph{height:78px;background:#dfe9e2 center/cover}.dash .top div.t{padding:8px}.dash .top b{display:block}
 .dash .ex{display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid #edf2ee;font-size:.88rem}
 @keyframes dashIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
 @media(prefers-reduced-motion:no-preference){.dash .card2,.dash .hero{animation:dashIn .5s ease backwards}.dash .kpis .card2:nth-child(2){animation-delay:.07s}.dash .kpis .card2:nth-child(3){animation-delay:.14s}.dash .kpis .card2:nth-child(4){animation-delay:.21s}.dash .row2 .card2{animation-delay:.25s}.dash .bars i{animation:barUp .8s cubic-bezier(.2,.7,.2,1) backwards}}
 @keyframes barUp{from{transform:scaleY(0)}to{transform:none}}`;
 function countUp(root){
  root.querySelectorAll('[data-n]').forEach(el=>{
   const to=Number(el.dataset.n)||0,suf=el.dataset.s||'';
   if(reduce||to===0){el.textContent=fmt(to)+suf;return}
   const t0=performance.now(),D=900;
   (function step(t){const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e)+suf;if(k<1)requestAnimationFrame(step)})(t0);
  });
 }
 function go(ids){for(const id of ids){const el=$(id);if(el&&el.offsetParent!==null){el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});return}}}
 async function render(c){
  const box=$('dashBox');if(!box||!c)return;
  if(!$('dashCss')){const s=document.createElement('style');s.id='dashCss';s.textContent=CSS;document.head.appendChild(s)}
  const x=await c.db.rpc('rim_admin_dashboard');
  if(x.error||!x.data||typeof x.data!=='object'){box.innerHTML='<div class="dash"><p class="muted">Tableau de bord : lancez d’abord le script SQL 35 dans Supabase.</p></div>';return}
  const d=x.data,t=d.todo||{},k=d.kpi||{};
  const items=[['orders','Réservations à confirmer',['adminOrders']],['payments','Paiements à vérifier',['adminOrders']],['sub_payments','Paiements d’abonnement',['proPayBox','boostPayBox','verifyPayBox','adminOrders']],['reviews','Avis à valider',['reviewsAdminBox']],['expiring','Abonnements à relancer',['expiryBox']],['directory','Fiches annuaire à modérer',null],['listings','Annonces à modérer',null]].filter(i=>Number(t[i[0]])>0);
  const total=items.reduce((s,i)=>s+Number(t[i[0]]),0);
  const diff=Number(k.prev_total)>0?Math.round((Number(k.month_total)-Number(k.prev_total))/Number(k.prev_total)*100):null;
  const weeks=Array.isArray(d.weeks)?d.weeks:[],mx=Math.max(1,...weeks.map(w=>Number(w.total)));
  const src=Array.isArray(d.by_source)?d.by_source:[],st=src.reduce((s,r)=>s+Number(r.total),0);
  let acc=0;const grad=st?src.map((r,i)=>{const a=acc/st*100;acc+=Number(r.total);return COL[i%5]+' '+a+'% '+acc/st*100+'%'}).join(','):'#e3ece6 0 100%';
  const top=Array.isArray(d.top)?d.top:[],ex=Array.isArray(d.expiring)?d.expiring:[];
  box.innerHTML=`<div class="dash">
  <div class="hero"><h2>${total?`Vous avez <em>${total}</em> chose${total>1?'s':''} à traiter`:`Tout est <em>à jour</em>`}</h2>
  <p>${total?'Touchez un bouton pour aller directement au bon endroit.':'Aucune demande en attente. Belle journée pour l’élevage !'}</p>
  <div class="chips">${items.map(i=>`<button type="button" class="chip" data-go="${i[0]}"><b>${t[i[0]]}</b>${i[1]}</button>`).join('')}</div></div>
  <div class="kpis">
   <div class="card2"><small>Encaissé ce mois</small><div class="big"><span data-n="${Number(k.month_total)||0}">0</span> <small style="display:inline">MRU</small></div>${diff===null?'':`<span class="${diff>=0?'up':'down'}">${diff>=0?'▲':'▼'} ${Math.abs(diff)} % vs mois dernier</span>`}</div>
   <div class="card2"><small>Réservations en cours</small><div class="big" data-n="${Number(k.orders_active)||0}">0</div></div>
   <div class="card2"><small>Clients actifs</small><div class="big" data-n="${Number(k.clients)||0}">0</div></div>
   <div class="card2"><small>Animaux disponibles</small><div class="big" data-n="${Number(k.animals)||0}">0</div></div></div>
  <div class="row2">
   <div class="card2"><h4>Encaissements (8 semaines)</h4><div class="bars">${weeks.map(w=>`<i title="${fmt(w.total)} MRU" style="height:${Math.max(3,Number(w.total)/mx*100)}%"></i>`).join('')}</div><div class="bars" style="height:auto;margin-top:2px">${weeks.map(w=>`<span style="flex:1">${new Date(w.week).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})}</span>`).join('')}</div></div>
   <div class="card2"><h4>D’où vient l’argent (ce mois)</h4>${st?`<div style="display:flex;gap:14px;align-items:center"><div class="donut" style="background:conic-gradient(${grad})"></div><div class="leg">${src.map((r,i)=>`<div><i style="background:${COL[i%5]}"></i>${esc(r.source)} · <b>${fmt(r.total)}</b></div>`).join('')}</div></div>`:'<p class="muted">Pas encore d’encaissement ce mois-ci.</p>'}</div></div>
  <div class="row2">
   <div class="card2"><h4>Animaux les plus demandés</h4>${top.length?`<div class="tops">${top.map(a=>`<div class="top"><div class="ph" ${a.photo?`style="background-image:url('${esc(String(a.photo).replace(/'/g,'%27'))}')"`:''}></div><div class="t"><b>${esc(a.code)}</b><small class="muted">${esc(a.race||'')}</small><div>${a.prix?fmt(a.prix)+' MRU':''}</div><small class="up">${a.demandes} demande${a.demandes>1?'s':''}</small></div></div>`).join('')}</div>`:'<p class="muted">Aucune demande récente.</p>'}</div>
   <div class="card2"><h4>Abonnements bientôt terminés</h4>${ex.length?ex.map(e=>`<div class="ex"><span>${esc(e.who)} · ${e.kind==='pro'?'Pro':'Client'}</span><b>${Number(e.days_left)<0?'terminé':Number(e.days_left)===0?'aujourd’hui':'dans '+e.days_left+' j'}</b></div>`).join(''):'<p class="muted">Aucun pour le moment.</p>'}</div></div></div>`;
  box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const it=items.find(i=>i[0]===b.dataset.go);if(it&&it[2])go(it[2]);else if(c.msg)c.msg('À modérer depuis la page d’accueil du site (espace administration).')});
  countUp(box);
 }
 window.rimDash={render};
})();
