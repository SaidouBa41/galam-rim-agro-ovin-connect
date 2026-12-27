/* Animations légères : apparition au défilement, changement de page doux, micro-animations.
   Désactivé si l'appareil demande moins d'animations. Aucune librairie, très léger. */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const css=`
 @keyframes rimPage{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
 @keyframes rimImg{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none}}
 main>section.card,main>section.home-block,main .home-search{animation:rimPage .38s ease backwards}
 .home-hello{animation:rimPage .6s ease .05s backwards}
 .market-card img,.sheep-card img,.directory-card img{animation:rimImg .6s ease backwards}
 .rim-pre{opacity:0;transform:translateY(22px)}
 button,.tab,a.btn{transition:transform .15s ease,box-shadow .2s ease,background-color .2s ease}
 button:active{transform:scale(.96)}
 .market-card,.sheep-card,.directory-card,.review-card,.home-steps li{transition:transform .25s ease,box-shadow .25s ease}
 .market-card:active,.sheep-card:active,.directory-card:active{transform:scale(.985)}
 @media(hover:hover){.market-card:hover,.sheep-card:hover,.directory-card:hover,.review-card:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(20,60,35,.14)}}
 .rim-pre.rim-in{opacity:1;transform:none;transition:opacity .55s ease,transform .55s cubic-bezier(.2,.7,.2,1);transition-delay:var(--rd,0ms)}
 nav button[aria-current=page],#bottomNav button[aria-current=page]{animation:rimPage .3s ease backwards}
 `;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(!('IntersectionObserver' in window))return;
 const SEL='.home-steps li,.home-block .card,.market-card,.sheep-card,.directory-card,.review-card,.reviews-list>*,.home-block>h2';
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const t=e.target;io.unobserve(t);t.classList.add('rim-in');setTimeout(()=>{t.classList.remove('rim-pre','rim-in');t.style.removeProperty('--rd')},900)}})},{rootMargin:'0px 0px -6% 0px',threshold:.08});
 let n=0;
 function mark(root){
  (root.querySelectorAll?root.querySelectorAll(SEL):[]).forEach(el=>{
   if(el.dataset.rim)return;el.dataset.rim='1';
   const r=el.getBoundingClientRect();
   if(r.height===0||r.top<innerHeight*0.92)return;          // déjà visible : pas d'effet
   el.style.setProperty('--rd',Math.min(n++%4,3)*70+'ms');
   el.classList.add('rim-pre');io.observe(el);
  });
 }
 let q=false;
 function schedule(){if(q)return;q=true;requestAnimationFrame(()=>{q=false;n=0;mark(document)})}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
 addEventListener('hashchange',schedule);
 setTimeout(schedule,200);
 // sécurité : rien ne reste caché plus de 6 s
 setTimeout(()=>document.querySelectorAll('.rim-pre').forEach(e=>{e.classList.remove('rim-pre')}),6000);
})();
