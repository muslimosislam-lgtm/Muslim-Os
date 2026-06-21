/**
 * Firebase Cloud Functions - Intégration Stripe
 */

const functions = require("firebase-functions");
const admin = require("firebase-admin");
const stripe = require("stripe")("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");

admin.initializeApp();
const db = admin.firestore();

// ================================
// CRÉER SESSION CHECKOUT
// ================================
exports.createCheckoutSession = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "Connectez-vous");
  }

  const { uid, email, successUrl, cancelUrl } = data;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{
        price: "price_1TSDUgLcsa9yHU9GRJBKXr4c",
        quantity: 1,
      }],
      subscription_data: {
        trial_period_days: 7, // ← Période d'essai de 7 jours
      },
      customer_email: email,
      client_reference_id: uid,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        uid: uid,
        plan: 'premium'
      }
    });

    // Enregistrer la session en attente
    await db.collection('pending_payments').add({
      uid: uid,
      ref: session.client_reference_id,
      sessionId: session.id,
      plan: 'premium',
      status: 'pending',
      timestamp: Date.now()
    });

    return { sessionId: session.id };
  } catch (error) {
    console.error('❌ Erreur création session:', error);
    throw new functions.https.HttpsError('internal', error.message);
  }
});