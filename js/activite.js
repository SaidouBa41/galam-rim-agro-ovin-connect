// Onglet « Activité » (administrateur) : chiffres clés du site, lus via rim_admin_activity().
(function(){
  var DAYS=30;
  function n(v){return Number(v||0).toLocaleString('fr-FR')}
  function card(label,value,sub){return '<div class="card metric"><small>'+label+'</small><strong>'+value+'</strong><span>'+(sub||'')+'</span></div>'}
  function bars(list,empty){
    if(!list||!list.length)return '<p class="sectionintro">'+(empty||'Aucune réservation sur cette période.')+'</p>';
    var max=Math.max.apply(null,list.map(function(x){return x.n}));
    return '<div class="act-bars">'+list.map(function(x){
      var h=Math.max(6,Math.round(x.n/max*100));
      var d=new Date(x.jour+'T00:00:00').toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
      return '<div class="act-bar" title="'+d+' : '+x.n+'"><i style="height:'+h+'%"></i><b>'+x.n+'</b><small>'+d+'</small></div>';
    }).join('')+'</div>';
  }
  function render(r){
    var vi=r.visites,m=r.membres||{},c=r.clients||{},s=r.moutons||{},v=r.reservations||{},a=r.annonces;
    var out='<div class="cards">'+
      (vi?card('Visiteurs ('+r.days+' j)',n(vi.visiteurs_periode),n(vi.visiteurs_aujourdhui)+' aujourd’hui · '+n(vi.pages_vues_periode)+' pages vues'):'')+
      card('Membres',n(m.total),'+'+n(m.nouveaux)+' sur '+r.days+' jours')+
      card('Clients validés',n(c.valides),n(c.en_attente)+' en attente')+
      card('Moutons au catalogue',n(s.au_catalogue),n(s.en_elevage)+' en élevage · '+n(s.vendus)+' vendus')+
      card('Réservations ('+r.days+' j)',n(v.periode),n(v.en_cours)+' en cours')+
      card('Ventes ('+r.days+' j)',n(v.ventes_mru_periode)+' MRU','Total : '+n(v.ventes_mru_total)+' MRU')+
      card('Réservations terminées',n(v.terminees),n(v.annulees)+' annulées ou refusées')+
      (a?card('Annonces marketplace',n(a.total),n(a.en_attente)+' à valider · '+n(a.approuvees)+' approuvées · '+n(a.vendues)+' vendues'):'')+
      '</div>'+
      '<div class="panel"><div class="panelhead"><h2>Réservations par jour</h2></div>'+bars(r.par_jour)+'</div>'+
      (vi?'<div class="panel"><div class="panelhead"><h2>Visiteurs par jour</h2></div>'+bars(r.visiteurs_par_jour,'Aucune visite sur cette période.')+'</div>':'<p class="sectionintro">Compteur de visites non activé : exécutez le script SQL 17.</p>')+
      '<p class="sectionintro">Mis à jour le '+new Date(r.generated_at).toLocaleString('fr-FR')+'.</p>';
    document.getElementById('activityBody').innerHTML=out;
  }
  window.loadActivity=async function(days){
    if(days)DAYS=Number(days);
    var box=document.getElementById('activityBody');if(!box)return;
    if(typeof client==='undefined'||!client){box.innerHTML='<p class="sectionintro">Connectez-vous pour voir l’activité.</p>';return}
    box.innerHTML='<p class="sectionintro">Chargement…</p>';
    try{
      var res=await client.rpc('rim_admin_activity',{p_days:DAYS});
      if(res.error)throw res.error;
      render(res.data);
    }catch(e){
      var denied=/réservé|42501|permission/i.test((e.message||'')+(e.code||''));
      box.innerHTML='<div class="status err">'+(denied?'Cette page est réservée à l’administrateur.':'Impossible de charger l’activité : '+String(e.message||e).replace(/[<>&]/g,''))+(denied?'':' (Le script SQL 16 a-t-il été exécuté ?)')+'</div>';
    }
  };
})();
