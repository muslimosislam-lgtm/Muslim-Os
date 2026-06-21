/* MuslimOs — pages/hadiths (Complet · Collections, Recherche texte + numéro, Marque-pages) */
// ── Sous‑fonction locale pour la barre de titre ──
function _makeSubHdr(title, backFn, rightEl) {
  var div = document.createElement('div');
  div.style.cssText = 'display:flex;align-items:center;padding:14px 16px;border-bottom:1px solid var(--border);background:var(--bg1);gap:12px;';
  var back = document.createElement('button');
  back.style.cssText = 'background:none;border:none;color:var(--fg2);font-size:16px;cursor:pointer;padding:4px 8px;';
  back.textContent = '←';
  back.addEventListener('click', function(e) { e.stopPropagation(); if (typeof backFn === 'function') backFn(); });
  div.appendChild(back);
  var titleEl = document.createElement('span');
  titleEl.style.cssText = 'flex:1;font-size:16px;font-weight:800;color:var(--fg0);';
  titleEl.textContent = title || '';
  div.appendChild(titleEl);
  if (rightEl) div.appendChild(rightEl);
  return div;
}

// ── Toast (sans émoji) ──
function toast(msg) {
  var el = document.getElementById('toastEl');
  if (!el) return;
  var toastDiv = document.createElement('div');
  toastDiv.className = 'toast';
  toastDiv.style.cssText = 'background:var(--bg2);border:1px solid var(--gold-border);color:var(--fg0);';
  toastDiv.textContent = msg;
  el.innerHTML = '';
  el.appendChild(toastDiv);
  setTimeout(function() { el.innerHTML = ''; }, 2400);
}

// ── PAGE PRINCIPALE ──
function pgHadiths() {
  var m = getMain();
  if (!m) return;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .25s ease-out';

  var COLLECTIONS = [
    { id: 'bukhari',   name: 'Sahih Al-Bukhari',      desc: 'Le plus authentique' },
    { id: 'muslim',    name: 'Sahih Muslim',           desc: 'Deuxième recueil canonique' },
    { id: 'tirmidhi',  name: 'Jami At-Tirmidhi',      desc: 'Collection exhaustive' },
    { id: 'abudawud',  name: 'Sunan Abu Dawud',        desc: 'Droit islamique' },
    { id: 'nasai',     name: 'Sunan An-Nasai',         desc: 'Rituels islamiques' },
    { id: 'ibnmajah',  name: 'Sunan Ibn Majah',        desc: 'Sixième livre canonique' },
    { id: 'malik',     name: 'Al-Muwatta',             desc: 'Plus ancien recueil' },
    { id: 'riyadh',    name: 'Riyadh As-Salihin',      desc: 'Hadiths du quotidien' }
  ];

  var plan = getUserPlan();
  var isPremium = !!plan;
  var isStarter = !isPremium;

  // ─── SI UNE COLLECTION EST SÉLECTIONNÉE ───
  if (S.hadithSection) {
    var col = null;
    for (var i = 0; i < COLLECTIONS.length; i++) {
      if (COLLECTIONS[i].id === S.hadithSection) { col = COLLECTIONS[i]; break; }
    }
    if (!col) { S.hadithSection = null; pgHadiths(); return; }

    // Bouton marque‑pages
    var bmCount = Object.keys(LS('hadithBM', {})).length;
    var bmBtn = document.createElement('button');
    bmBtn.style.cssText = 'padding:5px 12px;border-radius:8px;border:1px solid var(--border2);background:var(--bg2);cursor:pointer;font-size:12px;font-weight:700;color:var(--fg0);font-family:var(--font);';
    bmBtn.innerHTML = 'Marque-pages' + (bmCount > 0 ? ' (' + bmCount + ')' : '');
    bmBtn.addEventListener('click', _showHadithBM);
    p.appendChild(_makeSubHdr(col.name, function() { S.hadithSection = null; S.hadithPage = 0; pgHadiths(); }, bmBtn));

    // ── Barre de recherche ──
    var searchWrap = document.createElement('div');
    searchWrap.style.cssText = 'padding:10px 16px;background:var(--bg1);border-bottom:1px solid var(--border);';
    var searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Rechercher par mot-clé ou numéro...';
    searchInput.style.cssText = 'width:100%;padding:10px 14px;border-radius:10px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg0);font-family:var(--font);font-size:14px;outline:none;transition:border-color .2s;';
    searchInput.addEventListener('input', function() {
      var q = this.value.trim().toLowerCase();
      renderHadiths(currentData, q);
    });
    searchWrap.appendChild(searchInput);
    p.appendChild(searchWrap);

    // Zone de contenu + pagination
    var contentZone = document.createElement('div');
    p.appendChild(contentZone);

    var pagNav = document.createElement('div');
    pagNav.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 20px;border-top:1px solid var(--border);background:var(--bg1);position:sticky;bottom:0;z-index:10;';
    p.appendChild(pagNav);

    var currentData = [];
    var perPage = 20;

    // ── RENDER AVEC RECHERCHE TEXTE + NUMÉRO ──
    function renderHadiths(hadithsList, filter) {
      var list = hadithsList.slice();
      if (filter) {
        var f = filter.toLowerCase().trim();
        list = list.filter(function(h) {
          var txt = (h.english && h.english.text) || h.text || h.t || '';
          var num = h.hadithnumber || h.n || '';
          var numStr = String(num);
          var arabic = h.arabic || '';
          return txt.toLowerCase().indexOf(f) !== -1 ||
                 numStr.indexOf(f) !== -1 ||
                 arabic.indexOf(f) !== -1;
        });
      }
      var total = list.length;
      var totalPages = Math.ceil(total / perPage) || 1;
      var curPage = S.hadithPage || 0;
      if (curPage >= totalPages) curPage = totalPages - 1;
      var start = curPage * perPage;
      var slice = list.slice(start, start + perPage);

      contentZone.innerHTML = '';
      if (!slice.length) {
        var empty = document.createElement('div');
        empty.style.cssText = 'padding:40px;text-align:center;color:var(--fg3);';
        empty.textContent = 'Aucun hadith ne correspond à votre recherche.';
        contentZone.appendChild(empty);
        pagNav.innerHTML = '';
        return;
      }

      var info = document.createElement('div');
      info.style.cssText = 'padding:10px 20px;font-size:12px;color:var(--fg3);border-bottom:1px solid var(--border3);';
      info.textContent = 'Hadiths ' + (start + 1) + '–' + Math.min(start + slice.length, total) + ' sur ' + total;
      contentZone.appendChild(info);

      var bm = LS('hadithBM', {});
      slice.forEach(function(h) {
        var card = document.createElement('div');
        var hadithId = 'hadith-' + (h.hadithnumber || h.n || '');
        card.id = hadithId;
        card.style.cssText = 'padding:18px 20px;border-bottom:1px solid var(--border3);border-left:3px solid var(--gold);transition:background .15s;';
        card.addEventListener('mouseenter', function() { this.style.background = 'var(--bg1)'; });
        card.addEventListener('mouseleave', function() { this.style.background = ''; });

        var num = h.hadithnumber || h.n || '';
        var arabic = h.arabic || '';
        var text = (h.english && h.english.text) || h.text || h.t || '';
        var key = text.substring(0, 60);
        var isBm = !!bm[key];

        // En‑tête
        var head = document.createElement('div');
        head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;';

        var shareBtn = document.createElement('button');
        shareBtn.style.cssText = 'background:none;border:none;color:var(--fg4);cursor:pointer;padding:2px;';
        shareBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="12" x2="20" y2="12"/><line x1="12" y1="4" x2="12" y2="20"/></svg>';
        shareBtn.title = 'Partager';
        shareBtn.addEventListener('click', function(e) { e.stopPropagation(); shareContent(text, 'Hadith ' + num); });
        head.appendChild(shareBtn);

        var numEl = document.createElement('span');
        numEl.style.cssText = 'font-size:9px;font-weight:800;color:var(--gold2);text-transform:uppercase;letter-spacing:1px;';
        numEl.textContent = col.name + ' #' + num;
        head.appendChild(numEl);

        var bmBtn2 = document.createElement('button');
        bmBtn2.style.cssText = 'background:none;border:none;cursor:pointer;color:' + (isBm ? 'var(--gold2)' : 'var(--fg4)') + ';transition:color .15s;';
        bmBtn2.innerHTML = isBm
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg>';
        bmBtn2.title = isBm ? 'Retirer le marque-page' : 'Ajouter aux marque-pages';
        bmBtn2.addEventListener('click', function(e) {
          e.stopPropagation();
          var bmNow = LS('hadithBM', {});
          if (bmNow[key]) {
            delete bmNow[key];
            bmBtn2.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg>';
            bmBtn2.style.color = 'var(--fg4)';
            toast('Marque-page retiré');
          } else {
            bmNow[key] = { key: key, col: col.id, page: curPage, hadith_n: num, date: Date.now() };
            bmBtn2.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg>';
            bmBtn2.style.color = 'var(--gold2)';
            toast('Marque-page ajouté');
          }
          SS('hadithBM', bmNow);
        });
        head.appendChild(bmBtn2);
        card.appendChild(head);

        if (arabic) {
        var arEl = document.createElement('div');
        arEl.style.cssText = 'font-family:var(--font-ar);font-size:1.05rem;color:var(--fg1);direction:rtl;text-align:right;line-height:2;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border3);word-wrap:break-word;overflow-wrap:break-word;';
        arEl.textContent = arabic;
        card.appendChild(arEl);
      }
        var txtEl = document.createElement('div');
      txtEl.style.cssText = 'font-size:14px;color:var(--fg1);line-height:1.8;word-wrap:break-word;overflow-wrap:break-word;';
      txtEl.textContent = text;
      card.appendChild(txtEl);

        contentZone.appendChild(card);
      });

      // Pagination
      pagNav.innerHTML = '';
      if (totalPages > 1) {
        var prevBtn = document.createElement('button');
        prevBtn.style.cssText = 'padding:8px 18px;border-radius:10px;border:1px solid var(--border2);background:var(--bg2);color:' + (curPage === 0 ? 'var(--fg4)' : 'var(--fg1)') + ';font-family:var(--font);font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;';
        prevBtn.textContent = '← Précédent';
        if (curPage > 0) {
          prevBtn.addEventListener('click', function() { S.hadithPage = curPage - 1; pgHadiths(); });
          prevBtn.addEventListener('mouseenter', function() { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
          prevBtn.addEventListener('mouseleave', function() { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg1)'; });
        }

        var pageLabel = document.createElement('span');
        pageLabel.style.cssText = 'font-size:12px;color:var(--fg3);min-width:50px;text-align:center;';
        pageLabel.textContent = (curPage + 1) + ' / ' + totalPages;

        var nextBtn = document.createElement('button');
        nextBtn.style.cssText = 'padding:8px 18px;border-radius:10px;border:1px solid var(--border2);background:var(--bg2);color:' + (curPage >= totalPages - 1 ? 'var(--fg4)' : 'var(--fg1)') + ';font-family:var(--font);font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;';
        nextBtn.textContent = 'Suivant →';
        if (curPage < totalPages - 1) {
          nextBtn.addEventListener('click', function() { S.hadithPage = curPage + 1; pgHadiths(); });
          nextBtn.addEventListener('mouseenter', function() { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
          nextBtn.addEventListener('mouseleave', function() { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg1)'; });
        }

        pagNav.appendChild(prevBtn);
        pagNav.appendChild(pageLabel);
        pagNav.appendChild(nextBtn);
      }

      // Surbrillance du hadith ciblé (depuis marque‑pages)
      if (S.highlightHadith) {
        var target = document.getElementById('hadith-' + S.highlightHadith);
        if (target) {
          setTimeout(function() {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.style.transition = 'background .4s ease';
            target.style.background = 'var(--gold-bg)';
            setTimeout(function() { target.style.background = ''; }, 2000);
          }, 100);
        }
        delete S.highlightHadith;
      }
    }

    // Chargement des hadiths
    var loadMsg = document.createElement('div');
    loadMsg.style.cssText = 'padding:48px;text-align:center;color:var(--fg3);font-size:14px;';
    loadMsg.textContent = 'Chargement des hadiths…';
    contentZone.appendChild(loadMsg);

    var CDN = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/';
    fetch(CDN + 'fra-' + col.id + '.min.json')
      .then(function(r) { if (!r.ok) throw new Error(''); return r.json(); })
      .then(function(data) {
        loadMsg.remove();
        var all = data.hadiths || data;
        if (!Array.isArray(all) || !all.length) throw new Error('');
        currentData = all;
        renderHadiths(currentData, searchInput.value.trim().toLowerCase());
      })
      .catch(function() {
        fetch(CDN + 'eng-' + col.id + '.min.json')
          .then(function(r2) { if (!r2.ok) throw new Error(''); return r2.json(); })
          .then(function(data2) {
            loadMsg.remove();
            var all2 = data2.hadiths || data2;
            if (!Array.isArray(all2) || !all2.length) throw new Error('');
            currentData = all2;
            renderHadiths(currentData, searchInput.value.trim().toLowerCase());
          })
          .catch(function() {
            loadMsg.remove();
            var demo = [];
            for (var j = 1; j <= 30; j++) {
              demo.push({ hadithnumber: j, text: 'Hadith de démonstration n°' + j + '. Veuillez réessayer plus tard.' });
            }
            currentData = demo;
            renderHadiths(currentData, searchInput.value.trim().toLowerCase());
          });
      });

    var padBot = document.createElement('div');
    padBot.style.cssText = 'height:80px';
    p.appendChild(padBot);
    m.innerHTML = '';
    m.appendChild(p);
    return;
  }

  // ─── LISTE DES COLLECTIONS ───
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:28px 20px 24px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0));';
  hero.innerHTML =
    '<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);margin-bottom:8px">الحديث</div>' +
    '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Hadiths</h1>' +
    '<p style="font-size:12px;color:var(--fg2);margin:0">8 collections · 35 000+ hadiths authentiques</p>';
  p.appendChild(hero);

  var bmCount2 = Object.keys(LS('hadithBM', {})).length;
  if (bmCount2 > 0) {
    var bmBar = document.createElement('div');
    bmBar.style.cssText = 'display:flex;justify-content:flex-end;padding:10px 16px;border-bottom:1px solid var(--border);';
    var bmBtn3 = document.createElement('button');
    bmBtn3.style.cssText = 'padding:6px 16px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-family:var(--font);font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;';
    bmBtn3.innerHTML = '★ Marque-pages (' + bmCount2 + ')';
    bmBtn3.addEventListener('mouseenter', function() { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
    bmBtn3.addEventListener('mouseleave', function() { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg1)'; });
    bmBtn3.addEventListener('click', _showHadithBM);
    bmBar.appendChild(bmBtn3);
    p.appendChild(bmBar);
  }

  if (isStarter) {
    var note = document.createElement('div');
    note.style.cssText = 'margin:12px 16px;padding:11px 16px;background:var(--gold-bg);border:1px solid var(--gold-border);border-radius:14px;font-size:12px;color:var(--fg1);display:flex;align-items:center;gap:8px;cursor:pointer;';
    note.innerHTML = '<span style="color:var(--gold2);">✦</span> Débloquez toutes les collections avec Premium.';
    note.addEventListener('click', function() { navSub('shop'); });
    p.appendChild(note);
  }

  COLLECTIONS.forEach(function(col, idx) {
    var locked = isStarter && idx > 0;
    var card = document.createElement('div');
    card.style.cssText =
      'display:flex;align-items:center;gap:14px;padding:14px 20px;border-bottom:1px solid var(--border3);cursor:pointer;transition:background .15s;' +
      (locked ? 'opacity:.5;' : '');
    card.addEventListener('mouseenter', function() { if (!locked) this.style.background = 'var(--bg1)'; });
    card.addEventListener('mouseleave', function() { this.style.background = ''; });

    var indicator = document.createElement('div');
    indicator.style.cssText = 'width:4px;height:36px;border-radius:2px;background:' + (locked ? 'var(--fg4)' : 'var(--gold)') + ';flex-shrink:0;';

    var body = document.createElement('div');
    body.style.cssText = 'flex:1;min-width:0;';
    var nameEl = document.createElement('div');
    nameEl.style.cssText = 'font-size:15px;font-weight:700;color:' + (locked ? 'var(--fg3)' : 'var(--fg0)') + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    nameEl.textContent = col.name;
    var descEl = document.createElement('div');
    descEl.style.cssText = 'font-size:12px;color:var(--fg3);margin-top:2px;';
    descEl.textContent = col.desc + (locked ? ' · Premium' : '');
    body.appendChild(nameEl);
    body.appendChild(descEl);

    var rightIcon = document.createElement('div');
    rightIcon.style.cssText = 'color:var(--fg4);flex-shrink:0;';
    if (locked) {
      rightIcon.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
    } else {
      rightIcon.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>';
    }

    card.appendChild(indicator);
    card.appendChild(body);
    card.appendChild(rightIcon);

    card.addEventListener('click', function() {
      if (locked) { toast('Abonnez-vous pour accéder à cette collection'); navSub('shop'); return; }
      S.hadithSection = col.id;
      S.hadithPage = 0;
      pgHadiths();
    });

    p.appendChild(card);
  });

  var pad = document.createElement('div');
  pad.style.cssText = 'height:90px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}

// ─── MARQUE‑PAGES ───
function _showHadithBM() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .2s ease-out';

  var bm = LS('hadithBM', {});
  var keys = Object.keys(bm);

  p.appendChild(_makeSubHdr('Marque-pages (' + keys.length + ')', function() { pgHadiths(); }));

  if (!keys.length) {
    var empty = document.createElement('div');
    empty.style.cssText = 'padding:60px 20px;text-align:center;color:var(--fg3);';
    empty.innerHTML = '<div style="font-size:2rem;margin-bottom:10px"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg></div><div style="font-weight:700;color:var(--fg1);margin-bottom:6px">Aucun marque-page</div><div style="font-size:.85rem">Ajoutez-en en appuyant sur ★ dans les hadiths</div>';
    p.appendChild(empty);
  } else {
    keys.forEach(function(k) {
      var entry = bm[k];
      var card = document.createElement('div');
      card.style.cssText = 'padding:14px 20px;border-bottom:1px solid var(--border3);cursor:pointer;transition:background .15s;';
      card.addEventListener('mouseenter', function() { this.style.background = 'var(--bg1)'; });
      card.addEventListener('mouseleave', function() { this.style.background = ''; });

      var topRow = document.createElement('div');
      topRow.style.cssText = 'display:flex;align-items:flex-start;gap:12px;';

      var icon = document.createElement('div');
      icon.style.cssText = 'color:var(--gold2);flex-shrink:0;padding-top:2px;';
      icon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27"/></svg>';

      var body = document.createElement('div');
      body.style.cssText = 'flex:1;min-width:0;';
      var txt = document.createElement('div');
      txt.style.cssText = 'font-size:.85rem;color:var(--fg1);line-height:1.6;margin-bottom:6px;';
      txt.textContent = (k || '').substring(0, 120) + (k.length > 120 ? '…' : '');
      body.appendChild(txt);

      var metaRow = document.createElement('div');
      metaRow.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;';

      if (entry.col) {
        var colBadge = document.createElement('span');
        colBadge.style.cssText = 'background:var(--gold-bg);color:var(--gold2);padding:2px 8px;border-radius:8px;font-size:.65rem;font-weight:700;border:1px solid var(--gold-border);';
        colBadge.textContent = entry.col;
        metaRow.appendChild(colBadge);
      }
      if (entry.hadith_n) {
        var numBadge = document.createElement('span');
        numBadge.style.cssText = 'background:var(--bg3);color:var(--fg3);padding:2px 8px;border-radius:8px;font-size:.65rem;font-weight:600;';
        numBadge.textContent = '#' + entry.hadith_n;
        metaRow.appendChild(numBadge);
      }
      if (entry.page !== undefined) {
        var pageBadge = document.createElement('span');
        pageBadge.style.cssText = 'background:var(--bg3);color:var(--fg3);padding:2px 8px;border-radius:8px;font-size:.65rem;';
        pageBadge.textContent = 'p.' + (entry.page + 1);
        metaRow.appendChild(pageBadge);
      }
      var dateBadge = document.createElement('span');
      dateBadge.style.cssText = 'font-size:.65rem;color:var(--fg4);';
      dateBadge.textContent = new Date(entry.date || Date.now()).toLocaleDateString('fr-FR');
      metaRow.appendChild(dateBadge);
      body.appendChild(metaRow);

      var actions = document.createElement('div');
      actions.style.cssText = 'display:flex;flex-direction:column;gap:4px;align-items:flex-end;margin-left:8px;flex-shrink:0;';

      var goBtn = document.createElement('button');
      goBtn.style.cssText = 'padding:5px 12px;border-radius:8px;border:none;background:var(--gold-bg);color:var(--gold2);font-family:var(--font);font-size:.7rem;font-weight:700;cursor:pointer;transition:all .15s;';
      goBtn.textContent = 'Lire →';
      goBtn.addEventListener('mouseenter', function() { this.style.background = 'var(--gold)'; this.style.color = '#000'; });
      goBtn.addEventListener('mouseleave', function() { this.style.background = 'var(--gold-bg)'; this.style.color = 'var(--gold2)'; });
      goBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (entry.col) {
          S.hadithSection = entry.col;
          S.hadithPage = entry.page || 0;
          S.highlightHadith = entry.hadith_n;
          pgHadiths();
        }
      });

      var delBtn = document.createElement('button');
      delBtn.style.cssText = 'padding:5px 8px;border-radius:8px;border:1px solid rgba(204,68,68,.25);background:transparent;color:var(--red);font-size:.7rem;cursor:pointer;transition:all .15s;';
      delBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
      delBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var bm2 = LS('hadithBM', {});
        delete bm2[k];
        SS('hadithBM', bm2);
        _showHadithBM();
      });

      actions.appendChild(goBtn);
      actions.appendChild(delBtn);

      topRow.appendChild(icon);
      topRow.appendChild(body);
      topRow.appendChild(actions);
      card.appendChild(topRow);

      card.addEventListener('click', function() {
        if (entry.col) {
          S.hadithSection = entry.col;
          S.hadithPage = entry.page || 0;
          S.highlightHadith = entry.hadith_n;
          pgHadiths();
        }
      });

      p.appendChild(card);
    });
  }

  var pad = document.createElement('div');
  pad.style.cssText = 'height:80px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}