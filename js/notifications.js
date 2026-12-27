/* Notifications « nouveà l’animal » : cloche + alertes du navigateur (tant que le site est ouvert).
   Les droits sont contrôlés par la base : un visiteur ne reçoit que les annonces publiques,
   un client validé reçoit aussi les annonces réservées aux clients. */
(function(){
 const LS='rimNotif';
 const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(LS)||'{}')[k];return v===undefined?d:v}catch(e){return d}};
 const set=(k,v)=>{try{const o=JSON.parse(localStorage.getItem(LS)||'{}');o[k]=v;localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const css=document.createElement('style');
 css.textContent='.nf{position:relative;display:inline-block}.nf-b{background:rgba(255,255,255,.18)!important;color:#fff!important;border:0;border-radius:99px;padding:7px 11px!important;margin:0!important;font-size:16px!important;cursor:pointer;position:relative;box-shadow:none!important}.nf-n{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:#d33;color:#fff;font:700 11px/18px system-ui;text-align:center;padding:0 4px}.nf-p{position:absolute;right:0;top:calc(100% + 8px);width:min(340px,86vw);max-height:70vh;overflow:auto;background:#fff;color:#1d2a23;border-radius:14px;box-shadow:0 10px 34px #0003;padding:10px;z-index:99;text-align:left;font:14px system-ui}.nf-p[hidden]{display:none}.nf-i{padding:9px 8px;border-bottom:1px solid #e6eee8}.nf-i:last-of-type{border:0}.nf-i b{display:block}.nf-i small{color:#68776e}.nf-t{display:inline-block;font-size:11px;background:#e6f2ea;color:#176b42;border-radius:99px;padding:1px 7px;margin-left:6px}.nf-t.c{background:#fdeccf;color:#8a5a00}.nf-a{width:100%;margin-top:8px!important;padding:9px!important;font-size:13px!important;background:#176b42!important;color:#fff!important}.nf-a.off{background:#e6eee8!important;color:#1d2a23!important}@media(max-width:600px){.nf{position:static}.nf-p{position:fixed;left:10px;right:10px;top:70px;width:auto}}';
 document.head.appendChild(css);
 window.RIMNotif={
  start(db,mount){
   if(!db||!mount||this._on)return;this._on=true;
   if(!get('seen'))set('seen',new Date().toISOString());
   if(!get('popped'))set('popped',get('seen'));
   mount.innerHTML='<span class="nf"><button class="nf-b" type="button" aria-label="Notifications"><i data-ic="bell"></i><span class="nf-n" hidden>0</span></button><div class="nf-p" hidden></div></span>';
   const btn=mount.querySelector('.nf-b'),badge=mount.querySelector('.nf-n'),panel=mount.querySelector('.nf-p');let items=[];
   const canPush=()=>'Notification' in window;
   const enabled=()=>get('on',false)&&canPush()&&Notification.permission==='granted';
   function draw(){
    const unread=items.filter(x=>x.created_at>get('seen')).length;badge.textContent=unread>9?'9+':unread;badge.hidden=!unread;
    panel.innerHTML=(items.length?items.map(x=>`<div class="nf-i"><b>${esc(x.title)}<span class="nf-t ${x.audience==='clients'?'c':''}">${x.audience==='clients'?'Clients':'Public'}</span></b><span>${esc(x.body||'')}</span><br><small>${new Date(x.created_at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})}</small></div>`).join(''):'<p style="margin:8px">Aucune notification pour le moment.</p>')+(canPush()?`<button class="nf-a ${enabled()?'off':''}" type="button">${enabled()?'<i data-ic="bellOff"></i>Désactiver les alertes sur cet appareil':'<i data-ic="bell"></i>Activer les alertes sur cet appareil'}</button>`:'<p style="margin:8px;font-size:12px">Ce navigateur ne gère pas les alertes.</p>');
   }
   async function load(){
    try{await db.rpc('rim_release_due_announcements')}catch(e){}
    const {data,error}=await db.from('rim_announcements').select('id,title,body,audience,created_at').order('created_at',{ascending:false}).limit(20);
    if(error)return;items=data||[];
    if(enabled()){const last=get('popped');const fresh=items.filter(x=>x.created_at>last).reverse();fresh.forEach(x=>{try{new Notification(x.title,{body:x.body||''})}catch(e){}});}
    if(items[0])set('popped',items[0].created_at>get('popped')?items[0].created_at:get('popped'));
    draw();
   }
   btn.onclick=e=>{e.stopPropagation();panel.hidden=!panel.hidden;if(!panel.hidden){draw();setTimeout(()=>{set('seen',items[0]?items[0].created_at:new Date().toISOString());draw()},1200)}};
   panel.onclick=async e=>{e.stopPropagation();if(!e.target.classList.contains('nf-a'))return;if(enabled()){set('on',false)}else{const p=await Notification.requestPermission();set('on',p==='granted')}draw()};
   document.addEventListener('click',()=>{panel.hidden=true});
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
   this.refresh=load;load();setInterval(load,60000);
  }
 };
})();
