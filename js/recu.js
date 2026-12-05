// Reçu / bon de réservation imprimable (s'enregistre en PDF via « Imprimer > Enregistrer en PDF »).
(function(){
  function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]})}
  function m(n){return Number(n||0).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU'}
  function d(x){return new Date(x).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'})}
  var PAY={declared:'À vérifier',validated:'Validé',rejected:'Refusé'};
  window.RIMReceipt={
    open:function(o){
      // o = {order, client:{name,phone,email}, payments:[...]}
      var r=o.order,c=o.client||{},pays=o.payments||[];
      var done=r.status==='completed';
      var valid=pays.filter(function(x){return x.payment_status==='validated'});
      var paid=valid.reduce(function(s,x){return s+Number(x.amount)},0);
      var rest=Math.max(0,Number(r.price_snapshot)-paid);
      var ref=String(r.id).slice(0,8).toUpperCase();
      var title=done?'Reçu de vente':'Bon de réservation';
      var base=location.href.replace(/[^\/]*$/,'').replace(/html\/$/,'');
      var wa=(window.RIM_CONFIG&&RIM_CONFIG.whatsapp)||'';
      var rows=valid.length?valid.map(function(x){return '<tr><td>'+d(x.created_at)+'</td><td>'+e(x.payment_method)+(x.payment_reference?' · '+e(x.payment_reference):'')+'</td><td class="r">'+m(x.amount)+'</td></tr>'}).join(''):'<tr><td colspan="3" class="mu">Aucun paiement validé pour le moment.</td></tr>';
      var html='<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>'+title+' '+ref+'</title><style>'+
        '*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#1d2a23;margin:0;padding:28px;max-width:780px;margin:auto}'+
        '.top{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #176b42;padding-bottom:14px}'+
        '.brand{display:flex;align-items:center;gap:12px}.brand img{width:64px;height:auto}.brand b{font-size:20px;color:#176b42}.brand small{display:block;color:#68776e}'+
        'h1{font-size:22px;margin:0;color:#176b42;text-align:right}.ref{color:#68776e;font-size:13px;text-align:right}'+
        '.box{display:flex;gap:16px;margin:20px 0}.box div{flex:1;border:1px solid #e1e9e3;border-radius:10px;padding:12px 14px}.box h3{margin:0 0 6px;font-size:13px;color:#68776e;text-transform:uppercase}'+
        'table{width:100%;border-collapse:collapse;margin:8px 0 16px}th,td{padding:9px 8px;border-bottom:1px solid #e1e9e3;text-align:left;font-size:14px}th{background:#f3f6f4;font-size:12px;text-transform:uppercase;color:#68776e}.r{text-align:right}.mu{color:#68776e}'+
        '.tot{margin-left:auto;width:290px}.tot td{border:0;padding:5px 8px}.tot .b td{font-weight:700;font-size:16px;border-top:2px solid #176b42}'+
        '.sig{display:flex;gap:40px;margin-top:46px}.sig div{flex:1;border-top:1px solid #1d2a23;padding-top:6px;font-size:13px;color:#68776e}'+
        '.foot{margin-top:30px;color:#68776e;font-size:12px;text-align:center}.bar{background:#176b42;color:#fff;padding:10px 14px;margin:-28px -28px 20px;display:flex;gap:10px;align-items:center;justify-content:space-between}'+
        '.bar button{background:#fff;color:#176b42;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer}'+
        '@media print{.bar{display:none}body{padding:0}}</style></head><body>'+
        '<div class="bar"><span>Pour obtenir un PDF : Imprimer, puis choisir « Enregistrer au format PDF ».</span><button onclick="window.print()">Imprimer / PDF</button></div>'+
        '<div class="top"><div class="brand"><img src="'+base+'icons/emblem.png" alt=""><div><b>RIM AgroOvin</b><small>Élever aujourd’hui, nourrir demain</small>'+(wa?'<small>WhatsApp : +'+e(wa)+'</small>':'')+'</div></div>'+
        '<div><h1>'+title+'</h1><div class="ref">Réf. '+ref+' · '+d(done?(r.updated_at||r.created_at):r.created_at)+'</div></div></div>'+
        '<div class="box"><div><h3>Client</h3><b>'+e(c.name||'—')+'</b><br>'+e(c.phone||'')+(c.email?'<br>'+e(c.email):'')+'</div>'+
        '<div><h3>Animal</h3><b>'+e(r.animal_code_snapshot)+'</b><br>Prix convenu : '+m(r.price_snapshot)+'<br>État : '+(done?'Vente terminée':'Réservation en cours')+'</div></div>'+
        '<table><thead><tr><th>Date</th><th>Paiement validé</th><th class="r">Montant</th></tr></thead><tbody>'+rows+'</tbody></table>'+
        '<table class="tot"><tbody><tr><td>Prix</td><td class="r">'+m(r.price_snapshot)+'</td></tr><tr><td>Total payé</td><td class="r">'+m(paid)+'</td></tr><tr class="b"><td>Reste à payer</td><td class="r">'+m(rest)+'</td></tr></tbody></table>'+
        '<div class="sig"><div>Signature du vendeur (RIM AgroOvin)</div><div>Signature du client</div></div>'+
        '<div class="foot">Document établi à partir des données du site RIM AgroOvin Connect. Seuls les paiements validés sont comptés. À conserver.</div>'+
        '</body></html>';
      var w=window.open('','_blank');
      if(!w){alert('Autorisez les fenêtres pop-up pour afficher le reçu.');return}
      w.document.open();w.document.write(html);w.document.close();
    }
  };
})();
