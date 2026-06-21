/* MuslimOs — pages/hijri (Calendrier Hijri complet + Infos mois) */
var HM_NAMES = [
  'Mouharram','Safar','Rabi\' al-Awwal','Rabi\' ath-Thani',
  'Joumada al-Oula','Joumada ath-Thania','Rajab','Sha\'ban',
  'Ramadan','Shawwal','Dhou al-Qi\'da','Dhou al-Hijja'
];
var HM_INFO = [
  { name:'Mouharram', meaning:'Sacré', history:'Mois sacré, nouvel an hijri, Achoura (10).' },
  { name:'Safar', meaning:'Vide', history:'Mois où les maisons étaient vides (voyages).' },
  { name:"Rabi' al-Awwal", meaning:'Premier printemps', history:'Naissance du Prophète (12).' },
  { name:"Rabi' ath-Thani", meaning:'Deuxième printemps', history:'Suite du printemps.' },
  { name:'Joumada al-Oula', meaning:'Premier mois sec', history:'Début de la saison sèche.' },
  { name:'Joumada ath-Thania', meaning:'Deuxième mois sec', history:'Suite de la saison sèche.' },
  { name:'Rajab', meaning:'Respect', history:'Mois sacré, Isra et Mi\'raj (27).' },
  { name:"Sha'ban", meaning:'Dispersion', history:'Jeûne surérogatoire, Laylat al-Bara\'ah (15).' },
  { name:'Ramadan', meaning:'Chaleur brûlante', history:'Jeûne obligatoire, Révélation du Coran, Laylat al-Qadr (27).' },
  { name:'Shawwal', meaning:'Soulèvement', history:'Aïd al-Fitr, six jours de jeûne.' },
  { name:'Dhou al-Qi\'da', meaning:'Mois du repos', history:'Mois sacré, trêve.' },
  { name:'Dhou al-Hijja', meaning:'Mois du pèlerinage', history:'Hajj, Arafat (9), Aïd al-Adha (10).' }
];
var HIJRI_EVENTS = {
  '1/1': 'Nouvel an hijri',
  '10/1': 'Achoura',
  '12/3': 'Mawlid an-Nabi',
  '27/7': 'Isra et Mi\'raj',
  '15/8': 'Laylat al-Bara\'ah',
  '1/9': 'Début Ramadan',
  '27/9': 'Laylat al-Qadr',
  '1/10': 'Aïd al-Fitr',
  '9/12': 'Jour de Arafat',
  '10/12': 'Aïd al-Adha'
};

// ── Conversion Grégorien → Jour Julien ──
function gregorianToJD(year, month, day) {
  var a = Math.floor((14 - month) / 12);
  var y = year + 4800 - a;
  var m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

// ── Conversion Jour Julien → Hijri (Umm al-Qura) ──
function jdToHijri(jd) {
  var l = jd - 1948440 + 10632;
  var n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  var month = Math.floor((24 * l) / 709);
  var day = l - Math.floor((709 * month) / 24);
  var year = 30 * n + j - 30;
  return { year: year, month: month, day: day };
}

// ── Conversion Hijri → Jour Julien ──
function hijriToJD(year, month, day) {
  return Math.floor((11 * year + 3) / 30) + 354 * year + 30 * month - Math.floor((month - 1) / 2) + day + 1948440 - 386;
}

// ── Conversion Jour Julien → Grégorien ──
function jdToGregorian(jd) {
  var l = jd + 68569;
  var n = Math.floor((4 * l) / 146097);
  l = l - Math.floor((146097 * n + 3) / 4);
  var i = Math.floor((4000 * (l + 1)) / 1461001);
  l = l - Math.floor((1461 * i) / 4) + 31;
  var j = Math.floor((80 * l) / 2447);
  var day = l - Math.floor((2447 * j) / 80);
  l = Math.floor(j / 11);
  var month = j + 2 - 12 * l;
  var year = 100 * (n - 49) + i + l;
  return { year: year, month: month, day: day };
}

// ── Hijri → Grégorien ──
function hijriToGregorian(y, m, d) {
  return jdToGregorian(hijriToJD(y, m, d));
}

// ── Longueur d’un mois hijri ──
function hijriMonthLength(y, m) {
  var leapYears = [2,5,7,10,13,16,18,21,24,26,29];
  if (m === 12) return leapYears.indexOf(y % 30) !== -1 ? 30 : 29;
  if (m === 2 && leapYears.indexOf(y % 30) !== -1) return 30;
  return m % 2 === 1 ? 30 : 29;
}

// ── Obtenir la date hijri d’aujourd’hui (API + fallback local) ──
function getExactTodayHijri(callback) {
  var now = new Date();
  var url = 'https://api.aladhan.com/v1/gToH?date=' + now.getDate() + '-' + (now.getMonth()+1) + '-' + now.getFullYear();
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(data){
      var h = data.data.hijri;
      callback({
        year: parseInt(h.year),
        month: parseInt(h.month.number),
        day: parseInt(h.day)
      });
    })
    .catch(function(){
      var jd = gregorianToJD(now.getFullYear(), now.getMonth()+1, now.getDate());
      callback(jdToHijri(jd));
    });
}

// ── Modale information jour ──
function showDayInfo(hDay, hMonth, hYear, greg, event) {
  var old = document.getElementById('hijri-modal');
  if (old) old.remove();
  var modal = document.createElement('div');
  modal.id = 'hijri-modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:999;';
  modal.innerHTML = '<div style="background:var(--bg2);border-radius:20px;padding:24px;max-width:320px;width:90%;text-align:center;">' +
    '<div style="font-family:var(--font-ar);font-size:1.8rem;color:var(--gold2);">' + hDay + ' ' + HM_NAMES[hMonth-1] + '</div>' +
    '<div style="font-size:1rem;font-weight:900;color:var(--fg0);">' + hYear + ' AH</div>' +
    '<div style="font-size:0.9rem;color:var(--fg2);">📅 ' + greg.day + '/' + greg.month + '/' + greg.year + '</div>' +
    (event ? '<div style="color:var(--gold2);">✨ ' + event + '</div>' : '') +
    '<button onclick="this.closest(\'#hijri-modal\').remove()" style="margin-top:16px;padding:8px 24px;border-radius:12px;background:var(--gold2);color:#fff;border:none;font-weight:700;cursor:pointer;">Fermer</button></div>';
  modal.addEventListener('click', function(e){ if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

// ── Modale dictionnaire des mois ──
function showMonthInfoModal() {
  var old = document.getElementById('month-info-modal');
  if (old) old.remove();
  var modal = document.createElement('div');
  modal.id = 'month-info-modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:999;';
  var inner = '<div style="background:var(--bg2);border-radius:20px;padding:24px;max-width:400px;width:90%;max-height:80vh;overflow-y:auto;">';
  inner += '<div style="font-size:1.2rem;font-weight:900;color:var(--fg0);margin-bottom:16px;text-align:center;">📚 Signification des mois</div>';
  HM_INFO.forEach(function(mo, i){
    inner += '<div style="padding:12px;margin-bottom:8px;background:var(--bg1);border-radius:12px;">' +
      '<span style="font-weight:700;color:var(--fg1);">' + (i+1) + '. ' + mo.name + '</span><br>' +
      '<span style="font-size:0.8rem;color:var(--gold2);">' + mo.meaning + '</span><br>' +
      '<span style="font-size:0.75rem;color:var(--fg3);">' + mo.history + '</span>' +
    '</div>';
  });
  inner += '<button onclick="document.getElementById(\'month-info-modal\').remove()" style="margin-top:16px;padding:8px 24px;border-radius:12px;background:var(--gold2);color:#fff;border:none;font-weight:700;cursor:pointer;display:block;width:100%;">Fermer</button>';
  inner += '</div>';
  modal.innerHTML = inner;
  modal.addEventListener('click', function(e){ if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

// ═══ PAGE PRINCIPALE ═══
function pgHijri() {
  if (typeof hasAccess === 'function' && !hasAccess('hijri')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', []);
    return;
  }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';
  p.innerHTML = '<div style="text-align:center;padding:40px;color:var(--fg3);">Chargement...</div>';
  m.innerHTML = ''; m.appendChild(p);

  if (typeof S === 'undefined') window.S = {};

  getExactTodayHijri(function(todayHijri) {
    S.todayHijri = todayHijri;
    var now = new Date();
    S.todayGreg = { year: now.getFullYear(), month: now.getMonth()+1, day: now.getDate() };

    if (!S.hijriM || !S.hijriY) {
      S.hijriM = todayHijri.month;
      S.hijriY = todayHijri.year;
    }
    buildPage(p);
  });

  function buildPage(container) {
    container.innerHTML = '';

    // Hero
    var hero = document.createElement('div');
    hero.style.cssText = 'padding:24px 20px;text-align:center;border-bottom:1px solid var(--border);background:var(--bg0);';
    hero.innerHTML = '<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);margin-bottom:6px">ٱلْهِجْرِي</div>' +
      '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);">Calendrier Hijri</h1>' +
      '<p style="font-size:13px;color:var(--fg2);">Dates et événements islamiques</p>';
    container.appendChild(hero);

    // Navigation
    var nav = document.createElement('div');
    nav.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap;';

    var prevBtn = document.createElement('button');
    prevBtn.textContent = '←';
    prevBtn.style.cssText = 'padding:6px 12px;border-radius:8px;border:1px solid var(--border);background:var(--bg1);color:var(--fg1);font-weight:700;cursor:pointer;';
    prevBtn.onclick = function(){ changeMonth(-1); };

    var monthSelect = document.createElement('select');
    monthSelect.style.cssText = 'font-size:14px;padding:6px;border-radius:8px;background:var(--bg1);color:var(--fg1);border:1px solid var(--border);font-weight:700;';
    HM_NAMES.forEach(function(name, i){
      var opt = document.createElement('option');
      opt.value = i+1;
      opt.textContent = (i+1) + '. ' + name;
      monthSelect.appendChild(opt);
    });
    monthSelect.value = S.hijriM;

    var yearInput = document.createElement('input');
    yearInput.type = 'number';
    yearInput.value = S.hijriY;
    yearInput.style.cssText = 'width:80px;padding:6px;border-radius:8px;background:var(--bg1);color:var(--fg1);border:1px solid var(--border);font-weight:700;text-align:center;';

    monthSelect.onchange = function(){
      S.hijriM = parseInt(monthSelect.value);
      refreshCal();
    };
    yearInput.onchange = function(){
      S.hijriY = parseInt(yearInput.value) || 1446;
      refreshCal();
    };

    var nextBtn = document.createElement('button');
    nextBtn.textContent = '→';
    nextBtn.style.cssText = 'padding:6px 12px;border-radius:8px;border:1px solid var(--border);background:var(--bg1);color:var(--fg1);font-weight:700;cursor:pointer;';
    nextBtn.onclick = function(){ changeMonth(1); };

    var todayBtn = document.createElement('button');
    todayBtn.textContent = 'Aujourd\'hui';
    todayBtn.style.cssText = 'padding:6px 14px;border-radius:8px;border:1px solid var(--gold);background:var(--gold2);color:#fff;font-weight:700;cursor:pointer;';
    todayBtn.onclick = function(){
      getExactTodayHijri(function(today){
        S.todayHijri = today;
        var now = new Date();
        S.todayGreg = { year: now.getFullYear(), month: now.getMonth()+1, day: now.getDate() };
        S.hijriM = today.month;
        S.hijriY = today.year;
        monthSelect.value = S.hijriM;
        yearInput.value = S.hijriY;
        refreshCal();
      });
    };

    var infoBtn = document.createElement('button');
    infoBtn.textContent = 'ℹ️ Mois';
    infoBtn.style.cssText = 'padding:6px 12px;border-radius:8px;border:1px solid var(--border);background:var(--bg1);color:var(--fg1);font-weight:700;cursor:pointer;font-size:12px;';
    infoBtn.onclick = showMonthInfoModal;   // <-- Référence correcte

    nav.appendChild(prevBtn);
    nav.appendChild(monthSelect);
    nav.appendChild(yearInput);
    nav.appendChild(nextBtn);
    nav.appendChild(todayBtn);
    nav.appendChild(infoBtn);
    container.appendChild(nav);

    var calDiv = document.createElement('div');
    calDiv.id = 'hijriCal';
    calDiv.style.cssText = 'padding:8px 12px;';
    container.appendChild(calDiv);

    function renderCal() {
      var month = S.hijriM, year = S.hijriY;
      var daysInMonth = hijriMonthLength(year, month);
      var firstGreg = hijriToGregorian(year, month, 1);
      var startDow = new Date(firstGreg.year, firstGreg.month-1, firstGreg.day).getDay();

      var weekDays = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
      var grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;';

      weekDays.forEach(function(w){
        var cell = document.createElement('div');
        cell.style.cssText = 'text-align:center;font-size:11px;font-weight:700;color:var(--fg3);padding:6px 0;';
        cell.textContent = w;
        grid.appendChild(cell);
      });

      for (var i = 0; i < startDow; i++) {
        grid.appendChild(document.createElement('div'));
      }

      var today = S.todayHijri;
      for (var d = 1; d <= daysInMonth; d++) {
        var isToday = today && today.year === year && today.month === month && today.day === d;
        var greg;
        if (isToday && S.todayGreg) {
          greg = { day: S.todayGreg.day, month: S.todayGreg.month, year: S.todayGreg.year };
        } else {
          greg = hijriToGregorian(year, month, d);
        }
        var cell = document.createElement('div');
        cell.style.cssText = 'text-align:center;padding:6px 4px;border-radius:8px;background:var(--bg2);font-size:12px;cursor:pointer;';
        if (isToday) {
          cell.style.background = 'var(--gold2)';
          cell.style.color = '#000';
          cell.style.fontWeight = '800';
        }
        var event = HIJRI_EVENTS[d + '/' + month];
        cell.innerHTML = '<div>' + d + '</div><div style="font-size:9px;color:' + (isToday ? '#000' : 'var(--fg3)') + ';">' + greg.day + '/' + greg.month + '</div>' + (event ? '<div style="color:var(--gold2);font-size:10px;">•</div>' : '');
        cell.onclick = function(day, hijriMonth, hijriYear, gregDate, evt){
          return function(){ showDayInfo(day, hijriMonth, hijriYear, gregDate, evt); };
        }(d, month, year, greg, event);
        grid.appendChild(cell);
      }
      calDiv.innerHTML = '';
      calDiv.appendChild(grid);
    }

    function refreshCal() { renderCal(); }

    function changeMonth(delta) {
      S.hijriM += delta;
      if (S.hijriM < 1) { S.hijriM = 12; S.hijriY--; }
      if (S.hijriM > 12) { S.hijriM = 1; S.hijriY++; }
      monthSelect.value = S.hijriM;
      yearInput.value = S.hijriY;
      refreshCal();
    }

    renderCal();
    var pad = document.createElement('div'); pad.style.cssText = 'height:80px'; container.appendChild(pad);
  }
}