/* Textes des conditions d'accès client (partagés par l'accueil et l'espace client).
   Le calcul réel est fait par la base de données ; ce fichier ne fait qu'expliquer la situation à la personne. */
(function(){
 const mru=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:0})+' MRU';
 const day=d=>new Date(d).toLocaleDateString('fr-FR');
 const s=n=>n>1?'s':'';
 const yearOf=(m,d)=>Math.round(Number(m)*12*(1-Number(d||0)/100));
 function directTxt(a){return 'un abonnement client'+(a.subscription_price!=null?' ('+mru(a.subscription_price)+' par mois, ou '+mru(yearOf(a.subscription_price,a.annual_discount_percent))+' par an)':'')}
 function dueTxt(a){return a.price_monthly!=null?mru(a.price_monthly)+' par mois (ou '+mru(a.price_annual)+' par an)':'le montant de l’abonnement'}
 function payLink(a){const w=(window.RIM_CONFIG&&window.RIM_CONFIG.whatsapp)||'';if(!w)return '';
  const t='Bonjour RIM AgroOvin, je paie mon abonnement client'+(a&&a.amount_due!=null?' ('+mru(a.amount_due)+')':'')+'. Voici ma preuve de paiement.';
  return 'https://wa.me/'+w+'?text='+encodeURIComponent(t)}
 /* Explication affichée à quelqu'un qui n'a pas (ou plus) accès */
 function ruleText(a){if(!a)return '';const n=a.min_purchases,k=a.purchases||0;
  if(a.mode==='purchases')return `Pour accéder aux moutons réservés aux clients, il faut avoir terminé ${n} achat${s(n)}. Vous en avez ${k}${k<n?` : il vous en manque ${n-k}`:''}.`;
  if(a.mode==='subscription')return `Pour accéder aux moutons réservés aux clients, il faut ${directTxt(a)}.`;
  if(a.mode==='linked'){
   if(a.via_purchases&&!a.conditional_active)return `Votre période « client sous réserve » est terminée. Pour retrouver l’accès aux moutons réservés aux clients, choisissez votre formule dans « Mon abonnement » (${dueTxt(a)}), payez et envoyez votre capture : RIM AgroOvin la valide.`;
   const after=a.price_after_purchases!=null?` (abonnement à ${mru(a.price_after_purchases)} par mois, ou ${mru(yearOf(a.price_after_purchases,a.annual_discount_percent))} par an)`:'';
   return `Deux façons de devenir client : 1) vous abonner maintenant, avec ${directTxt(a)} ; 2) terminer ${n} achat${s(n)} (vous en avez ${k}) : vous devenez alors automatiquement client sous réserve pendant ${a.grace_days} jours${after}, le temps de régler l’abonnement.`}
  return `Pour accéder aux moutons réservés aux clients, il faut soit ${n} achat${s(n)} terminé${s(n)} (vous en avez ${k}), soit ${directTxt(a)}.`}
 /* Message affiché à un client « sous réserve » (accès accordé, abonnement à régler) */
 function banner(a){if(!a||!a.conditional_active||a.has_subscription)return '';
  return `Vous êtes client sous réserve jusqu’au ${day(a.conditional_until)}. Pour garder l’accès après cette date, choisissez votre formule dans « Mon abonnement » (${dueTxt(a)}), payez et envoyez votre capture : RIM AgroOvin la valide.`}
 /* Rappel avant la fin de l'abonnement (7 jours) */
 function renewal(a){if(!a||!a.has_subscription||!a.subscription_expires)return '';const d=Math.ceil((new Date(a.subscription_expires)-Date.now())/864e5);
  return d<=7?`Votre abonnement se termine le ${day(a.subscription_expires)} (dans ${Math.max(d,0)} jour${d>1?'s':''}). Renouvelez-le dans « Mon abonnement » : la durée s’ajoute à la fin de l’abonnement en cours.`:''}
 window.rimAccess={ruleText,banner,renewal,payLink,mru,day};
})();
