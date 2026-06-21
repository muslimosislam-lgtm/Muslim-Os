/* MuslimOs — pages/tracker (Refonte Premium · Icônes SVG pro) */
function pgTracker() {
  var m = getMain();
  if (!m) return;

  // Dépendances protégées
  var DAY_NAMES = typeof DAY_NAMES !== 'undefined' ? DAY_NAMES : ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
  // Icônes SVG pour chaque prière (plus pro)
  var SL_ICONS_SVG = [
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',  // Fajr (soleil)
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>', // Dhuhr
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>', // Asr
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>', // Maghrib
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'  // Isha
  ];
  var SL_NAMES = typeof SL_NAMES !== 'undefined' ? SL_NAMES : ['Fajr','Dhuhr','Asr','Maghrib','Isha'];

  var wk = typeof getWeekKey === 'function' ? getWeekKey() : '';
  var salat = typeof LS === 'function' ? LS('salat', {}) : {};
  var ws = salat[wk] || {};
  var weekDates = typeof getWeekDates === 'function' ? getWeekDates() : [];
  var today = new Date();
  var todayIdx = today.getDay() === 0 ? 6 : today.getDay() - 1;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:24px 20px 20px;background:linear-gradient(160deg, var(--bg2) 0%, var(--bg0) 80%);border-bottom:1px solid var(--border);text-align:center';
  hero.innerHTML =
    '<div style="font-size:.65rem;font-weight:800;color:var(--gold);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px">Suivi hebdomadaire</div>' +
    '<div style="font-size:1.4rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px">Tracker des Prières</div>' +
    '<p style="font-size:12px;color:var(--fg3);margin-top:4px">Cochez vos prières pour suivre votre progression</p>';
  p.appendChild(hero);

  // ── GRILLE DES PRIÈRES ──
  var gridContainer = document.createElement('div');
  gridContainer.style.cssText = 'overflow-x:auto;padding:16px 12px 0;-webkit-overflow-scrolling:touch';

  var grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:56px repeat(7,minmax(44px,1fr));gap:6px;min-width:380px';

  // En-tête des jours
  grid.appendChild(document.createElement('div')); // cellule vide
  weekDates.forEach(function (dt, d) {
    var isT = dt.getDate() === today.getDate() && dt.getMonth() === today.getMonth() && dt.getFullYear() === today.getFullYear();
    var th = document.createElement('div');
    th.style.cssText =
      'text-align:center;padding:6px 2px;border-radius:10px;transition:background .2s;' +
      'background:' + (isT ? 'var(--gold-bg)' : 'transparent');
    th.innerHTML =
      '<div style="font-size:.6rem;font-weight:800;color:' + (isT ? 'var(--gold2)' : 'var(--fg3)') + ';text-transform:uppercase">' + DAY_NAMES[d] + '</div>' +
      '<div style="font-size:.8rem;font-weight:700;color:' + (isT ? 'var(--gold)' : 'var(--fg2)') + '">' + dt.getDate() + '</div>';
    grid.appendChild(th);
  });

  // 5 rangées de prières
  for (var s = 0; s < 5; s++) {
    // Label de la prière avec SVG
    var lbl = document.createElement('div');
    lbl.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 2px;min-height:52px;color:var(--fg2)';
    lbl.innerHTML = SL_ICONS_SVG[s];
    var lblName = document.createElement('div');
    lblName.style.cssText = 'font-size:.55rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:.3px';
    lblName.textContent = SL_NAMES[s];
    lbl.appendChild(lblName);
    grid.appendChild(lbl);

    // Cellules des jours
    for (var d = 0; d < 7; d++) {
      var isDone = !!(ws[SL_NAMES[s]] && ws[SL_NAMES[s]][d]);
      var isToday = d === todayIdx;
      var cell = document.createElement('div');
      cell.style.cssText =
        'min-height:52px;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s cubic-bezier(.25,.8,.25,1);' +
        'border:2px solid ' + (isDone ? 'var(--green)' : isToday ? 'var(--gold-border)' : 'var(--border3)') + ';' +
        'background:' + (isDone ? 'var(--green-bg)' : isToday ? 'var(--gold-bg)' : 'var(--bg1)');

      cell.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.04)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,.15)';
      });
      cell.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
      });

      if (isDone) {
        cell.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
      } else if (isToday) {
        cell.innerHTML = '<div style="width:6px;height:6px;border-radius:50%;background:var(--gold)"></div>';
      }

      cell.addEventListener('click', (function (si, di) {
        return function () {
          var sal = typeof LS === 'function' ? LS('salat', {}) : {};
          if (!sal[wk]) sal[wk] = {};
          if (!sal[wk][SL_NAMES[si]]) sal[wk][SL_NAMES[si]] = {};
          sal[wk][SL_NAMES[si]][di] = !sal[wk][SL_NAMES[si]][di];
          if (typeof SS === 'function') SS('salat', sal);
          pgTracker();
        };
      })(s, d));

      grid.appendChild(cell);
    }
  }

  gridContainer.appendChild(grid);
  p.appendChild(gridContainer);

  // ── PROGRESSION ──
  var total = 35;
  var done = 0;
  for (var s2 = 0; s2 < 5; s2++)
    for (var d2 = 0; d2 < 7; d2++)
      if (ws[SL_NAMES[s2]] && ws[SL_NAMES[s2]][d2]) done++;
  var pct = Math.round(done / total * 100);

  var stats = document.createElement('div');
  stats.style.cssText = 'margin:20px 16px 16px;padding:18px 20px;background:var(--bg1);border:1px solid var(--border3);border-radius:16px;transition:all .2s';
  stats.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">' +
    '<span style="font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px">Progression de la semaine</span>' +
    '<span style="font-size:1.1rem;font-weight:900;color:var(--gold2)">' + done + '/' + total + ' · ' + pct + '%</span></div>' +
    '<div style="height:6px;background:var(--bg3);border-radius:3px;overflow:hidden">' +
    '<div style="height:100%;width:' + pct + '%;background:var(--gold-grad);border-radius:3px;transition:width .5s ease"></div></div>';
  p.appendChild(stats);

  // ── GRAPHIQUE PAR JOUR ──
  var chart = document.createElement('div');
  chart.style.cssText = 'margin:0 16px 20px;padding:18px 20px;background:var(--bg1);border:1px solid var(--border3);border-radius:16px';
  chart.innerHTML = '<div style="font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:14px">Par jour</div>';
  var bars = document.createElement('div');
  bars.style.cssText = 'display:flex;gap:6px;align-items:flex-end;height:70px';

  for (var dd = 0; dd < 7; dd++) {
    var cnt = 0;
    for (var ss2 = 0; ss2 < 5; ss2++) if (ws[SL_NAMES[ss2]] && ws[SL_NAMES[ss2]][dd]) cnt++;
    var isT2 = dd === todayIdx;
    var col = document.createElement('div');
    col.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;gap:4px';
    var bh = Math.max(4, Math.round(cnt / 5 * 56));

    var barEl = document.createElement('div');
    barEl.style.cssText =
      'width:100%;height:' + bh + 'px;border-radius:4px 4px 0 0;' +
      'background:' + (cnt === 5 ? 'var(--green)' : cnt > 0 ? 'var(--gold)' : 'var(--border2)') + ';' +
      'transition:height .3s ease';

    var dayLbl = document.createElement('div');
    dayLbl.style.cssText = 'font-size:.55rem;font-weight:' + (isT2 ? '800' : '600') + ';color:' + (isT2 ? 'var(--gold2)' : 'var(--fg3)');
    dayLbl.textContent = DAY_NAMES[dd];

    col.appendChild(barEl);
    col.appendChild(dayLbl);
    bars.appendChild(col);
  }
  chart.appendChild(bars);
  p.appendChild(chart);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:90px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}