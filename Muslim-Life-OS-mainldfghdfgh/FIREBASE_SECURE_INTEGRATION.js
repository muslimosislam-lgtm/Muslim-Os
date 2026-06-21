/**
 * ======================================
 * INTÉGRATION FIREBASE + STRIPE (Sécurisée)
 * ======================================
 * 
 * REMPLACE le code getUserPlan() et isPremium() 
 * par cette version sécurisée qui fait appel
 * à Firestore et non juste localStorage
 */

// ========================
// CHARGER L'ABONNEMENT DEPUIS FIRESTORE
// ========================
async function loadSubscriptionFromFirestore(uid) {
  try {
    const subRef = doc(db, 'users', uid, 'subscription', 'main');
    const subSnap = await getDoc(subRef);
    
    if (subSnap.exists()) {
      const subData = subSnap.data();
      
      // Vérifier que c'est actif ET pas expiré
      if (subData.status === 'active' && subData.expiry > Date.now()) {
        window._fbSubscription = subData;
        localStorage.setItem('subscription', JSON.stringify(subData));
        return subData;
      } else {
        // Abonnement expiré ou annulé
        localStorage.removeItem('subscription');
        window._fbSubscription = null;
        return null;
      }
    }
  } catch (error) {
    console.error("❌ Erreur loading subscription:", error);
  }
  return null;
}

// ========================
// AMÉLIORATION : isPremium() Sécurisée
// ========================
function isPremium() {
  // 1. Vérifier Firestore en premier (source de vérité)
  if (window._fbSubscription && window._fbSubscription.status === 'active' && window._fbSubscription.expiry > Date.now()) {
    return true;
  }
  
  // 2. Vérifier localStorage (cache local)
  const sub = LS('subscription', null);
  if (!sub) {
    // 3. Vérifier trial
    if (LS('mlo_trial_active', false) && Date.now() < LS('mlo_trial_expiry', 0)) {
      return true;
    }
    return false;
  }
  
  // Vérifier expiry
  if (sub.expiry && Date.now() > sub.expiry) {
    localStorage.removeItem('subscription');
    return false;
  }
  
  return true;
}

// ========================
// AMÉLIORATION : getUserPlan() Sécurisée
// ========================
function getUserPlan() {
  // 1. Vérifier Firestore (mis à jour par le webhook)
  if (window._fbSubscription && window._fbSubscription.status === 'active' && window._fbSubscription.expiry > Date.now()) {
    return window._fbSubscription.plan;
  }
  
  // 2. Fallback localStorage
  const sub = LS('subscription', null);
  if (!sub) {
    // 3. Vérifier trial
    if (LS('mlo_trial_active', false) && Date.now() < LS('mlo_trial_expiry', 0)) {
      return 'ultimate';
    }
    return null;
  }
  
  if (sub.expiry && Date.now() > sub.expiry) {
    localStorage.removeItem('subscription');
    return null;
  }
  
  return sub.plan || null;
}

// ========================
// ENREGISTRER PAIEMENT EN ATTENTE
// ========================
async function recordPendingPayment(ref, plan) {
  try {
    const recordPendingPaymentFn = httpsCallable(firebase.functions(), 'recordPendingPayment');
    const result = await recordPendingPaymentFn({ ref: ref, plan: plan });
    console.log("✅ Payment recorded:", result);
    return true;
  } catch (error) {
    console.error("❌ Erreur recording payment:", error);
    return false;
  }
}

// ========================
// À AJOUTER À app.html - Dans la section AUTH du Firebase
// ========================
/*
  // Après la connexion, charger l'abonnement
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      window.fbCurrentUser = user;
      
      // CHARGER L'ABONNEMENT DEPUIS FIRESTORE
      const subscription = await loadSubscriptionFromFirestore(user.uid);
      
      if (subscription) {
        console.log(`✅ Abonnement chargé: ${subscription.plan}`);
      } else {
        console.log("ℹ️ Pas d'abonnement actif");
      }
      
      // ... reste du code d'auth
    } else {
      window.fbCurrentUser = null;
      window._fbSubscription = null;
      localStorage.removeItem('subscription');
    }
  });
*/

// ========================
// METTRE À JOUR _processPayment() - data.js
// ========================
/*
  Ajoute ceci APRÈS avoir ouvert Stripe :
  
  window.open(url+'?client_reference_id='+ref,'_blank');
  
  // Enregistrer en attente dans Firestore
  if (window.fbCurrentUser) {
    await recordPendingPayment(ref, plan.id);
  }
*/

// ========================
// EXEMPLE DE VÉRIFICATION SÉCURISÉE
// ========================
function hasAccessToFeature(feature) {
  const plan = getUserPlan();
  
  // Trial = ultimate
  if (!plan && LS('mlo_trial_active', false) && Date.now() < LS('mlo_trial_expiry', 0)) {
    plan = 'ultimate';
  }
  
  if (!plan) return false;
  
  const matrix = {
    'coran_video': ['starter', 'premium', 'ultimate'],
    'adhkar': ['starter', 'premium', 'ultimate'],
    'journal': ['premium', 'ultimate'],
    'addiction_ia': ['premium', 'ultimate'],
    'scholars': ['ultimate'],
    'femmes': ['ultimate'],
  };
  
  const allowed = matrix[feature] || [];
  return allowed.includes(plan);
}
