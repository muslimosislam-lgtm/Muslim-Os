/* MuslimOs — pages/adhkar (Adhkar – Icônes SVG, thème adaptatif) */
function pgAdhkar() {
if (typeof hasAccess === 'function' && !hasAccess('adhkar')) { showPaywallPage('starter', 'Adhkar', 'dash'); return; }

  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  // Sécurité si les données ne sont pas chargées
  var list = S.dkType === 'matin' ? (typeof AM !== 'undefined' ? AM : []) : (typeof AS !== 'undefined' ? AS : []);
  if (!list.length) {
    m.innerHTML = '<div class="page" style="padding:40px;text-align:center;color:var(--fg2);">Données des adhkar non disponibles.</div>';
    return;
  }

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:24px 20px 20px;background:linear-gradient(160deg, var(--bg2) 0%, var(--bg0) 80%);border-bottom:1px solid var(--border);text-align:center;';
  hero.innerHTML =
    '<div style="margin-bottom:12px;color:var(--gold2);display:flex;justify-content:center;">' +
      '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
        '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>' +
      '</svg>' +
    '</div>' +
    '<div style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px">Adhkar du ' + (S.dkType === 'matin' ? 'Matin' : 'Soir') + '</div>' +
    '<p style="font-size:12px;color:var(--fg3);margin-top:4px">Récitez et méditez les invocations quotidiennes</p>';
  p.appendChild(hero);

  // ── BARRE D'ACTIONS ──
  var actionBar = document.createElement('div');
  actionBar.style.cssText = 'display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid var(--border);background:var(--bg1);';

  var tabs = [
    { k: 'matin', label: 'Matin', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>' },
    { k: 'soir', label: 'Soir', svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' }
  ];

  tabs.forEach(function (t) {
    var btn = document.createElement('button');
    btn.className = 'pill' + (S.dkType === t.k ? ' on' : '');
    btn.style.cssText = 'font-weight:700;padding:8px 16px;font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;';
    btn.innerHTML = t.svg + ' ' + t.label;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      S.dkType = t.k;
      S.dkCounts = {};
      SS('dkType', t.k);
      SS('dkCounts', {});
      pgAdhkar();
    });
    actionBar.appendChild(btn);
  });

  var resetBtn = document.createElement('button');
  resetBtn.className = 'pill';
  resetBtn.style.cssText = 'margin-left:auto;font-weight:600;font-size:12px;background:transparent;border:1px solid var(--border2);color:var(--fg3);display:flex;align-items:center;gap:4px;padding:6px 12px;cursor:pointer;transition:all .2s;';
  resetBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg> Remettre à zéro';
  resetBtn.addEventListener('click', function (e) {
    e.preventDefault();
    if (typeof customConfirm === 'function') {
      customConfirm('Remettre tous les compteurs à zéro ?', function () {
        S.dkCounts = {};
        SS('dkCounts', {});
        pgAdhkar();
      });
    } else if (confirm('Remettre tous les compteurs à zéro ?')) {
      S.dkCounts = {};
      SS('dkCounts', {});
      pgAdhkar();
    }
  });
  actionBar.appendChild(resetBtn);
  p.appendChild(actionBar);

  // ── LISTE DES DHIKR ──
  var listDiv = document.createElement('div');
  listDiv.id = 'adhkarList';
  listDiv.style.cssText = 'padding:16px;';

  list.forEach(function (d, i) {
    var k = S.dkType + '_' + i;
    var c = S.dkCounts[k] || 0;
    var done = c >= d.n;
    var pct = d.n === Infinity ? 0 : Math.round(c / d.n * 100);

    var card = document.createElement('div');
    card.style.cssText =
      'margin-bottom:14px;padding:18px 20px;background:var(--bg2);border:1px solid ' + (done ? 'var(--gold-border)' : 'var(--border3)') + ';' +
      'border-radius:18px;transition:all .3s;position:relative;overflow:hidden;' +
      'opacity:' + (done ? '.7' : '1');

    if (done && d.n !== Infinity) {
      var badge = document.createElement('div');
      badge.style.cssText = 'position:absolute;top:10px;right:10px;color:var(--green);font-size:12px;font-weight:800;';
      badge.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
      card.appendChild(badge);
    }

    var arDiv = document.createElement('div');
    arDiv.style.cssText = 'font-family:var(--font-ar);font-size:1.6rem;color:var(--gold2);direction:rtl;text-align:right;line-height:2.4;margin-bottom:10px';
    arDiv.textContent = d.ar;

    var phDiv = document.createElement('div');
    phDiv.style.cssText = 'font-size:11px;color:var(--fg3);font-style:italic;margin-bottom:6px';
    phDiv.textContent = d.ph;

    var frDiv = document.createElement('div');
    frDiv.style.cssText = 'font-size:15px;color:var(--fg1);margin-bottom:14px;line-height:1.7';
    frDiv.textContent = d.fr;

    var progBar = null;
    if (d.n !== Infinity && d.n > 0) {
      progBar = document.createElement('div');
      progBar.style.cssText = 'height:3px;background:var(--bg3);border-radius:2px;margin-bottom:14px;overflow:hidden';
      var progFill = document.createElement('div');
      progFill.style.cssText = 'height:100%;width:' + pct + '%;background:var(--gold-grad);border-radius:2px;transition:width .3s ease';
      progBar.appendChild(progFill);
    }

    var ctrDiv = document.createElement('div');
    ctrDiv.style.cssText = 'display:flex;align-items:center;gap:12px';

    var minB = document.createElement('button');
    minB.style.cssText = 'width:38px;height:38px;border-radius:12px;border:1.5px solid var(--border2);background:var(--bg3);color:var(--fg1);font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;user-select:none;outline:none';
    minB.textContent = '−';

    var cntSpan = document.createElement('span');
    cntSpan.style.cssText = 'font-size:18px;font-weight:800;color:var(--gold2);min-width:72px;text-align:center';
    cntSpan.textContent = c + ' / ' + (d.n === Infinity ? '∞' : d.n);

    var plusB = document.createElement('button');
    plusB.style.cssText = 'width:38px;height:38px;border-radius:12px;border:1.5px solid var(--gold);background:var(--gold-bg);color:var(--gold2);font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;user-select:none;outline:none';
    plusB.textContent = '+';

    ctrDiv.appendChild(minB);
    ctrDiv.appendChild(cntSpan);
    ctrDiv.appendChild(plusB);

    card.appendChild(arDiv);
    card.appendChild(phDiv);
    card.appendChild(frDiv);
    if (progBar) card.appendChild(progBar);
    card.appendChild(ctrDiv);

    // ⭐️ GESTION DES CLICS CORRIGÉE ⭐️
    function updateDisplay(newC) {
      S.dkCounts[k] = newC;
      SS('dkCounts', S.dkCounts);
      var newDone = newC >= d.n;
      var newPct = d.n === Infinity ? 0 : Math.round(newC / d.n * 100);
      cntSpan.textContent = newC + ' / ' + (d.n === Infinity ? '∞' : d.n);
      card.style.opacity = newDone ? '.7' : '1';
      card.style.borderColor = newDone ? 'var(--gold-border)' : 'var(--border3)';
      if (progBar && progBar.firstChild) progBar.firstChild.style.width = newPct + '%';
      // badge
      if (newDone && d.n !== Infinity) {
        if (!card.querySelector('svg[width="14"]')) {
          var bdg = document.createElement('div');
          bdg.style.cssText = 'position:absolute;top:10px;right:10px;color:var(--green);font-size:12px;font-weight:800;';
          bdg.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
          card.appendChild(bdg);
        }
      } else {
        var existing = card.querySelector('svg[width="14"]');
        if (existing) existing.parentNode.remove();
      }
    }

    minB.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var newCount = Math.max(0, (S.dkCounts[k] || 0) - 1);
      updateDisplay(newCount);
    });

    plusB.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var maxV = (d.n === Infinity ? 9999 : d.n);
      var newCount = Math.min(maxV, (S.dkCounts[k] || 0) + 1);
      updateDisplay(newCount);
    });

    listDiv.appendChild(card);
  });

  p.appendChild(listDiv);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:100px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}