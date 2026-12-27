/* Admin : abonnements qui se terminent bientôt (relance WhatsApp / appel). */
(function(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function render(c){
  const box=$('expiryBox');if(!box||!c)return;
  const x=await c.db.rpc('rim_expiring_list',{p_days:14});
  if(x.error){box.innerHTML='<p class="muted">Rappels d’abonnement : lancez d’abord le script SQL 34 dans Supabase.</p>';return}
  const rows=Array.isArray(x.data)?x.data:[];
  const kind={client:'Client',pro:'Professionnel'};
  box.innerHTML='<h3 style="margin:0 0 6px">Abonnements à relancer</h3><p class="muted">Ils reçoivent déjà un email et une notification à 7 jours, 1 jour et à l’échéance. Relancez ici par WhatsApp ou par appel.</p>'+(rows.length?'<div class="scroll"><table><thead><tr><th>Nom</th><th>Type</th><th>Fin</th><th>Contact</th></tr></thead><tbody>'+rows.map(r=>{
   const d=String(r.phone||'').replace(/\D/g,'');const left=Number(r.days_left);
   const when=left<0?'<b style="color:#a33">terminé depuis '+(-left)+' j</b>':left===0?'<b style="color:#a33">aujourd’hui</b>':'dans '+left+' j';
   const t=encodeURIComponent('Bonjour '+(r.who||'')+', votre abonnement RIM AgroOvin '+(left<0?'est terminé':'se termine bientôt')+'. Vous pouvez le renouveler depuis l’application. Merci !');
   return `<tr><td>${esc(r.who)}</td><td>${kind[r.kind]||esc(r.kind)}</td><td>${new Date(r.expires_at).toLocaleDateString('fr-FR')}<br><span class="muted">${when}</span></td><td>${d?`<a target="_blank" rel="noopener" href="https://wa.me/${d}?text=${t}">WhatsApp</a> · <a href="tel:${d}">Appeler</a>`:'<span class="muted">pas de numéro</span>'}</td></tr>`}).join('')+'</tbody></table></div>':'<p class="muted">Aucun abonnement à relancer pour le moment.</p>');
 }
 window.rimExpiry={render};
})();
