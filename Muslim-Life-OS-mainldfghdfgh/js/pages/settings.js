/* MuslimOs — pages/settings (Paramètres – Refonte pro, mode clair/sombre) */
function pgSettings() {
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';

  // ═══════════════ STYLES ═══════════════
  var style = document.createElement('style');
  style.textContent = `
    .st-wrap { max-width: 580px; margin: 0 auto; padding: 0 0 32px; }
    .st-wrap * { box-sizing: border-box; }

    @keyframes stFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .st-anim { animation: stFadeUp .4s ease both; }
    .st-anim:nth-child(1) { animation-delay: 0s; }
    .st-anim:nth-child(2) { animation-delay: .08s; }
    .st-anim:nth-child(3) { animation-delay: .16s; }
    .st-anim:nth-child(4) { animation-delay: .24s; }
    .st-anim:nth-child(5) { animation-delay: .32s; }
    .st-anim:nth-child(6) { animation-delay: .40s; }

    .st-hero { display: flex; align-items: center; gap: 14px; padding: 22px 18px; background: var(--bg1); border-bottom: 1px solid var(--border); margin-bottom: 4px; }
    .st-avatar { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, var(--gold), #dba514); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; flex-shrink: 0; border: 2px solid var(--gold-bg); overflow: hidden; cursor: pointer; position: relative; color: #000; }
    .st-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .st-avatar-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .2s; border-radius: 50%; color: #fff; }
    .st-avatar:hover .st-avatar-overlay { opacity: 1; }
    .st-user-name { font-size: 1.1rem; font-weight: 700; color: var(--fg0); margin-bottom: 2px; }
    .st-user-email { font-size: 12px; color: var(--fg3); }
    .st-plan-tag { display: inline-block; margin-top: 6px; padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .3px; background: var(--gold-bg); color: var(--gold2); border: 1px solid rgba(200,150,12,.2); }

    .st-sec { margin: 0 14px 18px; overflow: visible !important; }
    .st-sec-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .8px; color: var(--fg3); margin-bottom: 6px; padding: 0 6px; }

    .st-row { display: flex; align-items: center; padding: 13px 14px; background: var(--bg1); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 6px; cursor: pointer; transition: all .15s; overflow: visible !important; }
    .st-row:hover { border-color: var(--border2); background: var(--bg2); }
    .st-row-icon { width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-right: 12px; }
    .st-row-icon svg { width: 16px; height: 16px; }
    .st-row-body { flex: 1; min-width: 0; }
    .st-row-label { font-size: 14px; font-weight: 600; color: var(--fg0); }
    .st-row-sub { font-size: 11px; color: var(--fg3); margin-top: 2px; }
    .st-row-right { flex-shrink: 0; margin-left: 10px; }
    .st-arrow { color: var(--fg4); font-size: 16px; }

    .st-toggle { position: relative; width: 42px; height: 24px; border-radius: 12px; background: var(--border2); transition: background .2s; cursor: pointer; }
    .st-toggle.on { background: var(--green); }
    .st-toggle::after { content: ''; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 1px 3px rgba(0,0,0,.2); }
    .st-toggle.on::after { transform: translateX(18px); }

    .st-input { width: 100%; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg0); color: var(--fg0); font-size: 13px; text-align: center; outline: none; }
    .st-input:focus { border-color: var(--gold); }

    .st-footer { text-align: center; padding: 20px; color: var(--fg4); font-size: 11px; }

    /* ── Autocomplétion ville avec position fixed ── */
    .city-ac-container { position: relative; display: inline-block; width: 100%; z-index: 9999; overflow: visible !important; }
    .city-ac-list-fixed {
      position: fixed !important;
      z-index: 999999 !important;
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: 8px;
      max-height: 200px;
      overflow-y: auto;
      display: none;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      margin: 0;
      padding: 4px 0;
      min-width: 200px;
    }
    .city-ac-list-fixed.show { display: block; }
    .city-ac-item {
      padding: 8px 12px;
      cursor: pointer;
      font-size: 13px;
      color: var(--fg1);
      border-bottom: 1px solid var(--border3);
      transition: background .1s;
    }
    .city-ac-item:last-child { border-bottom: none; }
    .city-ac-item:hover { background: var(--bg3); }
    .city-ac-item strong { color: var(--fg0); }

    /* ── Bouton de test Premium ── */
    .st-test-btn {
      display: inline-block;
      padding: 8px 20px;
      border-radius: 20px;
      background: var(--gold);
      color: #000;
      font-size: 13px;
      font-weight: 800;
      border: none;
      cursor: pointer;
      transition: all .15s;
      font-family: var(--font);
    }
    .st-test-btn:hover {
      transform: scale(1.03);
      box-shadow: 0 4px 16px rgba(200,150,12,.3);
    }
    .st-test-btn:active { transform: scale(0.97); }

    /* Modal de gestion d'abonnement */
    .sub-modal-overlay {
      position: fixed; inset: 0; z-index: 1000;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      animation: stFadeUp .25s ease;
    }
    .sub-modal {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 28px 24px;
      max-width: 420px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
    }
    .sub-modal-title { font-size: 1.2rem; font-weight: 800; color: var(--fg0); text-align: center; margin-bottom: 6px; }
    .sub-modal-sub { font-size: 13px; color: var(--fg3); text-align: center; margin-bottom: 20px; }
    .sub-info { background: var(--bg1); border-radius: 12px; padding: 14px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; border: 1px solid var(--border); }
    .sub-info-label { font-size: 12px; color: var(--fg3); }
    .sub-info-value { font-weight: 700; color: var(--fg0); }
    .sub-info-value.premium { color: var(--gold); }
    .sub-info-value.expired { color: var(--red); }
    .sub-textarea { width: 100%; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg0); color: var(--fg0); font-family: var(--font); font-size: 13px; resize: vertical; min-height: 60px; outline: none; margin-bottom: 12px; }
    .sub-textarea:focus { border-color: var(--gold); }
    .sub-actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .sub-actions .btn { flex: 1; min-width: 100px; padding: 10px 16px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; border: none; text-align: center; transition: all .15s; }
    .sub-actions .btn-cancel { background: var(--bg3); color: var(--fg2); }
    .sub-actions .btn-cancel:hover { background: var(--bg4); }
    .sub-actions .btn-danger { background: var(--gold); color: #000; }
    .sub-actions .btn-danger:hover { background: var(--gold2); transform: translateY(-1px); }
    .sub-actions .btn-stripe { background: var(--gold); color: #000; }
    .sub-actions .btn-stripe:hover { background: var(--gold2); transform: translateY(-1px); }

    @media (max-width: 500px) {
      .st-row { padding: 11px 12px; }
      .st-row-label { font-size: 13px; }
      .sub-modal { padding: 20px 16px; }
    }
  `;
  document.head.appendChild(style);

  // ═══════════════ CONTENU ═══════════════
  var wrap = document.createElement('div');
  wrap.className = 'st-wrap';

  // ── HERO ──
  var hero = document.createElement('div');
  hero.className = 'st-hero st-anim';
  var plan = typeof getUserPlan === 'function' ? getUserPlan() : 'Gratuit';
  var displayName = (window.fbCurrentUser && (window.fbCurrentUser.displayName || (window.fbCurrentUser.email || '').split('@')[0])) || 'Mon compte';
  var email = (window.fbCurrentUser && window.fbCurrentUser.email) || '';

  var av = document.createElement('div');
  av.className = 'st-avatar';
  var savedPhoto = typeof LS === 'function' ? LS('profilePhoto', null) : null;
  if (savedPhoto) {
    av.innerHTML = '<img src="' + savedPhoto + '">';
  } else {
    av.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }
  var overlay = document.createElement('div');
  overlay.className = 'st-avatar-overlay';
  overlay.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
  av.appendChild(overlay);
  av.addEventListener('click', function() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function(e) {
      var file = e.target.files[0]; if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        var data = ev.target.result;
        if (typeof SS === 'function') SS('profilePhoto', data);
        av.innerHTML = '<img src="' + data + '">';
        av.appendChild(overlay);
        if (window._fbSaveProfile) window._fbSaveProfile();
        if (typeof toast === 'function') toast('Photo mise à jour');
      };
      reader.readAsDataURL(file);
    };
    inp.click();
  });

  var info = document.createElement('div');
  info.innerHTML = '<div class="st-user-name">' + displayName + '</div>' + (email ? '<div class="st-user-email">' + email + '</div>' : '') + '<div class="st-plan-tag">' + plan + '</div>';

  hero.appendChild(av);
  hero.appendChild(info);
  wrap.appendChild(hero);

  // ── HELPERS ──
  function addSection(title) {
    var sec = document.createElement('div');
    sec.className = 'st-sec st-anim';
    var tt = document.createElement('div');
    tt.className = 'st-sec-title';
    tt.textContent = title;
    sec.appendChild(tt);
    wrap.appendChild(sec);
    return sec;
  }

  function addRow(sec, iconSvg, iconBg, label, sub, rightContent, onClick) {
    var row = document.createElement('div');
    row.className = 'st-row';
    var ico = document.createElement('div');
    ico.className = 'st-row-icon';
    ico.style.background = iconBg || 'var(--bg3)';
    ico.innerHTML = iconSvg;
    var body = document.createElement('div');
    body.className = 'st-row-body';
    body.innerHTML = '<div class="st-row-label">' + label + '</div>' + (sub ? '<div class="st-row-sub">' + sub + '</div>' : '');
    var right = document.createElement('div');
    right.className = 'st-row-right';
    if (typeof rightContent === 'string') {
      right.innerHTML = '<span class="st-arrow">' + rightContent + '</span>';
    } else if (rightContent) {
      right.appendChild(rightContent);
    }
    row.appendChild(ico);
    row.appendChild(body);
    row.appendChild(right);
    if (onClick) row.addEventListener('click', onClick);
    sec.appendChild(row);
    return row;
  }

  // ── ABONNEMENT ──
  var subSec = addSection('Abonnement');

  var isPremiumUser = plan && plan !== 'Gratuit' && plan !== 'starter';
  var subLabel = isPremiumUser ? 'Gérer mon abonnement' : 'Passer à Premium';
  var subSub = isPremiumUser ? 'Plan ' + plan + ' actif' : 'Découvrez les avantages Premium';
  addRow(subSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    'var(--gold-bg)',
    subLabel,
    subSub,
    '→',
    function() {
      if (isPremiumUser) {
        openSubscriptionManager();
      } else {
        if (typeof navSub === 'function') navSub('shop');
      }
    }
  );

  // 🔓 BOUTON TEST PREMIUM
  var testRow = document.createElement('div');
  testRow.className = 'st-row st-anim';
  testRow.style.border = '2px dashed var(--gold-border)';
  testRow.style.background = 'var(--gold-bg)';
  var testIcon = document.createElement('div');
  testIcon.className = 'st-row-icon';
  testIcon.style.background = 'rgba(200,150,12,.15)';
  testIcon.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
  var testBody = document.createElement('div');
  testBody.className = 'st-row-body';
  testBody.innerHTML = '<div class="st-row-label" style="color:var(--gold2);">Activer Premium (test)</div><div class="st-row-sub">Gratuit pendant 30 jours — réservé aux tests</div>';
  var testRight = document.createElement('div');
  testRight.className = 'st-row-right';
  var testBtn = document.createElement('button');
  testBtn.className = 'st-test-btn';
  testBtn.textContent = '⚡ Activer';
  testBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (typeof customConfirm === 'function') {
      customConfirm('Activer Premium gratuitement pour 30 jours ?', function() {
        if (typeof activateSubscription === 'function') {
          activateSubscription('premium', 1);
          if (typeof toast === 'function') toast('Premium activé !');
          setTimeout(function() { pgSettings(); }, 300);
        } else {
          var expiry = Date.now() + (30 * 24 * 3600 * 1000);
          var subData = { plan: 'premium', expiry: expiry, activated: Date.now(), status: 'active' };
          if (typeof SS === 'function') SS('subscription', subData);
          if (window._fbSaveProfile) window._fbSaveProfile();
          window._fbSubscription = subData;
          if (typeof toast === 'function') toast('Premium activé (fallback)');
          setTimeout(function() { pgSettings(); }, 300);
        }
      });
    } else {
      if (typeof activateSubscription === 'function') {
        activateSubscription('premium', 1);
        if (typeof toast === 'function') toast('Premium activé !');
        setTimeout(function() { pgSettings(); }, 300);
      }
    }
  });
  testRight.appendChild(testBtn);
  testRow.appendChild(testIcon);
  testRow.appendChild(testBody);
  testRow.appendChild(testRight);
  subSec.appendChild(testRow);

  // ── APPAREIL ──
  var appSec = addSection('Apparence & Confort');
  // Mode sombre
  var isDark = (typeof S !== 'undefined' && S.theme ? S.theme : 'night') !== 'day';
  var darkToggle = document.createElement('div');
  darkToggle.className = 'st-toggle' + (isDark ? ' on' : '');
  darkToggle.addEventListener('click', function(e) { 
    e.stopPropagation(); 
    if (typeof toggleTheme === 'function') {
      toggleTheme(); 
      setTimeout(function() {
        var newIsDark = (typeof S !== 'undefined' && S.theme ? S.theme : 'night') !== 'day';
        darkToggle.classList.toggle('on', newIsDark);
        var label = darkToggle.parentElement.parentElement.querySelector('.st-row-sub');
        if (label) label.textContent = newIsDark ? 'Activé' : 'Désactivé';
      }, 50);
    } 
  });
  addRow(appSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    'rgba(59,130,246,.12)',
    'Mode sombre',
    isDark ? 'Activé' : 'Désactivé',
    darkToggle
  );

  // ── VILLE AVEC AUTOCOMPLÉTION (POSITION FIXE) ──
  var cityContainer = document.createElement('div');
  cityContainer.className = 'city-ac-container';
  cityContainer.style.cssText = 'position:relative;display:inline-block;width:100%;z-index:9999;overflow:visible !important;';

  var cityInput = document.createElement('input');
  cityInput.id = 'settingsCityInput';
  cityInput.className = 'st-input';
  cityInput.value = (typeof S !== 'undefined' && S.city) || 'Paris';
  cityInput.placeholder = 'Entrez votre ville...';
  cityInput.style.cssText = 'width:100%;padding:6px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg0);color:var(--fg0);font-size:13px;outline:none;';

  var cityList = document.createElement('div');
  cityList.id = 'settingsCityList';
  cityList.className = 'city-ac-list-fixed';
  // La liste sera positionnée en fixed via JS

  cityContainer.appendChild(cityInput);
  cityContainer.appendChild(cityList);
  document.body.appendChild(cityList); // On l'attache directement au body pour éviter les contraintes

  // Gestion de l'autocomplétion
  var acTimeout = null;
  var acActive = false;
  var isSelecting = false;

  function positionCityList() {
    var rect = cityInput.getBoundingClientRect();
    cityList.style.top = (rect.bottom + 4) + 'px';
    cityList.style.left = rect.left + 'px';
    cityList.style.width = Math.max(rect.width, 200) + 'px';
  }

  function closeCityList() {
    cityList.classList.remove('show');
    acActive = false;
    document.removeEventListener('click', outsideClickHandler);
  }

  function outsideClickHandler(e) {
    if (!cityContainer.contains(e.target) && e.target !== cityList && !cityList.contains(e.target)) {
      closeCityList();
    }
  }

  function selectCity(city) {
    isSelecting = true;
    cityInput.value = city;
    closeCityList();
    if (typeof S !== 'undefined') { S.city = city; }
    if (typeof SS === 'function') SS('city', city);
    if (typeof loadPrayers === 'function') {
      var dashPrayers = document.getElementById('dashPrayers');
      if (dashPrayers) loadPrayers('dashPrayers', city);
    }
    if (typeof toast === 'function') toast('Ville mise à jour');
    setTimeout(function() { isSelecting = false; }, 200);
  }

  cityInput.addEventListener('input', function() {
    var val = this.value.trim();
    clearTimeout(acTimeout);
    if (val.length < 2) {
      closeCityList();
      return;
    }

    acActive = true;
    cityList.innerHTML = '<div class="city-ac-item" style="color:var(--fg3)">Recherche...</div>';
    cityList.classList.add('show');
    positionCityList();
    document.addEventListener('click', outsideClickHandler);

    acTimeout = setTimeout(function() {
      fetch('https://nominatim.openstreetmap.org/search?q=' + encodeURIComponent(val) + '&format=json&limit=6&addressdetails=1', {
        headers: { 'Accept-Language': 'fr', 'User-Agent': 'MuslimOs/2.0' }
      })
      .then(function(r) { return r.json(); })
      .then(function(res) {
        if (!acActive) return;
        cityList.innerHTML = '';
        if (!res.length) {
          cityList.innerHTML = '<div class="city-ac-item" style="color:var(--fg3)">Aucun résultat</div>';
          return;
        }
        var seen = {};
        res.forEach(function(r) {
          var addr = r.address || {};
          var city = addr.city || addr.town || addr.village || r.display_name.split(',')[0];
          if (seen[city]) return;
          seen[city] = 1;
          var item = document.createElement('div');
          item.className = 'city-ac-item';
          item.innerHTML = '<strong>' + city + '</strong> <small style="color:var(--fg3)">' + (addr.country || '') + '</small>';
          item.addEventListener('mousedown', function(e) { e.preventDefault(); });
          item.addEventListener('click', function(e) {
            e.stopPropagation();
            selectCity(city);
          });
          cityList.appendChild(item);
        });
        positionCityList();
      })
      .catch(function() {
        closeCityList();
      });
    }, 300);
  });

  cityInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeCityList();
      this.blur();
    }
  });

  cityInput.addEventListener('blur', function() {
    setTimeout(function() {
      if (!isSelecting && cityList.classList.contains('show')) {
        closeCityList();
      }
    }, 200);
  });

  cityInput.addEventListener('change', function() {
    var v = this.value.trim();
    if (v && typeof S !== 'undefined') { S.city = v; if (typeof SS === 'function') SS('city', v); }
  });

  // Recalculer la position lors du scroll ou resize
  window.addEventListener('scroll', function() {
    if (cityList.classList.contains('show')) positionCityList();
  }, { passive: true });
  window.addEventListener('resize', function() {
    if (cityList.classList.contains('show')) positionCityList();
  }, { passive: true });

  addRow(appSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    'rgba(76,175,124,.12)',
    'Ville pour les horaires',
    'Utilisée pour les heures de prière',
    cityContainer
  );

  // ── NOTIFICATIONS ──
  var notifSec = addSection('Notifications');
  var notifGranted = 'Notification' in window && Notification.permission === 'granted';
  var notifToggle = document.createElement('div');
  notifToggle.className = 'st-toggle' + (notifGranted ? ' on' : '');
  notifToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    if ('Notification' in window) {
      Notification.requestPermission().then(function(perm) {
        if (typeof SS === 'function') SS('mlo_notif_pref', perm === 'granted');
        notifToggle.classList.toggle('on', perm === 'granted');
        if (perm === 'granted' && typeof toast === 'function') toast('Notifications activées');
        var label = notifToggle.parentElement.parentElement.querySelector('.st-row-sub');
        if (label) label.textContent = perm === 'granted' ? 'Activées' : 'Désactivées';
      });
    }
  });
  addRow(notifSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    notifGranted ? 'rgba(76,175,124,.12)' : 'var(--bg3)',
    'Rappels de prière',
    notifGranted ? 'Activées' : 'Désactivées',
    notifToggle
  );

  // ── DONNÉES ──
  var dataSec = addSection('Données & Confidentialité');
  addRow(dataSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    'rgba(59,130,246,.12)',
    'Exporter mes données',
    'Journal, hadiths, notes',
    '→',
    function() {
      var data = {};
      try { data.journal = JSON.parse(localStorage.getItem('mlo_journal') || '[]'); } catch(e) {}
      try { data.hadiths_bm = JSON.parse(localStorage.getItem('hadithBM') || '{}'); } catch(e) {}
      try { data.notes = JSON.parse(localStorage.getItem('notes') || '[]'); } catch(e) {}
      try { data.tracker = JSON.parse(localStorage.getItem('mlo_tracker') || '{}'); } catch(e) {}
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'muslimos_data.json';
      a.click();
      if (typeof toast === 'function') toast('Export téléchargé');
    }
  );
  addRow(dataSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    'rgba(217,69,69,.12)',
    'Effacer les données locales',
    'Irréversible',
    '→',
    function() {
      if (typeof customConfirm === 'function') {
        customConfirm('Effacer toutes les données locales ? Cette action est irréversible.', function() {
          ['mlo_journal','hadithBM','mlo_tracker','mlo_objectifs','mlo_drawings','mlo_onboarded','notes'].forEach(function(k) { localStorage.removeItem(k); });
          if (typeof toast === 'function') toast('Données effacées');
          pgSettings();
        });
      }
    }
  );

  // ── COMPTE ──
  var accountSec = addSection('Compte');
  if (window.fbCurrentUser) {
    // Se déconnecter
    addRow(accountSec,
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
      'rgba(217,69,69,.12)',
      'Se déconnecter',
      '',
      '→',
      function() { if (window.fbSignOut) window.fbSignOut(); }
    );
  } else {
    // Se connecter
    addRow(accountSec,
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
      'rgba(76,175,124,.12)',
      'Se connecter',
      'Synchronisez vos données',
      '→',
      function() {
        if (typeof showAuthPage === 'function') {
          showAuthPage('login');
        } else if (typeof showAuth === 'function') {
          showAuth();
        } else {
          if (typeof toast === 'function') toast('Page de connexion non disponible');
        }
      }
    );
  }

  // ── À PROPOS ──
  var aboutSec = addSection('À propos');
  addRow(aboutSec,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    'rgba(59,130,246,.12)',
    'Informations légales',
    'Conditions d\'utilisation, confidentialité',
    '→',
    function() { window.open('/legal.html', '_blank'); }
  );

  // Footer
  var footer = document.createElement('div');
  footer.className = 'st-footer';
  footer.textContent = 'MuslimOs v2.0 · Fait avec passion pour la Oummah';
  wrap.appendChild(footer);

  p.appendChild(wrap);
  m.innerHTML = '';
  m.appendChild(p);

  // ═══════════════ GESTION D'ABONNEMENT (MODALE) ═══════════════
  function openSubscriptionManager() {
    var sub = window._fbSubscription || LS('subscription', null);
    var planName = sub && sub.plan ? sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1) : 'Premium';
    var expiryDate = sub && sub.expiry ? new Date(sub.expiry) : null;
    var status = sub && sub.status ? sub.status : 'active';
    var isActive = status === 'active' && expiryDate && expiryDate > Date.now();

    var PORTAL_URL = 'https://billing.stripe.com/p/login/6oUbJ2gwZ3FQb1Lc7Q6oo00';

    var overlay = document.createElement('div');
    overlay.className = 'sub-modal-overlay';

    var modal = document.createElement('div');
    modal.className = 'sub-modal';
    modal.innerHTML = `
      <div class="sub-modal-title">Gérer mon abonnement</div>
      <div class="sub-modal-sub">Retrouvez les détails de votre abonnement et gérez-le.</div>
      <div class="sub-info">
        <span class="sub-info-label">Plan</span>
        <span class="sub-info-value premium">${planName}</span>
      </div>
      <div class="sub-info">
        <span class="sub-info-label">Statut</span>
        <span class="sub-info-value ${isActive ? 'premium' : 'expired'}">${isActive ? 'Actif ✅' : 'Expiré ❌'}</span>
      </div>
      ${expiryDate ? `
      <div class="sub-info">
        <span class="sub-info-label">Expiration</span>
        <span class="sub-info-value">${expiryDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
      </div>` : ''}
      <div style="margin-bottom: 14px;">
        <label style="font-size: 12px; color: var(--fg3); display: block; margin-bottom: 4px;">Motif de résiliation (optionnel)</label>
        <textarea class="sub-textarea" id="subCancelReason" placeholder="Dites-nous pourquoi vous souhaitez résilier..."></textarea>
      </div>
      <div class="sub-actions">
        <button class="btn btn-cancel" id="subCloseBtn">Fermer</button>
        <button class="btn btn-danger" id="subCancelBtn">Résilier l'abonnement</button>
        <button class="btn btn-stripe" id="subPortalBtn">Gérer sur Stripe</button>
      </div>
      <div style="margin-top: 12px; font-size: 11px; color: var(--fg3); text-align: center; line-height: 1.5;">
        ⚠️ La résiliation est définitive. Vous gardez l'accès jusqu'à la date d'expiration indiquée ci-dessus.
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    document.getElementById('subCloseBtn').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });

    document.getElementById('subCancelBtn').addEventListener('click', function() {
      var reason = document.getElementById('subCancelReason').value.trim();
      if (reason) {
        try {
          var logs = JSON.parse(localStorage.getItem('cancel_reasons') || '[]');
          logs.push({ date: new Date().toISOString(), reason: reason, plan: planName });
          localStorage.setItem('cancel_reasons', JSON.stringify(logs));
        } catch(e) {}
      }
      window.open(PORTAL_URL, '_blank');
      if (typeof toast === 'function') toast('Portail Stripe ouvert pour gérer votre abonnement');
      overlay.remove();
      if (typeof toast === 'function') {
        setTimeout(function() { toast('Vous gardez l\'accès jusqu\'à la date d\'expiration'); }, 500);
      }
    });

    document.getElementById('subPortalBtn').addEventListener('click', function() {
      window.open(PORTAL_URL, '_blank');
      if (typeof toast === 'function') toast('Portail Stripe ouvert');
      overlay.remove();
    });
  }
}