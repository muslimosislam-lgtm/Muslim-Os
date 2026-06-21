/* MuslimOs — core (optimisé, thèmes jour/nuit, sans emoji) */
'use strict';

function LS(k, d) { try { var v = localStorage.getItem('mlo_' + k); return v !== null ? JSON.parse(v) : d; } catch (e) { return d; } }
function SS(k, v) { try { localStorage.setItem('mlo_' + k, JSON.stringify(v)); } catch (e) {} }
function htmlEsc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function getGreet() {
  var h = new Date().getHours();
  if (h < 5) return 'As-salamu alaykum';
  if (h < 12) return 'Sabah al-Khayr';
  if (h < 18) return 'As-salamu alaykum';
  return 'Masa al-Khayr';
}
function getHijri() { try { return new Intl.DateTimeFormat('fr-u-ca-islamic-umalqura', { day:'numeric', month:'long', year:'numeric' }).format(new Date()); } catch (e) { return ''; } }
function getWeekKey() { var d = new Date(), day = d.getDay(), diff = d.getDate() - day + (day===0 ? -6 : 1); var dd = new Date(d); dd.setDate(diff); return dd.toISOString().split('T')[0]; }
function getWeekDates() { var now = new Date(), dow = now.getDay(), diff = now.getDate() - dow + (dow===0 ? -6 : 1), dates = []; for (var i=0; i<7; i++) { var d = new Date(now); d.setDate(diff+i); dates.push(d); } return dates; }
function nav(id) {
  if (window._confirmModalOpen) return;
  var modal = document.getElementById('global-confirm-modal'); if (modal) modal.remove();
  window.location.hash = 'pg-' + id;
  if (window._mcCleanup) window._mcCleanup();
  window._navBack = null; S.sub = null; S.surah = null;
  S.page = (typeof MAIN_MAP !== 'undefined' ? MAIN_MAP[id] : null) || id;
  SS('page', S.page);
  if (typeof PG !== 'undefined' && PG[id]) PG[id](); else if (typeof PG !== 'undefined' && PG[S.page]) PG[S.page]();
  if (typeof renderDock === 'function') renderDock();
  if (typeof renderPCSb === 'function') renderPCSb();
  if (typeof renderMobSb === 'function') renderMobSb();
  var _tt = document.getElementById('topTitle'); if (_tt) _tt.textContent = id;
}
function navSub(id) {
  if (window._confirmModalOpen) return;
  var modal = document.getElementById('global-confirm-modal'); if (modal) modal.remove();
  window.location.hash = 'sub-' + id;
  if (window._mcCleanup) window._mcCleanup();
  window._navBack = S.sub || S.page;
  S.sub = id;
  if (typeof PG !== 'undefined' && PG[id]) PG[id](); else S.sub = null;
  if (typeof renderDock === 'function') renderDock();
  if (typeof renderPCSb === 'function') renderPCSb();
  if (typeof renderMobSb === 'function') renderMobSb();
  var _ntt = document.getElementById('topTitle'); if (_ntt) _ntt.textContent = id;
}
function goBack() {
  if (window._confirmModalOpen) return;
  var modal = document.getElementById('global-confirm-modal'); if (modal) modal.remove();
  if (window._navBack) {
    var b = window._navBack; window._navBack = null; S.sub = null;
    if (typeof PG !== 'undefined' && PG[b]) PG[b](); else nav(b);
  } else { S.sub = null; if (typeof PG !== 'undefined' && PG[S.page]) PG[S.page](); }
  if (typeof renderDock === 'function') renderDock();
  if (typeof renderPCSb === 'function') renderPCSb();
  if (typeof renderMobSb === 'function') renderMobSb();
}
function getMain() {
  var m = document.getElementById('main');
  if (!window._keepScroll && m) m.scrollTop = 0;
  window._keepScroll = false; return m;
}
function toast(msg) {
  var el = document.getElementById('toastEl'); if (!el) return;
  el.innerHTML = '<div class="toast">' + msg + '</div>';
  setTimeout(function(){ el.innerHTML = ''; }, 2400);
}

var PRAYER_ICONS_SVG = [
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
];

/* ═══════════════════════════════════════
   RECHERCHE DE VILLES (Open‑Meteo) + HORAIRES (Aladhan)
═══════════════════════════════════════ */
var _citySearchTimer = null;

function searchCities(query, callback) {
  clearTimeout(_citySearchTimer);
  _citySearchTimer = setTimeout(function() {
    if (!query || query.length < 2) {
      callback([]);
      return;
    }
    var url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(query) + '&count=8&language=fr&format=json';
    fetch(url)
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var results = (data.results || []).map(function(c) {
          return {
            text: c.name + (c.admin1 ? ', ' + c.admin1 : '') + ' (' + c.country + ')',
            name: c.name,
            country: c.country,
            lat: c.latitude,
            lon: c.longitude
          };
        });
        callback(results);
      })
      .catch(function() {
        callback([]);
      });
  }, 300);
}

function loadPrayers(containerId, city, country, lat, lon) {
  var el = document.getElementById(containerId); if (!el) return;
  var names = (typeof SL_NAMES !== 'undefined') ? SL_NAMES : ['Fajr','Dhuhr','Asr','Maghrib','Isha'];
  var icons = (typeof SL_ICONS !== 'undefined') ? SL_ICONS : PRAYER_ICONS_SVG;

  var url;
  if (lat !== undefined && lon !== undefined) {
    url = 'https://api.aladhan.com/v1/timings?latitude=' + lat + '&longitude=' + lon + '&method=12';
  } else {
    url = 'https://api.aladhan.com/v1/timingsByCity?city=' + encodeURIComponent(city || 'Paris') + '&country=' + encodeURIComponent(country || '') + '&method=12';
  }
  el.innerHTML = '<div style="padding:14px 18px;font-size:13px;color:var(--fg2)">Chargement des horaires...</div>';
  fetch(url)
    .then(function(r) { return r.json(); })
    .then(function(d) {
      if (!d.data || !d.data.timings) throw new Error('Données indisponibles');
      var t = d.data.timings;
      var times = [t.Fajr, t.Dhuhr, t.Asr, t.Maghrib, t.Isha];
      var now = new Date(), nm = now.getHours()*60 + now.getMinutes(), nextI = -1;
      times.forEach(function(tm, i) {
        var p = tm.split(':');
        if (parseInt(p[0])*60 + parseInt(p[1]) > nm && nextI === -1) nextI = i;
      });
      if (nextI === -1) nextI = 0;
      var isJum = new Date().getDay() === 5;
      var html = '<div class="prayers">';
      times.forEach(function(tm, i) {
        var name = names[i]; if (isJum && i===1) name = "Jum'ah";
        html += '<div class="pray' + (i===nextI?' next':'') + '"><div class="pray-icon">' + (icons[i] || '') + '</div><div class="pray-name">' + name + '</div><div class="pray-time">' + tm + '</div>' + (i===nextI?'<div class="pray-badge">Prochain</div>':'') + '</div>';
      });
      html += '</div><div style="font-size:10px;color:var(--fg3);text-align:right;padding:5px 16px;border-bottom:1px solid var(--border)">Méthode UOIF · ' + (city || '') + '</div>';
      el.innerHTML = html;
    }).catch(function() {
      el.innerHTML = '<div style="padding:14px 18px;font-size:13px;color:var(--fg2)">Connexion requise pour les horaires.</div>';
    });
}

function setSelectedCity(city) {
  localStorage.setItem('mlo_city', JSON.stringify(city));
}
function getSelectedCity() {
  try { return JSON.parse(localStorage.getItem('mlo_city')); } catch(e) { return null; }
}

/* ═══════════════════════════════════════
   AUDIO – Hani Ar‑Rifai
═══════════════════════════════════════ */
var AU={el:null,surah:0,playing:false};
function playAudio(n, forceReload) {
  if (AU.el) {
    if (AU.surah === n && !forceReload) { toggleAudio(); return; }
    AU.el.pause(); AU.el=null; AU.playing=false;
  }
  var sn = String(n).padStart(3, '0');
  var url = 'https://server8.mp3quran.net/hani/' + sn + '.mp3';
  AU.surah = n;
  AU.playing = true;
  AU.el = new Audio(url);
  AU.el.ontimeupdate = syncAudio;
  AU.el.onloadedmetadata = syncAudio;
  AU.el.onended = function() { AU.playing = false; updateAudioUI(); };
  AU.el.onerror = function() { AU.playing = false; toast('Audio indisponible pour cette sourate'); updateAudioUI(); };
  AU.el.play().then(function() { updateAudioUI(); }).catch(function() { AU.playing = false; toast('Erreur lecture audio'); });
}
function stopAudio(){
  if(AU.el){AU.el.pause();AU.el.src='';AU.el=null;}
  AU.playing=false;AU.surah=0;AU.loaded=false;
  var bar=document.getElementById('audioBar');if(bar)bar.classList.remove('show');
  closeFP();updateAudioUI();
}
function seekA(d){if(!AU.el)return;AU.el.currentTime=Math.max(0,Math.min(AU.el.duration||0,AU.el.currentTime+d));}
function seekClick(e,el){if(!AU.el||!AU.el.duration)return;var r=el.getBoundingClientRect();AU.el.currentTime=((e.clientX-r.left)/r.width)*AU.el.duration;}
function prevSurah(){if(!AU.surah)return;var n=Math.max(1,AU.surah-1);if(AU.el){AU.el.pause();AU.el=null;}AU.playing=false;playAudio(n);}
function nextSurah(){if(!AU.surah)return;var n=Math.min(114,AU.surah+1);if(AU.el){AU.el.pause();AU.el=null;}AU.playing=false;playAudio(n);}
function syncAudio(){
  if(!AU.el)return;
  var p=AU.el.duration?(AU.el.currentTime/AU.el.duration*100):0;
  ['aProgFill','fpProgFill','qvProg'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.width=p+'%';});
  ['aCur','fpCur'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=fmtT(AU.el.currentTime);});
  ['aDur','fpDur'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=fmtT(AU.el.duration);});
  var timeEl=document.getElementById('qvTime');
  if(timeEl) timeEl.textContent = fmtT(AU.el.currentTime)+' / '+fmtT(AU.el.duration);
}
function fmtT(s){if(!s||!isFinite(s))return'0:00';return Math.floor(s/60)+':'+(Math.floor(s%60)+'').padStart(2,'0');}

/* ═══════════════════════════════════════
   SKY / CANVAS
═══════════════════════════════════════ */
var skyAnim=null, skyStars=[], skyClouds=[], moonAngle=0;
function initSky(mode) {
  skyMode = mode;
  var c = document.getElementById('sky'); if (!c) return;
  c.width = window.innerWidth; c.height = window.innerHeight;
  if (mode === 'night' && !skyStars.length) {
    for (var i = 0; i < 240; i++) skyStars.push({ x:Math.random(), y:Math.random()*0.9, r:0.2+Math.random()*0.7, tw:Math.random()*Math.PI*2, sp:0.012+Math.random()*0.04, mv:Math.random()>0.7, vx:(Math.random()-0.5)*0.0002 });
  }
  if (mode === 'day' && !skyClouds.length) {
    for (var j = 0; j < 7; j++) skyClouds.push({ x:Math.random()*1.4-0.2, y:0.04+Math.random()*0.3, w:0.08+Math.random()*0.14, h:0.03+Math.random()*0.035, sp:0.00006+Math.random()*0.0001, a:0.45+Math.random()*0.3 });
  }
  if (skyAnim) cancelAnimationFrame(skyAnim);
  animateSky();
}
function animateSky() {
  var c = document.getElementById('sky'); if (!c) return;
  var ctx = c.ctx || (c.ctx = c.getContext('2d'));
  var W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);
  if (skyMode === 'night') {
    var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#050505'); bg.addColorStop(1, '#080808');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    skyStars.forEach(function(s) {
      s.tw += s.sp; if (s.mv) { s.x += s.vx; if (s.x > 1) s.x = 0; if (s.x < 0) s.x = 1; }
      var a = 0.28 + Math.sin(s.tw) * 0.38;
      ctx.beginPath(); ctx.arc(s.x*W, s.y*H, s.r, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(200,225,255,'+a+')'; ctx.fill();
    });
    moonAngle += 0.00006; if (moonAngle > 1) moonAngle = 0;
    var mA = Math.PI + moonAngle * Math.PI, mR = Math.min(W, H) * 0.42;
    var mx = Math.max(26, Math.min(W-26, W/2 + Math.cos(mA)*mR));
    var my = Math.max(18, Math.min(H*0.7, H*0.84 + Math.sin(mA)*mR));
    var gl = ctx.createRadialGradient(mx, my, 0, mx, my, 55); gl.addColorStop(0, 'rgba(160,195,255,.2)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(mx, my, 55, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(mx, my, 17, 0, Math.PI*2); ctx.fillStyle = '#BDD0F8'; ctx.fill();
    ctx.beginPath(); ctx.arc(mx+5, my, 14, 0, Math.PI*2); ctx.fillStyle = 'rgba(3,8,18,.94)'; ctx.fill();
  } else {
    var sb = ctx.createLinearGradient(0, 0, 0, H); sb.addColorStop(0, '#7CC8F8'); sb.addColorStop(1, '#C8E8F8');
    ctx.fillStyle = sb; ctx.fillRect(0, 0, W, H);
    var sH = new Date().getHours() + new Date().getMinutes()/60;
    var sP = Math.max(0, Math.min(1, (sH-6)/14));
    var sA = Math.PI - sP*Math.PI, sR = Math.min(W, H)*0.43;
    var sx = Math.max(26, Math.min(W-26, W/2 + Math.cos(sA)*sR));
    var sy = Math.max(18, Math.min(H*0.65, H*0.84 + Math.sin(sA)*sR));
    var sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 72); sg.addColorStop(0, 'rgba(255,215,40,.6)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 72, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI*2); ctx.fillStyle = '#FFD020'; ctx.fill();
    skyClouds.forEach(function(cl) {
      cl.x += cl.sp; if (cl.x > 1.4) cl.x = -0.3;
      ctx.save(); ctx.globalAlpha = cl.a; ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.beginPath(); ctx.ellipse(cl.x*W, cl.y*H, cl.w*W/2, cl.h*H/2, 0, 0, Math.PI*2); ctx.fill();
      ctx.restore();
    });
  }
  skyAnim = requestAnimationFrame(animateSky);
}
window.addEventListener('resize', function() {
  if (skyAnim) { var c = document.getElementById('sky'); if (c) { c.width = window.innerWidth; c.height = window.innerHeight; delete c.ctx; } }
}, { passive: true });

/* ═══════════════════════════════════════
   ABONNEMENT & PAYWALL
═══════════════════════════════════════ */
function isPremium() {
  if (window._fbSubscription && window._fbSubscription.status === 'active' && window._fbSubscription.expiry > Date.now()) return true;
  var sub = LS('subscription', null);
  if (!sub) return false;
  if (sub.plan === 'lifetime') return true;
  var valid = Date.now() < sub.expiry;
  if (!valid) localStorage.removeItem('subscription');
  return valid;
}
function showPaywallPage(planId, featureName, onBack) {
  var plan = PLANS[planId] || PLANS['starter'];
  var feats = plan.features || [];
  var price = plan.price_yearly ? plan.price_yearly + '€/mois' : (plan.price_monthly + '€/mois');
  var m = document.getElementById('main');
  if (!m) return;
  var p = document.createElement('div'); p.className = 'page'; p.style.cssText = 'animation:pageIn .3s ease-out;max-width:420px;margin:0 auto;padding:40px 20px;text-align:center;';
  p.innerHTML =
    '<div style="margin-bottom:24px;"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold2)" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>'+
    '<h1 style="font-size:1.6rem;font-weight:900;color:var(--fg0);margin-bottom:12px;">'+featureName+'</h1>'+
    '<p style="font-size:1rem;color:var(--fg2);margin-bottom:24px;">Cette fonction est réservée aux abonnés <strong>'+(plan.name||planId)+'</strong>.</p>'+
    '<div style="background:var(--bg2);border:1px solid var(--gold-border);border-radius:16px;padding:20px;margin-bottom:24px;"><div style="font-weight:800;font-size:1.2rem;color:var(--gold);margin-bottom:12px;">À partir de '+price+'</div><ul style="text-align:left;list-style:none;padding:0;">'+feats.map(function(f){return '<li style="font-size:0.9rem;color:var(--fg1);padding:6px 0;border-bottom:1px solid var(--border3);display:flex;align-items:center;gap:8px;"><span style="color:var(--green);font-weight:bold;">✓</span> '+f+'</li>';}).join('')+'</ul></div>'+
    '<button class="btn btn-gold" style="width:100%;margin-bottom:12px;" onclick="navSub(\'shop\')">Voir les abonnements</button>'+
    '<button class="btn btn-ghost" style="width:100%;" onclick="'+(onBack?'nav(\''+onBack+'\')':'history.back()')+'">Retour</button>';
  m.innerHTML = ''; m.appendChild(p);
}
function hasAccess(feature) {
  if (isPremium()) return true;
  var free = ['dash','coran','tracker','outils','plus','shop','settings','contact','dons'];
  return free.indexOf(feature) !== -1;
}
function getUserPlan() {
  if (isPremium()) { var sub = LS('subscription', null); return sub ? (sub.plan || 'Premium') : 'Premium'; }
  return 'Gratuit';
}
function applyTheme(t) {
  S.theme = t;
  document.documentElement.setAttribute('data-theme', t);
  if (t === 'night') { document.body.classList.add('dark'); document.body.classList.remove('light'); }
  else { document.body.classList.add('light'); document.body.classList.remove('dark'); }
  if (typeof initSky === 'function') initSky(t);
  var tb = document.getElementById('themeBtn'); if (tb) tb.textContent = t === 'night' ? '🌙' : '☀️';
  SS('theme', t);
}
function toggleTheme() { S.theme = S.theme === 'night' ? 'day' : 'night'; SS('theme', S.theme); applyTheme(S.theme); }

function setupAC(inputId, listId, onSel) {
  var input = document.getElementById(inputId), list = document.getElementById(listId);
  if (!input || !list) return;
  input.addEventListener('input', function() {
    clearTimeout(_acTimer);
    _acTimer = setTimeout(function() {
      var val = input.value.trim(); if (val.length < 2) { list.innerHTML = ''; return; }
      var results = onSel(val);
      if (results && results.length) {
        list.innerHTML = '';
        results.forEach(function(r) {
          var item = document.createElement('div'); item.className = 'ac-item'; item.textContent = r.text;
          item.addEventListener('click', function() { input.value = r.text; list.innerHTML = ''; if (r.callback) r.callback(); });
          list.appendChild(item);
        });
      } else { list.innerHTML = ''; }
    }, 300);
  });
}

function shareContent(text, title) {
  if (navigator.share) { navigator.share({ title: title || 'MuslimOs', text: text }); }
  else { toast('Partage non supporté sur ce navigateur'); }
}