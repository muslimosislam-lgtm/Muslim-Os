⚡ TEST RAPIDE EN 5 MINUTES
==========================

Si tu veux juste vérifier que ça marche vite fait 👇


🟢 PRÉPARATION (2 min)
──────────────────────

1. Va sur Stripe Dashboard: https://dashboard.stripe.com
2. En haut: Active "Test Mode" (toggle bleu)
3. Ouvre DevTools (F12) dans ton app
4. Console tab


🔴 TEST PAIEMENT (3 min)
────────────────────────

1. Clique "Abonnements" dans l'app
2. Clique "Acheter Starter"
3. Stripe s'ouvre → Entre:
   Carte: 4242 4242 4242 4242
   Expiry: 12/30
   CVC: 123
4. Clique "Pay"

RÉSULTAT:
✅ Si tu vois "Paiement réussi" → Ça marche! 🎉


🔵 VÉRIFIER FIRESTORE (Optionnel, 1 min)
────────────────────────────────────────

1. Firebase Console: https://console.firebase.google.com
2. Firestore Database
3. Cherche: users → [ton UID] → subscription → main
4. Devrait avoir: plan: "starter", status: "active"

✅ Si c'est là → Tout fonctionne! 🎉


⚠️ ERREURS COURANTES
====================

"Stripe non configuré"
→ Tu dois mettre les vrais Payment Links Stripe
→ Va lire: STRIPE_SETUP_GUIDE.md

"Rien ne se passe après paiement"
→ Vérifier console (F12) pour erreurs
→ Vérifier Firebase Cloud Functions déployées

"Firestore vide"
→ Webhook pas activé
→ Voir: STRIPE_SETUP_GUIDE.md étape 3


✨ C'EST BON!

Si le test rapide marche = tout fonctionne.

Pour tests plus complets: voir GUIDE_DE_TEST.md
