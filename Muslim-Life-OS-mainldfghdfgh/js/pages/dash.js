/* MuslimOs — pages/dash (Accueil Premium · Icônes SVG, autocomplétion Open‑Meteo) */
function pgDash() {
  var lp = document.getElementById('_landingPage');
  if (lp) lp.remove();

  var m = getMain();
  if (!m) return;

  // ── DONNÉES ──
  if (typeof S.dashAyahIdx === 'undefined') {
    S.dashAyahIdx = Math.floor(Math.random() * (typeof AYAHS !== 'undefined' ? AYAHS.length : 1));
  }
  var ayah = (typeof AYAHS !== 'undefined' && AYAHS.length > 0) ? AYAHS[S.dashAyahIdx] : { ar:'', fr:'', ref:'' };

  var wk = typeof getWeekKey === 'function' ? getWeekKey() : '';
  var salat = typeof LS === 'function' ? LS('salat', {}) : {};
  var wkData = salat[wk] || {};
  var done = 0;
  if (typeof SL_NAMES !== 'undefined') {
    for (var _s = 0; _s < 5; _s++) {
      for (var _d = 0; _d < 7; _d++) {
        if (wkData[SL_NAMES[_s]] && wkData[SL_NAMES[_s]][_d]) done++;
      }
    }
  }
  var fastDone = (typeof LS === 'function' ? (LS('mlo_fasts', {})[wk] || []).length : 0);
  var streak = typeof LS === 'function' ? LS('mlo_streak', 0) : 0;
  var profileName = window._currentProfileName || '';

  // ── ICÔNES SVG ──
  function iconSVG(pathD, size) {
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + pathD + '</svg>';
  }
  var ICONS = {
    streak: iconSVG('<path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/>'),
    prayer: iconSVG('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    surah: iconSVG('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
    fast: iconSVG('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    mosque: iconSVG('<path d="M12 2L3 8v14h6v-6h6v6h6V8z"/>'),
    book: iconSVG('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
    hands: iconSVG('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>'),
    compass: iconSVG('<circle cx="12" cy="12" r="10"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>'),
    scholar: iconSVG('<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>'),
    journal: iconSVG('<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>'),
    tracker: iconSVG('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    sun: iconSVG('<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'),
    moon: iconSVG('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
    refresh: iconSVG('<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>')
  };

  var p = document.createElement('div');
  p.className = 'page';

  // ── HERO ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:26px 20px 22px;background:linear-gradient(165deg, var(--bg2) 0%, var(--bg0) 80%);border-bottom:1px solid var(--border);position:relative;overflow:hidden';
  var halo = document.createElement('div');
  halo.style.cssText = 'position:absolute;top:-40px;right:-40px;width:200px;height:200px;background:radial-gradient(ellipse, var(--gold-bg), transparent 70%);pointer-events:none';
  hero.appendChild(halo);

  var hi = document.createElement('div');
  hi.style.cssText = 'position:relative;z-index:1';

  var topRow = document.createElement('div');
  topRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:6px';
  var hg = document.createElement('div');
  hg.style.cssText = 'font-size:.7rem;font-weight:600;color:var(--fg3);text-transform:uppercase;letter-spacing:1.2px';
  hg.textContent = (typeof getGreet === 'function' ? getGreet() : 'Bonjour') + (profileName ? ' · ' + profileName : '');

  // Bouton de thème (soleil/lune SVG)
  var themeBtn = document.createElement('button');
  themeBtn.style.cssText = 'width:32px;height:32px;border-radius:50%;border:1px solid var(--border2);background:var(--bg3);color:var(--fg2);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0;';
  themeBtn.innerHTML = (S.theme === 'night') ? ICONS.sun : ICONS.moon;
  themeBtn.title = 'Changer le thème';
  themeBtn.addEventListener('click', function(){
    if (typeof toggleTheme === 'function') toggleTheme();
    setTimeout(function(){ themeBtn.innerHTML = (S.theme === 'night') ? ICONS.sun : ICONS.moon; }, 50);
  });

  topRow.appendChild(hg);
  topRow.appendChild(themeBtn);
  hi.appendChild(topRow);

  var ht = document.createElement('div');
  ht.style.cssText = 'font-size:1.6rem;font-weight:900;color:var(--fg0);letter-spacing:-.5px;margin-bottom:18px';
  ht.textContent = 'MuslimOs';
  hi.appendChild(ht);

  // Verset du jour
  var vBox = document.createElement('div');
  vBox.id = 'verseCard';
  vBox.style.cssText = 'background:var(--green-bg);border:1px solid var(--gold-border);border-radius:16px;padding:16px 18px;margin-bottom:14px;transition:opacity .2s, border-color .2s';
  function renderVerse() {
    var currentAyah = (typeof AYAHS !== 'undefined' && AYAHS.length > 0) ? AYAHS[S.dashAyahIdx] : { ar:'', fr:'', ref:'' };
    vBox.innerHTML = '';
    var vAr = document.createElement('div');
    vAr.style.cssText = 'font-family:var(--font-ar);font-size:1.35rem;color:var(--gold2);line-height:2.2;margin-bottom:10px;direction:rtl;text-align:right';
    vAr.textContent = currentAyah.ar;
    var vFr = document.createElement('div');
    vFr.style.cssText = 'font-size:.85rem;color:var(--fg1);line-height:1.7;margin-bottom:12px';
    vFr.textContent = currentAyah.fr;
    var vBot = document.createElement('div');
    vBot.style.cssText = 'display:flex;align-items:center;justify-content:space-between';
    var vRef = document.createElement('span');
    vRef.style.cssText = 'font-size:.7rem;font-weight:700;color:var(--gold)';
    vRef.textContent = currentAyah.ref;
    var vBtn = document.createElement('button');
    vBtn.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--bg3);border:1px solid var(--border2);color:var(--fg3);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s;flex-shrink:0';
    vBtn.innerHTML = ICONS.refresh;
    vBtn.addEventListener('click', function(){
      vBox.style.opacity = '0';
      setTimeout(function(){
        S.dashAyahIdx = Math.floor(Math.random() * (typeof AYAHS !== 'undefined' ? AYAHS.length : 1));
        renderVerse();
        vBox.style.opacity = '1';
      }, 200);
    });
    vBot.appendChild(vRef); vBot.appendChild(vBtn);
    vBox.appendChild(vAr); vBox.appendChild(vFr); vBox.appendChild(vBot);
  }
  renderVerse();
  hi.appendChild(vBox);

  // Dates
  var dRow = document.createElement('div');
  dRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:4px';
  var dH = document.createElement('span');
  dH.style.cssText = 'font-size:.7rem;color:var(--fg3)';
  dH.textContent = typeof getHijri === 'function' ? getHijri() : '';
  var dG = document.createElement('span');
  dG.style.cssText = 'font-size:.7rem;color:var(--fg3)';
  dG.textContent = new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  dRow.appendChild(dH); dRow.appendChild(dG);
  hi.appendChild(dRow);
  hero.appendChild(hi);
  p.appendChild(hero);

  // ── STATS ──
  var statsRow = document.createElement('div');
  statsRow.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px 16px;border-bottom:1px solid var(--border3)';
  var stats = [
    { icon: ICONS.streak, val: streak+'j', lbl: 'Streak' },
    { icon: ICONS.mosque, val: done+'/35', lbl: 'Prières' },
    { icon: ICONS.surah, val: Object.keys(S.coranTrack||{}).length, lbl: 'Sourates' },
    { icon: ICONS.fast, val: fastDone, lbl: 'Jeûnes' }
  ];
  stats.forEach(function(s){
    var st = document.createElement('div');
    st.style.cssText = 'text-align:center;padding:10px 4px;background:var(--bg1);border:1px solid var(--border3);border-radius:14px;transition:border-color .2s,transform .2s;cursor:default';
    st.addEventListener('mouseenter', function(){ this.style.borderColor='var(--gold-border)'; this.style.transform='translateY(-2px)'; });
    st.addEventListener('mouseleave', function(){ this.style.borderColor='var(--border3)'; this.style.transform='none'; });
    var si = document.createElement('div');
    si.style.cssText = 'margin-bottom:4px;color:var(--gold2);display:flex;justify-content:center;align-items:center;height:24px;';
    si.innerHTML = s.icon;
    var sv = document.createElement('div');
    sv.style.cssText = 'font-size:.95rem;font-weight:900;color:var(--fg0)';
    sv.textContent = s.val;
    var sl = document.createElement('div');
    sl.style.cssText = 'font-size:.55rem;font-weight:700;color:var(--fg3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px';
    sl.textContent = s.lbl;
    st.appendChild(si); st.appendChild(sv); st.appendChild(sl);
    statsRow.appendChild(st);
  });
  p.appendChild(statsRow);

  // ── PRIÈRES + VILLE ──
  var pSec = document.createElement('div');
  pSec.style.cssText = 'margin:14px 16px;background:var(--bg1);border:1px solid var(--border3);border-radius:16px;overflow:hidden';
  var pHdr = document.createElement('div');
  pHdr.style.cssText = 'display:flex;align-items:center;padding:12px 16px 6px';
  var pTitle = document.createElement('div');
  pTitle.style.cssText = 'font-size:.65rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1.3px';
  pTitle.textContent = 'Prières du jour';
  pHdr.appendChild(pTitle);
  pSec.appendChild(pHdr);
  var pW = document.createElement('div');
  pW.id = 'dashPrayers';
  pW.style.cssText = 'padding:0 12px 12px';
  pW.innerHTML = '<div style="padding:10px;text-align:center;color:var(--fg3);font-size:12px">Chargement...</div>';
  pSec.appendChild(pW);
  // Ville
  var cityRow = document.createElement('div');
  cityRow.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 16px;border-top:1px solid var(--border3)';
  var cityLbl = document.createElement('label');
  cityLbl.style.cssText = 'font-size:.7rem;color:var(--fg3);font-weight:700;flex-shrink:0';
  cityLbl.innerHTML = ICONS.compass;
  var pInput = document.createElement('input');
  pInput.id = 'dashCity';
  pInput.placeholder = 'Entrez votre ville...';
  pInput.style.cssText = 'flex:1;padding:6px 12px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg0);font-family:var(--font);font-size:.8rem;outline:none;transition:border-color .15s';
  cityRow.appendChild(cityLbl); cityRow.appendChild(pInput);
  var citySuggest = document.createElement('div');
  citySuggest.id = 'dashCityList';
  pSec.appendChild(cityRow); pSec.appendChild(citySuggest);
  p.appendChild(pSec);

  // ── ACCÈS RAPIDE ──
  var qTitle = document.createElement('div');
  qTitle.style.cssText = 'font-size:.65rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1.3px;padding:12px 20px 6px';
  qTitle.textContent = 'Accès rapide';
  p.appendChild(qTitle);
  var qGrid = document.createElement('div');
  qGrid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:0 16px 16px';
  var shortcuts = [
    {id:'coran', icon:ICONS.book, l:'Coran'},
    {id:'adhkar', icon:ICONS.hands, l:'Adhkar'},
    {id:'hadiths', icon:ICONS.book, l:'Hadiths'},
    {id:'tasbih', icon:ICONS.mosque, l:'Tasbih'},
    {id:'tracker', icon:ICONS.tracker, l:'Tracker'},
    {id:'qibla', icon:ICONS.compass, l:'Qibla'},
    {id:'scholars', icon:ICONS.scholar, l:'Savants'},
    {id:'journal', icon:ICONS.journal, l:'Journal'}
  ];
  shortcuts.forEach(function(q){
    var btn = document.createElement('div');
    btn.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 6px;border-radius:16px;background:var(--bg2);border:1px solid var(--border);cursor:pointer;transition:all .2s;text-align:center';
    btn.addEventListener('mouseenter',function(){ this.style.background='var(--bg3)'; this.style.borderColor='var(--gold-border)'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 16px rgba(0,0,0,.2)'; });
    btn.addEventListener('mouseleave',function(){ this.style.background='var(--bg2)'; this.style.borderColor='var(--border)'; this.style.transform='none'; this.style.boxShadow='none'; });
    var qi = document.createElement('div');
    qi.style.cssText = 'color:var(--fg2);transition:transform .2s;display:flex;align-items:center;justify-content:center;height:28px;';
    qi.innerHTML = q.icon;
    btn.addEventListener('mouseenter',function(){ qi.style.transform='scale(1.15)'; });
    btn.addEventListener('mouseleave',function(){ qi.style.transform='scale(1)'; });
    var ql = document.createElement('div');
    ql.style.cssText = 'font-size:.7rem;font-weight:700;color:var(--fg2)';
    ql.textContent = q.l;
    btn.appendChild(qi); btn.appendChild(ql);
    btn.addEventListener('click',function(){ if (typeof navSub === 'function') navSub(q.id); });
    qGrid.appendChild(btn);
  });
  p.appendChild(qGrid);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:80px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);

  // ═══════════════════════════════════
  // AUTOCOMPLÉTION + CHARGEMENT HORAIRES
  // ═══════════════════════════════════
  setTimeout(function() {
    var input = document.getElementById('dashCity');
    var list = document.getElementById('dashCityList');
    if (!input || !list) return;

    // Empêcher les doublons d'écouteurs
    var newInput = input.cloneNode(true);
    input.parentNode.replaceChild(newInput, input);
    input = newInput;
    var newList = list.cloneNode(false);
    list.parentNode.replaceChild(newList, list);
    list = newList;
    list.style.display = 'none';

    function chargerHorairesPourVille(cityObj) {
      if (typeof loadPrayers === 'function') {
        loadPrayers('dashPrayers', cityObj.name, cityObj.country, cityObj.lat, cityObj.lon);
      }
      if (typeof setSelectedCity === 'function') {
        setSelectedCity(cityObj);
      }
    }

    // Recherche à la frappe
    input.addEventListener('input', function() {
      var val = this.value.trim();
      if (val.length < 2) {
        list.innerHTML = '';
        list.style.display = 'none';
        return;
      }
      if (typeof searchCities !== 'function') return;
      searchCities(val, function(results) {
        list.innerHTML = '';
        if (!results.length) {
          list.style.display = 'none';
          return;
        }
        var html = '';
        results.forEach(function(r) {
          html += '<div class="ac-item" data-name="' + r.name + '" data-country="' + r.country + '" data-lat="' + r.lat + '" data-lon="' + r.lon + '">' + r.text + '</div>';
        });
        list.innerHTML = html;
        list.style.display = 'block';

        // Clic sur une suggestion
        var items = list.querySelectorAll('.ac-item');
        items.forEach(function(item) {
          item.addEventListener('click', function() {
            var cityName = this.getAttribute('data-name');
            var country = this.getAttribute('data-country');
            var lat = parseFloat(this.getAttribute('data-lat'));
            var lon = parseFloat(this.getAttribute('data-lon'));
            input.value = cityName + (country ? ', ' + country : '');
            list.innerHTML = '';
            list.style.display = 'none';
            chargerHorairesPourVille({ name: cityName, country: country, lat: lat, lon: lon });
          });
        });
      });
    });

    // Cacher la liste si on clique ailleurs
    document.addEventListener('click', function(e) {
      if (!input.contains(e.target) && !list.contains(e.target)) {
        list.innerHTML = '';
        list.style.display = 'none';
      }
    });

    // Chargement initial
    var savedCity = (typeof getSelectedCity === 'function') ? getSelectedCity() : null;
    if (savedCity && savedCity.name) {
      input.value = savedCity.name + (savedCity.country ? ', ' + savedCity.country : '');
      chargerHorairesPourVille(savedCity);
    } else {
      // Par défaut : Paris
      input.value = 'Paris, France';
      chargerHorairesPourVille({ name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 });
    }
  }, 50);
}