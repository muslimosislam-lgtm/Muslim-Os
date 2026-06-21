/* MuslimOs — pages/jeune (Jeûne – Corrigé & complet) */
function pgJeune() {
  var m = getMain();
  var today = new Date();

  // Initialisation des variables si absentes
  if (typeof S.fastMonth === 'undefined' || S.fastMonth === null) {
    S.fastMonth = today.getMonth();
    if (typeof SS === 'function') SS('fastMonth', S.fastMonth);
  }
  if (!S.fastYear) {
    S.fastYear = today.getFullYear();
    if (typeof SS === 'function') SS('fastYear', S.fastYear);
  }
  if (typeof S.fastData === 'undefined') S.fastData = {};

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  // ── STATUTS ──
  var STATUS = [
    { id: 'done',    label: 'Accompli',  color: 'var(--green)', bg: 'var(--green-bg)' },
    { id: 'ongoing', label: 'En cours',  color: 'var(--blue2)', bg: 'var(--blue-bg)' },
    { id: 'missed',  label: 'Manqué',    color: 'var(--red)',   bg: 'var(--red-bg)' },
    { id: 'plan',    label: 'Planifié',  color: 'var(--fg3)',   bg: 'var(--bg3)' }
  ];

  function getStatus(fd) {
    if (!fd) return null;
    if (fd.done) return 'done';
    if (fd.ongoing) return 'ongoing';
    if (fd.missed) return 'missed';
    if (fd.plan) return 'plan';
    return null;
  }

  function setStatus(k, statusId) {
    if (!statusId) { delete S.fastData[k]; }
    else {
      var nd = { done: false, ongoing: false, missed: false, plan: false };
      nd[statusId] = true;
      S.fastData[k] = nd;
    }
    if (typeof SS === 'function') SS('fastData', S.fastData);
    pgJeune();
  }

  function getSTObj(id) {
    for (var i = 0; i < STATUS.length; i++) if (STATUS[i].id === id) return STATUS[i];
    return null;
  }

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:24px 20px 20px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0))';
  hero.innerHTML =
    '<div style="font-size:2rem;margin-bottom:6px">🌙</div>' +
    '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Jeûne</h1>' +
    '<p style="font-size:12px;color:var(--fg2);margin:0">Suivez vos jours de jeûne</p>';
  p.appendChild(hero);

  // ── LÉGENDE ──
  var legend = document.createElement('div');
  legend.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid var(--border);justify-content:center';
  STATUS.forEach(function (st) {
    var pill = document.createElement('div');
    pill.style.cssText =
      'display:flex;align-items:center;gap:6px;padding:4px 12px;border-radius:20px;background:' + st.bg + ';' +
      'font-size:11px;font-weight:700;color:' + st.color + ';border:1px solid ' + st.color;
    pill.innerHTML = '<span style="width:8px;height:8px;border-radius:50%;background:' + st.color + ';flex-shrink:0"></span>' + st.label;
    legend.appendChild(pill);
  });
  p.appendChild(legend);

  // ── NAVIGATION MOIS ──
  var navBar = document.createElement('div');
  navBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--border);background:var(--bg1)';

  function makeNavBtn(dir) {
    var btn = document.createElement('button');
    btn.style.cssText = 'width:38px;height:38px;border-radius:50%;background:var(--bg2);border:1px solid var(--border2);color:var(--fg2);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s';
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="' + (dir === 'prev' ? '15 18 9 12 15 6' : '9 18 15 12 9 6') + '"/></svg>';
    btn.addEventListener('mouseenter', function () { this.style.background = 'var(--bg3)'; this.style.color = 'var(--fg0)'; });
    btn.addEventListener('mouseleave', function () { this.style.background = 'var(--bg2)'; this.style.color = 'var(--fg2)'; });
    btn.addEventListener('click', function () {
      if (dir === 'prev') { S.fastMonth--; if (S.fastMonth < 0) { S.fastMonth = 11; S.fastYear--; } }
      else { S.fastMonth++; if (S.fastMonth > 11) { S.fastMonth = 0; S.fastYear++; } }
      if (typeof SS === 'function') { SS('fastMonth', S.fastMonth); SS('fastYear', S.fastYear); }
      pgJeune();
    });
    return btn;
  }
  navBar.appendChild(makeNavBtn('prev'));

  var monthTitle = document.createElement('button');
  monthTitle.style.cssText = 'background:none;border:1px solid var(--border2);border-radius:12px;padding:8px 20px;cursor:pointer;font-size:15px;font-weight:800;color:var(--fg0);font-family:var(--font);transition:all .2s';
  var MONTHS = typeof MONTHS_FR !== 'undefined' ? MONTHS_FR : ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
  monthTitle.textContent = MONTHS[S.fastMonth] + ' ' + S.fastYear;
  monthTitle.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold)'; });
  monthTitle.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; });
  monthTitle.addEventListener('click', function () { showFastPicker(S.fastYear, S.fastMonth, MONTHS, function (y, m) { S.fastYear = y; S.fastMonth = m; if (typeof SS === 'function') { SS('fastYear', y); SS('fastMonth', m); } pgJeune(); }); });
  navBar.appendChild(monthTitle);
  navBar.appendChild(makeNavBtn('next'));
  p.appendChild(navBar);

  // ── GRILLE CALENDRIER ──
  var calWrap = document.createElement('div');
  calWrap.style.cssText = 'overflow-x:auto;padding:8px 12px';
  var calGrid = document.createElement('div');
  calGrid.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);min-width:300px;gap:4px';

  ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].forEach(function (d) {
    var h = document.createElement('div');
    h.style.cssText = 'padding:8px 4px;text-align:center;font-size:10px;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:.5px';
    h.textContent = d; calGrid.appendChild(h);
  });

  var first = new Date(S.fastYear, S.fastMonth, 1).getDay();
  first = first === 0 ? 6 : first - 1;
  var daysInMonth = new Date(S.fastYear, S.fastMonth + 1, 0).getDate();

  for (var e = 0; e < first; e++) {
    var empty = document.createElement('div');
    empty.style.cssText = 'background:transparent;min-height:52px';
    calGrid.appendChild(empty);
  }

  var activePopover = null;
  function closePopover() { if (activePopover) { activePopover.remove(); activePopover = null; } }
  document.addEventListener('click', function (ev) { if (activePopover && !activePopover.contains(ev.target)) closePopover(); });

  // Correction : capture correcte de dd et k
  for (var dd = 1; dd <= daysInMonth; dd++) {
    (function(dayNum) {
      var k = S.fastYear + '-' + S.fastMonth + '-' + dayNum;
      var fd = S.fastData[k] || null;
      var status = getStatus(fd);
      var st = status ? getSTObj(status) : null;
      var isToday = dayNum === today.getDate() && S.fastMonth === today.getMonth() && S.fastYear === today.getFullYear();

      var day = document.createElement('div');
      day.style.cssText =
        'min-height:52px;position:relative;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;' +
        'border-radius:12px;transition:all .2s;' +
        'background:' + (isToday ? 'var(--gold-bg)' : (st ? st.bg : 'var(--bg1)')) + ';' +
        'border:' + (isToday ? '2px solid var(--gold)' : '2px solid transparent') + ';' +
        (isToday ? 'box-shadow: 0 0 0 2px var(--gold-bg);' : '');

      day.addEventListener('mouseenter', function () { this.style.transform = 'scale(1.03)'; });
      day.addEventListener('mouseleave', function () { this.style.transform = 'scale(1)'; });

      var num = document.createElement('div');
      num.style.cssText = 'font-size:14px;font-weight:' + (isToday ? '900' : '600') + ';color:' + (isToday ? 'var(--gold2)' : (st ? st.color : 'var(--fg2)'));
      num.textContent = dayNum;
      day.appendChild(num);

      if (status) {
        var bar = document.createElement('div');
        bar.style.cssText = 'position:absolute;bottom:4px;left:50%;transform:translateX(-50%);width:60%;height:3px;border-radius:2px;background:' + (st ? st.color : 'transparent');
        day.appendChild(bar);
      }

      day.addEventListener('click', function (e) {
        e.stopPropagation();
        closePopover();

        var rect = this.getBoundingClientRect();
        var popover = document.createElement('div');
        popover.style.cssText =
          'position:fixed;z-index:9999;background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:6px;' +
          'box-shadow:0 8px 30px rgba(0,0,0,.5);display:flex;gap:6px;flex-wrap:wrap;white-space:nowrap;animation:popIn .2s ease';

        var clearBtn = document.createElement('button');
        clearBtn.textContent = '✕';
        clearBtn.style.cssText = 'padding:6px 10px;border-radius:10px;border:1px solid var(--border2);background:var(--bg3);color:var(--fg3);font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;font-family:var(--font)';
        clearBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--red)'; this.style.color = 'var(--red)'; });
        clearBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg3)'; });
        clearBtn.addEventListener('click', function (ev) { ev.stopPropagation(); setStatus(k, null); closePopover(); });
        popover.appendChild(clearBtn);

        STATUS.forEach(function (stObj) {
          var btn = document.createElement('button');
          btn.style.cssText =
            'padding:6px 12px;border-radius:10px;border:1px solid ' + (status === stObj.id ? stObj.color : 'var(--border2)') + ';' +
            'background:' + (status === stObj.id ? stObj.bg : 'var(--bg3)') + ';' +
            'color:' + (status === stObj.id ? stObj.color : 'var(--fg2)') + ';' +
            'font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;font-family:var(--font);' +
            'display:flex;align-items:center;gap:4px';
          btn.innerHTML = '<span style="width:8px;height:8px;border-radius:50%;background:' + stObj.color + ';flex-shrink:0"></span>' + stObj.label;
          btn.addEventListener('mouseenter', function () { if (status !== stObj.id) { this.style.borderColor = stObj.color; this.style.color = stObj.color; } });
          btn.addEventListener('mouseleave', function () { if (status !== stObj.id) { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg2)'; } });
          btn.addEventListener('click', function (ev) { ev.stopPropagation(); setStatus(k, stObj.id); closePopover(); });
          popover.appendChild(btn);
        });

        document.body.appendChild(popover);
        activePopover = popover;

        var popRect = popover.getBoundingClientRect();
        var spaceBelow = window.innerHeight - rect.bottom;
        var left = rect.left + rect.width / 2 - popRect.width / 2;
        var top = spaceBelow >= popRect.height + 8 ? rect.bottom + 8 : rect.top - popRect.height - 8;
        if (left < 8) left = 8;
        if (left + popRect.width > window.innerWidth - 8) left = window.innerWidth - popRect.width - 8;
        popover.style.left = left + 'px';
        popover.style.top = top + 'px';
      });

      calGrid.appendChild(day);
    })(dd);
  }

  calWrap.appendChild(calGrid);
  p.appendChild(calWrap);

  var allKeys = Object.keys(S.fastData);
  var doneCount = allKeys.filter(function (key) { return getStatus(S.fastData[key]) === 'done'; }).length;
  var summary = document.createElement('div');
  summary.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:12px;padding:16px;border-top:1px solid var(--border);margin:0 16px';
  summary.innerHTML = '<span style="font-size:13px;font-weight:700;color:var(--fg2)">Jours jeûnés ce mois :</span><span style="font-size:18px;font-weight:900;color:var(--gold2)">' + doneCount + '</span>';
  p.appendChild(summary);

  if (!document.getElementById('popInAnim')) {
    var style = document.createElement('style');
    style.id = 'popInAnim';
    style.textContent = '@keyframes popIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(style);
  }

  var pad = document.createElement('div');
  pad.style.cssText = 'height:100px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}

// ── Sélecteur de mois/année ──
function showFastPicker(year, month, monthNames, callback) {
  var existing = document.getElementById('fastPicker');
  if (existing) existing.remove();

  var overlay = document.createElement('div');
  overlay.id = 'fastPicker';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:9999;';
  overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });

  var card = document.createElement('div');
  card.style.cssText = 'background:var(--bg2);border-radius:16px;padding:20px;width:280px;max-width:90vw;';

  var yearRow = document.createElement('div');
  yearRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;';
  var prevYearBtn = document.createElement('button');
  prevYearBtn.textContent = '←';
  prevYearBtn.style.cssText = 'background:none;border:none;color:var(--fg2);font-size:18px;cursor:pointer;';
  var yearLabel = document.createElement('span');
  yearLabel.style.cssText = 'font-weight:700;color:var(--fg0);';
  yearLabel.textContent = year;
  var nextYearBtn = document.createElement('button');
  nextYearBtn.textContent = '→';
  nextYearBtn.style.cssText = 'background:none;border:none;color:var(--fg2);font-size:18px;cursor:pointer;';
  prevYearBtn.addEventListener('click', function (e) { e.stopPropagation(); year--; yearLabel.textContent = year; });
  nextYearBtn.addEventListener('click', function (e) { e.stopPropagation(); year++; yearLabel.textContent = year; });
  yearRow.appendChild(prevYearBtn);
  yearRow.appendChild(yearLabel);
  yearRow.appendChild(nextYearBtn);
  card.appendChild(yearRow);

  var monthsGrid = document.createElement('div');
  monthsGrid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;';
  for (var m = 0; m < 12; m++) {
    (function (monthIndex) {
      var btn = document.createElement('button');
      btn.textContent = monthNames[monthIndex].substring(0, 3);
      btn.style.cssText = 'padding:10px;border-radius:8px;border:1px solid ' + (monthIndex === month ? 'var(--gold)' : 'var(--border)') + ';background:' + (monthIndex === month ? 'var(--gold-bg)' : 'var(--bg3)') + ';color:' + (monthIndex === month ? 'var(--gold2)' : 'var(--fg2)') + ';font-weight:600;cursor:pointer;';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        overlay.remove();
        if (callback) callback(parseInt(yearLabel.textContent), monthIndex);
      });
      monthsGrid.appendChild(btn);
    })(m);
  }
  card.appendChild(monthsGrid);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
}