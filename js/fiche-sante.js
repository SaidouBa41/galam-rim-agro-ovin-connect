// Fiche santé d'un animal (espace équipe) : soins, vaccins, rappels, pesées + version imprimable.
(function(){
  var cur=null;
  function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]})}
  function d(x){return x?new Date(x+'T00:00:00').toLocaleDateString('fr-FR'):'—'}
  function el(id){return document.getElementById(id)}
  function modal(){
    var m=el('healthModal');if(m)return m;
    m=document.createElement('div');m.className='modal';m.id='healthModal';
    m.innerHTML='<div class="modalbox" style="max-width:760px"><h2>Fiche santé <span id="fsCode"></span></h2><div id="fsBody"></div>'+
      '<form id="fsForm"><h3 style="margin:16px 0 6px">Ajouter un soin</h3><div class="formgrid">'+
      '<div><label>Type</label><select id="fsType"><option>Vaccination</option><option>Déparasitage</option><option>Traitement</option><option>Consultation vétérinaire</option><option>Autre</option></select></div>'+
      '<div><label>Date</label><input id="fsDate" type="date" required></div>'+
      '<div><label>Prochain rappel (facultatif)</label><input id="fsNext" type="date"></div>'+
      '<div class="wide"><label>Détail (produit, dose, vétérinaire…)</label><input id="fsDesc"></div>'+
      '<div class="wide"><label style="display:flex;gap:8px;align-items:center"><input id="fsHide" type="checkbox" style="width:auto"> Ne pas afficher ce soin dans le catalogue public</label></div></div>'+
      '<div id="fsMsg"></div><div class="actions"><button class="btn" type="submit">Enregistrer le soin</button> <button class="btn alt" type="button" id="fsPrint">Imprimer la fiche</button> <button class="btn alt" type="button" id="fsClose">Fermer</button></div></form></div>';
    document.body.appendChild(m);
    el('fsClose').onclick=function(){m.classList.remove('open')};
    el('fsPrint').onclick=print;
    el('fsForm').onsubmit=save;
    return m;
  }
  async function load(){
    var id=cur.id;
    var h=await client.from('rim_livestock_health_records').select('*').eq('animal_id',id).order('record_date',{ascending:false});
    var w=await client.from('rim_livestock_weight_records').select('*').eq('animal_id',id).order('record_date',{ascending:false}).limit(12);
    cur.health=h.data||[];cur.weights=w.data||[];
    var err=h.error||w.error;
    var today=new Date().toISOString().slice(0,10);
    var rows=cur.health.map(function(x){
      var late=x.next_due&&x.next_due<today;
      return '<tr><td>'+d(x.record_date)+'</td><td>'+e(x.health_type)+'</td><td>'+e(x.description||'')+(x.hide_public?' <small style="color:#68776e">(caché du catalogue)</small>':'')+'</td><td>'+(x.next_due?'<span style="color:'+(late?'#b3261e':'inherit')+'">'+d(x.next_due)+(late?' · en retard':'')+'</span>':'—')+'</td></tr>';
    }).join('');
    var wr=cur.weights.map(function(x){return '<tr><td>'+d(x.record_date)+'</td><td>'+e(x.weight_kg)+' kg</td></tr>'}).join('');
    el('fsBody').innerHTML=(err?'<div class="status err">'+e(err.message)+'</div>':'')+
      '<p class="sectionintro">'+e(cur.breed||'')+(cur.sex?' · '+e(cur.sex):'')+(cur.current_weight?' · '+e(cur.current_weight)+' kg':'')+'</p>'+
      '<h3 style="margin:10px 0 6px">Soins et vaccins</h3>'+(rows?'<div class="tablewrap"><table><thead><tr><th>Date</th><th>Type</th><th>Détail</th><th>Prochain rappel</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<div class="empty">Aucun soin enregistré.</div>')+
      '<h3 style="margin:14px 0 6px">Dernières pesées</h3>'+(wr?'<div class="tablewrap"><table><thead><tr><th>Date</th><th>Poids</th></tr></thead><tbody>'+wr+'</tbody></table></div>':'<div class="empty">Aucune pesée enregistrée.</div>');
    el('fsBody').querySelectorAll('table').forEach(function(t){t.style.minWidth='0';t.style.width='100%'});
  }
  async function save(ev){
    ev.preventDefault();
    try{
      var u=await client.auth.getUser();var user=u.data.user;if(!user)throw Error('Session expirée, reconnectez-vous.');
      var rec={created_by:user.id,animal_id:cur.id,health_type:el('fsType').value,record_date:el('fsDate').value,description:el('fsDesc').value.trim()||null,next_due:el('fsNext').value||null,hide_public:el('fsHide').checked,cost:0};
      var r=await client.from('rim_livestock_health_records').insert(rec);
      if(r.error){ if(/next_due|hide_public/.test(r.error.message||'')) throw Error('Le script SQL 19 doit d’abord être exécuté dans Supabase.'); throw r.error; }
      el('fsMsg').innerHTML='<div class="status">Soin enregistré.</div>';el('fsDesc').value='';el('fsNext').value='';el('fsHide').checked=false;
      await load();
    }catch(x){el('fsMsg').innerHTML='<div class="status err">'+e(x.message)+'</div>'}
  }
  function print(){
    var a=cur;var w=window.open('','_blank');if(!w){alert('Autorisez les fenêtres pop-up pour afficher la fiche.');return}
    var base=location.href.replace(/[^\/]*$/,'').replace(/html\/$/,'');
    var rows=a.health.map(function(x){return '<tr><td>'+d(x.record_date)+'</td><td>'+e(x.health_type)+'</td><td>'+e(x.description||'')+'</td><td>'+d(x.next_due)+'</td></tr>'}).join('')||'<tr><td colspan="4">Aucun soin enregistré.</td></tr>';
    var wr=a.weights.map(function(x){return '<tr><td>'+d(x.record_date)+'</td><td>'+e(x.weight_kg)+' kg</td></tr>'}).join('')||'<tr><td colspan="2">Aucune pesée enregistrée.</td></tr>';
    w.document.open();w.document.write('<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Fiche santé '+e(a.animal_code)+'</title><style>body{font-family:Arial,sans-serif;color:#1d2a23;max-width:780px;margin:auto;padding:28px}.top{display:flex;align-items:center;gap:12px;border-bottom:3px solid #176b42;padding-bottom:12px}.top img{width:60px}h1{margin:0;color:#176b42;font-size:22px}h2{color:#176b42;font-size:16px;margin:22px 0 6px}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #e1e9e3;text-align:left;font-size:14px}th{background:#f3f6f4;font-size:12px;text-transform:uppercase;color:#68776e}.bar{background:#176b42;color:#fff;padding:10px 14px;margin:-28px -28px 20px;display:flex;justify-content:space-between;align-items:center}.bar button{background:#fff;color:#176b42;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer}.f{margin-top:26px;color:#68776e;font-size:12px;text-align:center}@media print{.bar{display:none}body{padding:0}}</style></head><body><div class="bar"><span>Pour un PDF : Imprimer, puis « Enregistrer au format PDF ».</span><button onclick="window.print()">Imprimer / PDF</button></div><div class="top"><img src="'+base+'icons/emblem.png" alt=""><div><h1>Fiche santé · '+e(a.animal_code)+'</h1><div>RIM AgroOvin · '+e(a.breed||'')+(a.sex?' · '+e(a.sex):'')+(a.current_weight?' · '+e(a.current_weight)+' kg':'')+'</div></div></div><h2>Soins et vaccins</h2><table><thead><tr><th>Date</th><th>Type</th><th>Détail</th><th>Prochain rappel</th></tr></thead><tbody>'+rows+'</tbody></table><h2>Dernières pesées</h2><table><thead><tr><th>Date</th><th>Poids</th></tr></thead><tbody>'+wr+'</tbody></table><div class="f">Fiche établie le '+new Date().toLocaleDateString('fr-FR')+' à partir des données de RIM AgroOvin Connect.</div></body></html>');w.document.close();
  }
  window.openHealth=function(id){
    var a=(typeof animals!=='undefined'?animals:[]).find(function(x){return x.id===id});if(!a)return;
    cur={id:a.id,animal_code:a.animal_code,breed:a.breed,sex:a.sex,current_weight:a.current_weight,health:[],weights:[]};
    var m=modal();el('fsCode').textContent=a.animal_code;el('fsDate').value=new Date().toISOString().slice(0,10);el('fsMsg').innerHTML='';
    m.classList.add('open');load();
  };
})();
