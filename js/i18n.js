/* Langues : Français (par défaut) et العربية (écriture de droite à gauche).
   Principe : le texte reste en français dans les pages ; en arabe, chaque texte connu du dictionnaire
   ci-dessous est remplacé à l'affichage (y compris les textes créés plus tard par le site).
   Un texte absent du dictionnaire reste en français : pour traduire une phrase de plus, il suffit
   d'ajouter une ligne  'texte français':'النص العربي'  dans AR. */
(function(){
 const AR={
 'Accueil':'الرئيسية','Confidentialité':'الخصوصية','Qui sommes-nous':'من نحن','Annuaire':'الدليل','Marketplace':'السوق','Marché':'السوق','Moutons':'الأغنام','Services':'الخدمات','Messagerie':'الرسائل',
 'Mon espace':'حسابي','Espace client':'فضاء الزبائن','Espace équipe':'فضاء الفريق','Annonces':'الإعلانات','Mes favoris':'مفضلتي','Mes réservations':'حجوزاتي',
 'Mes notifications & suivi':'إشعاراتي ومتابعتي','Menu':'القائمة','Fermer':'إغلاق','Plus':'المزيد','Navigation principale':'التنقل الرئيسي','Navigation rapide':'تنقل سريع',
 'Se connecter / S’inscrire':'تسجيل الدخول / إنشاء حساب','Se connecter':'تسجيل الدخول','Supprimer mon compte':'حذف حسابي','Se déconnecter':'تسجيل الخروج','Connexion':'تسجيل الدخول','Créer un compte':'إنشاء حساب',
 'Créer mon compte':'إنشاء حسابي','Créez votre compte':'أنشئ حسابك','Session ouverte :':'جلسة مفتوحة :','Email':'البريد الإلكتروني','Mot de passe':'كلمة المرور','Mot de passe oublié ?':'نسيت كلمة المرور؟',
 'Nom complet':'الاسم الكامل','Téléphone':'الهاتف','Ville':'المدينة','Description':'الوصف','Envoyer':'إرسال','Actualiser':'تحديث','Rechercher':'بحث','Rechercher →':'بحث ←',
 'Bonjour 👋 Bienvenue chez RIM AgroOvin':'مرحبًا 👋 أهلاً بكم في RIM AgroOvin','Que cherchez-vous ? Un mouton, un service, un éleveur…':'عمّ تبحث؟ خروف، خدمة، مربٍّ…',
 'Que souhaitez-vous faire ?':'ماذا تريد أن تفعل؟','Comment ça marche':'كيف يعمل','Élever aujourd’hui, nourrir demain':'نربّي اليوم لنُطعم الغد',
 'RIM AgroOvin Connect · Élever aujourd’hui, nourrir demain':'RIM AgroOvin Connect · نربّي اليوم لنُطعم الغد',
 'Voir les moutons':'عرض الأغنام','Voir le catalogue':'عرض الكتالوج','Réservez un mouton':'احجز خروفًا','Suivez et récupérez':'تابع واستلم',
 'Choisissez un mouton dans le catalogue et envoyez votre demande de réservation.':'اختر خروفًا من الكتالوج وأرسل طلب الحجز.',
 'Choisissez dans le catalogue et envoyez votre demande.':'اختر من الكتالوج وأرسل طلبك.',
 'RIM AgroOvin confirme, vous êtes informé à chaque étape.':'تؤكّد RIM AgroOvin الحجز وتُبلغكم في كل مرحلة.',
 'Suivez l’état de vos demandes, de la confirmation au retrait.':'تابع حالة طلباتك من التأكيد إلى الاستلام.',
 'Parcourir les annonces':'تصفّح الإعلانات','Voir toutes les annonces':'عرض كل الإعلانات','Publier une annonce':'نشر إعلان','Publier mon annonce':'انشر إعلاني',
 'Parcourez ou publiez des annonces agropastorales : animaux, aliments, matériel.':'تصفّح أو انشر إعلانات زراعية ورعوية : حيوانات، أعلاف، معدات.',
 'Découvrez les annonces agropastorales disponibles en Mauritanie.':'اكتشف الإعلانات الزراعية والرعوية المتاحة في موريتانيا.',
 'Trouvez éleveurs, vétérinaires et fournisseurs près de vous.':'اعثر على مربّين وأطباء بيطريين وموردين بالقرب منك.',
 'Ouvrir l’annuaire':'فتح الدليل','Annuaire agropastoral':'الدليل الزراعي والرعوي','Inscrire mon activité professionnelle':'تسجيل نشاطي المهني',
 'Demander un service':'طلب خدمة','Publier une demande':'نشر طلب','Publier ma demande':'انشر طلبي','Voir mes demandes':'عرض طلباتي','Mes demandes':'طلباتي',
 'Demandez de l’aide ou proposez vos prestations aux éleveurs.':'اطلب المساعدة أو اعرض خدماتك على المربّين.',
 'Trouvez une aide professionnelle ou publiez un besoin pour votre élevage ou votre activité agricole.':'اعثر على مساعدة مهنية أو انشر حاجتك لمزرعتك أو نشاطك الزراعي.',
 'Demandes disponibles':'الطلبات المتاحة','Demandes de services & prestations':'طلبات الخدمات','Titre':'العنوان','Titre de la demande':'عنوان الطلب','Catégorie':'الفئة',
 'Prix (MRU)':'السعر (أوقية)','Ville / Localité':'المدينة / المنطقة','Ville / localité':'المدينة / المنطقة','Filtrer par ville':'تصفية حسب المدينة',
 'Toutes les catégories':'كل الفئات','Toutes les activités':'كل الأنشطة','Tous les services':'كل الخدمات','Toutes':'الكل',
 'Rechercher un mouton':'البحث عن خروف','Rechercher race, sexe…':'ابحث عن سلالة، جنس…','Rechercher une annonce':'البحث عن إعلان','Rechercher une annonce...':'ابحث عن إعلان...',
 'Rechercher un nom, métier ou service':'ابحث عن اسم أو مهنة أو خدمة','Rechercher un service ou un besoin':'ابحث عن خدمة أو حاجة',
 'Moutons de RIM AgroOvin':'أغنام RIM AgroOvin','Réservez nos moutons. Les clients validés voient en plus les moutons exclusifs.':'احجزوا أغنامنا. الزبائن المعتمدون يرون أيضًا الأغنام الحصرية.',
 'Moutons exclusifs en avance, commandes et paiements. Réservé aux clients validés.':'أغنام حصرية قبل الجميع، طلبات ودفعات. للزبائن المعتمدين فقط.',
 'Entrer dans l’espace client':'الدخول إلى فضاء الزبائن','Réserver':'احجز','Déjà réservé':'محجوز مسبقًا','Réservé':'محجوز','Exclusif clients':'حصري للزبائن',
 'Prix sur demande':'السعر عند الطلب','Aucun mouton disponible pour le moment.':'لا يوجد خروف متاح حاليًا.','Écrire sur WhatsApp':'اكتب لنا على واتساب',
 'Annuler':'إلغاء','En attente':'قيد الانتظار','Confirmée':'مؤكَّد','Refusée':'مرفوض','Préparation':'قيد التحضير','Prête au retrait':'جاهز للاستلام','En livraison':'قيد التسليم','Terminée':'مكتمل','Annulée':'ملغى',
 'Aucune réservation pour le moment.':'لا توجد حجوزات حاليًا.','Chargement…':'جارٍ التحميل…','Chargement...':'جارٍ التحميل...','Chargement des annonces...':'جارٍ تحميل الإعلانات...','Chargement de l’annuaire...':'جارٍ تحميل الدليل...',
 'Aucune annonce enregistrée pour le moment.':'لا توجد إعلانات حاليًا.','Détails de l\'annonce':'تفاصيل الإعلان','Mon espace membre':'فضاء العضو','Mon espace vendeur':'فضاء البائع','Mon profil vendeur':'ملفي كبائع',
 'Type de compte':'نوع الحساب','Éleveur':'مربٍّ','Acheteur':'مشترٍ','Vétérinaire':'طبيب بيطري','Fournisseur':'مورّد','Agriculteur':'مزارع','Commerçant de bétail':'تاجر ماشية','Prestataire de services':'مقدّم خدمات','Technicien agricole':'تقني زراعي','Autre professionnel':'مهني آخر',
 'Alimentation animale':'أعلاف الحيوانات','Aliments & Fourrage':'أعلاف وأعشاب','Légumes & Fruits':'خضروات وفواكه','Matériel & Intrants':'معدات ومدخلات','Matériel et équipements':'معدات وتجهيزات','Produits agricoles':'منتجات زراعية','Ovins':'الأغنام',
 'Achat / vente de bétail':'بيع وشراء الماشية','Soins vétérinaires':'رعاية بيطرية','Transport d’animaux':'نقل الحيوانات','Travaux agricoles':'أعمال زراعية','Conseil technique en élevage':'استشارة فنية في التربية','Vaccination / déparasitage':'تطعيم / مكافحة الطفيليات','Construction / aménagement d’enclos':'بناء وتهيئة الحظائر','Autre prestation':'خدمة أخرى',
 'Mot de passe oublié ?':'نسيت كلمة المرور؟','Nouveau mot de passe':'كلمة مرور جديدة','Confirmer le mot de passe':'تأكيد كلمة المرور','Mettre à jour le mot de passe':'تحديث كلمة المرور','Recevoir un lien de réinitialisation':'استلام رابط إعادة التعيين',
 'Sécurité du compte':'أمان الحساب','Écrire un message...':'اكتب رسالة...','Mes conversations':'محادثاتي','Sélectionnez une conversation':'اختر محادثة','Aucune conversation sélectionnée.':'لم تُختر أي محادثة.','Vos échanges privés apparaîtront ici.':'ستظهر محادثاتك الخاصة هنا.',
 'Gratuit, avec votre numéro WhatsApp.':'مجاني، برقم واتساب الخاص بك.','Photos (facultatif)':'صور (اختياري)','Photos : JPG, PNG ou WebP, 2 Mo maximum par photo.':'الصور : JPG أو PNG أو WebP، بحد أقصى 2 ميغابايت للصورة.',
 'Budget estimatif (MRU, facultatif)':'الميزانية التقديرية (أوقية، اختياري)','Téléphone de contact':'هاتف الاتصال','WhatsApp (facultatif)':'واتساب (اختياري)','Tes annonces seront soumises à validation avant leur affichage public.':'تخضع إعلاناتك للمراجعة قبل ظهورها للعموم.',
 'Connectez-vous pour consulter les demandes.':'سجّل الدخول للاطلاع على الطلبات.','Connectez-vous pour suivre vos demandes.':'سجّل الدخول لمتابعة طلباتك.','La publication est réservée aux membres connectés.':'النشر متاح للأعضاء المسجّلين فقط.',
 'Connectez-vous dans « Mon espace » pour réserver un mouton.':'سجّل الدخول من «حسابي» لحجز خروف.',
 'Vous êtes client : vous voyez aussi les moutons exclusifs.':'أنتم زبون معتمد : ترون أيضًا الأغنام الحصرية.','Ouvrir l’espace client →':'فتح فضاء الزبائن ←',
 'Votre demande pour devenir client est en cours d’examen. Vous pouvez déjà réserver les moutons publics.':'طلبكم لتصبحوا زبونًا قيد المراجعة. يمكنكم حجز الأغنام العامة من الآن.',
 'Vous pouvez réserver les moutons publics. Les moutons exclusifs sont réservés aux clients.':'يمكنكم حجز الأغنام العامة. الأغنام الحصرية مخصصة للزبائن.','Demander à devenir client':'طلب أن أصبح زبونًا',
 'Mes réservations':'حجوزاتي',
 'Commandes clients':'طلبات الزبائن','Confirmer ma demande de réservation':'تأكيد طلب الحجز','Demandes pour devenir client':'طلبات الانضمام كزبون','Demandes clients':'طلبات الزبائن','Déclarer un paiement':'تصريح بدفعة','Déconnexion':'تسجيل الخروج',
 'Envoyer la déclaration':'إرسال التصريح','Espèces':'نقدًا','Livraison, disponibilité, question…':'التسليم، التوفّر، سؤال…','Message ou précision (facultatif)':'رسالة أو توضيح (اختياري)','Montant versé (MRU)':'المبلغ المدفوع (أوقية)','Moyen de paiement':'وسيلة الدفع',
 'Nos moutons disponibles':'أغنامنا المتاحة','RIM AgroOvin':'RIM AgroOvin','Référence / précision (facultatif)':'المرجع / توضيح (اختياري)','Réservation':'الحجز','Réserver ce mouton':'احجز هذا الخروف','Téléphone WhatsApp':'هاتف واتساب','Virement':'تحويل بنكي','Visiteur':'زائر',
 'Votre nom complet':'اسمكم الكامل','À convenir':'يُتفق عليه','Catalogue':'الكتالوج','Paiements':'المدفوعات','Voir et réserver les moutons publics':'عرض وحجز الأغنام العامة','Commandes clients':'طلبات الزبائن',
 'Utilisez le compte client créé avec votre adresse email. La confirmation email dépend de la configuration Supabase.':'استخدم حساب الزبون المنشأ ببريدك الإلكتروني.',
 '© RIM AgroOvin · Espace client · Les réservations sont soumises à confirmation.':'© RIM AgroOvin · فضاء الزبائن · الحجوزات خاضعة للتأكيد.',
 'Les animaux de cet espace sont réservés aux clients de RIM AgroOvin. Connectez-vous, ou créez un compte puis demandez à devenir client.':'أغنام هذا الفضاء مخصصة لزبائن RIM AgroOvin. سجّل الدخول، أو أنشئ حسابًا ثم اطلب أن تصبح زبونًا.',
 'Connexion / Créer un compte':'تسجيل الدخول / إنشاء حساب','Créer le compte':'إنشاء الحساب','J’ai déjà un compte':'لدي حساب بالفعل','Historique des paiements':'سجل المدفوعات','Aucun paiement déclaré.':'لا توجد دفعات مصرَّح بها.','Aucune demande pour le moment.':'لا توجد طلبات حاليًا.',
 'Aucun mouton n’est actuellement publié dans le catalogue.':'لا يوجد خروف منشور في الكتالوج حاليًا.','Animal':'الحيوان','Statut':'الحالة','Référence':'المرجع','Valider':'تأكيد','Refuser':'رفض','Approuver':'قبول','Rejeter':'رفض','Suspendre':'تعليق','Validé':'مؤكَّد','Refusé':'مرفوض','Clôturée':'مغلقة',
 'Choisir une réservation':'اختر حجزًا','Choisissez une réservation.':'اختر حجزًا.','Réessayer':'إعادة المحاولة','Historique':'السجل','Faire une nouvelle demande':'تقديم طلب جديد','Demander le renouvellement':'طلب التجديد',
 'Votre compte est créé. Pour accéder aux animaux réservés aux clients, envoyez une demande : elle sera examinée par RIM AgroOvin.':'تم إنشاء حسابكم. للوصول إلى الأغنام المخصصة للزبائن، أرسلوا طلبًا وستدرسه RIM AgroOvin.',
 'Votre demande pour devenir client est en cours d’examen.':'طلبكم لتصبحوا زبونًا قيد المراجعة.','Vous aurez accès au catalogue dès qu’elle sera acceptée. RIM AgroOvin vous contactera.':'ستصلون إلى الكتالوج فور قبول الطلب. ستتصل بكم RIM AgroOvin.',
 'Votre précédente demande n’a pas été acceptée.':'لم يُقبل طلبكم السابق.','Votre abonnement client a expiré.':'انتهى اشتراككم كزبون.','Votre accès client est suspendu.':'تم تعليق وصولكم كزبون.','Réservation réservée aux clients validés.':'الحجز مخصص للزبائن المعتمدين.',
 'Demande envoyée. Elle sera examinée par RIM AgroOvin.':'تم إرسال الطلب. ستدرسه RIM AgroOvin.','Demande envoyée. Vous pourrez suivre son évolution dans Mes réservations.':'تم إرسال الطلب. يمكنكم متابعته في «حجوزاتي».',
 'La réservation sera en attente jusqu’à confirmation par RIM AgroOvin.':'يبقى الحجز قيد الانتظار حتى تؤكده RIM AgroOvin.','Déclaration de paiement envoyée. Elle sera validée par RIM AgroOvin.':'تم إرسال تصريح الدفع. ستؤكده RIM AgroOvin.',
 'Ce mouton est déjà réservé par un autre client.':'هذا الخروف محجوز لدى زبون آخر.','Ce mouton n’est plus disponible : il vient d’être réservé.':'هذا الخروف لم يعد متاحًا : تم حجزه للتو.','Vous êtes déconnecté.':'تم تسجيل خروجكم.',
 'Impossible de charger l’espace client.':'تعذّر تحميل فضاء الزبائن.','Le chargement prend trop de temps. Vérifiez votre connexion.':'التحميل يستغرق وقتًا طويلًا. تحقق من اتصالك.','Connexion lente ou interrompue.':'الاتصال بطيء أو منقطع.','Détail technique :':'تفصيل تقني :',
 'Nom non renseigné':'الاسم غير مُدخل','Téléphone non renseigné':'الهاتف غير مُدخل','Client :':'الزبون :','Reste :':'المتبقي :','Validé :':'المؤكَّد :','Interne :':'داخلي :','Aucune commande.':'لا توجد طلبات.',
 'Recevoir les alertes par email':'تلقّي التنبيهات عبر البريد الإلكتروني','Nouveaux moutons, état de vos réservations.':'الأغنام الجديدة وحالة حجوزاتكم.',
 'Notifications sur ce téléphone':'إشعارات على هذا الهاتف','Reçues même quand le site est fermé.':'تصلكم حتى عندما يكون الموقع مغلقًا.','Activer':'تفعيل','Désactiver':'إيقاف',
 'Réservez en un clic. Les moutons « Exclusif clients » vous sont proposés en avant-première.':'احجزوا بنقرة واحدة. الأغنام «الحصرية للزبائن» تُعرض عليكم أولاً.',
 'Retour au portail':'العودة إلى البوابة',
 'Élevage ovin en Mauritanie':'تربية الأغنام في موريتانيا','Moutons sélectionnés, éleveurs et services de confiance, au même endroit.':'أغنام مختارة، ومربّون وخدمات موثوقة في مكان واحد.',
 'Notre élevage':'مزرعتنا','Quelques photos de nos animaux.':'بعض الصور لحيواناتنا.',
 'Approuvées':'مقبولة','Rejetées':'مرفوضة','Vendues':'مباعة','Gratuit':'مجاني','Prix':'السعر','← Accueil':'الرئيسية →','Voir':'عرض','Voir les détails':'عرض التفاصيل','Ajouter aux favoris':'أضف إلى المفضلة','Retirer des favoris':'إزالة من المفضلة'
 };
 const norm=s=>String(s).replace(/\s+/g,' ').replace(/[’‘]/g,"'").trim();
 const DICT=new Map(Object.entries(AR).map(([k,v])=>[norm(k),v]));
 function tr(s){
  const n=norm(s);if(!n)return null;
  if(DICT.has(n))return DICT.get(n);
  const m=n.match(/^([^\p{L}\p{N}]+)\s*(.+)$/u);           // emoji / symbole au début : « 🐑 Moutons »
  if(m&&DICT.has(m[2]))return m[1]+' '+DICT.get(m[2]);
  return null;
 };
 let lang='fr';try{lang=localStorage.getItem('rimLang')==='ar'?'ar':'fr'}catch(e){}
 const orig=new WeakMap();           // noeud/attribut -> texte français d'origine
 const ATTR=['placeholder','title','aria-label','alt'];
 function doText(node){
  const s=node.nodeValue;if(!s||!s.trim())return;
  const p=node.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;
  let o=orig.get(node);
  if(o&&o.ar===s)return;                                    // déjà traduit
  const t=tr(s);if(t==null)return;
  const lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0];
  orig.set(node,{fr:s,ar:lead+t+tail});node.nodeValue=lead+t+tail;
 }
 function doAttrs(el){
  for(const a of ATTR){if(!el.hasAttribute||!el.hasAttribute(a))continue;const v=el.getAttribute(a);const key=a+'|'+v;
   const t=tr(v);if(t==null)continue;
   const m=orig.get(el)||{};if(!m[a])m[a]={fr:v,ar:t};orig.set(el,m);el.setAttribute(a,t)}
 }
 function walk(root){
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1&&root.nodeType!==11)return;
  if(root.nodeType===1)doAttrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
  let n;while((n=w.nextNode())){n.nodeType===3?doText(n):doAttrs(n)}
 }
 function restore(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const o=orig.get(n);if(!o)continue;
   if(n.nodeType===3){if(n.nodeValue===o.ar)n.nodeValue=o.fr;orig.delete(n)}
   else{for(const a of ATTR){if(o[a]&&n.getAttribute(a)===o[a].ar)n.setAttribute(a,o[a].fr)}orig.delete(n)}}
 }
 let obs=null;
 function apply(l){
  lang=l;try{localStorage.setItem('rimLang',l)}catch(e){}
  const h=document.documentElement;h.lang=l==='ar'?'ar':'fr';h.dir=l==='ar'?'rtl':'ltr';h.classList.toggle('is-ar',l==='ar');
  if(obs){obs.disconnect();obs=null}
  if(l==='ar'){walk(document.body);
   obs=new MutationObserver(ms=>{obs.disconnect();for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')doText(m.target);else if(m.type==='attributes')doAttrs(m.target)}
    obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})});
   obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
  }else restore();
  const b=document.getElementById('langBtn');if(b)b.textContent=l==='ar'?'Français':'العربية';
 }
 function button(){
  if(document.getElementById('langBtn'))return;
  const b=document.createElement('button');b.id='langBtn';b.type='button';b.setAttribute('aria-label','Langue / اللغة');
  b.style.cssText='border:0;border-radius:999px;padding:7px 13px;background:#fcf8f3;color:#14402c;font:700 13px system-ui;cursor:pointer;margin:0 8px;flex:none';
  b.onclick=()=>apply(lang==='ar'?'fr':'ar');
  const nb=document.getElementById('notifBox');if(nb&&nb.parentNode)nb.parentNode.insertBefore(b,nb);else{b.style.cssText+=';position:fixed;top:10px;right:10px;z-index:9000';document.body.appendChild(b)}
 }
 function init(){button();apply(lang)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.RIMi18n={set:apply,get:()=>lang,add:o=>{for(const k in o)DICT.set(norm(k),o[k])}};
})();
