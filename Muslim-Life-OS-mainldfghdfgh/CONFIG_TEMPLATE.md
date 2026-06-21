# ⚙️ CONFIG STRIPE & FIREBASE - À REMPLIR

## 🔑 Clés Stripe

```javascript
// À mettre dans: data.js - _processPayment()
var STRIPE = {
  starter_monthly: 'https://buy.stripe.com/YOUR_STARTER_LINK_HERE',
  premium_monthly: 'https://buy.stripe.com/YOUR_PREMIUM_LINK_HERE',
  ultimate_monthly: 'https://buy.stripe.com/YOUR_ULTIMATE_LINK_HERE'
};

// À mettre dans: core.js - startTrial()
var TRIAL_URL = 'https://buy.stripe.com/YOUR_TRIAL_LINK_HERE';
```

## 🔐 Cloud Function Secrets

```javascript
// À mettre dans: functions/index.js

// 1. Clé API Stripe
stripe = require("stripe")("sk_live_PUT_YOUR_STRIPE_SECRET_KEY_HERE");

// 2. Webhook Secret
const STRIPE_WEBHOOK_SECRET = "whsec_PUT_YOUR_WEBHOOK_SECRET_HERE";
```

## 🔗 URLs Cloud Function

Une fois déployée, ta Cloud Function sera accessible à:
```
https://YOUR_PROJECT_ID.cloudfunctions.net/processStripeWebhook
```

Remplace `YOUR_PROJECT_ID` par ton ID Firebase Project.

Pour trouver ton ID:
- Firebase Console → Project Settings → Project ID

Exemple:
```
https://muslim-24781.cloudfunctions.net/processStripeWebhook
```

## 📋 Checklist Configuration

- [ ] Clés Stripe copiées dans data.js et core.js
- [ ] Clé API Stripe mise dans functions/index.js
- [ ] Webhook Secret mise dans functions/index.js
- [ ] Cloud Functions déployées: `firebase deploy --only functions`
- [ ] Webhook Stripe configuré avec la bonne URL
- [ ] Stripe en mode LIVE (pas TEST)
- [ ] Test paiement réussi
- [ ] Abonnement visible dans Firestore

---

📚 Guides:
- [STRIPE_SETUP_GUIDE.md](./STRIPE_SETUP_GUIDE.md) - Configuration complète Stripe
- [README_PAIEMENTS.md](./README_PAIEMENTS.md) - Pour les utilisateurs non-techniques
- [FIREBASE_SECURE_INTEGRATION.js](./FIREBASE_SECURE_INTEGRATION.js) - Code sécurisé
- [AUDIT_COMPLET.md](./AUDIT_COMPLET.md) - Tous les détails techniques
