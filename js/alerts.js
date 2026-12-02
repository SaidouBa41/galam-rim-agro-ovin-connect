/* Case « Alertes email » (espace client) : le membre connecté choisit de recevoir ou non les emails.
   Fonctionne après le script SQL 13 ; sans lui, la case reste cachée. */
(function(){
 const box=document.createElement('div');box.id='alertPref';box.style.cssText='display:none;max-width:1160px;margin:0 auto 18px;padding:0 16px';
 box.innerHTML='<label style="display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #e1e9e3;border-radius:12px;padding:12px 14px;cursor:pointer"><input type="checkbox" id="alertChk" style="width:20px;height:20px"><span>Recevoir les alertes par email<small style="display:block;color:#68776e">Nouveaux moutons, état de vos réservations.</small></span></label><div id="pushRow" style="display:none;margin-top:10px;background:#fff;border:1px solid #e1e9e3;border-radius:12px;padding:12px 14px;align-items:center;gap:10px;justify-content:space-between"><span id="pushTxt">Notifications sur ce téléphone<small style="display:block;color:#68776e">Reçues même quand le site est fermé.</small></span><button type="button" id="pushBtn" class="alt"></button></div>';
 const foot=document.querySelector('.foot');(foot?foot.parentNode:document.body).insertBefore(box,foot||null);
 const chk=box.querySelector('#alertChk');let uid=null;
 async function refresh(){
  try{
   const {data:{session}}=await db.auth.getSession();uid=session?.user?.id||null;
   if(!uid){box.style.display='none';return}
   const r=await db.from('rim_notif_prefs').select('email_alerts').eq('user_id',uid).maybeSingle();
   if(r.error){box.style.display='none';return}        // script SQL 13 pas encore exécuté
   chk.checked=r.data?r.data.email_alerts!==false:true;box.style.display='block';pushRefresh();
  }catch(e){box.style.display='none'}
 }
 const pushRow=box.querySelector('#pushRow'),pushBtn=box.querySelector('#pushBtn'),pushTxt=box.querySelector('#pushTxt');
 async function pushRefresh(){
  if(!uid||!window.RIMPush||!RIMPush.supported()){pushRow.style.display='none';return}
  const st=await RIMPush.state();
  if(st==='unavailable'){pushRow.style.display='none';return}
  pushRow.style.display='flex';
  if(st==='denied'){pushBtn.style.display='none';pushTxt.insertAdjacentHTML('beforeend','<small style="display:block;color:#b0412f">Bloquées dans les réglages du navigateur.</small>');return}
  pushBtn.style.display='';pushBtn.textContent=st==='on'?'Désactiver':'Activer';pushBtn.dataset.st=st;
 }
 pushBtn.onclick=async()=>{pushBtn.disabled=true;try{if(pushBtn.dataset.st==='on')await RIMPush.disable(db);else await RIMPush.enable(db)}catch(e){alert(e.message||e)}pushBtn.disabled=false;pushRefresh()};
 chk.onchange=async()=>{const want=chk.checked;const r=await db.rpc('rim_set_email_alerts',{p_on:want});if(r.error){chk.checked=!want;alert(r.error.message)}};
 try{db.auth.onAuthStateChange(()=>setTimeout(refresh,400))}catch(e){}
 setTimeout(refresh,1500);
})();
