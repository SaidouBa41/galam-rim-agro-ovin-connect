// Compteur de visites anonyme : un identifiant aléatoire par navigateur, aucune donnée personnelle.
// Compte une fois par page et par session. Silencieux en cas de problème (ne gêne jamais le site).
(function(){
  try{
    var cfg=window.RIM_CONFIG; if(!cfg||!cfg.url||!cfg.key||!window.fetch)return;
    var page=(document.documentElement.getAttribute('data-visit')||(location.pathname.indexOf('client')>-1?'client':'portail'));
    var seenKey='rim_seen_'+page;
    try{ if(sessionStorage.getItem(seenKey))return; sessionStorage.setItem(seenKey,'1'); }catch(e){}
    var id=null;
    try{ id=localStorage.getItem('rim_visitor'); }catch(e){}
    if(!id){
      id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():('v'+Math.random().toString(36).slice(2)+Date.now().toString(36));
      try{ localStorage.setItem('rim_visitor',id); }catch(e){}
    }
    fetch(cfg.url+'/rest/v1/rpc/rim_track_visit',{
      method:'POST',
      headers:{'Content-Type':'application/json','apikey':cfg.key},
      body:JSON.stringify({p_page:page,p_visitor:id}),
      keepalive:true
    }).catch(function(){});
  }catch(e){}
})();
