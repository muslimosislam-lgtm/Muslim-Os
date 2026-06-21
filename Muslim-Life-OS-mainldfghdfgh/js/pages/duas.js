/* MuslimOs — pages/duas (Version sobre · Calligraphie & Pureté) */
function pgDuas() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';

  var groups = {};
  var groupOrder = [];
  DUAS.forEach(function (d) {
    if (!groups[d.cat]) { groups[d.cat] = []; groupOrder.push(d.cat); }
    groups[d.cat].push(d);
  });

  if (S.duaCat && groups[S.duaCat]) {
    // ── VUE DÉTAIL CATÉGORIE ──
    p.appendChild(makeSubHdr(S.duaCat, function () { S.duaCat = null; pgDuas(); }));

    var items = groups[S.duaCat];
    items.forEach(function (d, i) {
      var card = document.createElement('div');
      card.style.cssText =
        'margin:12px 16px;padding:20px;background:var(--bg1);border:1px solid var(--border3);border-radius:18px;' +
        'transition:all .25s;opacity:0;transform:translateY(10px);animation:duaCardIn .35s ease forwards';
      card.style.animationDelay = (i * 0.03) + 's';

      // En-tête : numéro + source + copier
      var head = document.createElement('div');
      head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;';
      var meta = document.createElement('span');
      meta.style.cssText = 'font-size:.65rem;font-weight:700;color:var(--gold);text-transform:uppercase;letter-spacing:.8px';
      meta.textContent = (i + 1) + ' · ' + d.src;
      var copyBtn = document.createElement('button');
      copyBtn.style.cssText = 'background:none;border:1px solid var(--border2);color:var(--fg3);font-size:11px;font-weight:600;padding:5px 12px;border-radius:8px;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:5px;';
      copyBtn.innerHTML = 'Copier';
      copyBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold)'; this.style.color = 'var(--gold2)'; });
      copyBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg3)'; });
      copyBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var textToCopy = d.ar + '\n' + d.fr + '\n— ' + d.src;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(textToCopy).then(function () { toast('Copié'); });
        } else {
          var ta = document.createElement('textarea'); ta.value = textToCopy; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Copié');
        }
      });
      head.appendChild(meta); head.appendChild(copyBtn);
      card.appendChild(head);

      // Arabe
      var ar = document.createElement('div');
      ar.style.cssText = 'font-family:var(--font-ar);font-size:1.45rem;color:var(--gold2);line-height:2.4;margin-bottom:12px;direction:rtl;text-align:right';
      ar.textContent = d.ar;
      // Français
      var fr = document.createElement('div');
      fr.style.cssText = 'font-size:.9rem;color:var(--fg1);line-height:1.8';
      fr.textContent = d.fr;

      card.appendChild(ar); card.appendChild(fr);

      // Survol discret
      card.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold-border)'; });
      card.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border3)'; });

      p.appendChild(card);
    });

    if (!document.getElementById('duaCardAnim')) {
      var s = document.createElement('style'); s.id = 'duaCardAnim';
      s.textContent = '@keyframes duaCardIn{to{opacity:1;transform:translateY(0)}}';
      document.head.appendChild(s);
    }
    p.appendChild(document.createElement('div')).style.cssText = 'height:80px';

  } else {
    // ── LISTE DES CATÉGORIES ──
    var hero = document.createElement('div');
    hero.style.cssText = 'padding:32px 20px 28px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0))';
    hero.innerHTML =
      '<div style="font-family:var(--font-ar);font-size:2.4rem;color:var(--gold2);line-height:1.2;margin-bottom:8px">الدعاء</div>' +
      '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Invocations</h1>' +
      '<p style="font-size:12px;color:var(--fg2);margin:0">' + DUAS.length + ' douas · ' + groupOrder.length + ' catégories</p>';
    p.appendChild(hero);

    // Recherche
    var searchWrap = document.createElement('div');
    searchWrap.style.cssText = 'padding:12px 16px;border-bottom:1px solid var(--border);position:sticky;top:0;z-index:7;background:var(--bg0);backdrop-filter:blur(8px)';
    var si = document.createElement('input');
    si.placeholder = 'Rechercher une catégorie…';
    si.style.cssText = 'width:100%;padding:10px 16px;border-radius:20px;border:1.5px solid var(--border2);background:var(--bg2);color:var(--fg0);font-family:var(--font);font-size:.85rem;outline:none;transition:.2s';
    si.addEventListener('focus', function () { this.style.borderColor = 'var(--gold)'; });
    si.addEventListener('blur', function () { this.style.borderColor = 'var(--border2)'; });
    searchWrap.appendChild(si);
    p.appendChild(searchWrap);

    var list = document.createElement('div');
    list.style.cssText = 'padding:12px 16px';

    function renderList(q) {
      list.innerHTML = '';
      var filtered = q ? groupOrder.filter(function (c) { return c.toLowerCase().indexOf(q.toLowerCase()) >= 0; }) : groupOrder;
      if (!filtered.length) {
        var em = document.createElement('div');
        em.style.cssText = 'padding:40px;text-align:center;color:var(--fg3);font-size:.9rem';
        em.textContent = 'Aucune catégorie trouvée';
        list.appendChild(em);
        return;
      }
      filtered.forEach(function (cat, idx) {
        var count = groups[cat].length;
        var card = document.createElement('div');
        card.style.cssText =
          'display:flex;align-items:center;gap:12px;padding:14px 16px;margin-bottom:6px;background:var(--bg1);border:1px solid var(--border3);border-radius:14px;' +
          'cursor:pointer;transition:all .2s;opacity:0;transform:translateY(8px);animation:catCardIn .3s ease forwards';
        card.style.animationDelay = (idx * 0.02) + 's';

        // Indicateur vertical (pas d'emoji)
        var indicator = document.createElement('div');
        indicator.style.cssText = 'width:4px;height:28px;border-radius:2px;background:var(--gold);flex-shrink:0';

        var body = document.createElement('div'); body.style.cssText = 'flex:1;min-width:0';
        var t = document.createElement('div'); t.style.cssText = 'font-size:.9rem;font-weight:700;color:var(--fg0);margin-bottom:2px'; t.textContent = cat;
        var sub = document.createElement('div'); sub.style.cssText = 'font-size:.7rem;color:var(--fg3)'; sub.textContent = count + ' doua' + (count > 1 ? 's' : '');
        body.appendChild(t); body.appendChild(sub);

        var arrow = document.createElement('div');
        arrow.style.cssText = 'color:var(--fg4);flex-shrink:0';
        arrow.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>';

        card.appendChild(indicator); card.appendChild(body); card.appendChild(arrow);

        card.addEventListener('mouseenter', function () { this.style.background = 'var(--bg2)'; this.style.borderColor = 'var(--gold-border)'; this.style.transform = 'translateY(-1px)'; });
        card.addEventListener('mouseleave', function () { this.style.background = 'var(--bg1)'; this.style.borderColor = 'var(--border3)'; this.style.transform = 'none'; });
        card.addEventListener('click', (function (c) { return function () { S.duaCat = c; pgDuas(); }; })(cat));
        list.appendChild(card);
      });
    }

    renderList('');
    si.addEventListener('input', function () { renderList(this.value); });

    if (!document.getElementById('catCardAnim')) {
      var s2 = document.createElement('style'); s2.id = 'catCardAnim';
      s2.textContent = '@keyframes catCardIn{to{opacity:1;transform:translateY(0)}}';
      document.head.appendChild(s2);
    }
    p.appendChild(list);
    p.appendChild(document.createElement('div')).style.cssText = 'height:80px';
  }

  m.innerHTML = '';
  m.appendChild(p);
}