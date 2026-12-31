/* Langues : Français (par défaut) et العربية (écriture de droite à gauche).
   Principe : le texte reste en français dans les pages ; en arabe, chaque texte connu du dictionnaire
   ci-dessous est remplacé à l'affichage (y compris les textes créés plus tard par le site).
   Un texte absent du dictionnaire reste en français : pour traduire une phrase de plus, il suffit
   d'ajouter une ligne  'texte français':'النص العربي'  dans AR. */
(function(){
 const AR={
 'Accueil':'الرئيسية','Confidentialité':'الخصوصية','Conditions':'الشروط','Payé / Reste':'المدفوع / المتبقي','Encaisser':'تسجيل دفعة','Récapitulatif financier':'الملخص المالي','Exporter pour Excel':'تصدير إلى إكسل','Toute la période':'كل الفترة','Avis de nos clients':'آراء زبائننا','Donner mon avis':'أعطِ رأيي','Modifier mon avis':'تعديل رأيي','Votre avis':'رأيكم','Envoyer mon avis':'إرسال رأيي','Avis en attente de validation':'الرأي قيد المراجعة','Avis publié, merci !':'تم نشر الرأي، شكرًا!','Avis clients':'آراء الزبائن','Publier':'نشر','Abonnements à relancer':'اشتراكات تحتاج تذكيرًا','Appeler':'اتصال','animaux disponibles':'حيوانات متاحة','éleveurs et services':'مربّون وخدمات','avis vérifiés':'آراء موثّقة','avis vérifié':'رأي موثّق','Vérifié par RIM AgroOvin':'موثّق من RIM AgroOvin','Badge « Vérifié »':'شارة « موثّق »','Demander le badge':'طلب الشارة','Renouveler le badge':'تجديد الشارة','Demander le badge « Vérifié »':'طلب شارة « موثّق »','Demande en cours de vérification':'الطلب قيد التحقق','Mettre en avant':'إبراز الإعلان','Prolonger la mise en avant':'تمديد الإبراز','Mis en avant':'مُبرَز','Mettre mon annonce en avant':'إبراز إعلاني','Votre annonce apparaît en haut du marché avec l’étiquette « Mis en avant ».':'يظهر إعلانكم في أعلى السوق مع شارة « مُبرَز ».','1. Durée':'1. المدة','Paiement en cours de vérification':'الدفع قيد التحقق','Annonces mises en avant':'الإعلانات المُبرَزة','Voir la présentation en vidéo':'مشاهدة العرض بالفيديو','Abonnement professionnel':'الاشتراك المهني','Passer à l’abonnement professionnel':'الانتقال إلى الاشتراك المهني','Renouveler mon abonnement':'تجديد اشتراكي','Capture d’écran ou photo du reçu':'لقطة شاشة أو صورة الوصل','J’ai payé : envoyer ma capture':'لقد دفعت : إرسال لقطة الشاشة','2. Payez avec l’un de ces moyens':'2. ادفعوا بإحدى هذه الوسائل','Je cherche un animal':'أبحث عن حيوان','Dites-nous ce que vous cherchez : nous vous prévenons dès qu’un animal correspondant est publié (email, et notification sur le téléphone si vous l’avez activée).':'أخبرونا بما تبحثون عنه : سننبّهكم فور نشر حيوان مطابق (بالبريد الإلكتروني، وبإشعار على الهاتف إن فعّلتموه).','Race (facultatif)':'السلالة (اختياري)','Sexe':'الجنس','Peu importe':'لا يهم','Mâle':'ذكر','Femelle':'أنثى','Prix maximum en MRU (facultatif)':'أقصى سعر بالأوقية (اختياري)','Créer l’alerte':'إنشاء التنبيه','Supprimer':'حذف','Indiquez au moins un critère (race, sexe ou prix maximum).':'حدّدوا معياراً واحداً على الأقل (السلالة أو الجنس أو أقصى سعر).','Alerte enregistrée.':'تم حفظ التنبيه.','Supprimer cette alerte ?':'حذف هذا التنبيه ؟','Vous avez déjà 5 alertes. Supprimez-en une pour en créer une nouvelle.':'لديكم 5 تنبيهات بالفعل. احذفوا واحداً لإنشاء تنبيه جديد.','Partager':'مشاركة','Lien copié : collez-le dans WhatsApp ou Facebook.':'تم نسخ الرابط : الصقوه في واتساب أو فيسبوك.','Conditions d\'abonnement':'شروط الاشتراك','Qui sommes-nous':'من نحن','Annuaire':'الدليل','Marketplace':'السوق','Marché':'السوق','Animaux':'الحيوانات','Services':'الخدمات','Messagerie':'الرسائل',
 'Mon espace':'حسابي','Espace client':'فضاء الزبائن','Espace équipe':'فضاء الفريق','Annonces':'الإعلانات','Mes favoris':'مفضلتي','Mes réservations':'حجوزاتي',
 'Mes notifications & suivi':'إشعاراتي ومتابعتي','Menu':'القائمة','Fermer':'إغلاق','Plus':'المزيد','Navigation principale':'التنقل الرئيسي','Navigation rapide':'تنقل سريع',
 'Se connecter / S’inscrire':'تسجيل الدخول / إنشاء حساب','Se connecter':'تسجيل الدخول','Supprimer mon compte':'حذف حسابي','Se déconnecter':'تسجيل الخروج','Connexion':'تسجيل الدخول','Créer un compte':'إنشاء حساب',
 'Créer mon compte':'إنشاء حسابي','Créez votre compte':'أنشئ حسابك','Session ouverte :':'جلسة مفتوحة :','Email':'البريد الإلكتروني','Mot de passe':'كلمة المرور','Mot de passe oublié ?':'نسيت كلمة المرور؟',
 'Nom complet':'الاسم الكامل','Téléphone':'الهاتف','Ville':'المدينة','Description':'الوصف','Envoyer':'إرسال','Actualiser':'تحديث','Rechercher':'بحث','Rechercher →':'بحث ←',
 'Bienvenue chez RIM AgroOvin':'أهلاً بكم في RIM AgroOvin','Que cherchez-vous ? Un animal, un service, un éleveur…':'عمّ تبحث؟ حيوان، خدمة، مربٍّ…',
 'Que souhaitez-vous faire ?':'ماذا تريد أن تفعل؟','Comment ça marche':'كيف يعمل','Élever aujourd’hui, nourrir demain':'نربّي اليوم لنُطعم الغد',
 'Ngalam RIM AgroOvin · Élever aujourd’hui, nourrir demain':'Ngalam RIM AgroOvin · نربّي اليوم لنُطعم الغد',
 'Voir les animaux':'عرض الحيوانات','Voir le catalogue':'عرض الكتالوج','Réservez un animal':'احجز حيوانًا','Suivez et récupérez':'تابع واستلم',
 'Choisissez un animal dans le catalogue et envoyez votre demande de réservation.':'اختر حيوانًا من الكتالوج وأرسل طلب الحجز.',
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
 'Rechercher un animal':'البحث عن حيوان','Rechercher race, sexe…':'ابحث عن سلالة، جنس…','Rechercher une annonce':'البحث عن إعلان','Rechercher une annonce...':'ابحث عن إعلان...',
 'Rechercher un nom, métier ou service':'ابحث عن اسم أو مهنة أو خدمة','Rechercher un service ou un besoin':'ابحث عن خدمة أو حاجة',
 'Animaux de RIM AgroOvin':'حيوانات RIM AgroOvin','Réservez nos animaux. Les clients validés voient en plus les animaux exclusifs.':'احجزوا حيواناتنا. الزبائن المعتمدون يرون أيضًا الحيوانات الحصرية.',
 'Animaux exclusifs en avance, commandes et paiements. Réservé aux clients validés.':'حيوانات حصرية قبل الجميع، طلبات ودفعات. للزبائن المعتمدين فقط.',
 'Entrer dans l’espace client':'الدخول إلى فضاء الزبائن','Réserver':'احجز','Déjà réservé':'محجوز مسبقًا','Réservé':'محجوز','Exclusif clients':'حصري للزبائن',
 'Prix sur demande':'السعر عند الطلب','Aucun animal disponible pour le moment.':'لا يوجد حيوان متاح حاليًا.','Écrire sur WhatsApp':'اكتب لنا على واتساب',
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
 'Connectez-vous dans « Mon espace » pour réserver un animal.':'سجّل الدخول من «حسابي» لحجز حيوان.',
 'Vous êtes client : vous voyez aussi les animaux exclusifs.':'أنتم زبون معتمد : ترون أيضًا الحيوانات الحصرية.','Ouvrir l’espace client →':'فتح فضاء الزبائن ←',
 'Votre demande pour devenir client est en cours d’examen. Vous pouvez déjà réserver les animaux publics.':'طلبكم لتصبحوا زبونًا قيد المراجعة. يمكنكم حجز الحيوانات العامة من الآن.',
 'Vous pouvez réserver les animaux publics. Les animaux exclusifs sont réservés aux clients.':'يمكنكم حجز الحيوانات العامة. الحيوانات الحصرية مخصصة للزبائن.','Demander à devenir client':'طلب أن أصبح زبونًا',
 'Mes réservations':'حجوزاتي',
 'Commandes clients':'طلبات الزبائن','Confirmer ma demande de réservation':'تأكيد طلب الحجز','Demandes pour devenir client':'طلبات الانضمام كزبون','Demandes clients':'طلبات الزبائن','Déclarer un paiement':'تصريح بدفعة','Déconnexion':'تسجيل الخروج',
 'Envoyer la déclaration':'إرسال التصريح','Espèces':'نقدًا','Livraison, disponibilité, question…':'التسليم، التوفّر، سؤال…','Message ou précision (facultatif)':'رسالة أو توضيح (اختياري)','Montant versé (MRU)':'المبلغ المدفوع (أوقية)','Moyen de paiement':'وسيلة الدفع',
 'Nos animaux disponibles':'حيواناتنا المتاحة','RIM AgroOvin':'RIM AgroOvin','Référence / précision (facultatif)':'المرجع / توضيح (اختياري)','Réservation':'الحجز','Réserver ce animal':'احجز هذا الحيوان','Téléphone WhatsApp':'هاتف واتساب','Virement':'تحويل بنكي','Visiteur':'زائر',
 'Votre nom complet':'اسمكم الكامل','À convenir':'يُتفق عليه','Catalogue':'الكتالوج','Paiements':'المدفوعات','Voir et réserver les animaux publics':'عرض وحجز الحيوانات العامة','Commandes clients':'طلبات الزبائن',
 'Utilisez le compte client créé avec votre adresse email. La confirmation email dépend de la configuration Supabase.':'استخدم حساب الزبون المنشأ ببريدك الإلكتروني.',
 '© RIM AgroOvin · Espace client · Les réservations sont soumises à confirmation.':'© RIM AgroOvin · فضاء الزبائن · الحجوزات خاضعة للتأكيد.',
 'Les animaux de cet espace sont réservés aux clients de RIM AgroOvin. Connectez-vous, ou créez un compte puis demandez à devenir client.':'أغنام هذا الفضاء مخصصة لزبائن RIM AgroOvin. سجّل الدخول، أو أنشئ حسابًا ثم اطلب أن تصبح زبونًا.',
 'Connexion / Créer un compte':'تسجيل الدخول / إنشاء حساب','Créer le compte':'إنشاء الحساب','J’ai déjà un compte':'لدي حساب بالفعل','Historique des paiements':'سجل المدفوعات','Aucun paiement déclaré.':'لا توجد دفعات مصرَّح بها.','Aucune demande pour le moment.':'لا توجد طلبات حاليًا.',
 'Aucun animal n’est actuellement publié dans le catalogue.':'لا يوجد حيوان منشور في الكتالوج حاليًا.','Animal':'الحيوان','Statut':'الحالة','Référence':'المرجع','Valider':'تأكيد','Refuser':'رفض','Approuver':'قبول','Rejeter':'رفض','Suspendre':'تعليق','Validé':'مؤكَّد','Refusé':'مرفوض','Clôturée':'مغلقة',
 'Choisir une réservation':'اختر حجزًا','Choisissez une réservation.':'اختر حجزًا.','Réessayer':'إعادة المحاولة','Historique':'السجل','Faire une nouvelle demande':'تقديم طلب جديد','Demander le renouvellement':'طلب التجديد',
 'Votre compte est créé. Pour accéder aux animaux réservés aux clients, envoyez une demande : elle sera examinée par RIM AgroOvin.':'تم إنشاء حسابكم. للوصول إلى الأغنام المخصصة للزبائن، أرسلوا طلبًا وستدرسه RIM AgroOvin.',
 'Votre demande pour devenir client est en cours d’examen.':'طلبكم لتصبحوا زبونًا قيد المراجعة.','Vous aurez accès au catalogue dès qu’elle sera acceptée. RIM AgroOvin vous contactera.':'ستصلون إلى الكتالوج فور قبول الطلب. ستتصل بكم RIM AgroOvin.',
 'Votre précédente demande n’a pas été acceptée.':'لم يُقبل طلبكم السابق.','Votre abonnement client a expiré.':'انتهى اشتراككم كزبون.','Votre accès client est suspendu.':'تم تعليق وصولكم كزبون.','Réservation réservée aux clients validés.':'الحجز مخصص للزبائن المعتمدين.',
 'Demande envoyée. Elle sera examinée par RIM AgroOvin.':'تم إرسال الطلب. ستدرسه RIM AgroOvin.','Demande envoyée. Vous pourrez suivre son évolution dans Mes réservations.':'تم إرسال الطلب. يمكنكم متابعته في «حجوزاتي».',
 'La réservation sera en attente jusqu’à confirmation par RIM AgroOvin.':'يبقى الحجز قيد الانتظار حتى تؤكده RIM AgroOvin.','Déclaration de paiement envoyée. Elle sera validée par RIM AgroOvin.':'تم إرسال تصريح الدفع. ستؤكده RIM AgroOvin.',
 'Ce animal est déjà réservé par un autre client.':'هذا الحيوان محجوز لدى زبون آخر.','Ce animal n’est plus disponible : il vient d’être réservé.':'هذا الحيوان لم يعد متاحًا : تم حجزه للتو.','Vous êtes déconnecté.':'تم تسجيل خروجكم.',
 'Impossible de charger l’espace client.':'تعذّر تحميل فضاء الزبائن.','Le chargement prend trop de temps. Vérifiez votre connexion.':'التحميل يستغرق وقتًا طويلًا. تحقق من اتصالك.','Connexion lente ou interrompue.':'الاتصال بطيء أو منقطع.','Détail technique :':'تفصيل تقني :',
 'Nom non renseigné':'الاسم غير مُدخل','Téléphone non renseigné':'الهاتف غير مُدخل','Client :':'الزبون :','Reste :':'المتبقي :','Validé :':'المؤكَّد :','Interne :':'داخلي :','Aucune commande.':'لا توجد طلبات.',
 'Recevoir les alertes par email':'تلقّي التنبيهات عبر البريد الإلكتروني','Nouveaux animaux, état de vos réservations.':'الحيوانات الجديدة وحالة حجوزاتكم.',
 'Notifications sur ce téléphone':'إشعارات على هذا الهاتف','Reçues même quand le site est fermé.':'تصلكم حتى عندما يكون الموقع مغلقًا.','Activer':'تفعيل','Désactiver':'إيقاف',
 'Réservez en un clic. Les animaux « Exclusif clients » vous sont proposés en avant-première.':'احجزوا بنقرة واحدة. الحيوانات «الحصرية للزبائن» تُعرض عليكم أولاً.',
 'Retour au portail':'العودة إلى البوابة',
 'Élevage en Mauritanie':'تربية المواشي في موريتانيا','Animaux sélectionnés, éleveurs et services de confiance, au même endroit.':'حيوانات مختارة، ومربّون وخدمات موثوقة في مكان واحد.',
 'Notre élevage':'مزرعتنا','Quelques photos de nos animaux.':'بعض الصور لحيواناتنا.',
 'Mon abonnement':'اشتراكي','Mensuel':'شهري','Annuel':'سنوي','Abonnement indisponible pour le moment.':'الاشتراك غير متاح حاليًا.','Vous n\'avez pas d\'abonnement actif.':'ليس لديكم اشتراك نشط.',
 'Votre paiement a été reçu. RIM AgroOvin le vérifie et valide votre abonnement.':'تم استلام دفعتكم. تتحقق منها RIM AgroOvin وتصادق على اشتراككم.',
 'Le prix de l\'abonnement n\'est pas encore défini.':'سعر الاشتراك لم يُحدَّد بعد.','Nous écrire sur WhatsApp':'راسلونا على واتساب','Aucun moyen de paiement n\'est encore disponible dans l\'application.':'لا توجد وسيلة دفع متاحة في التطبيق بعد.',
 '1. Choisissez votre formule':'1. اختاروا صيغة الاشتراك','2. Payez avec l\'un de ces moyens':'2. ادفعوا بإحدى هذه الوسائل','3. Envoyez votre capture de paiement':'3. أرسلوا لقطة شاشة الدفع',
 'Paiement mobile':'دفع عبر الهاتف','Banque':'بنك','Virement':'تحويل','Carte':'بطاقة','Paiement en ligne':'دفع إلكتروني','Autre':'آخر',
 'Moyen utilisé':'الوسيلة المستخدمة','Référence ou numéro de transaction (facultatif)':'المرجع أو رقم العملية (اختياري)','Capture d\'écran ou photo du reçu':'لقطة شاشة أو صورة الإيصال',
 'J\'ai payé : envoyer ma capture':'لقد دفعت : إرسال اللقطة','Envoi en cours…':'جارٍ الإرسال…','Mes paiements':'مدفوعاتي','Date':'التاريخ','Formule':'الصيغة','Montant':'المبلغ','Moyen':'الوسيلة','Validé':'تمت المصادقة','Refusé':'مرفوض',
 'Ajoutez la capture de votre paiement.':'أضيفوا لقطة الدفع.','La capture doit être une image (JPG, PNG ou WebP).':'يجب أن تكون اللقطة صورة (JPG أو PNG أو WebP).','Image trop lourde (5 Mo maximum).':'الصورة ثقيلة جدًا (5 ميغابايت كحد أقصى).',
 'Paiement envoyé. RIM AgroOvin le vérifie et valide votre abonnement.':'تم إرسال الدفعة. تتحقق منها RIM AgroOvin وتصادق على اشتراككم.','Envoi impossible.':'تعذّر الإرسال.',
 'Moyen de paiement indisponible.':'وسيلة الدفع غير متاحة.','Capture de paiement manquante ou invalide.':'لقطة الدفع مفقودة أو غير صالحة.','Vous avez déjà un paiement en attente de vérification.':'لديكم دفعة قيد التحقق بالفعل.',
 'Trop d\'envois aujourd\'hui. Réessayez demain.':'عدد كبير من الإرسالات اليوم. أعيدوا المحاولة غدًا.','Le prix de l\'abonnement n\'est pas encore défini. Contactez RIM AgroOvin.':'سعر الاشتراك لم يُحدَّد بعد. تواصلوا مع RIM AgroOvin.',
 'Votre compte client ne peut pas être abonné pour le moment. Contactez RIM AgroOvin.':'لا يمكن تفعيل اشتراك حسابكم حاليًا. تواصلوا مع RIM AgroOvin.','Formule invalide.':'صيغة غير صالحة.',
 'Votre compte est créé.':'تم إنشاء حسابكم.','Choisir mon abonnement':'اختيار اشتراكي','Vous pouvez réserver les animaux publics.':'يمكنكم حجز الحيوانات العامة.','Les animaux exclusifs sont réservés aux clients.':'الحيوانات الحصرية مخصّصة للزبائن.',
 'Vous êtes client : vous voyez aussi les animaux exclusifs.':'أنتم زبون : ترون أيضًا الحيوانات الحصرية.',
 'Approuvées':'مقبولة','Rejetées':'مرفوضة','Vendues':'مباعة','Gratuit':'مجاني','Prix':'السعر','← Accueil':'الرئيسية →','Voir':'عرض','Voir les détails':'عرض التفاصيل','Ajouter aux favoris':'أضف إلى المفضلة','Retirer des favoris':'إزالة من المفضلة'
 };
 const norm=s=>String(s).replace(/\s+/g,' ').replace(/[’‘]/g,"'").trim();
 const DICT=new Map(Object.entries(AR).map(([k,v])=>[norm(k),v]));

 /* Phrases avec chiffres ou dates (conditions d'accès, abonnement) : motif -> traduction */
 const L=x=>'\u2066'+x+'\u2069';                      // garde un nombre ou une date lisible de gauche à droite
 const MRU=x=>x.replace(/(\d[\d ]*) MRU/g,(m,a)=>L(a)+' أوقية');
 const AMT=x=>MRU(x).replace(/un abonnement client/g,'اشتراك زبون').replace(/abonnement à /g,'الاشتراك بمبلغ ').replace(/le montant de l'abonnement/g,'مبلغ الاشتراك').replace(/ par mois/g,' شهريًا').replace(/ par an/g,' سنويًا').replace(/, ou /g,'، أو ').replace(/\(ou /g,'(أو ');
 const ACH=n=>n==1?'عملية شراء واحدة':n+' عمليات شراء';
 const PAT=[
  [/^Pour accéder aux animaux réservés aux clients, il faut avoir terminé (\d+) achats?\. Vous en avez (\d+)(?: : il vous en manque (\d+))?\.$/,(m,n,k,x)=>'للوصول إلى الحيوانات المخصّصة للزبائن، يجب إتمام '+ACH(+n)+'. لديكم '+k+(x?' : ينقصكم '+x:'')+'.'],
  [/^Pour accéder aux animaux réservés aux clients, il faut (un abonnement client.*)\.$/,(m,a)=>'للوصول إلى الحيوانات المخصّصة للزبائن، يلزم '+AMT(a)+'.'],
  [/^Pour accéder aux animaux réservés aux clients, il faut soit (\d+) achats? terminés? \(vous en avez (\d+)\), soit (un abonnement client.*)\.$/,(m,n,k,a)=>'للوصول إلى الحيوانات المخصّصة للزبائن، يلزم إما إتمام '+ACH(+n)+' (لديكم '+k+')، أو '+AMT(a)+'.'],
  [/^Deux façons de devenir client : 1\) vous abonner maintenant, avec (un abonnement client.*?) ; 2\) terminer (\d+) achats? \(vous en avez (\d+)\) : vous devenez alors automatiquement client sous réserve pendant (\d+) jours?(?: \((abonnement à .+?)\))?, le temps de régler l'abonnement\.$/,(m,a,n,k,d,b)=>'هناك طريقتان لتصبحوا زبونًا : 1) الاشتراك الآن، مع '+AMT(a)+' ؛ 2) إتمام '+ACH(+n)+' (لديكم '+k+') : تصبحون عندها زبونًا بشروط تلقائيًا لمدة '+d+' أيام'+(b?' ('+AMT(b)+')':'')+'، ريثما تسدّدون الاشتراك.'],
  [/^Votre période « client sous réserve » est terminée\. Pour retrouver l'accès aux animaux réservés aux clients, choisissez votre formule dans « Mon abonnement » \((.+)\), payez et envoyez votre capture : RIM AgroOvin la valide\.$/,(m,a)=>'انتهت فترة «زبون بشروط». لاستعادة الوصول إلى الحيوانات المخصّصة للزبائن، اختاروا صيغتكم في «اشتراكي» ('+AMT(a)+') ثم ادفعوا وأرسلوا لقطة الدفع : تتحقق منها RIM AgroOvin وتصادق عليها.'],
  [/^Vous êtes client sous réserve jusqu'au (\S+)\. Pour garder l'accès après cette date, choisissez votre formule dans « Mon abonnement » \((.+)\), payez et envoyez votre capture : RIM AgroOvin la valide\.$/,(m,d,a)=>'أنتم زبون بشروط حتى '+L(d)+'. للحفاظ على الوصول بعد هذا التاريخ، اختاروا صيغتكم في «اشتراكي» ('+AMT(a)+') ثم ادفعوا وأرسلوا لقطة الدفع : تتحقق منها RIM AgroOvin وتصادق عليها.'],
  [/^Votre abonnement se termine le (\S+) \(dans (\d+) jours?\)\. Renouvelez-le dans « Mon abonnement » : la durée s'ajoute à la fin de l'abonnement en cours\.$/,(m,d,n)=>'ينتهي اشتراككم في '+L(d)+' (بعد '+n+' أيام). جدّدوه من «اشتراكي» : تُضاف المدة إلى نهاية الاشتراك الحالي.'],
  [/^Abonnement actif jusqu'au (\S+)(?: \(plus que (\d+) jours? : vous pouvez déjà renouveler ci-dessous, la durée s'ajoute à la fin\))?\.$/,(m,d,n)=>'اشتراك نشط حتى '+L(d)+(n?' (بقي '+n+' أيام : يمكنكم التجديد الآن أدناه، وتُضاف المدة إلى النهاية)':'')+'.'],
  [/^Client sous réserve jusqu'au (\S+) : réglez votre abonnement ci-dessous pour garder l'accès\.$/,(m,d)=>'زبون بشروط حتى '+L(d)+' : سدّدوا اشتراككم أدناه للحفاظ على الوصول.'],
  [/^Votre dernier paiement a été refusé(?: : (.+?))?\. Vous pouvez en envoyer un nouveau\.$/,(m,x)=>'تم رفض آخر دفعة لكم'+(x?' : '+x:'')+'. يمكنكم إرسال دفعة جديدة.'],
  [/^(\d[\d ]*) MRU pour (\d+) mois$/,(m,a,n)=>L(a)+' أوقية لمدة '+(n==1?'شهر واحد':n+' '+(n==12?'شهرًا':'أشهر'))],
  [/^Prix max : (\d[\d ]*) MRU$/,(m,a)=>'أقصى سعر : '+L(a)+' أوقية'],
  [/^Annonces actives : (\d+) \/ (\d+)$/,(m,a,b)=>'الإعلانات النشطة : '+L(a)+' / '+L(b)],
  [/^Annonces actives : (\d+) \/ illimitées$/,(m,a)=>'الإعلانات النشطة : '+L(a)+' / غير محدودة'],
  [/^Abonnement professionnel actif jusqu’au (\d{1,2}\/\d{1,2}\/\d{4})\.$/,(m,d)=>'الاشتراك المهني ساري حتى '+L(d)+'.'],
  [/^Vous pouvez avoir (\d+) annonce\(s\) active\(s\) gratuitement\. Pour en publier davantage, passez à l’abonnement professionnel\.$/,(m,n)=>'يمكنكم الاحتفاظ بـ '+L(n)+' إعلان(ات) نشطة مجاناً. لنشر المزيد انتقلوا إلى الاشتراك المهني.'],
  [/^En avant jusqu’au (\d{1,2}\/\d{1,2}\/\d{4})$/,(m,d)=>'مُبرَز حتى '+L(d)],
  [/^(\d+) jours$/,(m,n)=>L(n)+' أيام'],
  [/^Vérifié jusqu’au (\d{1,2}\/\d{1,2}\/\d{4})$/,(m,d)=>'موثّق حتى '+L(d)],
  [/^Vous économisez (\d[\d ]*) MRU$/,(m,a)=>'توفّرون '+L(a)+' أوقية']
 ];
 function core(n){
  if(DICT.has(n))return DICT.get(n);
  for(const [re,f] of PAT){const m=n.match(re);if(m)return f(...m)}
  return null;
 }
 function tr(s){
  const n=norm(s);if(!n)return null;
  const d=core(n);if(d!=null)return d;
  const m=n.match(/^([^\p{L}\p{N}]+)\s*(.+)$/u);           // emoji / symbole au début : « 🐑 Moutons »
  if(m){const e=core(m[2]);if(e!=null)return m[1]+' '+e}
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
