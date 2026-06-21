var FEMME_ICON_MAP = {
  '🌸': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
  '👤': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>',
  '📚': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  '🌟': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  '✨': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/></svg>',
  '🕊️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12c-3 0-5-2-8-2s-5 2-8 2c0-4 3-8 8-8s8 4 8 8z"/><path d="M15 8c0 2-2 4-4 4s-4-2-4-4"/></svg>',
  '👑': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M2 4l3 12h14l3-12-6 4-4-7-4 7-6-4z"/><path d="M5 16v4h14v-4"/></svg>',
  '⚔️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="2" x2="22" y2="22"/><line x1="22" y1="2" x2="2" y2="22"/><line x1="12" y1="2" x2="12" y2="22"/></svg>',
  '❤️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  '🕌': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><circle cx="12" cy="9" r="2"/></svg>',
  '📖': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  '🌹': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
  '💛': '<svg width="24" height="24" viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  '🌿': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7z"/><path d="M12 16v6"/></svg>',
  '💚': '<svg width="24" height="24" viewBox="0 0 24 24" fill="var(--green)" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  '🌺': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
  '🦅': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5 4 2 7-6-4-6 4 2-7-5-4h7z"/></svg>',
  '🌙': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  '⭐': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  '🏆': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M8 21h8M12 17v4M6 3h12l1 7a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4L6 3z"/></svg>',
  '🏥': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 12h6M12 9v6"/></svg>',
  '🛡️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V6l8-4z"/></svg>',
  '🦁': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 6v4M12 14v4"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></svg>',
  '✍️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  '🎓': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20v-8l10-6 10 6v8"/><path d="M2 12v6l10 6 10-6v-6"/><circle cx="12" cy="10" r="2"/></svg>',
  '💪': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.5 6.5a3.5 3.5 0 0 0 0 7M17.5 6.5a3.5 3.5 0 0 1 0 7"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/></svg>',
  'default': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>'
};

function getFemmeIcon(iconCode) {
  return FEMME_ICON_MAP[iconCode] || FEMME_ICON_MAP['default'];
}
// … (la suite de femmes.js reste inchangée)

function pgFemmes() {
  if (typeof hasAccess === 'function' && !hasAccess('femmes')) { showPaywallPage('starter', 'Femmes', 'dash'); return; }
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  if (S.femmeSection === 'detail' && S.femmeIdx !== undefined) {
    _renderFemmeDetail(p);
    m.innerHTML = '';
    m.appendChild(p);
    return;
  }

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:32px 20px 24px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0))';
  hero.innerHTML =
    '<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);margin-bottom:8px">نساء</div>' +
    '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Femmes de l\'Islam</h1>' +
    '<p style="font-size:12px;color:var(--fg2);margin:0">Épouses, savantes, guerrières et militantes · 23 figures</p>';
  p.appendChild(hero);

  // ── ONGLETS ──
  var tabWrap = document.createElement('div');
  tabWrap.style.cssText = 'display:flex;gap:8px;padding:12px 16px;border-bottom:1px solid var(--border);position:sticky;top:0;z-index:5;background:var(--bg0)';
  var tabs = [
    { id: 'prophete', label: 'Épouses du Prophète ﷺ' },
    { id: 'grandes', label: 'Grandes figures' }
  ];
  if (!S.femmeType) S.femmeType = 'prophete';
  var tabState = { v: S.femmeType };
  var tabBtns = {};

  tabs.forEach(function (tab) {
    var btn = document.createElement('button');
    btn.className = 'pill' + (tab.id === tabState.v ? ' on' : '');
    btn.textContent = tab.label;
    btn.style.cssText = 'font-weight:700;font-size:12px;padding:8px 18px;';
    btn.addEventListener('click', function () {
      tabState.v = tab.id;
      S.femmeType = tab.id;
      tabs.forEach(function (t2) {
        tabBtns[t2.id].className = 'pill' + (t2.id === tabState.v ? ' on' : '');
      });
      _renderFemList(tabState.v, listZone);
    });
    tabBtns[tab.id] = btn;
    tabWrap.appendChild(btn);
  });
  p.appendChild(tabWrap);

  var listZone = document.createElement('div');
  p.appendChild(listZone);

  // ── RENDU DE LA LISTE ──
  function _renderFemList(type, zone) {
    zone.innerHTML = '';
    var data = type === 'prophete' ? FEMMES_PROPHETE : GRANDES_FEMMES;
    var accent = type === 'prophete' ? 'var(--gold)' : 'var(--blue2)';

    data.forEach(function (f, idx) {
      var delay = idx * 40;

      var card = document.createElement('div');
      card.style.cssText =
        'opacity:0;transform:translateY(12px);transition:opacity .35s ' + delay + 'ms ease,transform .35s ' + delay + 'ms ease;';

      var iconSvg = getFemmeIcon(f.icon);

      if (idx === 0 && type === 'prophete') {
        // Khadijah en grand
        card.style.cssText += 'margin:16px 16px 4px;cursor:pointer;';
        var inner = document.createElement('div');
        inner.style.cssText =
          'padding:20px 18px;border-radius:16px;background:linear-gradient(160deg, var(--gold-bg), transparent);' +
          'border:1.5px solid var(--gold-border);position:relative;overflow:hidden;transition:all .2s;';
        inner.addEventListener('mouseenter', function () {
          this.style.borderColor = 'var(--gold)';
          this.style.transform = 'translateY(-2px)';
        });
        inner.addEventListener('mouseleave', function () {
          this.style.borderColor = 'var(--gold-border)';
          this.style.transform = 'none';
        });

        var iBg = document.createElement('div');
        iBg.style.cssText = 'position:absolute;top:-30px;right:-30px;width:130px;height:130px;background:radial-gradient(circle, var(--gold-bg), transparent 70%);pointer-events:none;';
        inner.appendChild(iBg);

        var iTop = document.createElement('div');
        iTop.style.cssText = 'display:flex;align-items:center;gap:14px;margin-bottom:12px;';
        var iAv = document.createElement('div');
        iAv.style.cssText = 'width:64px;height:64px;border-radius:50%;background:var(--gold-bg);border:2px solid var(--gold-border);display:flex;align-items:center;justify-content:center;font-size:1.8rem;flex-shrink:0;';
        iAv.innerHTML = iconSvg;
        var iInfo = document.createElement('div');
        var iName = document.createElement('div');
        iName.style.cssText = 'font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;line-height:1.1;word-wrap:break-word;overflow-wrap:break-word;';
        iName.textContent = f.name;
        var iAr = document.createElement('div');
        iAr.style.cssText = 'font-family:var(--font-ar);font-size:.9rem;color:var(--gold2);direction:rtl;margin-top:2px;word-wrap:break-word;overflow-wrap:break-word;';
        iAr.textContent = f.ar || '';
        var iTitle = document.createElement('span');
        iTitle.style.cssText = 'display:inline-block;margin-top:4px;font-size:.55rem;font-weight:800;padding:2px 8px;border-radius:10px;text-transform:uppercase;letter-spacing:.6px;color:var(--gold2);background:var(--gold-bg);border:1px solid var(--gold-border);';
        iTitle.textContent = f.title || '';
        iInfo.appendChild(iName);
        if (f.ar) iInfo.appendChild(iAr);
        iInfo.appendChild(iTitle);
        iTop.appendChild(iAv);
        iTop.appendChild(iInfo);
        inner.appendChild(iTop);

        if (f.virtues || f.desc) {
          var iD = document.createElement('div');
          iD.style.cssText = 'font-size:.8rem;color:var(--fg2);line-height:1.65;border-top:1px solid var(--gold-border);padding-top:10px;word-wrap:break-word;overflow-wrap:break-word;';
          iD.textContent = (f.virtues || f.desc || '').substring(0, 140) + '…';
          inner.appendChild(iD);
        }

        var iChev = document.createElement('div');
        iChev.style.cssText = 'text-align:right;margin-top:8px;font-size:.7rem;color:var(--gold2);font-weight:700;';
        iChev.textContent = 'Biographie complète →';
        inner.appendChild(iChev);

        card.appendChild(inner);
        card.addEventListener('click', (function (i2, t2) {
          return function () {
            var mainEl = document.getElementById('main');
            if (mainEl) S.femmeScrollPos = mainEl.scrollTop;
            S.femmeSection = 'detail';
            S.femmeIdx = i2;
            S.femmeType = t2;
            pgFemmes();
          };
        })(idx, type));
      } else {
        // Ligne de connexion + carte compacte
        card.style.cssText += 'display:flex;align-items:stretch;padding:0 20px;';

        var connector = document.createElement('div');
        connector.style.cssText = 'display:flex;flex-direction:column;align-items:center;margin-right:14px;flex-shrink:0;padding-top:16px;';
        var dot = document.createElement('div');
        dot.style.cssText = 'width:7px;height:7px;border-radius:50%;background:' + accent + ';border:1.5px solid ' + accent + ';flex-shrink:0;';
        var line = document.createElement('div');
        line.style.cssText = 'width:1px;flex:1;background:linear-gradient(to bottom, ' + accent + '40, transparent);margin-top:4px;';
        connector.appendChild(dot);
        connector.appendChild(line);

        var row = document.createElement('div');
        row.style.cssText = 'flex:1;padding:12px 0;border-bottom:1px solid var(--border3);cursor:pointer;transition:opacity .15s;';
        row.addEventListener('mouseenter', function () { this.style.opacity = '.75'; });
        row.addEventListener('mouseleave', function () { this.style.opacity = '1'; });

        var rTop = document.createElement('div');
        rTop.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:3px;';
        var rIco = document.createElement('span');
        rIco.style.cssText = 'font-size:1.1rem;opacity:.8;display:inline-flex;align-items:center;';
        rIco.innerHTML = iconSvg;
        var rName = document.createElement('span');
        rName.style.cssText = 'font-size:1rem;font-weight:800;color:var(--fg0);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        rName.textContent = f.name;
        var rDates = document.createElement('span');
        rDates.style.cssText = 'font-size:.55rem;font-weight:800;padding:2px 7px;border-radius:8px;text-transform:uppercase;letter-spacing:.6px;color:' + accent + ';background:' + accent + '15;border:1px solid ' + accent + '30;flex-shrink:0;';
        rDates.textContent = f.dates || '';
        rTop.appendChild(rIco);
        rTop.appendChild(rName);
        rTop.appendChild(rDates);

        var rSub = document.createElement('div');
        rSub.style.cssText = 'font-size:.7rem;color:var(--fg3);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;';
        rSub.textContent = (f.virtues || f.role || f.desc || '').substring(0, 100);

        row.appendChild(rTop);
        row.appendChild(rSub);
        row.addEventListener('click', (function (i3, t3) {
          return function () {
            var mainEl = document.getElementById('main');
            if (mainEl) S.femmeScrollPos = mainEl.scrollTop;
            S.femmeSection = 'detail';
            S.femmeIdx = i3;
            S.femmeType = t3;
            pgFemmes();
          };
        })(idx, type));

        card.appendChild(connector);
        card.appendChild(row);
      }

      zone.appendChild(card);

      requestAnimationFrame(function () {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    });

    var pad = document.createElement('div');
    pad.style.cssText = 'height:80px';
    zone.appendChild(pad);

    if (S.femmeScrollPos) {
      setTimeout(function () {
        var mainEl = document.getElementById('main');
        if (mainEl) {
          mainEl.scrollTop = S.femmeScrollPos;
          S.femmeScrollPos = 0;
        }
      }, 100);
    }
  }

  _renderFemList(tabState.v, listZone);
  m.innerHTML = '';
  m.appendChild(p);
}

function _renderFemmeDetail(p) {
  var data = S.femmeType === 'prophete' ? FEMMES_PROPHETE : GRANDES_FEMMES;
  var f = data[parseInt(S.femmeIdx) || 0];
  if (!f) { S.femmeSection = null; pgFemmes(); return; }
  var accent = S.femmeType === 'prophete' ? 'var(--gold)' : 'var(--blue2)';
  var iconSvg = getFemmeIcon(f.icon);

  // Bouton retour
  var backBtn = document.createElement('button');
  backBtn.style.cssText = 'margin:16px 0 8px 16px;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.8rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  backBtn.innerHTML = '← Toutes les femmes';
  backBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
  backBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg1)'; });
  backBtn.addEventListener('click', function () {
    S.femmeSection = null;
    pgFemmes();
  });
  p.appendChild(backBtn);

  // Carte d'identité
  var hero = document.createElement('div');
  hero.style.cssText = 'margin:12px 16px;padding:22px 20px;border-radius:18px;background:linear-gradient(160deg, var(--gold-bg), transparent);border:1.5px solid var(--gold-border);position:relative;overflow:hidden;';
  var hBg = document.createElement('div');
  hBg.style.cssText = 'position:absolute;top:-50px;right:-50px;width:180px;height:180px;background:radial-gradient(circle, var(--gold-bg), transparent 70%);pointer-events:none;';
  hero.appendChild(hBg);

  var hTop = document.createElement('div');
  hTop.style.cssText = 'display:flex;align-items:center;gap:16px;margin-bottom:14px;';
  var hAv = document.createElement('div');
  hAv.style.cssText = 'width:60px;height:60px;border-radius:50%;background:var(--gold-bg);border:2px solid var(--gold-border);display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0;';
  hAv.innerHTML = iconSvg;
  var hInfo = document.createElement('div');
  var hName = document.createElement('div');
  hName.style.cssText = 'font-size:1.2rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin-bottom:3px;word-wrap:break-word;overflow-wrap:break-word;';
  hName.textContent = f.name;
  var hAr = document.createElement('div');
  hAr.style.cssText = 'font-family:var(--font-ar);font-size:.95rem;color:var(--gold2);direction:rtl;word-wrap:break-word;overflow-wrap:break-word;';
  hAr.textContent = f.ar || '';
  var hBadge = document.createElement('span');
  hBadge.style.cssText = 'display:inline-block;margin-top:5px;font-size:.55rem;font-weight:800;padding:2px 10px;border-radius:12px;text-transform:uppercase;letter-spacing:.7px;color:var(--gold2);background:var(--gold-bg);border:1px solid var(--gold-border);';
  hBadge.textContent = (f.title || '') + (f.dates ? ' · ' + f.dates : '');
  hInfo.appendChild(hName);
  if (f.ar) hInfo.appendChild(hAr);
  hInfo.appendChild(hBadge);
  hTop.appendChild(hAv);
  hTop.appendChild(hInfo);
  hero.appendChild(hTop);

  if (f.desc) {
    var hDesc = document.createElement('div');
    hDesc.style.cssText = 'font-size:.85rem;color:var(--fg1);line-height:1.8;border-top:1px solid var(--gold-border);padding-top:14px;word-wrap:break-word;overflow-wrap:break-word;';
    hDesc.textContent = f.desc;
    hero.appendChild(hDesc);
  }
  p.appendChild(hero);

  // ── Sections informatives ──
  function addSection(title, content, accentColor) {
    if (!content || !content.trim()) return;
    var sec = document.createElement('div');
    sec.style.cssText = 'margin:16px 16px 8px;';
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:10px;';
    var bar = document.createElement('div');
    bar.style.cssText = 'width:3px;height:16px;border-radius:2px;background:' + accentColor + ';flex-shrink:0;';
    var hTitle = document.createElement('div');
    hTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;';
    hTitle.textContent = title;
    head.appendChild(bar);
    head.appendChild(hTitle);
    sec.appendChild(head);

    var body = document.createElement('div');
    body.style.cssText = 'padding:14px 16px;background:var(--bg2);border:1px solid var(--border3);border-radius:14px;font-size:.85rem;color:var(--fg1);line-height:1.8;word-wrap:break-word;overflow-wrap:break-word;';
    body.textContent = content;
    sec.appendChild(body);
    p.appendChild(sec);
  }

  addSection('Vertus', f.virtues, accent);
  addSection('Œuvres & Écrits', f.works, accent);
  addSection('Rôle & Contribution', f.role, accent);

  // ── Citations ──
  if (f.quotes || f.quote) {
    var qSec = document.createElement('div');
    qSec.style.cssText = 'margin:16px 16px 8px;';
    var qHead = document.createElement('div');
    qHead.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:10px;';
    var qBar = document.createElement('div');
    qBar.style.cssText = 'width:3px;height:16px;border-radius:2px;background:' + accent + ';flex-shrink:0;';
    var qTitle = document.createElement('div');
    qTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;';
    qTitle.textContent = 'Citations';
    qHead.appendChild(qBar);
    qHead.appendChild(qTitle);
    qSec.appendChild(qHead);

    var quotesList = f.quotes ? f.quotes.split(' — ') : [f.quote];
    quotesList.forEach(function (q) {
      if (!q.trim()) return;
      var qCard = document.createElement('div');
      qCard.style.cssText = 'padding:12px 14px;background:' + accent + '08;border-left:3px solid ' + accent + ';border-radius:8px;margin-bottom:8px;font-size:.85rem;color:var(--fg1);line-height:1.7;font-style:italic;word-wrap:break-word;overflow-wrap:break-word;';
      qCard.textContent = '“' + q.trim() + '”';
      qSec.appendChild(qCard);
    });
    p.appendChild(qSec);
  }

  // ── Où trouver leurs histoires ──
  var where = document.createElement('div');
  where.style.cssText = 'margin:20px 16px;padding:14px 16px;background:var(--bg2);border:1px solid var(--border3);border-radius:14px;';
  var whereTitle = document.createElement('div');
  whereTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;';
  whereTitle.textContent = 'Pour en savoir plus';
  var whereText = document.createElement('div');
  whereText.style.cssText = 'font-size:.8rem;color:var(--fg2);line-height:1.6;word-wrap:break-word;overflow-wrap:break-word;';
  whereText.innerHTML = 'Retrouvez leurs récits dans les ouvrages de <strong style="color:var(--gold2)">la Sîra</strong>, les recueils de hadiths authentiques ainsi que dans des biographies modernes comme <strong style="color:var(--gold2)">"Les Femmes de l\'Islam"</strong> ou <strong style="color:var(--gold2)">"Grandes figures féminines de l\'Islam"</strong>.';
  where.appendChild(whereTitle);
  where.appendChild(whereText);
  p.appendChild(where);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:80px';
  p.appendChild(pad);
}