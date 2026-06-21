/**
 * Cloud Function Firebase — Process Stripe Webhooks
 * Déploiement : firebase deploy --only functions:processStripeWebhook
 * 
 * 1. Dans Stripe Dashboard → Settings → Webhooks
 * 2. Ajoute une URL : https://your-firebase-project.cloudfunctions.net/processStripeWebhook
 * 3. Sélectionne les événements : charge.succeeded, customer.subscription.updated, customer.subscription.deleted
 * 4. Copie la clé de signature (Signing secret)
 */

const functions = require("firebase-functions");
const admin = require("firebase-admin");
const stripe = require("stripe")("sk_live_YOUR_STRIPE_SECRET_KEY"); // ← Remplace par ta clé Stripe

admin.initializeApp();
const db = admin.firestore();

const STRIPE_WEBHOOK_SECRET = "whsec_YOUR_WEBHOOK_SECRET"; // ← Remplace

exports.processStripeWebhook = functions.https.onRequest(async (req, res) => {
  // Vérifier la signature Stripe
  const sig = req.headers["stripe-signature"];
  
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("⚠️ Webhook signature vérification échouée :", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case "charge.succeeded": {
        const charge = event.data.object;
        const clientRefId = charge.metadata?.client_reference_id;
        const customerId = charge.customer;
        
        if (!clientRefId) {
          console.log("⚠️ Pas de client_reference_id trouvé");
          break;
        }

        // Extraire le plan du client_reference_id (format: "muslimos_TIMESTAMP_PLAN")
        const parts = clientRefId.split("_");
        const plan = parts[parts.length - 1]; // "starter", "premium", "ultimate"
        
        // Chercher l'utilisateur via le client_reference_id
        const pendingSnapshot = await db.collection("pending_payments")
          .where("ref", "==", clientRefId)
          .limit(1)
          .get();
        
        if (!pendingSnapshot.empty) {
          const paymentDoc = pendingSnapshot.docs[0];
          const uid = paymentDoc.data().uid;
          
          // Calculer expiry (30 jours)
          const expiryMs = Date.now() + (30 * 24 * 60 * 60 * 1000);
          
          // Sauvegarder l'abonnement dans Firestore
          await db.doc(`users/${uid}/subscription/main`).set({
            plan: plan,
            status: "active",
            expiry: expiryMs,
            activated: Date.now(),
            chargeId: charge.id,
            amount: charge.amount / 100, // Convertir cents
            currency: charge.currency,
            source: "stripe_webhook"
          }, { merge: true });
          
          // Supprimer du pending
          await paymentDoc.ref.delete();
          
          console.log(`✅ Abonnement ${plan} activé pour UID: ${uid}`);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const customerId = subscription.customer;
        const clientRefId = subscription.metadata?.client_reference_id;
        
        if (clientRefId) {
          const pendingSnapshot = await db.collection("pending_payments")
            .where("ref", "==", clientRefId)
            .limit(1)
            .get();
          
          if (!pendingSnapshot.empty) {
            const uid = pendingSnapshot.docs[0].data().uid;
            
            // Marquer comme annulé
            await db.doc(`users/${uid}/subscription/main`).set({
              status: "cancelled",
              cancelledAt: Date.now()
            }, { merge: true });
            
            console.log(`❌ Abonnement annulé pour UID: ${uid}`);
          }
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;
        // Optionnel : gérer les changements de plan, renouvellements, etc.
        console.log("📝 Subscription mise à jour :", subscription.id);
        break;
      }

      default:
        console.log(`Événement ignoré : ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error("❌ Erreur processing webhook :", error);
    res.status(500).json({ error: error.message });
  }
});
