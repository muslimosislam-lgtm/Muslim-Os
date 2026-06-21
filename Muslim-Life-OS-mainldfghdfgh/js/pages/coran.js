function pgCoran() {
  var m = getMain();
  var p = document.createElement('div'); p.className = 'page';
  p.style.cssText = 'animation:pageIn .3s ease-out';

  // ═══════════ EN‑TÊTE ═══════════
  var hero = document.createElement('div');
  hero.className = 'page-hero';
  hero.innerHTML =
    '<div class="page-hero-eyebrow">Saint Coran</div>' +
    '<h1 class="page-hero-title">Le Saint Coran</h1>' +
    '<p class="page-hero-sub">Les 114 sourates du Noble Coran</p>';

  // Barre de recherche dans le hero
  var searchWrap = document.createElement('div');
  searchWrap.style.cssText = 'margin-top:14px;';
  var searchInput = document.createElement('input');
  searchInput.className = 'search-in';
  searchInput.id = 'coranSearch';
  searchInput.placeholder = 'Rechercher une sourate…';
  searchInput.style.cssText = 'width:100%;padding:10px 16px;border-radius:20px;border:1.5px solid var(--border2);background:var(--bg2);color:var(--fg0);font-size:0.9rem;outline:none;';
  searchWrap.appendChild(searchInput);
  hero.appendChild(searchWrap);
  p.appendChild(hero);

  // ═══════════ GRILLE DES SOURATES ═══════════
  var grid = document.createElement('div');
  grid.className = 'surah-grid';
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill, minmax(160px, 1fr));gap:10px;padding:16px;';

  function renderSurahs(list) {
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div style="padding:30px;text-align:center;color:var(--fg2);grid-column:1/-1">Aucune sourate trouvée.</div>';
      return;
    }
    list.forEach(function(s) {
      var card = document.createElement('div');
      card.className = 'surah';
      card.style.cssText = 'background:var(--bg2);border-radius:14px;padding:14px;cursor:pointer;border:1px solid var(--border);transition:all .15s;display:flex;flex-direction:column;align-items:center;text-align:center;';
      card.innerHTML =
        '<div style="font-family:var(--font-ar);font-size:1.4rem;color:var(--gold2);margin-bottom:6px;">' + s.ar + '</div>' +
        '<div style="font-weight:700;font-size:14px;color:var(--fg0);">' + s.fr + '</div>' +
        '<div style="font-size:11px;color:var(--fg2);margin-top:4px;">' + s.v + ' versets · ' + (s.type === 'M' ? 'Mecquoise' : 'Médinoise') + '</div>';
      card.addEventListener('click', function() {
        pgCoranWatch(s.n);
      });
      grid.appendChild(card);
    });
  }

  renderSurahs(SOURATES);
  p.appendChild(grid);

  // Écouteur de recherche
  searchInput.addEventListener('input', function(e) {
    var q = e.target.value.trim().toLowerCase();
    var filtered = SOURATES.filter(function(s) {
      return s.fr.toLowerCase().indexOf(q) !== -1 || s.ar.indexOf(q) !== -1 || s.ph.toLowerCase().indexOf(q) !== -1;
    });
    renderSurahs(filtered);
  });

  var pad = document.createElement('div'); pad.style.cssText = 'height:100px'; p.appendChild(pad);
  m.innerHTML = ''; m.appendChild(p);
}

// ═══════════════════════════════════════
// CORAN WATCH (lecture audio/vidéo)
// ═══════════════════════════════════════
function pgCoranWatch(surahNum, keepAudio) {
  var surah = SOURATES[surahNum - 1]; if (!surah) return;
  var m = getMain(); var coranProg = LS('coranProgress', {});
  var p = document.createElement('div'); p.className = 'page'; p.style.cssText = 'padding:0;background:var(--bg0);min-height:100vh';

  // TOP BAR
  var top = document.createElement('div');
  top.style.cssText = 'position:sticky;top:0;z-index:100;padding:10px 16px;background:var(--bg1);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px';
  var backBtn = document.createElement('button');
  backBtn.innerHTML = '← Coran';
  backBtn.style.cssText = 'padding:6px 14px;border-radius:20px;border:1px solid var(--border2);background:transparent;color:var(--fg1);font-size:13px;font-weight:600;cursor:pointer;';
  backBtn.addEventListener('click', function () { _qvSaveProgress(surahNum); qvStop(); pgCoran(); });
  top.appendChild(backBtn);
  var title = document.createElement('div');
  title.style.cssText = 'flex:1;text-align:center;font-weight:700;font-size:16px;color:var(--fg0);white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
  title.innerHTML = surah.fr + ' <span style="font-family:var(--font-ar);color:var(--gold2);font-size:1.1rem">' + surah.ar + '</span>';
  top.appendChild(title); p.appendChild(top);

  // CANVAS + SOUS-TITRES
  var videoWrap = document.createElement('div');
  videoWrap.style.cssText = 'position:relative;background:#000;aspect-ratio:16/9;width:100%;max-height:55vh;overflow:hidden';
  var canvas = document.createElement('canvas'); canvas.id = 'qvCanvas'; canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  var subs = document.createElement('div'); subs.id = 'qvSubs'; subs.style.cssText = 'position:absolute;bottom:90px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0 24px;pointer-events:none;z-index:5';

  // CONTRÔLES
  var ctrls = document.createElement('div');
  ctrls.style.cssText = 'position:absolute;bottom:0;left:0;right:0;padding:28px 16px 16px;background:linear-gradient(0deg, rgba(0,0,0,.75) 0%, transparent 100%);display:flex;align-items:center;gap:14px';

  var playBtn = document.createElement('button');
  playBtn.id = 'qvPlayBtn';
  playBtn.innerHTML = PLAY_SVG;
  playBtn.style.cssText = 'width:40px;height:40px;border-radius:50%;background:var(--gold-grad);border:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;';
  playBtn.addEventListener('click', toggleAudio);
  ctrls.appendChild(playBtn);

  var progBar = document.createElement('div');
  progBar.style.cssText = 'flex:1;height:4px;background:rgba(255,255,255,.2);border-radius:2px;cursor:pointer;position:relative';
  progBar.addEventListener('click', function(e) {
    if (!AU.el || !AU.el.duration) return;
    var rect = progBar.getBoundingClientRect();
    var pos = (e.clientX - rect.left) / rect.width;
    AU.el.currentTime = pos * AU.el.duration;
  });
  var progFill = document.createElement('div');
  progFill.id = 'qvProg';
  progFill.style.cssText = 'height:100%;width:0%;background:var(--gold-grad);border-radius:2px;transition:width .1s linear';
  progBar.appendChild(progFill);
  ctrls.appendChild(progBar);

  var timeLabel = document.createElement('div');
  timeLabel.id = 'qvTime';
  timeLabel.style.cssText = 'font-size:11px;color:rgba(255,255,255,.8);white-space:nowrap';
  timeLabel.textContent = '0:00 / 0:00';
  ctrls.appendChild(timeLabel);

  videoWrap.appendChild(canvas);
  videoWrap.appendChild(subs);
  videoWrap.appendChild(ctrls);
  p.appendChild(videoWrap);

  // INFO
  var infoDiv = document.createElement('div');
  infoDiv.style.cssText = 'background:var(--bg2);padding:16px 20px;border-bottom:1px solid var(--border)';
  infoDiv.innerHTML = '<div style="font-size:1.1rem;font-weight:800;color:var(--fg0);margin-bottom:4px">' + surah.fr + ' — <span style="font-family:var(--font-ar);color:var(--gold2)">' + surah.ar + '</span></div>' +
    '<div style="font-size:11px;color:var(--fg3)">Sourate ' + surah.n + ' · ' + surah.v + ' versets · ' + surah.ph + ' · ' + (surah.type === 'M' ? 'Mecquoise' : 'Médinoise') + ' · Juz ' + surah.j + '</div>';
  p.appendChild(infoDiv);

  // LISTE DES VERSETS
  var versList = document.createElement('div'); versList.id = 'qvVersesList'; versList.style.cssText = 'background:var(--bg0);padding:0;min-height:200px';
  var versLoading = document.createElement('div'); versLoading.textContent = 'Chargement des versets...'; versList.appendChild(versLoading); p.appendChild(versList);

  // SURAH SUIVANTE
  if (surahNum < 114) {
    var nextSurah = SOURATES[surahNum];
    var nextBtn = document.createElement('button');
    nextBtn.style.cssText = 'margin:16px;padding:10px;width:calc(100% - 32px);border-radius:12px;border:1px solid var(--gold-border);background:var(--gold-bg);color:var(--gold2);font-weight:700;cursor:pointer;';
    nextBtn.innerHTML = 'Sourate suivante → ' + nextSurah.fr;
    nextBtn.addEventListener('click', function() { pgCoranWatch(surahNum+1); });
    p.appendChild(nextBtn);
  }

  var pad = document.createElement('div'); pad.style.cssText = 'height:100px'; p.appendChild(pad);
  m.innerHTML = ''; m.appendChild(p);

  qvInit(surahNum, canvas);
  _qvLoadVerses(surahNum, versList, subs);

  if (keepAudio && AU.surah === surahNum && AU.playing) {
    // Ne pas redémarrer l'audio
  } else {
    setTimeout(function () { playAudio(surahNum); }, 200);
    var saved = coranProg[surahNum];
    if (saved && saved.pos && saved.duration) {
      var checkInterval = setInterval(function () {
        if (AU.el && AU.el.duration) { AU.el.currentTime = saved.pos; clearInterval(checkInterval); }
      }, 100);
    }
  }
}