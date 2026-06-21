/* MuslimOs — pages/scholars (version finale avec conservation du scroll) */
function pgScholars() {
  if (typeof hasAccess === 'function' && !hasAccess('scholars')) { showPaywallPage('starter', 'Savants', 'dash'); return; }
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  if (S.selectedScholar !== undefined && S.selectedScholar !== null) {
    _renderScholarDetail(p, S.selectedScholar);
    m.innerHTML = '';
    m.appendChild(p);
    return;
  }

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:32px 20px 24px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0))';
  hero.innerHTML =
    '<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);margin-bottom:8px">العلماء</div>' +
    '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Les Savants de l\'Islam</h1>' +
    '<p style="font-size:12px;color:var(--fg2);margin:0">Du Prophète ﷺ aux savants contemporains · 27 figures</p>';
  p.appendChild(hero);

  // ── LIGNE DU TEMPS ──
  var timeline = document.createElement('div');
  timeline.style.cssText = 'padding:20px 16px 32px';

  var ERA_ORDER = ['Prophète', 'Compagnon', 'Savant', 'Réformateur', 'Penseur', 'Savant vivant'];
  var ERA_LABELS = {
    'Prophète': 'Le Prophète ﷺ',
    'Compagnon': 'Les Compagnons',
    'Savant': 'Les Grands Savants',
    'Réformateur': 'Les Réformateurs',
    'Penseur': 'Les Penseurs',
    'Savant vivant': 'Savants contemporains'
  };
  var ERA_COLORS = {
    'Prophète': '#C49A0A',
    'Compagnon': '#6E9EE8',
    'Savant': '#28B87A',
    'Réformateur': '#CC8030',
    'Penseur': '#9B59B6',
    'Savant vivant': '#E74C3C'
  };

  ERA_ORDER.forEach(function (era) {
    var scholars = SCHOLARS_DATA.filter(function (s) { return s.era === era; });
    if (!scholars.length) return;

    var eraColor = ERA_COLORS[era];
    var isProphet = era === 'Prophète';

    // En-tête d'ère
    var eraHeader = document.createElement('div');
    eraHeader.style.cssText =
      'display:flex;align-items:center;gap:12px;margin-bottom:12px;padding-top:' + (isProphet ? '0' : '24px') + ';';
    var eraLine = document.createElement('div');
    eraLine.style.cssText = 'flex:1;height:1px;background:linear-gradient(to right, ' + eraColor + '40, transparent);';
    var eraTag = document.createElement('div');
    eraTag.style.cssText =
      'font-size:.6rem;font-weight:800;padding:4px 12px;border-radius:20px;text-transform:uppercase;letter-spacing:.8px;' +
      'color:' + eraColor + ';background:' + eraColor + '15;border:1px solid ' + eraColor + '30;white-space:nowrap;flex-shrink:0;';
    eraTag.textContent = ERA_LABELS[era];
    eraHeader.appendChild(eraLine);
    eraHeader.appendChild(eraTag);
    timeline.appendChild(eraHeader);

    scholars.forEach(function (scholar, idx) {
      var si = SCHOLARS_DATA.indexOf(scholar);

      var card = document.createElement('div');
      card.style.cssText = 'opacity:0;transform:translateY(12px);transition:opacity .35s ease,transform .35s ease;';

      if (isProphet && idx === 0) {
        // ── Carte spéciale pour le Prophète ﷺ ──
        var inner = document.createElement('div');
        inner.style.cssText =
          'padding:20px 18px;border-radius:16px;background:linear-gradient(160deg, ' + eraColor + '12, ' + eraColor + '04);' +
          'border:1.5px solid ' + eraColor + '40;position:relative;overflow:hidden;cursor:pointer;transition:all .2s;';
        inner.addEventListener('mouseenter', function () {
          this.style.borderColor = eraColor + '80';
          this.style.transform = 'translateY(-2px)';
        });
        inner.addEventListener('mouseleave', function () {
          this.style.borderColor = eraColor + '40';
          this.style.transform = 'none';
        });

        var halo = document.createElement('div');
        halo.style.cssText = 'position:absolute;top:-40px;right:-40px;width:140px;height:140px;background:radial-gradient(circle, ' + eraColor + '18, transparent 70%);pointer-events:none;';
        inner.appendChild(halo);

        var topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex;align-items:center;gap:14px;margin-bottom:12px;';
        var av = document.createElement('div');
        av.style.cssText = 'width:64px;height:64px;border-radius:50%;background:' + eraColor + '20;border:2px solid ' + eraColor + '50;display:flex;align-items:center;justify-content:center;font-size:1.8rem;flex-shrink:0;';
        av.textContent = scholar.icon || 'ﷺ';
        var nameWrap = document.createElement('div');
        var nm = document.createElement('div');
        nm.style.cssText = 'font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;line-height:1.1;word-wrap:break-word;overflow-wrap:break-word;';
        nm.textContent = scholar.name;
        var ar = document.createElement('div');
        ar.style.cssText = 'font-family:var(--font-ar);font-size:.9rem;color:' + eraColor + ';margin-top:2px;direction:rtl;word-wrap:break-word;overflow-wrap:break-word;';
        ar.textContent = scholar.ar || '';
        var er = document.createElement('span');
        er.style.cssText = 'display:inline-block;margin-top:4px;font-size:.55rem;font-weight:800;padding:2px 8px;border-radius:10px;text-transform:uppercase;letter-spacing:.6px;color:' + eraColor + ';background:' + eraColor + '15;border:1px solid ' + eraColor + '30;';
        er.textContent = scholar.era;
        nameWrap.appendChild(nm);
        nameWrap.appendChild(ar);
        nameWrap.appendChild(er);
        topRow.appendChild(av);
        topRow.appendChild(nameWrap);
        inner.appendChild(topRow);

        if (scholar.desc) {
          var desc = document.createElement('div');
          desc.style.cssText = 'font-size:.8rem;color:var(--fg2);line-height:1.65;border-top:1px solid ' + eraColor + '20;padding-top:10px;word-wrap:break-word;overflow-wrap:break-word;';
          desc.textContent = scholar.desc.substring(0, 160) + '…';
          inner.appendChild(desc);
        }

        var chevron = document.createElement('div');
        chevron.style.cssText = 'text-align:right;margin-top:8px;font-size:.7rem;color:' + eraColor + ';font-weight:700;';
        chevron.textContent = 'Biographie complète →';
        inner.appendChild(chevron);

        card.appendChild(inner);
        card.addEventListener('click', function () {
          S.scholarScrollPos = (document.getElementById('main') || {}).scrollTop || 0;
          S.selectedScholar = si;
          pgScholars();
        });
      } else {
        // ── Ligne de connexion + carte compacte ──
        card.style.cssText += 'display:flex;align-items:stretch;';

        var connector = document.createElement('div');
        connector.style.cssText = 'display:flex;flex-direction:column;align-items:center;margin-right:14px;flex-shrink:0;padding-top:18px;';
        var dot = document.createElement('div');
        dot.style.cssText = 'width:7px;height:7px;border-radius:50%;background:' + eraColor + ';border:1.5px solid ' + eraColor + '60;flex-shrink:0;';
        var line = document.createElement('div');
        line.style.cssText = 'width:1px;flex:1;background:linear-gradient(to bottom, ' + eraColor + '40, transparent);margin-top:4px;';
        connector.appendChild(dot);
        connector.appendChild(line);

        var rowContent = document.createElement('div');
        rowContent.style.cssText = 'flex:1;padding:12px 0;border-bottom:1px solid var(--border3);cursor:pointer;transition:opacity .15s;';
        rowContent.addEventListener('mouseenter', function () { this.style.opacity = '.75'; });
        rowContent.addEventListener('mouseleave', function () { this.style.opacity = '1'; });

        var rTop = document.createElement('div');
        rTop.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:3px;';
        var rIco = document.createElement('span');
        rIco.style.cssText = 'font-size:1.1rem;opacity:.8;';
        rIco.textContent = scholar.icon || '◉';
        var rName = document.createElement('span');
        rName.style.cssText = 'font-size:1rem;font-weight:800;color:var(--fg0);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        rName.textContent = scholar.name;
        var rDates = document.createElement('span');
        rDates.style.cssText = 'font-size:.55rem;font-weight:800;padding:2px 7px;border-radius:8px;text-transform:uppercase;letter-spacing:.6px;color:' + eraColor + ';background:' + eraColor + '15;border:1px solid ' + eraColor + '30;flex-shrink:0;';
        rDates.textContent = scholar.dates || '';
        rTop.appendChild(rIco);
        rTop.appendChild(rName);
        rTop.appendChild(rDates);

        var rSub = document.createElement('div');
        rSub.style.cssText = 'font-size:.7rem;color:var(--fg3);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;';
        rSub.textContent = (scholar.desc || '').substring(0, 80);

        rowContent.appendChild(rTop);
        rowContent.appendChild(rSub);
        rowContent.addEventListener('click', function () {
          S.scholarScrollPos = (document.getElementById('main') || {}).scrollTop || 0;
          S.selectedScholar = si;
          pgScholars();
        });

        card.appendChild(connector);
        card.appendChild(rowContent);
      }

      timeline.appendChild(card);

      requestAnimationFrame(function () {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    });
  });

  p.appendChild(timeline);
  var pad = document.createElement('div');
  pad.style.cssText = 'height:80px';
  p.appendChild(pad);
  m.innerHTML = '';
  m.appendChild(p);

  // Restaurer la position de scroll après retour d'une fiche détail
  if (S.scholarScrollPos) {
    setTimeout(function () {
      var mainEl = document.getElementById('main');
      if (mainEl) mainEl.scrollTop = S.scholarScrollPos;
      S.scholarScrollPos = 0;
    }, 100);
  }
}

function _renderScholarDetail(p, idx) {
  var scholar = SCHOLARS_DATA[parseInt(idx)];
  if (!scholar) { S.selectedScholar = null; pgScholars(); return; }
  var ERA_COLORS = {
    'Prophète': '#C49A0A',
    'Compagnon': '#6E9EE8',
    'Savant': '#28B87A',
    'Réformateur': '#CC8030',
    'Penseur': '#9B59B6',
    'Savant vivant': '#E74C3C'
  };
  var color = ERA_COLORS[scholar.era] || 'var(--gold)';

  // Bouton retour
  var backBtn = document.createElement('button');
  backBtn.style.cssText = 'margin:16px 0 8px 16px;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.8rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  backBtn.innerHTML = '← Tous les savants';
  backBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
  backBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg1)'; });
  backBtn.addEventListener('click', function () { S.selectedScholar = null; pgScholars(); });
  p.appendChild(backBtn);

  // Carte d'identité
  var hero = document.createElement('div');
  hero.style.cssText = 'margin:12px 16px;padding:22px 20px;border-radius:18px;background:linear-gradient(160deg, ' + color + '10, ' + color + '03);border:1.5px solid ' + color + '35;position:relative;overflow:hidden;';
  var hBg = document.createElement('div');
  hBg.style.cssText = 'position:absolute;top:-50px;right:-50px;width:180px;height:180px;background:radial-gradient(circle, ' + color + '12, transparent 70%);pointer-events:none;';
  hero.appendChild(hBg);

  var hTop = document.createElement('div');
  hTop.style.cssText = 'display:flex;align-items:center;gap:16px;margin-bottom:14px;';
  var hAv = document.createElement('div');
  hAv.style.cssText = 'width:60px;height:60px;border-radius:50%;background:' + color + '18;border:2px solid ' + color + '50;display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0;';
  hAv.textContent = scholar.icon || '◉';
  var hInfo = document.createElement('div');
  var hName = document.createElement('div');
  hName.style.cssText = 'font-size:1.2rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin-bottom:3px;word-wrap:break-word;overflow-wrap:break-word;';
  hName.textContent = scholar.name;
  var hAr = document.createElement('div');
  hAr.style.cssText = 'font-family:var(--font-ar);font-size:.95rem;color:' + color + ';direction:rtl;word-wrap:break-word;overflow-wrap:break-word;';
  hAr.textContent = scholar.ar || '';
  var hBadge = document.createElement('span');
  hBadge.style.cssText = 'display:inline-block;margin-top:5px;font-size:.55rem;font-weight:800;padding:2px 10px;border-radius:12px;text-transform:uppercase;letter-spacing:.7px;color:' + color + ';background:' + color + '15;border:1px solid ' + color + '30;';
  hBadge.textContent = (scholar.era || '') + (scholar.dates ? ' · ' + scholar.dates : '');
  hInfo.appendChild(hName);
  if (scholar.ar) hInfo.appendChild(hAr);
  hInfo.appendChild(hBadge);
  hTop.appendChild(hAv);
  hTop.appendChild(hInfo);
  hero.appendChild(hTop);

  if (scholar.desc) {
    var hDesc = document.createElement('div');
    hDesc.style.cssText = 'font-size:.85rem;color:var(--fg1);line-height:1.8;border-top:1px solid ' + color + '20;padding-top:14px;word-wrap:break-word;overflow-wrap:break-word;';
    hDesc.textContent = scholar.desc;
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

  addSection('Œuvres majeures', scholar.works, color);
  addSection('Contributions', scholar.contributions, color);

  // ── Citations ──
  if (scholar.quotes) {
    var qSec = document.createElement('div');
    qSec.style.cssText = 'margin:16px 16px 8px;';
    var qHead = document.createElement('div');
    qHead.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:10px;';
    var qBar = document.createElement('div');
    qBar.style.cssText = 'width:3px;height:16px;border-radius:2px;background:' + color + ';flex-shrink:0;';
    var qTitle = document.createElement('div');
    qTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;';
    qTitle.textContent = 'Citations';
    qHead.appendChild(qBar);
    qHead.appendChild(qTitle);
    qSec.appendChild(qHead);

    var quotes = scholar.quotes.split(' — ');
    quotes.forEach(function (q) {
      if (!q.trim()) return;
      var qCard = document.createElement('div');
      qCard.style.cssText = 'padding:12px 14px;background:' + color + '08;border-left:3px solid ' + color + ';border-radius:8px;margin-bottom:8px;font-size:.85rem;color:var(--fg1);line-height:1.7;font-style:italic;word-wrap:break-word;overflow-wrap:break-word;';
      qCard.textContent = '“' + q.trim() + '”';
      qSec.appendChild(qCard);
    });
    p.appendChild(qSec);
  }

  // ── Où trouver leurs livres ──
  var where = document.createElement('div');
  where.style.cssText = 'margin:20px 16px;padding:14px 16px;background:var(--bg2);border:1px solid var(--border3);border-radius:14px;';
  var whereTitle = document.createElement('div');
  whereTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;';
  whereTitle.textContent = 'Où trouver leurs ouvrages';
  var whereText = document.createElement('div');
  whereText.style.cssText = 'font-size:.8rem;color:var(--fg2);line-height:1.6;word-wrap:break-word;overflow-wrap:break-word;';
  whereText.innerHTML = 'La plupart des ouvrages classiques sont disponibles en français aux éditions <strong style="color:var(--gold2)">Al-Bouraq</strong>, <strong style="color:var(--gold2)">Tawhid</strong>, <strong style="color:var(--gold2)">Maison d’Ennour</strong> ou en ligne sur <strong style="color:var(--gold2)">sifatusafwa.com</strong> et <strong style="color:var(--gold2)">kalamullah.com</strong>. Pour les ouvrages contemporains, consultez les librairies islamiques de votre région.';
  where.appendChild(whereTitle);
  where.appendChild(whereText);
  p.appendChild(where);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:80px';
  p.appendChild(pad);
}