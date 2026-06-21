/* MuslimOs — pages/verset (Verset Mystère – sans indice) */

/* ═══════════════════════════════════════════
   BANQUE DE VERSETS (30 versets)
   ═══════════════════════════════════════════ */
var VERSET_POOL = [
  { ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", fr: "Louange à Allah, Seigneur de l'univers.", sourate: "Al-Fatiha", num: 1, verset: 2 },
  { ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", fr: "C'est Toi seul que nous adorons, et c'est Toi seul dont nous implorons le secours.", sourate: "Al-Fatiha", num: 1, verset: 5 },
  { ar: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ", fr: "Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même.", sourate: "Al-Baqara", num: 2, verset: 255 },
  { ar: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ", fr: "Et quand Mes serviteurs t'interrogent sur Moi, alors Je suis tout proche.", sourate: "Al-Baqara", num: 2, verset: 186 },
  { ar: "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ", fr: "Seigneur ! Accorde-nous belle part ici-bas, et belle part dans l'au-delà, et protège-nous du châtiment du Feu.", sourate: "Al-Baqara", num: 2, verset: 201 },
  { ar: "إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ", fr: "Certes, Allah est capable de toute chose.", sourate: "Al-Baqara", num: 2, verset: 20 },
  { ar: "وَتَوَكَّلْ عَلَى ٱللَّهِ ۚ وَكَفَىٰ بِٱللَّهِ وَكِيلًا", fr: "Et confie-toi à Allah. Allah suffit comme protecteur.", sourate: "Al-Ahzab", num: 33, verset: 3 },
  { ar: "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ", fr: "Souvenez-vous de Moi, Je Me souviendrai de vous. Remerciez-Moi et ne soyez pas ingrats envers Moi.", sourate: "Al-Baqara", num: 2, verset: 152 },
  { ar: "وَٱعْبُدُوا۟ ٱللَّهَ وَلَا تُشْرِكُوا۟ بِهِۦ شَيْـًٔا", fr: "Adorez Allah et ne Lui associez rien.", sourate: "An-Nisa", num: 4, verset: 36 },
  { ar: "إِنَّ ٱللَّهَ يَأْمُرُ بِٱلْعَدْلِ وَٱلْإِحْسَـٰنِ", fr: "Certes, Allah commande l'équité et la bienfaisance.", sourate: "An-Nahl", num: 16, verset: 90 },
  { ar: "وَٱلَّذِينَ جَـٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا", fr: "Ceux qui luttent pour Notre cause, Nous les guiderons sur Nos chemins.", sourate: "Al-Ankabut", num: 29, verset: 69 },
  { ar: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", fr: "A côté de la difficulté est, certes, une facilité.", sourate: "Ash-Sharh", num: 94, verset: 5 },
  { ar: "فَإِنَّ ٱللَّهَ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ", fr: "En vérité, Allah est le Riche, le Digne de louange.", sourate: "Fatir", num: 35, verset: 15 },
  { ar: "وَلَا تَيْأَسُوا۟ مِن رَّوْحِ ٱللَّهِ", fr: "Et ne désespérez pas de la miséricorde d'Allah.", sourate: "Yusuf", num: 12, verset: 87 },
  { ar: "رَّبِّ ٱغْفِرْ وَٱرْحَمْ وَأَنتَ خَيْرُ ٱلرَّٰحِمِينَ", fr: "Seigneur, pardonne et fais miséricorde, Tu es le Meilleur des miséricordieux.", sourate: "Al-Mu'minun", num: 23, verset: 118 },
  { ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", fr: "Dis : « Il est Allah, Unique.", sourate: "Al-Ikhlas", num: 112, verset: 1 },
  { ar: "وَمَا خَلَقْتُ ٱلْجِنَّ وَٱلْإِنسَ إِلَّا لِيَعْبُدُونِ", fr: "Je n'ai créé les djinns et les hommes que pour qu'ils M'adorent.", sourate: "Adh-Dhariyat", num: 51, verset: 56 },
  { ar: "فَبِمَا رَحْمَةٍ مِّنَ ٱللَّهِ لِنتَ لَهُمْ", fr: "C'est par quelque miséricorde d'Allah que tu as été doux envers eux.", sourate: "Al-Imran", num: 3, verset: 159 },
  { ar: "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ", fr: "Accomplissez la prière et donnez l'aumône.", sourate: "Al-Baqara", num: 2, verset: 43 },
  { ar: "إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ", fr: "Certes, Allah est avec les patients.", sourate: "Al-Baqara", num: 2, verset: 153 },
  { ar: "وَلِلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا۟ فَثَمَّ وَجْهُ ٱللَّهِ", fr: "À Allah appartiennent l'Est et l'Ouest. Où que vous vous tourniez, la Face d'Allah est là.", sourate: "Al-Baqara", num: 2, verset: 115 },
  { ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ", fr: "Ô les croyants ! Le jeûne vous a été prescrit.", sourate: "Al-Baqara", num: 2, verset: 183 },
  { ar: "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ", fr: "Et ne poursuis pas ce dont tu n'as aucune connaissance.", sourate: "Al-Isra", num: 17, verset: 36 },
  { ar: "إِنَّ أَكْرَمَكُمْ عِندَ ٱللَّهِ أَتْقَىٰكُمْ", fr: "Le plus noble d'entre vous auprès d'Allah est le plus pieux.", sourate: "Al-Hujurat", num: 49, verset: 13 },
  { ar: "وَتَزَوَّدُوا۟ فَإِنَّ خَيْرَ ٱلزَّادِ ٱلتَّقْوَىٰ", fr: "Et prenez vos provisions, mais la meilleure provision est la piété.", sourate: "Al-Baqara", num: 2, verset: 197 },
  { ar: "رَّبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا", fr: "Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés.", sourate: "Al-Imran", num: 3, verset: 8 },
  { ar: "ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ", fr: "Ceux qui ont cru, et dont les cœurs se tranquillisent à l'évocation d'Allah. N'est-ce point par l'évocation d'Allah que les cœurs se tranquillisent ?", sourate: "Ar-Ra'd", num: 13, verset: 28 },
  { ar: "وَمَن يَتَّقِ ٱللَّهَ يَجْعَل لَّهُۥ مَخْرَجًا", fr: "Quiconque craint Allah, Il lui donnera une issue favorable.", sourate: "At-Talaq", num: 65, verset: 2 },
  { ar: "إِنَّ ٱللَّهَ هُوَ ٱلرَّزَّاقُ ذُو ٱلْقُوَّةِ ٱلْمَتِينُ", fr: "En vérité, Allah est le Pourvoyeur, le Détenteur de la force, l'Inébranlable.", sourate: "Adh-Dhariyat", num: 51, verset: 58 },
  { ar: "وَٱللَّهُ يَدْعُوٓا۟ إِلَىٰ دَارِ ٱلسَّلَـٰمِ", fr: "Allah invite à la demeure de la paix.", sourate: "Yunus", num: 10, verset: 25 }
];

/* ═══════════════════════════════════════════
   SÉCURITÉ : FONCTIONS MANQUANTES
   ═══════════════════════════════════════════ */
if (typeof getMain !== 'function') {
  window.getMain = function() { return document.getElementById('main'); };
}
if (typeof S === 'undefined') {
  window.S = {};
}

/* ═══════════════════════════════════════════
   INITIALISATION
   ═══════════════════════════════════════════ */
function initVerset() {
  try {
    var pool = VERSET_POOL.slice();
    // Mélanger
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }

    var allSourates = VERSET_POOL.map(function(v) { return { sourate: v.sourate, num: v.num }; });
    var opts = [];
    pool.forEach(function(verset, qi) {
      var choices = allSourates.filter(function(s) { return s.num !== verset.num || s.sourate !== verset.sourate; });
      // Mélanger les mauvaises réponses
      for (var i = choices.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = choices[i]; choices[i] = choices[j]; choices[j] = tmp;
      }
      var incorrects = choices.slice(0, 3);
      var options = incorrects.concat([{ sourate: verset.sourate, num: verset.num }]);
      for (var i = options.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = options[i]; options[i] = options[j]; options[j] = tmp;
      }
      opts.push(options);
    });

    S.versetState = {
      order: pool,
      opts: opts,
      qi: 0,
      score: 0,
      answered: false,
      lastCorrect: false
    };
    S.versetReset = false;
  } catch(e) {
    S.versetState = { error: e.message };
  }
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
function pgVerset() {
  try {
    if (typeof hasAccess === 'function' && !hasAccess('verset')) {
      if (typeof showPaywall === 'function') showPaywall('Premium', []);
      return;
    }
    var m = getMain();
    if (!m) { console.error('Impossible de trouver #main'); return; }

    var p = document.createElement('div');
    p.className = 'page';
    p.style.animation = 'pageIn .3s ease-out';
    p.style.maxWidth = '600px';
    p.style.margin = '0 auto';

    // En-tête
    var header = document.createElement('div');
    header.style.cssText = 'padding:16px;text-align:center;border-bottom:1px solid var(--border);background:var(--bg0);';
    header.innerHTML = '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);margin:0 0 4px;">Verset Mystère</h1><p style="font-size:12px;color:var(--fg2);">De quelle sourate provient ce verset ?</p>';
    p.appendChild(header);

    // Initialisation si nécessaire
    if (!S.versetState || S.versetReset) {
      initVerset();
    }
    var vs = S.versetState;
    if (vs.error) {
      p.innerHTML += '<div style="color:red;padding:20px;">Erreur : ' + vs.error + '</div>';
      m.innerHTML = ''; m.appendChild(p); return;
    }

    // Barre de score
    var info = document.createElement('div');
    info.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-bottom:1px solid var(--border);background:var(--bg1);font-size:12px;';
    info.innerHTML = '<span>Question <b style="color:var(--gold);">' + (vs.qi + 1) + '/' + vs.order.length + '</b></span>' +
      '<span>Score : <b style="color:var(--green);">' + vs.score + '</b></span>' +
      '<button class="btn btn-secondary btn-sm" onclick="S.versetReset=true;pgVerset()">🔄</button>';
    p.appendChild(info);

    // Si fin du quiz
    if (vs.qi >= vs.order.length) {
      var pct = Math.round(vs.score / vs.order.length * 100);
      var emoji = pct >= 80 ? '🏆' : pct >= 60 ? '⭐' : '📖';
      var end = document.createElement('div');
      end.style.cssText = 'padding:40px 20px;text-align:center;';
      end.innerHTML = '<div style="font-size:4rem;margin-bottom:12px">' + emoji + '</div>' +
        '<div style="font-size:1.4rem;font-weight:800;margin-bottom:8px">Terminé !</div>' +
        '<div style="font-size:1.1rem;color:var(--gold);font-weight:800">' + vs.score + '/' + vs.order.length + ' — ' + pct + '%</div>' +
        '<div style="font-size:13px;color:var(--fg2);margin:8px 0 16px">' + (pct >= 80 ? 'MashaAllah ! Excellente connaissance !' : pct >= 60 ? 'Bien joué !' : 'Continuez à lire le Coran ✨') + '</div>' +
        '<button class="btn btn-primary" onclick="S.versetReset=true;pgVerset()">Rejouer</button>';
      p.appendChild(end);
    } else {
      var q = vs.order[vs.qi];
      var card = document.createElement('div');
      card.style.cssText = 'padding:20px 16px;';

      // Verset
      var arBox = document.createElement('div');
      arBox.style.cssText = 'background:var(--bg1);border:1px solid var(--border);border-radius:16px;padding:20px;text-align:center;margin-bottom:16px;';
      arBox.innerHTML = '<div style="font-family:var(--font-ar);font-size:1.6rem;direction:rtl;color:var(--gold2);line-height:2.8;margin-bottom:10px">' + q.ar + '</div>' +
        '<div style="font-size:15px;color:var(--fg1);line-height:1.75;font-style:italic">' + q.fr + '</div>';
      card.appendChild(arBox);

      var qTitle = document.createElement('div');
      qTitle.style.cssText = 'font-size:16px;font-weight:800;margin-bottom:14px;text-align:center;';
      qTitle.textContent = 'De quelle sourate vient ce verset ?';
      card.appendChild(qTitle);

      if (!vs.answered) {
        var opts = vs.opts[vs.qi];
        opts.forEach(function(opt, i) {
          var btn = document.createElement('button');
          btn.style.cssText = 'width:100%;padding:14px 16px;border-radius:12px;border:1.5px solid var(--border);background:var(--bg2);color:var(--fg0);font-size:15px;font-weight:700;cursor:pointer;margin-bottom:9px;text-align:left;font-family:var(--font);transition:.1s;';
          // Affiche uniquement le nom de la sourate, SANS le numéro
          btn.innerHTML = '<span style="color:var(--gold);margin-right:8px">' + ['A','B','C','D'][i] + '</span>' + opt.sourate;
          btn.addEventListener('click', function(isCorrect) {
            return function() {
              vs.answered = true;
              vs.lastCorrect = isCorrect;
              if (isCorrect) vs.score++;
              pgVerset();
            };
          }(opt.num === q.num));
          btn.addEventListener('mouseover', function() { this.style.borderColor = 'var(--gold)'; });
          btn.addEventListener('mouseout', function() { this.style.borderColor = 'var(--border)'; });
          card.appendChild(btn);
        });
      } else {
        var res = document.createElement('div');
        res.style.cssText = 'padding:14px;border-radius:12px;margin-bottom:14px;text-align:center;font-size:15px;font-weight:800;';
        var isOk = vs.lastCorrect;
        res.style.background = isOk ? 'var(--green-bg)' : 'var(--red-bg)';
        res.style.color = isOk ? 'var(--green)' : 'var(--red)';
        res.innerHTML = (isOk ? '✅ Bravo ! ' : '❌ Faux — ') + '<strong>' + q.sourate + '</strong> (Sourate ' + q.num + ', Verset ' + q.verset + ')';
        card.appendChild(res);

        var next = document.createElement('button');
        next.className = 'btn btn-primary btn-w';
        next.style.fontSize = '15px';
        next.textContent = 'Question suivante →';
        next.addEventListener('click', function() {
          vs.qi++;
          vs.answered = false;
          pgVerset();
        });
        card.appendChild(next);
      }
      p.appendChild(card);
    }

    m.innerHTML = '';
    m.appendChild(p);
  } catch(e) {
    var m = getMain();
    if (m) {
      m.innerHTML = '<div class="page" style="padding:40px;text-align:center;color:red;">Erreur : ' + e.message + '</div>';
    }
  }
}