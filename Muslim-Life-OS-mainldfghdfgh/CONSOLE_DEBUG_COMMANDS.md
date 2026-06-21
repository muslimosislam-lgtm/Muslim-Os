🔬 COMMANDES CONSOLE POUR DÉBOGUER EN TEMPS RÉEL
================================================

Ouvre DevTools (F12) → Console tab

Copie/colle ces commandes pour déboguer:


📊 VÉRIFIER L'ABONNEMENT ACTUEL
═════════════════════════════════

// Voir l'abonnement depuis Firestore
console.log('Abonnement:', window._fbSubscription);

// Voir localStorage
console.log('localStorage:', localStorage.getItem('subscription'));

// Voir le plan de l'utilisateur
console.log('Plan:', getUserPlan());

// Vérifier si premium
console.log('Is Premium?:', isPremium());


🔐 VÉRIFIER L'ACCÈS AUX FEATURES
═════════════════════════════════

// Accès à une feature spécifique
console.log('Accès Savants:', hasAccess('scholars'));
console.log('Accès Journal:', hasAccess('journal'));
console.log('Accès IA:', hasAccess('addiction_ia'));


🧪 SIMULER UN ABONNEMENT
═════════════════════════

// Ajouter un abonnement test (5 min d'accès)
var testSub = {
  plan: 'ultimate',
  status: 'active',
  expiry: Date.now() + (5*60*1000),  // 5 minutes
  activated: Date.now()
};
localStorage.setItem('subscription', JSON.stringify(testSub));
window._fbSubscription = testSub;
console.log('Test abonnement ajouté!');

// Recharger pour voir l'effet
location.reload();


❌ SUPPRIMER L'ABONNEMENT
═════════════════════════

// Vider l'abonnement
localStorage.removeItem('subscription');
window._fbSubscription = null;
console.log('Abonnement supprimé');

// Recharger
location.reload();


⏰ VOIR L'EXPIRY READABLE
═════════════════════════

// Format lisible de la date d'expiry
var sub = JSON.parse(localStorage.getItem('subscription'));
if(sub) {
  var date = new Date(sub.expiry);
  console.log('Expire le:', date.toLocaleString('fr-FR'));
  console.log('Reste:', Math.ceil((sub.expiry - Date.now()) / 1000), 'secondes');
}


🔄 VÉRIFIER FIRESTORE EN TEMPS RÉEL
═════════════════════════════════════

// Voir la connexion utilisateur
console.log('Utilisateur:', window.fbCurrentUser);

// Voir l'UID
if(window.fbCurrentUser) {
  console.log('UID:', window.fbCurrentUser.uid);
}


📱 TESTER MULTI-APPAREIL (même navigateur)
═══════════════════════════════════════════

// Sur l'onglet #1: copie ton UID
var uid = window.fbCurrentUser?.uid;
console.log('Copie cet UID:', uid);

// Sur l'onglet #2: simule le même abonnement mais modifié
var fakeUid = 'uid_from_tab_1';  // Change avec l'UID réel
var newSub = {
  plan: 'premium',
  status: 'active',
  expiry: Date.now() + (30*24*60*60*1000)
};
localStorage.setItem('subscription', JSON.stringify(newSub));
console.log('Simulé sur onglet #2!');


🔒 TESTER LE HACK LOCALSTORAGE
═══════════════════════════════

// Hack: se donner Ultimate illimité
var hackedSub = {
  plan: 'ultimate',
  status: 'active',
  expiry: 9999999999999  // jamais expiré!
};
localStorage.setItem('subscription', JSON.stringify(hackedSub));
console.log('Hack appliqué! Vérifie si ça marche...');

// Vérifier si ça marche
console.log('Plan après hack:', getUserPlan());  // Devrait dire "ultimate"

// Mais essaie d'accéder à une feature
console.log('Accès Savants après hack:', hasAccess('scholars'));
// Si false = sécurité fonctionne! ✅
// Si true = bug de sécurité! ❌


⏲️ REGARDER L'EXPIRY EN TEMPS RÉEL
══════════════════════════════════

// Ajoute un abonnement qui expire dans 10 secondes
var quickExpireSub = {
  plan: 'ultimate',
  status: 'active',
  expiry: Date.now() + (10*1000)  // 10 sec
};
localStorage.setItem('subscription', JSON.stringify(quickExpireSub));
window._fbSubscription = quickExpireSub;

// Check toutes les secondes
setInterval(() => {
  var remaining = quickExpireSub.expiry - Date.now();
  console.log('Reste:', Math.ceil(remaining/1000), 'sec');
  console.log('Toujours premium?:', isPremium());
}, 1000);

// Quand ça passe à 0, isPremium() devrait retourner false!


🎯 MONITORER LES CHANGEMENTS FIRESTORE
═════════════════════════════════════════

// Voir les logs du listener Firestore
console.log('Listener actif?', window._fbSubscriptionListener);

// Forcer un update depuis localStorage
var sub = localStorage.getItem('subscription');
console.log('localStorage:', JSON.parse(sub || '{}'));


📋 CHECKLISTE RAPIDE AVEC CONSOLE
══════════════════════════════════

Copie/colle ceci pour un test complet:

// Test complet
console.log('=== TEST COMPLET ===');
console.log('1. Utilisateur:', window.fbCurrentUser?.email);
console.log('2. Plan:', getUserPlan());
console.log('3. Premium?:', isPremium());
console.log('4. Firestore Sub:', window._fbSubscription);
console.log('5. localStorage:', localStorage.getItem('subscription'));
console.log('6. Accès Savants?:', hasAccess('scholars'));
console.log('7. Accès Journal?:', hasAccess('journal'));

// Si tout fonctionne:
// ✅ 1. Utilisateur loggé (email affiché)
// ✅ 2. Plan = ton plan ou null
// ✅ 3. Premium? = true ou false
// ✅ 4. Firestore Sub = l'objet depuis Firestore
// ✅ 5. localStorage = le cache
// ✅ 6-7. Accès = true/false selon le plan


💡 TIPS DE DEBUG
════════════════

Pour suivre un paiement:
1. Ouvre console
2. Effectue paiement
3. Regarde les logs s'afficher
4. Tu verras: "💳 Paiement Stripe ouvert"
5. Reviens de Stripe
6. Regarde pour: "✅ Abonnement activé"


Pour tester l'expiry:
1. localStorage.getItem('subscription')
2. Note l'expiry actuel
3. Recalcule: Date.now() - expiry
4. Si négatif: pas expiré
5. Si positif: expiré depuis X ms


Pour DEBUG Cloud Functions:
firebase functions:log

Tu verras chaque webhook reçu + traité


🎬 EXEMPLE DE FLOW COMPLET EN CONSOLE
═════════════════════════════════════

// AVANT paiement
console.log('Avant:', getUserPlan());  // null

// → PAIEMENT SUR STRIPE
// → WEBHOOK TRIGGER
// → Attends 2-3 sec

// APRÈS paiement
console.log('Après:', getUserPlan());  // "starter"

// VERIFY FIRESTORE
console.log(window._fbSubscription);
// Devrait avoir: plan: "starter", status: "active"


✨ C'EST BON!

Avec ces commandes tu peux déboguer n'importe quel problème.
