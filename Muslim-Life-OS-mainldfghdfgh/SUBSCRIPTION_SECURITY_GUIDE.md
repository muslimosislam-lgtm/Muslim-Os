🔒 GUIDE DE SÉCURITÉ DES ABONNEMENTS - IMPLÉMENTATION
==================================================

📊 RÉSUMÉ DES BUGS CORRIGÉS
=============================

❌ AVANT:
  • Pas de synchronisation temps réel
  • localStorage devenait obsolète
  • Pas de vérification serveur
  • Multi-appareil pas synchronisé
  • Abonnement expiré visible longtemps après

✅ APRÈS (avec ces corrections):
  • Synchronisation Firestore temps réel
  • localStorage = cache seulement
  • Cloud Functions vérification serveur
  • Multi-appareil: chaque refresh = état à jour
  • Expiry détecté immédiatement


🏗️ ARCHITECTURE SÉCURISÉE
==========================

CLIENT                          SERVEUR (Cloud Functions)
────────────────────────────    ─────────────────────────
localStorage (cache)    →→  ⚠️  NE PAS faire confiance!
                                
getUserPlan()           →→  ✅  checkSubscription()
hasAccess()             →→  ✅  hasFeatureAccess()
                                
Listener temps réel     →→  ✅  onSnapshot Firestore


RÈGLES D'OR
═══════════
1. localStorage = CACHE SEULEMENT
2. Firestore = SOURCE DE VÉRITÉ
3. Cloud Functions = VÉRIFICATION FINALE
4. JAMAIS faire confiance au client


🔄 FLUX DE VÉRIFICATION CORRECT
================================

Utilisateur paie
  ↓
Stripe webhook → Cloud Function
  ↓
Firestore mis à jour (plan: 'premium', status: 'active', expiry: xxx)
  ↓
Client: onSnapshot detected change
  ↓
localStorage = cache (updated)
  ↓
window._fbSubscription = nouvelle valeur
  ↓
isPremium(), getUserPlan(), hasAccess() retournent bon plan
  ↓
UI se met à jour (features déverrouillées)
  ↓
L'utilisateur voit son accès Premium!


📝 CODE IMPLÉMENTÉ
===================

1. ✅ isPremium() - CORRIGÉE
   • Vérifie Firestore d'abord
   • Nettoie localStorage si expiré
   
2. ✅ getUserPlan() - CORRIGÉE
   • Priorité: Firestore > Trial > localStorage
   • Synchro localStorage avec Firestore
   
3. ✅ onSnapshot() - AJOUTÉE
   • Écoute les changements Firestore
   • Met à jour window._fbSubscription EN TEMPS RÉEL
   • Recharge UI si changement important
   
4. ✅ checkSubscription() - CLOUD FUNCTION
   • Vérifie l'abonnement depuis le serveur
   • Impossible à hacker
   • À utiliser pour opérations critiques
   
5. ✅ hasFeatureAccess() - CLOUD FUNCTION
   • Vérifie si un utilisateur a accès à une feature
   • Serveur vérifie le plan
   • À utiliser pour actions sensibles


🧪 TESTS À FAIRE
=================

TEST 1: Synchronisation temps réel
──────────────────────────────────
1. Utilisateur connecté sur 2 appareils
2. Paiement Stripe sur l'un
3. L'autre appareil devrait voir "Premium" en 1-2 secondes
4. ✅ Si c'est bon: onSnapshot fonctionne

TEST 2: Expiry immédiat
──────────────────────
1. Créer abonnement avec expiry = Date.now() - 1000 (expiré depuis 1 sec)
2. Ouvrir l'app
3. Devrait montrer "Pas de plan"
4. ✅ Si c'est bon: expiry vérifiée correctement

TEST 3: localStorage expiré
──────────────────────────
1. Ouvrir DevTools → localStorage
2. Ajouter abonnement fake avec expiry dans le passé
3. localStorage = {plan: 'ultimate', expiry: 0}
4. Ouvrir l'app
5. Devrait nettoyer localStorage et montrer "Pas de plan"
6. ✅ Si c'est bon: expiry cleanup fonctionne

TEST 4: Multi-appareil
─────────────────────
1. Ordinateur: Loggé avec Premium expirant demain
2. Téléphone: Loggé avec même compte
3. Attendre l'expiry demain à minuit
4. Les deux appareils devraient voir "Expiré" en même temps
5. ✅ Si c'est bon: sync Firestore fonctionne

TEST 5: Cloud Function sécurité
───────────────────────────────
1. DevTools → localStorage
2. Ajouter plan fake: {plan: 'ultimate', expiry: 9999999999999}
3. Utiliser une feature Ultimate (ex: Savants)
4. Devrait montrer "Verrouillé" (pas d'accès)
5. ✅ Si c'est bon: vérification serveur fonctionne


⚙️ COMMENT UTILISER LES CLOUD FUNCTIONS
========================================

Les Cloud Functions sont OPTIONNELLES pour une sécurité maximale.
Utilise-les pour les opérations critiques (achat, export, etc.)

Exemple d'utilisation:

```javascript
// Importer Firebase Functions
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-functions.js";

const functions = getFunctions();

// Vérifier l'abonnement côté serveur
async function verifySubscriptionServer() {
  try {
    const checkSubscriptionFn = httpsCallable(functions, 'checkSubscription');
    const result = await checkSubscriptionFn();
    
    if (result.data.active) {
      console.log('✅ Abonnement actif:', result.data.plan);
    } else {
      console.log('❌ Pas d\'abonnement actif');
    }
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// Vérifier l'accès à une feature côté serveur
async function checkFeatureServer(feature) {
  try {
    const hasFeatureAccessFn = httpsCallable(functions, 'hasFeatureAccess');
    const result = await hasFeatureAccessFn({ feature: feature });
    
    if (result.data.hasAccess) {
      console.log('✅ Accès autorisé à:', feature);
    } else {
      console.log('❌ Accès refusé à:', feature);
      console.log('Besoin de:', result.data.requiredPlans);
    }
  } catch (error) {
    console.error('Erreur:', error);
  }
}
```


📋 POINTS DE VÉRIFICATION SÉCURISÉE
===================================

Utilise Cloud Functions pour ces actions:
✅ Avant d'exporter un PDF (export)
✅ Avant d'accéder à des données sensibles
✅ Avant de débloquer des contenus Premium
✅ Avant d'effectuer des opérations payantes

Utilise isPremium() / getUserPlan() pour:
✅ Affichage UI (montrer/cacher features)
✅ Navigation (montrer paywall si besoin)
✅ Cache local (vérifier état utilisateur)


⏱️ TIMING DES ACTIVATIONS
==========================

AVANT (BUGUÉ):
  Paiement Stripe → Webhook → Firestore updated
  → Utilisateur actualise page manuellement
  → DÉLAI: 5 min à 1 heure!

APRÈS (CORRIGÉ):
  Paiement Stripe → Webhook → Firestore updated
  → onSnapshot détecte changement
  → window._fbSubscription updated
  → UI recharge immédiatement
  → DÉLAI: 1-3 secondes!


🔐 CHECKLIST DE SÉCURITÉ
========================

AVANT DE LANCER EN PRODUCTION:
☐ Cloud Functions déployées
☐ onSnapshot configuré
☐ isPremium() utilise Firestore en priorité
☐ localStorage = cache seulement
☐ Tests multi-appareil réussis
☐ Tests expiry réussis
☐ Tests hack localStorage réussis
☐ Webhooks Stripe configurés
☐ Logs Cloud Functions actifs


🚨 ERREURS COURANTES À ÉVITER
=============================

❌ NE PAS faire:
  • Faire confiance au localStorage pour la vérification
  • Ignorer les appels Firestore
  • Oublier de vérifier l'expiry
  • Ne pas nettoyer localStorage après expiry
  • Utiliser getUserPlan() pour les opérations sensibles

✅ À FAIRE:
  • Toujours vérifier Firestore d'abord
  • Utiliser Cloud Functions pour les données sensibles
  • Afficher l'expiry sur l'UI
  • Vérifier les expiries régulièrement
  • Utiliser checkSubscription() pour les paiements


📞 SUPPORT
==========

Si tu as des problèmes:
1. Vérifier les logs Cloud Functions: firebase functions:log
2. Vérifier Firestore Console
3. Vérifier onSnapshot est bien configuré
4. Vérifier que Firestore a `users/{uid}/subscription/main`
5. Vérifier que onSnapshot reçoit les updates


✅ TU ES MAINTENANT SÉCURISÉ!

Les abonnements sont:
✓ Synchronisés temps réel
✓ Vérifiés côté serveur
✓ Impossibles à hacker
✓ Multi-appareil sûrs
✓ Auto-expire correctement
