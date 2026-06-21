🔐 GUIDE COMPLET : Configurer les paiements Stripe
=================================================

📌 ÉTAPE 1 : Créer les Payment Links dans Stripe
================================================
1. Va sur https://dashboard.stripe.com
2. Clique sur "Payment Links" (section "Products")
3. Crée 4 liens de paiement :

   ✅ STARTER (2.99€/mois)
   - Name: "Muslim Os Starter"
   - Price: 2.99 EUR
   - Billing interval: Monthly
   - Metadata: plan=starter
   - Active: ✓

   ✅ PREMIUM (5.99€/mois)  
   - Name: "Muslim Os Premium"
   - Price: 5.99 EUR
   - Billing interval: Monthly
   - Metadata: plan=premium
   - Active: ✓

   ✅ ULTIMATE (9.99€/mois)
   - Name: "Muslim Os Ultimate"
   - Price: 9.99 EUR
   - Billing interval: Monthly
   - Metadata: plan=ultimate
   - Active: ✓

   ✅ ULTIMATE TRIAL (0€ pour 30 jours, puis 9.99€)
   - Name: "Muslim Os Ultimate Trial"
   - Price: 9.99 EUR (trial de 30j offert)
   - Billing interval: Monthly
   - Metadata: plan=ultimate, trial=true
   - Active: ✓

4. Copie les URLs et remplace les placeholders dans data.js et core.js


📌 ÉTAPE 2 : Obtenir ta clé Stripe secrète
===========================================
1. Va sur https://dashboard.stripe.com/apikeys
2. Copie la clé "Secret key" (commence par sk_live_)
3. Remplace "sk_live_YOUR_STRIPE_SECRET_KEY" dans processStripeWebhook.js


📌 ÉTAPE 3 : Configurer le Webhook Stripe
==========================================
1. Va sur https://dashboard.stripe.com/webhooks
2. Clique sur "+ Add endpoint"
3. Endpoint URL: https://YOUR_PROJECT_ID.cloudfunctions.net/processStripeWebhook
   (Remplace YOUR_PROJECT_ID par ton ID Firebase)
4. Événements à sélectionner:
   ✓ charge.succeeded
   ✓ customer.subscription.created
   ✓ customer.subscription.updated
   ✓ customer.subscription.deleted
5. Clique "Add endpoint"
6. Clique sur le webhook créé
7. Copie la "Signing secret" (commence par whsec_)
8. Remplace "whsec_YOUR_WEBHOOK_SECRET" dans processStripeWebhook.js


📌 ÉTAPE 4 : Déployer la Cloud Function
=======================================
1. Installe Firebase CLI: npm install -g firebase-tools
2. Configure ton projet: firebase init functions
3. Replace the contents of functions/index.js with processStripeWebhook.js
4. Deploy: firebase deploy --only functions


📌 ÉTAPE 5 : Améliorer la vérification des abonnements (IMPORTANT !)
===================================================================

Actuellement getUserPlan() fait confiance à localStorage (hackable).
Solution sécurisée : faire une vérification côté serveur.

Ajoute ceci à app.html dans la section Firebase :

  // Vérifier l'abonnement depuis Firestore
  if (uid) {
    const subSnapshot = await getDoc(doc(db, 'users', uid, 'subscription', 'main'));
    if (subSnapshot.exists()) {
      const sub = subSnapshot.data();
      if (sub.status === 'active' && sub.expiry > Date.now()) {
        window._fbSubscription = sub;
        localStorage.setItem('subscription', JSON.stringify(sub));
      } else {
        localStorage.removeItem('subscription');
        window._fbSubscription = null;
      }
    }
  }

📌 ÉTAPE 6 : Tester les paiements
================================
1. Utilise des cartes Stripe de test:
   4242 4242 4242 4242 (succès)
   4000 0000 0000 0002 (décline)
2. Expire: n'importe quel date future
3. CVC: n'importe quel 3 chiffres

🔒 SÉCURITÉ
===========
✅ Ne jamais stocker les clés Stripe en localStorage
✅ Toujours vérifier les abonnements depuis Firestore
✅ Vérifier la signature du webhook (déjà fait)
✅ Utiliser sk_live_ en production, sk_test_ en dev
