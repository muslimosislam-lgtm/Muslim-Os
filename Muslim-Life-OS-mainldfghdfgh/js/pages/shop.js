/* MuslimOs — pages/shop (Plans Starter & Premium · Design adaptatif jour/nuit) */
function pgShop() {
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var currentPlan = typeof getUserPlan === 'function' ? getUserPlan() : null;
  var isPremium = currentPlan === 'premium' || currentPlan === 'ultimate';

  // ── LIEN STRIPE DIRECT ──
  var STRIPE_LINK = 'https://buy.stripe.com/14AfZidkN1xI8TD2xg6oo01';

  // ── STYLES ──
  var style = document.createElement('style');
  style.textContent = `
    .sh-page { background:var(--bg0); color:var(--fg0); font-family:var(--font); min-height:100%; padding-bottom:40px; }
    @keyframes shFadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
    .sh-anim { animation:shFadeUp .5s ease both; }

    .sh-hero { text-align:center; padding:44px 20px 36px; background:var(--bg1); border-bottom:1px solid var(--border); }
    .sh-hero-badge { display:inline-flex; align-items:center; gap:6px; padding:5px 14px; border-radius:20px;
      background:var(--gold-bg); border:1px solid var(--gold-border); font-size:11px; font-weight:600;
      color:var(--gold); text-transform:uppercase; letter-spacing:.6px; margin-bottom:16px; }
    .sh-hero h1 { font-size:clamp(1.6rem, 4vw, 2.2rem); font-weight:800; letter-spacing:-.4px; margin-bottom:8px; }
    .sh-hero p { font-size:14px; color:var(--fg2); max-width:480px; margin:0 auto 28px; line-height:1.65; }
    .sh-hero-price { font-size:3rem; font-weight:900; color:var(--gold); }
    .sh-hero-price span { font-size:1rem; color:var(--fg3); font-weight:500; }

    .sh-hero-btn { display:inline-block; padding:14px 40px; border-radius:12px; border:none;
      background:var(--gold); color:#000; font-size:15px; font-weight:700; cursor:pointer;
      transition:all .2s; box-shadow:0 4px 20px rgba(44,155,94,.25); }
    .sh-hero-btn:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(44,155,94,.35); background:var(--gold2); }
    .sh-hero-btn.current { background:var(--gold-bg); border:1.5px solid var(--gold-border);
      color:var(--gold); box-shadow:none; cursor:default; }

    .sh-section { max-width:880px; margin:0 auto; padding:32px 20px; }
    .sh-section-title { font-size:1.25rem; font-weight:700; text-align:center; margin-bottom:6px; }
    .sh-section-sub { font-size:13px; color:var(--fg3); text-align:center; margin-bottom:28px; }

    .sh-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:10px; }
    .sh-card { background:var(--bg2); border:1px solid var(--border); border-radius:14px; padding:18px;
      display:flex; gap:12px; transition:all .15s; }
    .sh-card:hover { border-color:var(--gold-border); background:var(--bg1); }
    .sh-card-icon { width:42px; height:42px; border-radius:10px; background:var(--gold-bg);
      display:flex; align-items:center; justify-content:center; flex-shrink:0; color:var(--gold); }
    .sh-card-icon svg { width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:2; }
    .sh-card-title { font-size:14px; font-weight:700; color:var(--fg0); margin-bottom:3px; }
    .sh-card-desc { font-size:12px; color:var(--fg2); line-height:1.5; }

    .sh-compare { background:var(--bg2); border:1px solid var(--border); border-radius:16px; overflow:hidden; }
    .sh-compare-header { display:flex; padding:14px 20px; border-bottom:1px solid var(--border);
      font-size:12px; font-weight:700; color:var(--fg3); text-transform:uppercase; letter-spacing:.5px; }
    .sh-compare-header .sh-compare-feat { flex:1; }
    .sh-compare-header .sh-compare-plan { width:90px; text-align:center; }
    .sh-compare-row { display:flex; align-items:center; padding:11px 20px; border-bottom:1px solid var(--border3); }
    .sh-compare-row:last-child { border-bottom:none; }
    .sh-compare-feat { flex:1; font-size:13px; color:var(--fg1); }
    .sh-compare-plan { width:90px; text-align:center; font-size:13px; }
    .sh-compare-check { color:var(--gold); font-weight:700; }
    .sh-compare-dash { color:var(--fg3); }

    .sh-plans { display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; }
    .sh-plan { background:var(--bg2); border:2px solid var(--border); border-radius:16px; padding:22px;
      text-align:center; transition:all .2s; position:relative; }
    .sh-plan:hover { border-color:var(--border2); background:var(--bg1); }
    .sh-plan.featured { border-color:var(--gold-border); background:var(--bg1);
      box-shadow:0 0 30px rgba(44,155,94,.1); }
    .sh-plan-badge { position:absolute; top:-10px; left:50%; transform:translateX(-50%);
      background:var(--gold); color:#000; font-size:10px; font-weight:700; padding:4px 14px;
      border-radius:10px; text-transform:uppercase; letter-spacing:.5px; }
    .sh-plan-name { font-size:1rem; font-weight:700; color:var(--fg0); margin-bottom:4px; }
    .sh-plan-price { font-size:2.2rem; font-weight:900; }
    .sh-plan-price.starter { color:var(--fg2); }
    .sh-plan-price.premium { color:var(--gold); }
    .sh-plan-period { font-size:12px; color:var(--fg3); }
    .sh-plan-desc { font-size:12px; color:var(--fg2); margin:12px 0 16px; line-height:1.5; }
    .sh-plan-features { text-align:left; display:flex; flex-direction:column; gap:6px; margin-bottom:20px; }
    .sh-plan-feat { font-size:12px; color:var(--fg2); display:flex; align-items:center; gap:8px; }
    .sh-plan-feat svg { flex-shrink:0; stroke:var(--gold); stroke-width:2.5; }

    .sh-plan-btn { width:100%; padding:12px; border-radius:10px; border:none; font-size:14px; font-weight:700;
      cursor:pointer; transition:all .15s; font-family:var(--font); }
    .sh-plan-btn.starter { background:var(--bg3); color:var(--fg0); border:1px solid var(--border); }
    .sh-plan-btn.starter:hover { background:var(--bg4); color:var(--fg0); }
    .sh-plan-btn.premium { background:var(--gold); color:#000; box-shadow:0 4px 16px rgba(44,155,94,.25); }
    .sh-plan-btn.premium:hover { background:var(--gold2); box-shadow:0 6px 24px rgba(44,155,94,.35); transform:translateY(-1px); }
    .sh-plan-btn.current { background:var(--gold-bg); border:1.5px solid var(--gold-border);
      color:var(--gold); box-shadow:none; cursor:default; }

    /* ── Indicateur Starter (non cliquable) ── */
    .sh-starter-info { width:100%; padding:12px; border-radius:10px; background:var(--bg3);
      color:var(--fg0); border:1px solid var(--border); font-size:13px; font-weight:600;
      text-align:center; cursor:default; line-height:1.5; }
    .sh-starter-info strong { color:var(--gold); }

    .sh-cta { text-align:center; padding:36px 20px; border-radius:16px;
      background:var(--bg1); border:1px solid var(--border); margin:0 16px 24px; }
    .sh-cta h2 { font-size:1.2rem; font-weight:700; color:var(--fg0); margin-bottom:8px; }
    .sh-cta p { font-size:13px; color:var(--fg2); margin-bottom:20px; line-height:1.6; }
    .sh-cta-btn { display:inline-block; padding:14px 36px; border-radius:12px; border:none;
      background:var(--gold); color:#000; font-size:15px; font-weight:700; cursor:pointer;
      transition:all .2s; box-shadow:0 4px 20px rgba(44,155,94,.25); }
    .sh-cta-btn:hover { transform:translateY(-2px); background:var(--gold2); }
    .sh-cta-btn.current { background:var(--gold-bg); border:1.5px solid var(--gold-border);
      color:var(--gold); box-shadow:none; cursor:default; }

    .sh-faq { max-width:680px; margin:0 auto; padding:0 20px 32px; }
    .sh-faq-item { border-bottom:1px solid var(--border); padding:13px 0; }
    .sh-faq-q { font-size:14px; font-weight:600; cursor:pointer; display:flex;
      justify-content:space-between; align-items:center; color:var(--fg0); }
    .sh-faq-q svg { transition:transform .2s; stroke:var(--fg3); }
    .sh-faq-q.open svg { transform:rotate(180deg); }
    .sh-faq-a { font-size:13px; color:var(--fg2); line-height:1.6;
      max-height:0; overflow:hidden; transition:max-height .3s ease; }
    .sh-faq-a.show { max-height:160px; margin-top:8px; }

    @media(max-width:600px) {
      .sh-plans { grid-template-columns:1fr; }
      .sh-compare-header .sh-compare-plan, .sh-compare-plan { width:65px; font-size:12px; }
    }
  `;
  document.head.appendChild(style);

  // ── PAGE ──
  var p = document.createElement('div');
  p.className = 'sh-page';

  // HERO
  var hero = document.createElement('div');
  hero.className = 'sh-hero sh-anim';
  hero.innerHTML =
    '<div class="sh-hero-badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>Sans engagement</div>' +
    '<h1>MuslimOs Premium</h1>' +
    '<p>Débloquez toutes les fonctionnalités avancées : hadiths complets, IA islamique, journal privé, dessin, notes sécurisées et bien plus. Soutenez le développement d\'une plateforme islamique indépendante.</p>' +
    '<div class="sh-hero-price">5,99€ <span>/ mois</span></div>' +
    (isPremium ? '<div class="sh-hero-btn current" style="margin-top:18px;">✅ Vous êtes déjà Premium</div>' : '<button class="sh-hero-btn" id="shHeroBtn" style="margin-top:18px;">Commencer maintenant</button>');
  p.appendChild(hero);

  // AVANTAGES (complet)
  var section1 = document.createElement('div');
  section1.className = 'sh-section';
  section1.innerHTML = '<div class="sh-section-title">Ce que vous obtenez avec Premium</div><div class="sh-section-sub">Des outils exclusifs pour enrichir votre pratique spirituelle</div>';
  var grid = document.createElement('div');
  grid.className = 'sh-grid';

  var advantages = [
    { title:'Coran complet', desc:'114 sourates avec audio Hani Ar‑Rifai et sous-titres synchronisés AR/FR', svg:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
    { title:'Adhkar & Douas', desc:'Matin, soir, et 50 catégories d\'invocations avec compteur intégré', svg:'<path d="M6 11a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z"/><path d="M9 11l2 2 4-4"/>' },
    { title:'Tracker de prières', desc:'Suivi quotidien et hebdomadaire des 5 prières avec statistiques', svg:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
    { title:'Hadiths authentiques', desc:'Accédez aux 8 recueils canoniques (Bukhari, Muslim, etc.) avec recherche avancée', svg:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
    { title:'Savants islamiques', desc:'27 biographies des grands savants, des Compagnons aux réformateurs modernes', svg:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>' },
    { title:'Femmes de l\'Islam', desc:'Découvrez les biographies des femmes influentes de l\'histoire islamique', svg:'<circle cx="12" cy="7" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>' },
    { title:'Journal Shukr privé', desc:'Éditeur riche, historique, sécurisé. Écrivez vos réflexions spirituelles en toute confidentialité.', svg:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>' },
    { title:'IA islamique 24h/24', desc:'Assistant intelligent basé sur Mistral, expert en islam, disponible à tout moment.', svg:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/><path d="M9 3a10 10 0 0 0 0 18"/>' },
    { title:'Dessin islamique', desc:'Éditeur complet avec pinceaux, formes, remplissage et zoom.', svg:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>' },
    { title:'Notes sécurisées PIN', desc:'Prenez des notes protégées par code confidentiel, avec recherche et organisation.', svg:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>' },
    { title:'Export PDF', desc:'Exportez votre journal spirituel au format PDF en un clic.', svg:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>' },
    { title:'Support prioritaire', desc:'Recevez une assistance rapide pour toutes vos questions techniques ou religieuses.', svg:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>' }
  ];

  advantages.forEach(function(a) {
    var card = document.createElement('div');
    card.className = 'sh-card sh-anim';
    card.innerHTML = '<div class="sh-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + a.svg + '</svg></div><div><div class="sh-card-title">' + a.title + '</div><div class="sh-card-desc">' + a.desc + '</div></div>';
    grid.appendChild(card);
  });
  section1.appendChild(grid);
  p.appendChild(section1);

  // COMPARAISON (inchangée)
  var section2 = document.createElement('div');
  section2.className = 'sh-section';
  section2.innerHTML = '<div class="sh-section-title">Comparaison Starter vs Premium</div><div class="sh-section-sub">Choisissez le plan qui correspond à vos besoins</div>';
  var compare = document.createElement('div');
  compare.className = 'sh-compare sh-anim';
  compare.innerHTML = '<div class="sh-compare-header"><span class="sh-compare-feat">Fonctionnalité</span><span class="sh-compare-plan">Starter</span><span class="sh-compare-plan" style="color:var(--gold)">Premium</span></div>';
  var rows = [
    { feat:'Coran 114 sourates + audio', starter:true, premium:true },
    { feat:'Tracker de prières', starter:true, premium:true },
    { feat:'Adhkar & Douas', starter:true, premium:true },
    { feat:'Tasbih numérique', starter:true, premium:true },
    { feat:'Calendrier Hijri & Zakat', starter:true, premium:true },
    { feat:'Quiz islamique', starter:'Limité', premium:'Illimité' },
    { feat:'Verset du jour', starter:true, premium:true },
    { feat:'Qibla en temps réel', starter:true, premium:true },
    { feat:'Jeûne – suivi avancé', starter:true, premium:true },
    { feat:'Jeux islamiques', starter:false, premium:'3 jeux' },
    { feat:'Hadiths (collections complètes)', starter:false, premium:true },
    { feat:'Savants islamiques', starter:false, premium:true },
    { feat:'Femmes de l\'Islam', starter:false, premium:true },
    { feat:'Prophètes – histoires détaillées', starter:false, premium:true },
    { feat:'Journal Shukr privé', starter:false, premium:true },
    { feat:'IA islamique (Mistral)', starter:false, premium:true },
    { feat:'Dessin islamique', starter:false, premium:true },
    { feat:'Notes sécurisées PIN', starter:false, premium:true },
    { feat:'Export PDF', starter:false, premium:true },
    { feat:'Support prioritaire', starter:false, premium:true }
  ];
  rows.forEach(function(r) {
    var row = document.createElement('div');
    row.className = 'sh-compare-row';
    var starterCell = r.starter === true ? '<span class="sh-compare-check">✓</span>' : r.starter === false ? '<span class="sh-compare-dash">—</span>' : '<span style="font-size:11px;color:var(--fg3)">' + r.starter + '</span>';
    var premiumCell = r.premium === true ? '<span class="sh-compare-check">✓</span>' : '<span style="font-size:11px;color:var(--fg2)">' + r.premium + '</span>';
    row.innerHTML = '<span class="sh-compare-feat">' + r.feat + '</span><span class="sh-compare-plan">' + starterCell + '</span><span class="sh-compare-plan">' + premiumCell + '</span>';
    compare.appendChild(row);
  });
  section2.appendChild(compare);
  p.appendChild(section2);

  // PLANS
  var section3 = document.createElement('div');
  section3.className = 'sh-section';
  section3.innerHTML = '<div class="sh-section-title">Choisissez votre plan</div><div class="sh-section-sub">Passez à Premium quand vous êtes prêt</div>';
  var plansDiv = document.createElement('div');
  plansDiv.className = 'sh-plans';

  // ── Starter ── (pas de bouton, juste un texte informatif)
  var starterCard = document.createElement('div');
  starterCard.className = 'sh-plan sh-anim';
  starterCard.innerHTML =
    '<div class="sh-plan-name">Starter</div>' +
    '<div class="sh-plan-price starter">Gratuit</div>' +
    '<div class="sh-plan-period">pour toujours</div>' +
    '<div class="sh-plan-desc">L\'essentiel pour votre pratique quotidienne</div>' +
    '<div class="sh-plan-features">' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Coran complet</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Tracker de prières</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Adhkar & Douas</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Tasbih, Hijri, Zakat</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Quiz & Verset du jour</div>' +
    '</div>' +
    '<div class="sh-starter-info"><strong>✅ Plan actuel</strong><br>Vous possédez déjà tous les outils essentiels pour préserver votre foi au quotidien.</div>';

  if (isPremium) {
    starterCard.innerHTML = starterCard.innerHTML.replace('✅ Plan actuel', '🔒 Non disponible');
  }
  plansDiv.appendChild(starterCard);

  // ── Premium ──
  var premiumCard = document.createElement('div');
  premiumCard.className = 'sh-plan featured sh-anim';
  premiumCard.innerHTML =
    '<div class="sh-plan-badge">Recommandé</div>' +
    '<div class="sh-plan-name">Premium</div><div class="sh-plan-price premium">5,99€</div><div class="sh-plan-period">par mois</div><div class="sh-plan-desc">Tout ce dont vous avez besoin pour votre foi</div>' +
    '<div class="sh-plan-features">' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Tout le plan Starter</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Hadiths complets</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Savants & Femmes de l\'Islam</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Journal Shukr privé</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>IA islamique 24h/24</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Dessin & Notes sécurisées</div>' +
      '<div class="sh-plan-feat"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Export PDF & Support prioritaire</div>' +
    '</div>';
  if (isPremium) {
    premiumCard.innerHTML += '<button class="sh-plan-btn current">✅ Votre plan actuel</button>';
  } else {
    premiumCard.innerHTML += '<button class="sh-plan-btn premium" id="shPremiumBtn">Passer à Premium</button>';
  }
  plansDiv.appendChild(premiumCard);

  section3.appendChild(plansDiv);
  p.appendChild(section3);

  // CTA
  if (!isPremium) {
    var cta = document.createElement('div');
    cta.className = 'sh-cta sh-anim';
    cta.innerHTML = '<h2>Prêt à passer à Premium ?</h2><p>Rejoignez des milliers d\'utilisateurs qui font confiance à MuslimOs pour enrichir leur foi au quotidien.</p><button class="sh-cta-btn" id="shCtaBtn">Obtenir Premium — 5,99€/mois</button>';
    p.appendChild(cta);
  }

  // FAQ
  var faq = document.createElement('div');
  faq.className = 'sh-faq sh-anim';
  faq.innerHTML = '<div class="sh-section-title" style="margin-bottom:16px;">Questions fréquentes</div>';
  var faqItems = [
    { q:'Comment fonctionne le paiement ?', a:'Le paiement est sécurisé via Stripe. Vous entrez vos informations de carte une seule fois et vous pouvez annuler à tout moment.' },
    { q:'Puis-je changer de plan ?', a:'Oui, vous pouvez passer de Starter à Premium à tout moment. Votre accès est immédiat.' },
    { q:'L\'abonnement est-il partageable ?', a:'Oui, vous pouvez créer jusqu\'à 4 profils familiaux avec un seul compte Premium.' }
  ];
  faqItems.forEach(function(item) {
    var faqItem = document.createElement('div');
    faqItem.className = 'sh-faq-item';
    faqItem.innerHTML = '<div class="sh-faq-q">' + item.q + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></div><div class="sh-faq-a">' + item.a + '</div>';
    faqItem.querySelector('.sh-faq-q').addEventListener('click', function() {
      var answer = faqItem.querySelector('.sh-faq-a');
      answer.classList.toggle('show');
      faqItem.querySelector('.sh-faq-q').classList.toggle('open');
    });
    faq.appendChild(faqItem);
  });
  p.appendChild(faq);

  m.innerHTML = '';
  m.appendChild(p);

  // ── ÉVÉNEMENTS ──
  function goToStripe() {
    window.open(STRIPE_LINK, '_blank');
    if (typeof toast === 'function') toast('Redirection vers Stripe...');
  }

  if (!isPremium) {
    var heroBtn = document.getElementById('shHeroBtn');
    if (heroBtn) heroBtn.onclick = goToStripe;

    var premiumBtn = document.getElementById('shPremiumBtn');
    if (premiumBtn) premiumBtn.onclick = goToStripe;

    var ctaBtn = document.getElementById('shCtaBtn');
    if (ctaBtn) ctaBtn.onclick = goToStripe;
  }
}