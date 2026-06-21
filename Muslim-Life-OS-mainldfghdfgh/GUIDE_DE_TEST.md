🧪 GUIDE DE TEST COMPLET - PAIEMENTS & ABONNEMENTS
=================================================

⚠️ IMPORTANT: Utiliser STRIPE TEST MODE (pas argent réel!)


🔑 ÉTAPE 1: ACTIVER LE MODE TEST STRIPE
========================================

1. Va sur https://dashboard.stripe.com
2. En haut à droite: "Test mode" (toggle ON)
3. Utilise ces cartes TESTS (pas d'argent prélevé):
   
   ✅ SUCCÈS: 4242 4242 4242 4242
   ❌ DÉCLINE: 4000 0000 0000 0002
   ⚠️ AUTHENTIFICATION: 4000 2500 0000 3155
   
4. Pour n'importe quel expiry futur + CVC aléatoire
   Exemple: 12/30, CVC: 123


🔧 PRÉPARATION LOCALE
====================

AVANT DE TESTER:

1. Remplacer les URLs Stripe (si pas déjà fait):
   data.js:
     starter_monthly: 'https://buy.stripe.com/[TON_VRAI_LIEN]'
     premium_monthly: 'https://buy.stripe.com/[TON_VRAI_LIEN]'
     ultimate_monthly: 'https://buy.stripe.com/[TON_VRAI_LIEN]'

2. Vérifier Cloud Functions:
   firebase deploy --only functions
   
3. Configurer Webhook (voir étape 2 plus bas)

4. Démarrer l'app localement:
   Ouvrir app.html dans le navigateur


📋 TESTS À FAIRE (PAR ORDRE)
=============================


TEST 1: PAIEMENT SIMPLE
───────────────────────

ÉTAPES:
1. Ouvrir app → Aller à "Abonnements"
2. Clique "Commencer avec Starter" (2.99€)
3. Page Stripe s'ouvre
4. Utilise: 4242 4242 4242 4242
5. Expiry: 12/30
6. CVC: 123
7. Clique "Pay"

VÉRIFICATIONS:
✅ Paiement réussi? (message Stripe "Payment successful")
✅ Firestore mis à jour?
   • Firebase Console → Firestore
   • users/{TON_UID}/subscription/main
   • Devrait avoir: plan: "starter", status: "active", expiry: xxx
✅ App dit "Starter activé"?
✅ Features Starter déverrouillées? (Coran, Adhkar, etc.)


TEST 2: VÉRIFIER L'ABONNEMENT PERSISTE
──────────────────────────────────────

ÉTAPES:
1. Après paiement test
2. Actualise la page (F5)
3. Deconnecte-toi (bouton compte)
4. Reconnecte-toi avec même email

VÉRIFICATIONS:
✅ Toujours "Starter" après refresh?
✅ Toujours accès après reconnexion?
✅ localStorage contient l'abonnement?
   DevTools → Application → Local Storage → mlo_subscription


TEST 3: TEMPS RÉEL (onSnapshot)
───────────────────────────────

ÉTAPES:
1. Ouvre l'app sur 2 NAVIGATEURS différents (ou PC + Téléphone)
2. Les deux: loggé avec MÊME compte
3. Sur navigateur #1: Achète "Premium"
4. Sur navigateur #2: Regarde sans actualiser

VÉRIFICATIONS:
✅ Navigateur #2 voit "Premium activé" en 1-3 secondes?
✅ Sans actualiser la page?
✅ L'UI se met à jour automatiquement?
→ Si OUI: onSnapshot fonctionne! ✓


TEST 4: EXPIRY (ABONNEMENT QUI EXPIRE)
──────────────────────────────────────

ÉTAPES:
1. Firebase Console → Firestore
2. users/{TON_UID}/subscription/main
3. Modifier "expiry" → mets la date d'aujourd'hui en millisecondes
   Exemple: Date.now() = maintenant
4. Actualise l'app

VÉRIFICATIONS:
✅ App dit "Pas d'abonnement"?
✅ Features Premium verrouillées?
✅ localStorage nettoyé automatiquement?
   DevTools → Application → Local Storage → mlo_subscription (supprimé?)
→ Si OUI: expiry fonctionne! ✓


TEST 5: MULTI-APPAREIL AVEC EXPIRY
──────────────────────────────────

ÉTAPES:
1. Achète un abonnement sur navigateur #1
2. Ouvre sur navigateur #2 (tu vois Premium)
3. Firebase Console: modifie expiry
4. Attends 2 secondes

VÉRIFICATIONS:
✅ Les deux navigateurs voient "Expiré" en même temps?
✅ Sans actualiser?
→ Si OUI: sync temps réel + expiry = parfait! ✓


TEST 6: CLOUD FUNCTIONS SÉCURITÉ
────────────────────────────────

ÉTAPES:
1. DevTools → Application → Local Storage
2. Modifie mlo_subscription:
   {
     "plan": "ultimate",
     "expiry": 9999999999999,
     "status": "active"
   }
3. Va sur une page Ultimate (ex: Savants)
4. Essaie d'accéder

VÉRIFICATIONS:
✅ Accès refusé "Fonctionnalité Premium"?
✅ Paywall s'affiche?
❌ Si ça marche (accès donné): Bug! Cloud Functions pas vérifiée
→ Si refusé: sécurité fonctionne! ✓


TEST 7: ESSAI GRATUIT 30J
────────────────────────

ÉTAPES:
1. Compte SANS abonnement
2. Clique "Essai gratuit 30 jours"
3. Paiement: 4242 4242 4242 4242
4. Devrait dire "Essai Ultimate activé!"

VÉRIFICATIONS:
✅ 30 jours d'accès Ultimate gratuit?
✅ Après 30 jours, accès disparaît?
   → Vérifier expiry dans Firestore
✅ Pas débité pendant 30 jours?


TEST 8: TRIAL UNE SEULE FOIS
───────────────────────────

ÉTAPES:
1. Utilise trial gratuit → "Essai activé"
2. Attends l'expiry (ou modifie expiry)
3. Va recliquer "Essai gratuit"

VÉRIFICATIONS:
✅ Message "Tu as déjà utilisé ton essai gratuit"?
❌ Si ça laisse recommencer: Bug!
→ Si refusé 2e fois: correct! ✓


🔍 VÉRIFICATIONS FIREBASE
=========================

FIRESTORE - STRUCTURE À VÉRIFIER:

users/
  {TON_UID}/
    subscription/
      main/
        plan: "starter" | "premium" | "ultimate"
        status: "active" | "cancelled" | "expired"
        expiry: 1686290400000 (timestamp millisecondes)
        activated: 1686200400000
        chargeId: "ch_xxx" (depuis Stripe)
        amount: 2.99
        currency: "eur"

Si la structure est là: ✅ Webhook fonctionne!


VÉRIFIER UN PAIEMENT:

1. Firebase Console → Firestore
2. Cherche: users/{TON_UID}/subscription/main
3. Si vide: ❌ Webhook n'a pas fonctionné
4. Si rempli: ✅ Webhook OK

Stripe Dashboard → Payments
- Cherche le paiement test
- Devrait montrer "Succeeded"


🐛 DÉPANNAGE - CONSOLE
=====================

DevTools (F12) → Console tab

TU DEVRAIS VOIR:

Au login:
  "✅ Abonnement chargé: starter"
  OU
  "ℹ️ Pas d'abonnement actif"

Au paiement:
  "💳 Paiement Stripe ouvert"

Après paiement:
  "✅ Plan starter activé pour UID: xxx"

Au listener Firestore:
  "📨 Webhook reçu: charge.succeeded"
  "✅ Plan premium activé pour UID: xxx"


SI TU VOIS DES ERREURS:
⚠️  "Webhook signature vérification échouée"
  → Vérifier webhook secret dans functions/index.js

⚠️  "Firestore permission denied"
  → Vérifier règles Firestore

⚠️  "Cloud Function not found"
  → firebase deploy --only functions


📊 LOGS CLOUD FUNCTIONS
=======================

Pour voir les logs en TEMPS RÉEL:

Terminal:
  firebase functions:log

Tu verras:
  • Chaque webhook reçu
  • Les paiements traités
  • Les erreurs

Exemple output:
  ✅ Abonnement premium activé pour UID: abc123
  📝 Subscription mise à jour: ch_1234567890
  ⏰ Abonnement annulé pour uid: def456


📱 TESTER SUR MOBILE
===================

PROBLÈME: payment links Stripe redirigent vers mobile app
SOLUTION: Utilise navigateur mobile dans Desktop DevTools

1. DevTools (F12) → Device Toggle (icône mobile)
2. Simule un iPhone/Android
3. Teste le flux paiement comme sur mobile

OU sur VRAI mobile:
1. Ouvre l'app sur ton téléphone
2. Va au shop
3. Clique "Acheter"
4. Paiement Stripe s'ouvre
5. Utilise 4242 4242 4242 4242
6. Reviens à l'app
7. Vérifie que le plan est actif


✅ CHECKLIST DE TEST COMPLET
=============================

PAIEMENT:
☐ Paiement simple réussit
☐ Firestore mis à jour
☐ App dit abonnement actif
☐ Features déverrouillées

PERSISTANCE:
☐ Abonnement persiste après refresh
☐ Abonnement persiste après reconnexion
☐ localStorage synchronisé avec Firestore

TEMPS RÉEL:
☐ 2 appareils = auto-sync sans refresh
☐ onSnapshot fonctionne
☐ Délai < 3 secondes

SÉCURITÉ:
☐ Hack localStorage ne donne pas accès
☐ Cloud Functions vérifie
☐ Impossible de tricher

MULTI-APPAREIL:
☐ PC + Téléphone = même abonnement
☐ Modification sur PC visible sur téléphone
☐ Expiry sync sur tous les appareils

ESSAI:
☐ Essai gratuit 30j fonctionne
☐ Ultra accès après 30j
☐ Trial une seule fois (pas 2x)

EXPIRY:
☐ Abonnement expiré = pas d'accès
☐ localStorage auto-nettoyé
☐ Préc exact avec timestamp


🎯 RÉSUMÉ TESTS PAR DURÉE
=========================

5 MIN (Test rapide):
  ✅ Paiement simple (Test 1)

15 MIN (Test complet):
  ✅ Test 1-4 (paiement, persistance, temps réel)

30 MIN (Test approfondi):
  ✅ Test 1-6 (+ sécurité, essai)

1H (Test exhaustif):
  ✅ Tous les tests + logs vérification


❓ SI QUELQUE CHOSE NE MARCHE PAS
================================

Paiement "Stripe non configuré" →
  ✓ Vérifier URLs dans data.js
  ✓ Utilise vrai Payment Link Stripe

Firestore vide après paiement →
  ✓ Webhook pas configuré
  ✓ Vérifier webhook dans Stripe Dashboard

Cloud Functions error →
  ✓ firebase deploy --only functions
  ✓ Vérifier clés secrètes dans functions/index.js

localStorage pas à jour →
  ✓ onSnapshot pas écouté
  ✓ Vérifier app.html ligne 1432

Abonnement vient pas en temps réel →
  ✓ Vérifier listener Firestore
  ✓ Vérifier console pour erreurs


📞 BESOIN D'AIDE?
================

1. Vérifier console (F12)
2. Vérifier logs Cloud Functions
3. Vérifier Firestore Console
4. Vérifier Stripe Dashboard
5. Vérifier webhook reçu


TU ES PRÊT À TESTER! 🚀
