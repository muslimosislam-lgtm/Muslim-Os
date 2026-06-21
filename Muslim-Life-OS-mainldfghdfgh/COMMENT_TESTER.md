🧪 COMMENT TESTER? - RÉSUMÉ SIMPLE
==================================

Tu as 3 façons de tester:


OPTION 1: ⚡ RAPIDE (5 MIN)
────────────────────────────

Lire: TEST_RAPIDE_5MIN.md

1. Active Test Mode Stripe
2. Achète un abonnement avec: 4242 4242 4242 4242
3. Vérifie que Firestore est mis à jour
4. DONE! ✅


OPTION 2: 📋 COMPLET (30 MIN)
──────────────────────────────

Lire: GUIDE_DE_TEST.md

8 tests détaillés:
- Paiement simple
- Persistance
- Temps réel (multi-appareil)
- Sécurité (hack localStorage)
- Essai gratuit
- Expiry
- Trial une seule fois
- Cloud Functions

À faire dans l'ordre, chaque test = 3-5 min


OPTION 3: 🔬 DEBUGGING (EN TEMPS RÉEL)
───────────────────────────────────────

Lire: CONSOLE_DEBUG_COMMANDS.md

Commandes pour la console DevTools (F12):

// Voir l'abonnement actuel
console.log('Plan:', getUserPlan());

// Voir si premium
console.log('Premium?:', isPremium());

// Tester le hack localStorage
var fake = {plan: 'ultimate', expiry: 9999999999999};
localStorage.setItem('subscription', JSON.stringify(fake));
console.log('Accès?:', hasAccess('scholars'));


🎯 CARTOGRAPHIE COMPLÈTE
═════════════════════════

┌─────────────────────────────┐
│  JE VEUX TESTER VITE        │
└──────────────┬──────────────┘
               │
          LIRE CECI:
               ↓
      TEST_RAPIDE_5MIN.md
      (5 minutes)
               ↓
        ✅ Ça marche?
        ✅ DONE!


┌─────────────────────────────┐
│  JE VEUX TESTER COMPLÈTEMENT│
└──────────────┬──────────────┘
               │
          LIRE CECI:
               ↓
       GUIDE_DE_TEST.md
       (30 minutes)
               │
      8 tests numérotés
      Suivis dans l'ordre
               │
        ✅ Tous passés?
        ✅ PRODUCTION READY!


┌─────────────────────────────┐
│  QUELQUE CHOSE NE MARCHE?   │
└──────────────┬──────────────┘
               │
          UTILISE CECI:
               ↓
    CONSOLE_DEBUG_COMMANDS.md
    Copie/colle les commandes
               │
    Regarde les résultats
    Trouve le problème
               │
        ✅ Trouvé et fixé!


🌟 CARTES DE TEST STRIPE
═════════════════════════

Pour les tests, utilise CES cartes (pas d'argent vrai):

✅ 4242 4242 4242 4242 — SUCCÈS (test "bon" paiement)
❌ 4000 0000 0000 0002 — DÉCLINE (test "mauvais" paiement)
⚠️  4000 2500 0000 3155 — AUTHENTIFICATION (test 3D Secure)

Expiry: n'importe quelle date FUTURE (ex: 12/30)
CVC: n'importe quel 3 chiffres (ex: 123)

Important: En TEST MODE SEULEMENT! (Stripe Dashboard)


📱 TESTER SUR MOBILE AUSSI
==========================

Sur Android/iPhone:
1. Ouvre l'app sur ton téléphone
2. Va au shop
3. Achète test
4. Paiement Stripe s'ouvre
5. Entre 4242...
6. Reviens à l'app
7. Vérifie que ça marche


📊 VÉRIFIER LA CONFIGURATION
═════════════════════════════

Avant de tester, assure-toi que:

☐ Payment Links Stripe créés et en TEST MODE
☐ URLs mises à jour dans data.js
☐ Cloud Functions déployées: firebase deploy --only functions
☐ Webhook Stripe configuré (STRIPE_SETUP_GUIDE.md)
☐ Firebase Firestore accessible
☐ localStorage activé


❓ QUESTIONS COURANTES
═════════════════════

Q: Ça va vraiment prélever de l'argent?
A: NON! Mode TEST = fake money. Zéro prélèvement réel.

Q: Où je vois les paiements test?
A: Stripe Dashboard → Payments (Test mode)

Q: Comment je vois les logs Cloud Functions?
A: Terminal: firebase functions:log

Q: Et si le paiement fonctionne pas?
A: Vérifier GUIDE_DE_TEST.md → Dépannage

Q: Comment je teste la synchro temps réel?
A: 2 navigateurs, même compte → voir test 3


✨ RÉSUMÉ
═════════

Pour tester rapidement: TEST_RAPIDE_5MIN.md
Pour tester complètement: GUIDE_DE_TEST.md
Pour déboguer: CONSOLE_DEBUG_COMMANDS.md

Commence par le test rapide (5 min).
Si ça marche → tu peux lancer en production!
