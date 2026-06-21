/* MuslimOs — pages/tasbih (Version Ultime · Élégance & Sérénité) */
function pgTasbih() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';

  // ── ÉTAT ──
  var count = S.tasbihCount || 0;
  var target = (S.tasbihTarget === 0) ? 0 : (S.tasbihTarget || 33);
  var dhikrList = ['سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'اللَّهُ أَكْبَرُ', 'لَا إِلَهَ إِلَّا اللَّهُ', 'اسْتَغْفِرُ اللَّهَ'];
  var dhikrFr = ['Subhan Allah', 'Alhamdulillah', 'Allahu Akbar', 'La ilaha illallah', 'Astaghfirullah'];
  var currentDhikr = S.tasbihDhikrIdx || 0;

  // ── HERO DISCRET ──
  var hero = document.createElement('div');
  hero.style.cssText = 'padding:20px 20px 10px;text-align:center';
  hero.innerHTML =
    '<div style="font-size:2.4rem;margin-bottom:6px">📿</div>' +
    '<div style="font-size:1.3rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px">Tasbih</div>' +
    '<p style="font-size:12px;color:var(--fg3);margin-top:2px">Appuie sur le bouton pour compter</p>';
  p.appendChild(hero);

  // ── CARROUSEL DE DHIKR ──
  var carousel = document.createElement('div');
  carousel.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:14px;padding:12px 16px 24px';

  var prevBtn = document.createElement('button');
  prevBtn.style.cssText = 'width:42px;height:42px;border-radius:50%;background:var(--bg2);border:1px solid var(--border2);color:var(--fg2);cursor:pointer;font-size:22px;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0';
  prevBtn.textContent = '‹';
  prevBtn.addEventListener('mouseenter', function () { this.style.background = 'var(--bg3)'; this.style.color = 'var(--fg0)'; });
  prevBtn.addEventListener('mouseleave', function () { this.style.background = 'var(--bg2)'; this.style.color = 'var(--fg2)'; });

  var dhikrBox = document.createElement('div');
  dhikrBox.style.cssText = 'flex:1;text-align:center;max-width:340px;transition:opacity .2s';

  function renderDhikr() {
    dhikrBox.innerHTML =
      '<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);line-height:2.4;margin-bottom:6px;transition:transform .2s">' + dhikrList[currentDhikr] + '</div>' +
      '<div style="font-size:14px;font-weight:600;color:var(--fg2)">' + dhikrFr[currentDhikr] + '</div>';
    S.tasbihDhikrIdx = currentDhikr;
    SS('tasbihDhikrIdx', currentDhikr);
  }

  var nextBtn = document.createElement('button');
  nextBtn.style.cssText = 'width:42px;height:42px;border-radius:50%;background:var(--bg2);border:1px solid var(--border2);color:var(--fg2);cursor:pointer;font-size:22px;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0';
  nextBtn.textContent = '›';
  nextBtn.addEventListener('mouseenter', function () { this.style.background = 'var(--bg3)'; this.style.color = 'var(--fg0)'; });
  nextBtn.addEventListener('mouseleave', function () { this.style.background = 'var(--bg2)'; this.style.color = 'var(--fg2)'; });

  // ⭐️ Correction : réinitialiser le compteur lors du changement de dhikr
  function changeDhikr(newIdx) {
    dhikrBox.style.opacity = '0';
    setTimeout(function () {
      currentDhikr = newIdx;
      // Réinitialisation du compteur pour le nouveau dhikr
      S.tasbihCount = 0;
      SS('tasbihCount', 0);
      count = 0;
      renderDhikr();
      dhikrBox.style.opacity = '1';
      pgTasbih(); // redessine avec count à 0
    }, 150);
  }

  prevBtn.addEventListener('click', function () {
    changeDhikr((currentDhikr - 1 + dhikrList.length) % dhikrList.length);
  });
  nextBtn.addEventListener('click', function () {
    changeDhikr((currentDhikr + 1) % dhikrList.length);
  });

  carousel.appendChild(prevBtn);
  carousel.appendChild(dhikrBox);
  carousel.appendChild(nextBtn);
  p.appendChild(carousel);
  renderDhikr();

  // ── CERCLE DE PROGRESSION ──
  var circleWrap = document.createElement('div');
  circleWrap.style.cssText = 'position:relative;width:250px;height:250px;margin:10px auto 32px';

  var r = 108;
  var circ = 2 * Math.PI * r;
  var pct = target === 0 ? 0 : Math.min(count / target, 1);

  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '250');
  svg.setAttribute('height', '250');
  svg.style.cssText = 'position:absolute;inset:0;transform:rotate(-90deg)';

  var bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bgCircle.setAttribute('cx', '125');
  bgCircle.setAttribute('cy', '125');
  bgCircle.setAttribute('r', String(r));
  bgCircle.setAttribute('fill', 'none');
  bgCircle.setAttribute('stroke', 'var(--bg3)');
  bgCircle.setAttribute('stroke-width', '12');

  var fgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  fgCircle.setAttribute('cx', '125');
  fgCircle.setAttribute('cy', '125');
  fgCircle.setAttribute('r', String(r));
  fgCircle.setAttribute('fill', 'none');
  fgCircle.setAttribute('stroke', 'url(#tasbihGradFinal)');
  fgCircle.setAttribute('stroke-width', '12');
  fgCircle.setAttribute('stroke-linecap', 'round');
  fgCircle.setAttribute('stroke-dasharray', String(circ));
  fgCircle.setAttribute('stroke-dashoffset', String(circ * (1 - pct)));
  fgCircle.style.transition = 'stroke-dashoffset .5s cubic-bezier(.4,0,.2,1)';

  var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  var grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  grad.setAttribute('id', 'tasbihGradFinal');
  grad.setAttribute('x1', '0');
  grad.setAttribute('y1', '0');
  grad.setAttribute('x2', '1');
  grad.setAttribute('y2', '1');
  var s1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  s1.setAttribute('offset', '0%');
  s1.setAttribute('stop-color', 'var(--gold)');
  var s2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  s2.setAttribute('offset', '100%');
  s2.setAttribute('stop-color', 'var(--gold2)');
  grad.appendChild(s1);
  grad.appendChild(s2);
  defs.appendChild(grad);
  svg.appendChild(defs);
  svg.appendChild(bgCircle);
  svg.appendChild(fgCircle);

  var centerDiv = document.createElement('div');
  centerDiv.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none';
  var countDisplay = document.createElement('div');
  countDisplay.id = 'tasbihCount';
  countDisplay.style.cssText = 'font-size:4.8rem;font-weight:900;color:var(--fg0);letter-spacing:-3px;line-height:1;transition:transform .15s';
  countDisplay.textContent = count;
  var targetDisplay = document.createElement('div');
  targetDisplay.style.cssText = 'font-size:15px;color:var(--fg3);margin-top:8px;font-weight:600;letter-spacing:.3px';
  targetDisplay.textContent = target === 0 ? 'mode libre' : '/ ' + target;

  centerDiv.appendChild(countDisplay);
  centerDiv.appendChild(targetDisplay);
  circleWrap.appendChild(svg);
  circleWrap.appendChild(centerDiv);
  p.appendChild(circleWrap);

  function updateCircle() {
    var newPct = target === 0 ? 0 : Math.min(count / target, 1);
    fgCircle.setAttribute('stroke-dashoffset', String(circ * (1 - newPct)));
    targetDisplay.textContent = target === 0 ? 'mode libre' : '/ ' + target;
  }

  // ── BOUTON PRINCIPAL ──
  var tapBtn = document.createElement('button');
  tapBtn.style.cssText =
    'width:100%;max-width:340px;margin:0 auto;display:block;padding:26px;border-radius:30px;border:none;' +
    'background:var(--gold-grad);color:#fff;font-family:var(--font);font-size:1.4rem;font-weight:800;' +
    'cursor:pointer;box-shadow:0 12px 36px rgba(44,155,94,.45);transition:transform .08s,opacity .08s,box-shadow .2s;' +
    '-webkit-tap-highlight-color:transparent;user-select:none;outline:none;letter-spacing:.5px';
  tapBtn.textContent = 'Appuyer ﷽';

  tapBtn.addEventListener('click', function () {
    count++;
    S.tasbihCount = count;
    SS('tasbihCount', count);
    countDisplay.textContent = count;
    updateCircle();

    countDisplay.style.transform = 'scale(1.2)';
    setTimeout(function () { countDisplay.style.transform = 'scale(1)'; }, 120);

    tapBtn.style.transform = 'scale(.96)';
    tapBtn.style.opacity = '.85';
    setTimeout(function () {
      tapBtn.style.transform = 'scale(1)';
      tapBtn.style.opacity = '1';
    }, 80);

    if (target > 0 && count >= target) {
      var celebration = document.createElement('div');
      celebration.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:9999;pointer-events:none;' +
        'background:var(--gold-bg);border:2px solid var(--gold);border-radius:20px;padding:16px 28px;' +
        'color:var(--gold2);font-size:1.3rem;font-weight:800;text-align:center;animation:celebratePop .6s ease forwards;' +
        'backdrop-filter:blur(12px);';
      celebration.innerHTML = '✨ MashaAllah !<br><span style="font-size:1rem;opacity:.8">' + target + ' fois accomplies</span>';
      document.body.appendChild(celebration);
      setTimeout(function () { celebration.remove(); }, 2000);

      if (!document.getElementById('celebrateAnim')) {
        var style = document.createElement('style');
        style.id = 'celebrateAnim';
        style.textContent = '@keyframes celebratePop{0%{opacity:0;transform:translate(-50%,-50%) scale(.8)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}';
        document.head.appendChild(style);
      }

      S.tasbihCount = 0;
      SS('tasbihCount', 0);
      setTimeout(function () { pgTasbih(); }, 1200);
    }
  });
  p.appendChild(tapBtn);

  // ── BARRE D'ACTIONS ──
  var actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:14px;margin-top:26px;justify-content:center;max-width:340px;margin-left:auto;margin-right:auto';

  var resetBtn = document.createElement('button');
  resetBtn.style.cssText =
    'flex:1;padding:14px;border-radius:18px;background:var(--bg2);border:1.5px solid var(--border2);' +
    'color:var(--fg2);font-family:var(--font);font-size:13px;font-weight:700;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:6px';
  resetBtn.innerHTML = '↺ Remettre à zéro';
  resetBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--red)'; this.style.color = 'var(--red)'; });
  resetBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg2)'; });
  resetBtn.addEventListener('click', function () {
    S.tasbihCount = 0;
    SS('tasbihCount', 0);
    pgTasbih();
  });

  var targetBtn = document.createElement('button');
  targetBtn.style.cssText =
    'padding:14px 20px;border-radius:18px;background:var(--bg2);border:1.5px solid var(--border2);' +
    'color:var(--fg2);font-family:var(--font);font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;transition:all .2s;display:flex;align-items:center;gap:6px';
  targetBtn.innerHTML = (target === 0 ? '∞' : target) + ' <span style="font-size:10px;opacity:.6">▼</span>';
  targetBtn.addEventListener('mouseenter', function () { this.style.borderColor = 'var(--gold-border)'; this.style.color = 'var(--gold2)'; });
  targetBtn.addEventListener('mouseleave', function () { this.style.borderColor = 'var(--border2)'; this.style.color = 'var(--fg2)'; });

  targetBtn.addEventListener('click', function () {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:500;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(6px)';
    var sheet = document.createElement('div');
    sheet.style.cssText = 'background:var(--bg2);border-radius:26px 26px 0 0;padding:22px 22px 38px;width:100%;max-width:440px;border-top:1px solid var(--border2);animation:floatUp .3s ease';

    var titleSheet = document.createElement('div');
    titleSheet.style.cssText = 'font-size:17px;font-weight:800;color:var(--fg0);margin-bottom:20px;text-align:center';
    titleSheet.textContent = 'Choisir un objectif';
    sheet.appendChild(titleSheet);

    var opts = [[0, '∞ Illimité'], [33, '33 — Subhan Allah'], [99, '99 — Noms d\'Allah'], [100, '100']];
    opts.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.style.cssText =
        'width:100%;padding:14px 18px;border-radius:16px;border:2px solid ' + (target === opt[0] ? 'var(--gold)' : 'var(--border2)') + ';' +
        'background:' + (target === opt[0] ? 'var(--gold-bg)' : 'var(--bg3)') + ';color:' + (target === opt[0] ? 'var(--gold2)' : 'var(--fg1)') + ';' +
        'font-family:var(--font);font-size:15px;font-weight:600;cursor:pointer;text-align:left;margin-bottom:10px;transition:all .15s';
      btn.textContent = opt[1];
      btn.addEventListener('click', function () {
        overlay.remove();
        S.tasbihTarget = opt[0];
        SS('tasbihTarget', opt[0]);
        pgTasbih();
      });
      sheet.appendChild(btn);
    });

    var customBtn = document.createElement('button');
    customBtn.style.cssText =
      'width:100%;padding:14px 18px;border-radius:16px;border:2px solid var(--border2);background:var(--bg3);color:var(--fg1);' +
      'font-family:var(--font);font-size:15px;font-weight:600;cursor:pointer;text-align:left;margin-bottom:16px;transition:all .15s';
    customBtn.textContent = '✏️ Personnaliser...';
    customBtn.addEventListener('click', function () {
      overlay.remove();
      var val = prompt('Objectif :');
      if (val && parseInt(val) > 0) {
        S.tasbihTarget = parseInt(val);
        SS('tasbihTarget', S.tasbihTarget);
        pgTasbih();
      }
    });
    sheet.appendChild(customBtn);

    var cancelBtn = document.createElement('button');
    cancelBtn.style.cssText =
      'width:100%;padding:14px;border-radius:16px;background:transparent;border:2px solid var(--border2);color:var(--fg3);' +
      'font-family:var(--font);font-size:15px;font-weight:600;cursor:pointer;transition:all .15s';
    cancelBtn.textContent = 'Annuler';
    cancelBtn.addEventListener('click', function () { overlay.remove(); });
    sheet.appendChild(cancelBtn);

    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
  });

  actions.appendChild(resetBtn);
  actions.appendChild(targetBtn);
  p.appendChild(actions);

  var pad = document.createElement('div');
  pad.style.cssText = 'height:100px';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}