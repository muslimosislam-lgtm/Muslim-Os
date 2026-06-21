/* MuslimOs — ui (version stable mobile + thème adaptatif + ciel jour/nuit) */
var skyAnim = null, skyStars = [], skyMode = 'night', skyClouds = [], sunAngle = 0;

function renderDock() {
  var dock = document.getElementById('dock');
  if (!dock) return;
  dock.innerHTML = '';
  var activeId = S.page;
  var items = DOCK_ITEMS.filter(function(d) { return d.id !== 'coranvideo'; });
  items.forEach(function(item) {
    var isActive = activeId === item.id ||
      (S.sub && S.sub === item.id) ||
      (item.id === 'coran' && (activeId === 'coran' || activeId === 'coranvideo' || activeId === 'coranwatch'));
    var btn = document.createElement('button');
    btn.className = 'dk' + (isActive ? ' active' : '');
    var icoDiv = document.createElement('div');
    icoDiv.style.cssText = 'display:flex;align-items:center;justify-content:center;width:24px;height:24px';
    icoDiv.innerHTML = item.ico;
    var lbl = document.createElement('span');
    lbl.textContent = item.l;
    btn.appendChild(icoDiv);
    btn.appendChild(lbl);
    btn.addEventListener('click', function() {
      if (item.id === 'coran') nav('coran');
      else nav(item.id);
    });
    dock.appendChild(btn);
  });
}

function renderPCSb() {
  var el = document.getElementById('pcSb');
  if (!el) return;
  var existing = el.querySelectorAll('.sb-item');
  if (existing.length > 0) {
    var activeId = S.sub || S.page;
    existing.forEach(function(item) {
      var id = item.getAttribute('data-id');
      if (id) item.className = 'sb-item' + (id === activeId || id === (MAIN_MAP[activeId] || activeId) ? ' active' : '');
    });
    return;
  }
  makeSbItems(el);
}

function renderMobSb() {
  var el = document.getElementById('mobSb');
  if (!el) return;
  el.innerHTML = '';
  try { makeSbItems(el); } catch (e) {
    el.innerHTML = '<div style="color:var(--fg1);padding:20px">Erreur sidebar: ' + e.message + '</div>';
    console.error('renderMobSb error:', e);
  }
}

function makeSbItems(el) {
  if (el.id === 'mobSb') {
    var closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = 'position:absolute; top:12px; right:12px; background:none; border:none; color:var(--fg1); font-size:1.4rem; cursor:pointer; z-index:10';
    closeBtn.addEventListener('click', function(e) { e.stopPropagation(); closeMob(); });
    el.appendChild(closeBtn);
  }

  var logo = '<img src="icon-192.png" style="width:32px; height:32px; border-radius:6px">';
  var hdr = document.createElement('div'); hdr.className = 'sb-brand';
  var logoWrap = document.createElement('div'); logoWrap.className = 'sb-logo'; logoWrap.innerHTML = logo;
  var brandText = document.createElement('div'); brandText.className = 'sb-brand-text';
  var nm = document.createElement('div'); nm.className = 'sb-name'; nm.textContent = 'MuslimOs';
  var tg = document.createElement('div'); tg.className = 'sb-tagline'; tg.textContent = 'Plateforme islamique';
  brandText.appendChild(nm); brandText.appendChild(tg);
  hdr.appendChild(logoWrap); hdr.appendChild(brandText); el.appendChild(hdr);

  var scroll = document.createElement('div'); scroll.className = 'sb-scroll';
  var activeId = S.sub || S.page;

  if (typeof SB_NAV === 'undefined' || !Array.isArray(SB_NAV)) {
    var msg = document.createElement('div'); msg.style.cssText = 'padding:20px;color:var(--fg2);font-size:14px';
    msg.textContent = 'Navigation indisponible'; scroll.appendChild(msg); el.appendChild(scroll); return;
  }

  SB_NAV.forEach(function(item) {
    if (item.sec) {
      var s = document.createElement('div'); s.className = 'sb-sec'; s.textContent = item.sec;
      if (el.id === 'mobSb') { s.style.opacity = '1'; s.style.color = 'var(--fg2)'; }
      scroll.appendChild(s); return;
    }
    var d = document.createElement('div');
    d.className = 'sb-item' + (activeId === item.id ? ' active' : '');
    d.setAttribute('data-id', item.id);
    var ico = document.createElement('div'); ico.className = 'sb-ico';
    if (typeof item.ico === 'string') ico.innerHTML = item.ico;
    var lbl = document.createElement('span'); lbl.className = 'sb-label'; lbl.textContent = item.l;
    if (el.id === 'mobSb') { ico.style.color = 'var(--fg1)'; d.style.color = 'var(--fg0)'; lbl.style.opacity = '1'; lbl.style.display = 'block'; }
    d.appendChild(ico); d.appendChild(lbl);
    d.addEventListener('click', function() { navSub(item.id); if (el.id === 'mobSb') closeMob(); });
    scroll.appendChild(d);
  });
  el.appendChild(scroll);

  var userZone = document.createElement('div'); userZone.className = 'sb-user';
  var plan2 = getUserPlan() || 'Gratuit';
  var avWrap = document.createElement('div'); avWrap.className = 'sb-user-av';
  var avInner = document.createElement('div'); avInner.className = 'sb-user-av-inner';
  var savedPhoto = LS('profilePhoto', null);
  if (savedPhoto) avInner.innerHTML = '<img src="' + savedPhoto + '">';
  else avInner.innerHTML = '<img src="icon-192.png" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';
  avWrap.appendChild(avInner);
  var uinfo = document.createElement('div'); uinfo.className = 'sb-user-info';
  var uname = document.createElement('div'); uname.className = 'sb-user-name';
  uname.textContent = (window.fbCurrentUser && (window.fbCurrentUser.displayName || window.fbCurrentUser.email || '').split('@')[0]) || 'Mon compte';
  var uplan = document.createElement('div'); uplan.className = 'sb-user-plan'; uplan.textContent = plan2;
  uinfo.appendChild(uname); uinfo.appendChild(uplan);
  userZone.appendChild(avWrap); userZone.appendChild(uinfo);
  userZone.addEventListener('click', function() { navSub('settings'); if (el.id === 'mobSb') closeMob(); });
  el.appendChild(userZone);

  if (el.id === 'mobSb') {
    var texts = el.querySelectorAll('.sb-label, .sb-tagline, .sb-name, .sb-sec, .sb-user-info, .sb-badge');
    texts.forEach(function(t) { t.style.opacity = '1'; t.style.display = ''; });
  }
}

function openMob() {
  var sb = document.getElementById('mobSb'); var bg = document.getElementById('mobBg');
  if (sb) sb.classList.add('show'); if (bg) bg.classList.add('show');
}

function closeMob() {
  var sb = document.getElementById('mobSb'); var bg = document.getElementById('mobBg');
  if (sb) sb.classList.remove('show'); if (bg) bg.classList.remove('show');
}

(function() {
  var backdrop = document.getElementById('mobBg');
  if (backdrop) backdrop.addEventListener('click', closeMob);
  else document.addEventListener('DOMContentLoaded', function() {
    var bg = document.getElementById('mobBg'); if (bg) bg.addEventListener('click', closeMob);
  });
})();

document.addEventListener('DOMContentLoaded', function() { renderMobSb(); });

// ══ AUDIO ══
function updateAudioUI() {
  var bar = document.getElementById('audioBar');
  if (!bar) return;

  if (AU.surah && AU.el) {
    bar.style.display = 'flex';
    var sr = SOURATES[AU.surah - 1];
    var n = document.getElementById('aName');
    if (n) n.textContent = (sr ? sr.fr + ' · ' : '') + ' Hani Ar‑Rifai';
    var ft = document.getElementById('fpTitle');
    if (ft) ft.textContent = sr ? sr.fr : 'Sourate ' + AU.surah;
  } else {
    bar.style.display = 'none';
  }

  ['aPlayBtn', 'fpPlayBtn'].forEach(function(id) {
    var e = document.getElementById(id); if (e) e.innerHTML = AU.playing ? PAUSE_SVG : PLAY_SVG;
  });
  ['aPlayIco', 'fpPlayIco'].forEach(function(id) {
    var e = document.getElementById(id); if (e) e.style.display = 'none';
  });
  document.querySelectorAll('.surah-play').forEach(function(b) {
    var num = parseInt(b.getAttribute('data-n'));
    b.classList.toggle('on', num === AU.surah && AU.playing);
    b.innerHTML = num === AU.surah && AU.playing ? PAUSE_SVG : PLAY_SVG;
  });
}

function toggleAudio() {
  if (!AU.el || !AU.surah) return;
  if (AU.playing) { AU.el.pause(); AU.playing = false; }
  else { AU.el.play(); AU.playing = true; }
  updateAudioUI();
}

// ⭐️ Clic sur la barre → ouvrir la sourate en conservant l'audio
(function() {
  document.addEventListener('click', function(e) {
    var bar = document.getElementById('audioBar');
    if (!bar || bar.style.display !== 'flex') return;
    if (e.target.closest('button')) return;
    if (bar.contains(e.target)) {
      if (AU.surah && typeof pgCoranWatch === 'function') {
        pgCoranWatch(AU.surah, true);
      }
    }
  });

  var closeBtn = document.getElementById('audioCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (AU.el) { AU.el.pause(); AU.playing = false; }
      var bar = document.getElementById('audioBar');
      if (bar) bar.style.display = 'none';
      updateAudioUI();
    });
  }
})();

function makeSubHdr(title, backFn, rightEl) {
  var div = document.createElement('div'); div.className = 'sub-hdr';
  div.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--bg0);border-bottom:1px solid var(--border3);position:sticky;top:0;z-index:8;min-height:48px;';
  var back = document.createElement('button'); back.className = 'back';
  back.style.cssText = 'background:none;border:none;color:var(--fg2);font-size:16px;cursor:pointer;padding:4px 8px;display:flex;align-items:center;';
  back.textContent = '←';
  back.addEventListener('click', function(e) { e.stopPropagation(); if (typeof backFn === 'function') backFn(); });
  div.appendChild(back);
  var titleEl = document.createElement('span'); titleEl.className = 'sub-hdr-title';
  titleEl.style.cssText = 'flex:1;font-size:0.9rem;font-weight:700;color:var(--fg0);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
  titleEl.textContent = title || ''; div.appendChild(titleEl);
  if (rightEl) { rightEl.style.flexShrink = '0'; div.appendChild(rightEl); }
  return div;
}

// Placeholders (si pas définis ailleurs)
function showOnboarding() {}
function showProfileSelector(user, profiles) {}
function showProfilePanel(prof, profiles, renderFn, user) {}
function showPin(msg, onOk) {}

// ══ SKY ══
function initSky(mode) {
  skyMode = mode;
  var c = document.getElementById('sky');
  if (!c) return;
  c.width = window.innerWidth;
  c.height = window.innerHeight;

  if (mode === 'night' && !skyStars.length) {
    for (var i = 0; i < 240; i++) {
      skyStars.push({
        x: Math.random(),
        y: Math.random() * 0.9,
        r: 0.2 + Math.random() * 0.7,
        tw: Math.random() * Math.PI * 2,
        sp: 0.012 + Math.random() * 0.04,
        mv: Math.random() > 0.7,
        vx: (Math.random() - 0.5) * 0.0002
      });
    }
  }

  if (mode === 'day' && !skyClouds.length) {
    for (var j = 0; j < 7; j++) {
      skyClouds.push({
        x: Math.random() * 1.4 - 0.2,
        y: 0.04 + Math.random() * 0.3,
        w: 0.08 + Math.random() * 0.14,
        h: 0.03 + Math.random() * 0.035,
        sp: 0.00006 + Math.random() * 0.0001,
        a: 0.45 + Math.random() * 0.3
      });
    }
  }

  if (skyAnim) cancelAnimationFrame(skyAnim);
  animateSky();
}

function animateSky() {
  var c = document.getElementById('sky');
  if (!c) return;
  var ctx = c.ctx || (c.ctx = c.getContext('2d'));
  var W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);

  if (skyMode === 'night') {
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#050505');
    bg.addColorStop(1, '#080808');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    skyStars.forEach(function(s) {
      s.tw += s.sp;
      if (s.mv) { s.x += s.vx; if (s.x > 1) s.x = 0; if (s.x < 0) s.x = 1; }
      var a = 0.28 + Math.sin(s.tw) * 0.38;
      ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,225,255,' + a + ')'; ctx.fill();
    });

    var moonPhase = (new Date().getHours() + new Date().getMinutes() / 60);
    moonPhase = moonPhase >= 20 ? (moonPhase - 20) / 9 : moonPhase <= 5 ? (moonPhase + 4) / 9 : 0;
    var mA = Math.PI + moonPhase * Math.PI, mR = Math.min(W, H) * 0.42;
    var mx = Math.max(26, Math.min(W - 26, W / 2 + Math.cos(mA) * mR));
    var my = Math.max(18, Math.min(H * 0.7, H * 0.84 + Math.sin(mA) * mR));
    var gl = ctx.createRadialGradient(mx, my, 0, mx, my, 55);
    gl.addColorStop(0, 'rgba(160,195,255,.2)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(mx, my, 55, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(mx, my, 17, 0, Math.PI * 2); ctx.fillStyle = '#BDD0F8'; ctx.fill();
    ctx.beginPath(); ctx.arc(mx + 5, my, 14, 0, Math.PI * 2); ctx.fillStyle = 'rgba(3,8,18,.94)'; ctx.fill();
  } else {
    var sb = ctx.createLinearGradient(0, 0, 0, H);
    sb.addColorStop(0, '#7CC8F8'); sb.addColorStop(1, '#C8E8F8');
    ctx.fillStyle = sb; ctx.fillRect(0, 0, W, H);
    var sH = new Date().getHours() + new Date().getMinutes() / 60;
    var sP = Math.max(0, Math.min(1, (sH - 6) / 14));
    var sA = Math.PI - sP * Math.PI, sR = Math.min(W, H) * 0.43;
    var sx = Math.max(26, Math.min(W - 26, W / 2 + Math.cos(sA) * sR));
    var sy = Math.max(18, Math.min(H * 0.65, H * 0.84 + Math.sin(sA) * sR));
    var sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 72);
    sg.addColorStop(0, 'rgba(255,215,40,.6)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 72, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI * 2); ctx.fillStyle = '#FFD020'; ctx.fill();
    skyClouds.forEach(function(cl) {
      cl.x += cl.sp; if (cl.x > 1.4) cl.x = -0.3;
      ctx.save(); ctx.globalAlpha = cl.a; ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.beginPath(); ctx.ellipse(cl.x * W, cl.y * H, cl.w * W / 2, cl.h * H / 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cl.x * W - cl.w * W * 0.2, cl.y * H + cl.h * H * 0.12, cl.w * W * 0.28, cl.h * H * 0.34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cl.x * W + cl.w * W * 0.2, cl.y * H + cl.h * H * 0.1, cl.w * W * 0.3, cl.h * H * 0.32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }
  skyAnim = requestAnimationFrame(animateSky);
}

window.addEventListener('resize', function() {
  if (skyAnim) {
    var c = document.getElementById('sky');
    if (c) { c.width = window.innerWidth; c.height = window.innerHeight; delete c.ctx; }
  }
}, { passive: true });

// ══ STYLES MOBILES ══
(function() {
  var ms = document.createElement('style');
  ms.textContent = `@media (max-width:859px){
    .modal{max-width:90%!important;min-width:85%!important;padding:20px 16px!important}
    .modal-bg{padding:12px!important}
    #floatingMenuBtn{padding:10px 12px!important;width:44px!important;height:44px!important;display:flex!important;align-items:center;justify-content:center}
    #floatingMenuBtn svg{width:24px!important;height:24px!important}
    .page{padding:12px 10px 80px!important}
    .page-hero{padding:14px 12px!important}
    .row{padding:10px 12px!important}
    .sub-hdr{padding:8px 12px!important}
    .st-row{padding:11px 12px!important}
    .st-hero{padding:16px 14px!important}
    .st-sec{margin:0 8px 12px!important}
    .btn{font-size:.9rem!important;padding:12px 18px!important;min-height:44px!important}
    .btn-sm{padding:10px 14px!important;min-height:40px!important}
    .dk{padding:8px 2px!important}
    .dk svg{width:24px!important;height:24px!important}
    .dk span{font-size:.6rem!important}
    .surah-name,.had-txt,.hadith-fr,.hadith-ar,.scholar-desc,.verse-fr,.j-preview,.j-title,.row-title{word-wrap:break-word!important;overflow-wrap:break-word!important;hyphens:auto!important}
    .qibla-compass{width:80vw!important;max-width:320px!important;height:auto!important;aspect-ratio:1/1!important}
    .wd-dot.miss{background:var(--border2)!important}
    .wd-dot{width:6px!important;height:6px!important}
    *{touch-action:manipulation!important}
  }`;
  document.head.appendChild(ms);
})();