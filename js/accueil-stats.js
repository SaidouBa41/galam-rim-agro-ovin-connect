/* Accueil public : chiffres qui comptent en s'animant (animaux, éleveurs/services, avis) + titre soigné. */
(function(){
 const $=id=>document.getElementById(id);
 const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const CSS=`#homeStats{margin:0 0 18px}.hstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
 .hstat{background:linear-gradient(160deg,#ffffffcc,#f7f1e2cc);backdrop-filter:blur(6px);border:1px solid #e6d6ae;border-radius:18px;padding:12px 14px;box-shadow:0 8px 22px #153e2512;text-align:center}
 .hstat b{display:block;font-size:1.7rem;color:#0f3d24;line-height:1.15}.hstat span{font-size:.85rem;color:#5b6b61}
 .hstat i{color:#c9a227;font-style:normal;letter-spacing:2px;font-size:.8rem}`;
 function count(el){const to=Number(el.dataset.n)||0;if(reduce||to===0){el.textContent=to.toLocaleString('fr-FR');return}
  const t0=performance.now();(function s(t){const k=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e).toLocaleString('fr-FR');if(k<1)requestAnimationFrame(s)})(t0)}
 async function run(){
  const d=(typeof supabaseClient!=='undefined')?supabaseClient:null;const cards=$('homeCards');if(!d||!cards||$('homeStats'))return;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  let a=0,p=0,r=null;
  try{const x=await d.from('rim_catalogue_public').select('id',{count:'exact',head:true});a=x.count||0}catch(e){}
  try{const x=await d.from('professional_directory').select('id',{count:'exact',head:true}).eq('status','approved');p=x.count||0}catch(e){}
  try{const x=await d.rpc('rim_reviews_summary');const s=Array.isArray(x.data)?x.data[0]:x.data;if(s&&Number(s.total)>0)r=s}catch(e){}
  const items=[];
  if(a>0)items.push(`<div class="hstat"><b data-n="${a}">0</b><span>animaux disponibles</span></div>`);
  if(p>0)items.push(`<div class="hstat"><b data-n="${p}">0</b><span>éleveurs et services</span></div>`);
  if(r)items.push(`<div class="hstat"><b>${Number(r.average).toLocaleString('fr-FR')}/5</b><i>★★★★★</i><br><span><span>${r.total}</span> <span>${r.total>1?'avis vérifiés':'avis vérifié'}</span></span></div>`);
  if(!items.length)return;
  const s=document.createElement('section');s.id='homeStats';s.className='home-block';s.innerHTML='<div class="hstats">'+items.join('')+'</div>';
  cards.parentNode.insertBefore(s,cards);s.querySelectorAll('[data-n]').forEach(count);
 }
 function start(){let n=0;const t=setInterval(()=>{n++;if(typeof supabaseClient!=='undefined'||n>30){clearInterval(t);run()}},200)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
