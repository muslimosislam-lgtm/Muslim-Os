/* MuslimOs — pages/jeux (Mot Caché, Mots Croisés, Memory – vérifié) */

/* Fallbacks LS / SS */
if (typeof LS === 'undefined') window.LS = function(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
if (typeof SS === 'undefined') window.SS = function(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

/* ═══════════════════════════════════════════
   BANQUE DE MOTS (Mot Caché)
   ═══════════════════════════════════════════ */
var _WORD_BANK = [
  { word: 'ADAM', cat: 'Prophètes', hint: 'Premier homme créé par Allah' },
  { word: 'NOUH', cat: 'Prophètes', hint: 'A construit une arche' },
  { word: 'IBRAHIM', cat: 'Prophètes', hint: 'Ami intime d\'Allah, jeté dans le feu' },
  { word: 'MOUSSA', cat: 'Prophètes', hint: 'A parlé à Allah, a fendu la mer' },
  { word: 'ISSA', cat: 'Prophètes', hint: 'Né sans père, a parlé au berceau' },
  { word: 'YOUSSOUF', cat: 'Prophètes', hint: 'Vendu par ses frères, devint ministre' },
  { word: 'YOUNOUS', cat: 'Prophètes', hint: 'Avalé par une baleine' },
  { word: 'SOULAYMAN', cat: 'Prophètes', hint: 'Roi prophète, parlait aux animaux' },
  { word: 'DAWOUD', cat: 'Prophètes', hint: 'A tué Goliath, a reçu les Psaumes' },
  { word: 'AUB', cat: 'Prophètes', hint: 'Modèle de patience, éprouvé par la maladie' },
  { word: 'YAHYA', cat: 'Prophètes', hint: 'Fils de Zakariya, ascète' },
  { word: 'ZAKARIYA', cat: 'Prophètes', hint: 'Père de Yahya, vieillard priant pour un fils' },
  { word: 'HAROUN', cat: 'Prophètes', hint: 'Frère de Moussa, grand prêtre' },
  { word: 'IDRIS', cat: 'Prophètes', hint: 'Élevé au ciel, érudit' },
  { word: 'SALIH', cat: 'Prophètes', hint: 'Prophète des Thamûd, la chamelle' },
  { word: 'HOUD', cat: 'Prophètes', hint: 'Prophète des Âd, vent destructeur' },
  { word: 'LOUT', cat: 'Prophètes', hint: 'Prophète de Sodome' },
  { word: 'ISMAIL', cat: 'Prophètes', hint: 'Fils d\'Ibrahim, sacrifié symboliquement' },
  { word: 'ISHAQ', cat: 'Prophètes', hint: 'Fils d\'Ibrahim, père de Ya\'qoub' },
  { word: 'FATIHA', cat: 'Coran', hint: 'Sourate d\'ouverture, 7 versets' },
  { word: 'BAQARA', cat: 'Coran', hint: 'La plus longue sourate, contient Ayat al-Kursi' },
  { word: 'IKHLAS', cat: 'Coran', hint: 'Équivaut au tiers du Coran' },
  { word: 'TAWBA', cat: 'Coran', hint: 'Sourate sans basmala' },
  { word: 'YASIN', cat: 'Coran', hint: 'Le cœur du Coran' },
  { word: 'RAHMAN', cat: 'Coran', hint: 'Sourate qui répète un verset' },
  { word: 'MULK', cat: 'Coran', hint: 'La royauté, protège du châtiment de la tombe' },
  { word: 'KAHF', cat: 'Coran', hint: 'La caverne, sourate du vendredi' },
  { word: 'SALAT', cat: 'Pratique', hint: 'Prière rituelle' },
  { word: 'ZAKAT', cat: 'Pratique', hint: 'Aumône obligatoire' },
  { word: 'SAWM', cat: 'Pratique', hint: 'Jeûne du Ramadan' },
  { word: 'HAJJ', cat: 'Pratique', hint: 'Pèlerinage à La Mecque' },
  { word: 'WUDU', cat: 'Pratique', hint: 'Ablutions avant la prière' },
  { word: 'HIDJRA', cat: 'Histoire', hint: 'Émigration à Médine en 622' },
  { word: 'BADR', cat: 'Histoire', hint: 'Première grande bataille de l\'Islam' },
  { word: 'MAKKAH', cat: 'Histoire', hint: 'Ville natale du Prophète' },
  { word: 'MADINAH', cat: 'Histoire', hint: 'Ville d\'accueil du Prophète' }
];

/* ═══════════════════════════════════════════
   GESTION CLAVIER GLOBAL
   ═══════════════════════════════════════════ */
var _gameKeyHandler = null;
function _cleanupGameKeyboard() {
  if (_gameKeyHandler) {
    document.removeEventListener('keydown', _gameKeyHandler);
    _gameKeyHandler = null;
  }
}

/* ═══════════════════════════════════════════
   MOT CACHÉ (PENDU)
   ═══════════════════════════════════════════ */
function buildHangmanSVG(errors) {
  var p = [
    '<svg viewBox="0 0 100 100" width="150" height="150" xmlns="http://www.w3.org/2000/svg">',
    '<rect width="100" height="100" fill="none"/>',
    '<line x1="10" y1="90" x2="90" y2="90" stroke="var(--border2)" stroke-width="3" stroke-linecap="round"/>',
    '<line x1="30" y1="90" x2="30" y2="10" stroke="var(--border2)" stroke-width="3" stroke-linecap="round"/>',
    '<line x1="30" y1="10" x2="60" y2="10" stroke="var(--border2)" stroke-width="3" stroke-linecap="round"/>',
    '<line x1="60" y1="10" x2="60" y2="22" stroke="var(--border2)" stroke-width="3" stroke-linecap="round"/>'
  ];
  if (errors > 0) p.push('<circle cx="60" cy="29" r="7" stroke="var(--red)" stroke-width="2" fill="none"/>');
  if (errors > 1) p.push('<line x1="60" y1="36" x2="60" y2="58" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/>');
  if (errors > 2) p.push('<line x1="60" y1="43" x2="50" y2="52" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/>');
  if (errors > 3) p.push('<line x1="60" y1="43" x2="70" y2="52" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/>');
  if (errors > 4) p.push('<line x1="60" y1="58" x2="50" y2="70" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/>');
  if (errors > 5) p.push('<line x1="60" y1="58" x2="70" y2="70" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/>');
  p.push('</svg>');
  return p.join('');
}

function initWordGame() {
  var r = _WORD_BANK[Math.floor(Math.random() * _WORD_BANK.length)];
  S.wordState = { word: r.word.toUpperCase(), cat: r.cat, hint: r.hint, guesses: [], startTime: Date.now() };
}

function pgMotCache() {
  if (typeof hasAccess === 'function' && !hasAccess('jeux')) { showPaywall('Premium', []); return; }
  var m = getMain(); if (!m) return;
  _cleanupGameKeyboard();
  var p = document.createElement('div'); p.className = 'page'; p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '500px'; p.style.margin = '0 auto';

  var header = document.createElement('div');
  header.style.cssText = 'text-align:center;padding:20px 16px 12px;border-bottom:1px solid var(--border);';
  header.innerHTML = '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);">Mot Caché</h1><p style="font-size:12px;color:var(--fg2);">Devinez le mot islamique</p>';
  p.appendChild(header);

  if (!S.wordState || !S.wordState.word) initWordGame();
  var ws = S.wordState;
  var errors = ws.guesses.filter(function(g){ return ws.word.indexOf(g) === -1; }).length;
  var maxErr = 6;

  var hangDiv = document.createElement('div'); hangDiv.style.cssText = 'margin:0 auto 10px;width:150px;height:150px;';
  hangDiv.innerHTML = buildHangmanSVG(errors); p.appendChild(hangDiv);

  var infoDiv = document.createElement('div'); infoDiv.style.cssText = 'text-align:center;margin-bottom:12px;';
  infoDiv.innerHTML = '<span style="background:var(--gold-bg);color:var(--gold);font-weight:700;padding:2px 10px;border-radius:6px;font-size:12px;">' + ws.cat + '</span>';
  p.appendChild(infoDiv);

  if (ws.hint) {
    var hintEl = document.createElement('div'); hintEl.style.cssText = 'font-size:13px;color:var(--fg2);text-align:center;margin-bottom:14px;font-style:italic;';
    hintEl.textContent = 'Indice : ' + ws.hint; p.appendChild(hintEl);
  }

  var lettersDiv = document.createElement('div'); lettersDiv.style.cssText = 'display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:18px;';
  ws.word.split('').forEach(function(ch) {
    var box = document.createElement('div'); var guessed = ws.guesses.indexOf(ch) !== -1;
    box.style.cssText = 'width:32px;height:40px;border-bottom:3px solid ' + (guessed ? 'var(--gold)' : 'var(--border2)') + ';display:flex;align-items:flex-end;justify-content:center;font-size:1.5rem;font-weight:900;color:' + (guessed ? 'var(--gold)' : 'transparent') + ';';
    box.textContent = guessed ? ch : '_'; lettersDiv.appendChild(box);
  });
  p.appendChild(lettersDiv);

  var errDiv = document.createElement('div'); errDiv.style.cssText = 'text-align:center;font-size:13px;font-weight:700;margin-bottom:12px;color:' + (errors > 3 ? 'var(--red)' : 'var(--fg3)') + ';';
  errDiv.textContent = errors + '/' + maxErr + ' erreurs';
  var wrong = ws.guesses.filter(function(g){ return ws.word.indexOf(g) === -1; });
  if (wrong.length) errDiv.innerHTML += ' — <span style="color:var(--red)">' + wrong.join(' ') + '</span>';
  p.appendChild(errDiv);

  var won = ws.word.split('').every(function(c){ return ws.guesses.indexOf(c) !== -1; });
  var lost = errors >= maxErr;
  if (won) {
    var winMsg = document.createElement('div'); winMsg.style.cssText = 'text-align:center;margin:12px 0;padding:12px;background:var(--green-bg);border-radius:12px;color:var(--green);font-weight:800;';
    winMsg.textContent = '🎉 Bravo ! Le mot est : ' + ws.word; p.appendChild(winMsg);
  } else if (lost) {
    var loseMsg = document.createElement('div'); loseMsg.style.cssText = 'text-align:center;margin:12px 0;padding:12px;background:var(--red-bg);border-radius:12px;color:var(--red);font-weight:800;';
    loseMsg.innerHTML = '😞 Le mot était : <strong>' + ws.word + '</strong>'; p.appendChild(loseMsg);
  }

  if (!won && !lost) {
    var kbd = document.createElement('div'); kbd.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:340px;margin:0 auto 14px;';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function(ch) {
      var btn = document.createElement('button'); var guessed = ws.guesses.indexOf(ch) !== -1;
      var hit = guessed && ws.word.indexOf(ch) !== -1; var miss = guessed && ws.word.indexOf(ch) === -1;
      btn.style.cssText = 'width:38px;height:38px;border-radius:8px;border:1.5px solid ' + (hit ? 'var(--green)' : miss ? 'var(--red)' : 'var(--border)') + ';background:' + (hit ? 'var(--green-bg)' : miss ? 'var(--red-bg)' : 'var(--bg2)') + ';color:' + (hit ? 'var(--green)' : miss ? 'var(--red)' : 'var(--fg0)') + ';font-size:15px;font-weight:800;cursor:' + (guessed ? 'default' : 'pointer') + ';opacity:' + (guessed ? '0.5' : '1') + ';';
      btn.textContent = ch; btn.disabled = guessed;
      if (!guessed) { btn.addEventListener('click', function(l) { return function() { if (ws.guesses.indexOf(l) === -1) { ws.guesses.push(l); S.wordState = ws; pgMotCache(); } }; }(ch)); }
      kbd.appendChild(btn);
    });
    p.appendChild(kbd);
  }

  var btnRow = document.createElement('div'); btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-top:8px;';
  var newBtn = document.createElement('button'); newBtn.className = 'btn btn-secondary'; newBtn.textContent = '🔄 Nouveau mot';
  newBtn.addEventListener('click', function(){ initWordGame(); pgMotCache(); });
  var giveUpBtn = document.createElement('button'); giveUpBtn.className = 'btn btn-secondary'; giveUpBtn.textContent = '🏳 Abandonner';
  giveUpBtn.addEventListener('click', function(){ ws.word.split('').forEach(function(ch){ if (ws.guesses.indexOf(ch) === -1) ws.guesses.push(ch); }); S.wordState = ws; pgMotCache(); });
  btnRow.appendChild(newBtn); btnRow.appendChild(giveUpBtn); p.appendChild(btnRow);

  m.innerHTML = ''; m.appendChild(p);

  // Clavier physique
  _gameKeyHandler = function(e) {
    if (e.key === 'Escape' || e.ctrlKey || e.altKey || e.metaKey) return;
    if (/^[a-zA-Z]$/.test(e.key)) {
      var ch = e.key.toUpperCase(); var wsNow = S.wordState;
      if (!wsNow || !wsNow.word) return;
      if (wsNow.word.split('').every(function(c){ return wsNow.guesses.indexOf(c) !== -1; }) ||
          wsNow.guesses.filter(function(g){ return wsNow.word.indexOf(g) === -1; }).length >= 6) return;
      if (wsNow.guesses.indexOf(ch) === -1) { wsNow.guesses.push(ch); S.wordState = wsNow; pgMotCache(); }
    }
  };
  document.addEventListener('keydown', _gameKeyHandler);
}

/* ═══════════════════════════════════════════
   MOTS CROISÉS (grilles vérifiées)
   ═══════════════════════════════════════════ */
var _cwPuzzleIdx = LS('cwPuzzleIdx', 0);
var CW_GRID = 10;

// Grilles intégrées – chaque mot est un terme français correct
var CW_PUZZLES = [
  {
    title: "Autour du CORAN",
    words: [
      { word: "CORAN",   clue: "Le livre sacré de l'Islam révélé à Muhammad ﷺ", dir: "V", row: 1, col: 4 },
      { word: "MECQUE",  clue: "C — La ville sainte, direction de la prière", dir: "H", row: 1, col: 2 },
      { word: "NOUR",    clue: "O — La lumière (titre de la sourate 24)", dir: "H", row: 2, col: 3 },
      { word: "PRIERE",  clue: "R — Pilier rituel obligatoire 5 fois par jour", dir: "H", row: 3, col: 3 },
      { word: "PARADIS", clue: "A — La récompense divine des croyants pieux", dir: "H", row: 4, col: 3 },
      { word: "IMAN",    clue: "N — La foi profonde dans le cœur du croyant", dir: "H", row: 5, col: 1 }
    ]
  },
  {
    title: "Autour de l'ISLAM",
    words: [
      { word: "ISLAM",   clue: "Religion de paix et de soumission à Allah", dir: "V", row: 1, col: 5 },
      { word: "HIJAB",   clue: "I — Voile porté par les femmes musulmanes", dir: "H", row: 1, col: 4 },
      { word: "SALAT",   clue: "S — La prière rituelle en arabe, 2e pilier", dir: "H", row: 2, col: 5 },
      { word: "PELERIN", clue: "L — Personne effectuant le Hajj à La Mecque", dir: "H", row: 3, col: 3 },
      { word: "HAJJ",    clue: "A — Le pèlerinage à La Mecque, 5e pilier", dir: "H", row: 4, col: 4 },
      { word: "IMAM",    clue: "M — Guide de la prière à la mosquée", dir: "H", row: 5, col: 4 }
    ]
  },
  {
    title: "Autour du RAMADAN",
    words: [
      { word: "RAMADAN", clue: "Mois de jeûne sacré du calendrier islamique", dir: "V", row: 1, col: 4 },
      { word: "SOURATE", clue: "R — Chapitre du Coran, il y en a 114", dir: "H", row: 1, col: 1 },
      { word: "ADHAN",   clue: "A — L'appel à la prière chanté par le muezzin", dir: "H", row: 2, col: 4 },
      { word: "MINBAR",  clue: "M — Chaire surélevée dans la mosquée", dir: "H", row: 3, col: 4 },
      { word: "KAABA",   clue: "A — La Maison sacrée au centre de La Mecque", dir: "H", row: 4, col: 3 },
      { word: "MEDINE",  clue: "D — Deuxième ville sainte de l'Islam en Arabie", dir: "H", row: 5, col: 2 }
    ]
  },
  {
    title: "Autour du HADITH",
    words: [
      { word: "HADITH",  clue: "Paroles et actes rapportés du Prophète Muhammad ﷺ", dir: "V", row: 2, col: 4 },
      { word: "SHAHADA", clue: "H — Déclaration de foi, 1er pilier de l'Islam", dir: "H", row: 2, col: 3 },
      { word: "TARAWIH", clue: "A — Prières surérogatoires du Ramadan", dir: "H", row: 3, col: 3 },
      { word: "DJINN",   clue: "D — Êtres créés de fumée invisible, mentionnés dans le Coran", dir: "H", row: 4, col: 4 },
      { word: "IQRA",    clue: "I — Premier mot révélé du Coran : «Lis !»", dir: "H", row: 5, col: 4 },
      { word: "TAWAF",   clue: "T — Circumambulation autour de la Kaaba", dir: "H", row: 6, col: 4 }
    ]
  },
  {
    title: "Autour du JEUNE",
    words: [
      { word: "JEUNE",   clue: "S'abstenir de manger du lever au coucher du soleil", dir: "V", row: 2, col: 4 },
      { word: "WAJIB",   clue: "J — «Obligatoire» en arabe islamique", dir: "H", row: 2, col: 2 },
      { word: "PILIERS", clue: "E — Les 5 ... de l'Islam (colonnes de la foi)", dir: "H", row: 3, col: 0 },
      { word: "MUEZZIN", clue: "U — Celui qui chante l'appel à la prière", dir: "H", row: 4, col: 3 },
      { word: "SUNNA",   clue: "N — La tradition du Prophète ﷺ à suivre", dir: "H", row: 5, col: 2 },
      { word: "PIEUSE",  clue: "E — Qualité d'une personne dévote et croyante", dir: "H", row: 6, col: 2 }
    ]
  }
];

function pgMotCroises() {
  if (typeof hasAccess === 'function' && !hasAccess('jeux')) { showPaywall('Premium', []); return; }
  var m = getMain(); if (!m) return;
  _cleanupGameKeyboard();
  var p = document.createElement('div'); p.className = 'page'; p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '600px'; p.style.margin = '0 auto';

  if (!CW_PUZZLES || !CW_PUZZLES.length) {
    m.innerHTML = '<div class="page" style="padding:40px;text-align:center;color:var(--fg2);">Aucune grille disponible.</div>';
    return;
  }

  var puzzle = CW_PUZZLES[_cwPuzzleIdx % CW_PUZZLES.length];
  var grid = [];
  for (var r = 0; r < CW_GRID; r++) {
    grid.push([]);
    for (var c = 0; c < CW_GRID; c++) grid[r].push({ letter: '', black: true, num: 0, wordIndex: -1 });
  }
  var num = 1;
  puzzle.words.forEach(function(entry, idx) {
    for (var i = 0; i < entry.word.length; i++) {
      var rr = entry.row + (entry.dir === 'V' ? i : 0);
      var cc = entry.col + (entry.dir === 'H' ? i : 0);
      if (rr < CW_GRID && cc < CW_GRID) {
        grid[rr][cc].black = false;
        grid[rr][cc].letter = entry.word[i];
        if (i === 0) { grid[rr][cc].num = num; grid[rr][cc].wordIndex = idx; }
      }
    }
    num++;
  });

  var totalCells = 0, filledCells = 0;
  for (var r = 0; r < CW_GRID; r++) {
    for (var c = 0; c < CW_GRID; c++) {
      if (!grid[r][c].black) { totalCells++; if (S.cwAns && S.cwAns[r + ',' + c]) filledCells++; }
    }
  }
  var progress = totalCells > 0 ? Math.round(filledCells / totalCells * 100) : 0;

  var header = document.createElement('div');
  header.style.cssText = 'padding:16px;text-align:center;border-bottom:1px solid var(--border);background:var(--bg0);';
  header.innerHTML = '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);">Mots Croisés</h1><p style="font-size:12px;color:var(--fg2);">' + puzzle.title + '</p>';
  p.appendChild(header);

  var infoBar = document.createElement('div');
  infoBar.style.cssText = 'display:flex;justify-content:space-between;padding:8px 16px;border-bottom:1px solid var(--border);background:var(--bg1);font-size:12px;';
  infoBar.innerHTML = '<span>Progression : ' + filledCells + '/' + totalCells + '</span><span style="color:var(--gold);font-weight:700;">' + progress + '%</span>';
  p.appendChild(infoBar);

  var progBar = document.createElement('div');
  progBar.style.cssText = 'height:4px;background:var(--bg3);margin:0 16px 8px;border-radius:2px;overflow:hidden;';
  var progFill = document.createElement('div');
  progFill.style.cssText = 'height:100%;width:' + progress + '%;background:var(--gold-grad);transition:width .3s;';
  progBar.appendChild(progFill); p.appendChild(progBar);

  var cellSize = Math.max(28, Math.min(36, Math.floor((window.innerWidth - 40) / CW_GRID)));
  var gridWrap = document.createElement('div'); gridWrap.style.cssText = 'display:flex;justify-content:center;padding:8px;';
  var gridEl = document.createElement('div');
  gridEl.style.cssText = 'display:grid;grid-template-rows:repeat(' + CW_GRID + ',' + cellSize + 'px);grid-template-columns:repeat(' + CW_GRID + ',' + cellSize + 'px);gap:1px;background:var(--border);border:2px solid var(--border);border-radius:8px;overflow:hidden;';

  for (var r = 0; r < CW_GRID; r++) {
    for (var c = 0; c < CW_GRID; c++) {
      var data = grid[r][c];
      var cell = document.createElement('div');
      if (data.black) {
        cell.style.cssText = 'background:var(--bg3);';
      } else {
        var userAns = (S.cwAns && S.cwAns[r + ',' + c]) || '';
        var isCorrect = userAns && userAns.toUpperCase() === data.letter.toUpperCase();
        cell.style.cssText = 'background:var(--bg0);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:' + (cellSize * 0.5) + 'px;color:' + (userAns ? (isCorrect ? 'var(--green)' : 'var(--red)') : 'var(--fg1)') + ';cursor:pointer;position:relative;';
        if (data.num) {
          var numEl = document.createElement('span');
          numEl.style.cssText = 'position:absolute;top:1px;left:2px;font-size:8px;font-weight:700;color:var(--gold);';
          numEl.textContent = data.num;
          cell.appendChild(numEl);
        }
        cell.textContent = userAns || '';
        cell.addEventListener('click', (function(rr, cc) { return function() { showCWInput(rr, cc, puzzle, grid); }; })(r, c));
      }
      gridEl.appendChild(cell);
    }
  }
  gridWrap.appendChild(gridEl); p.appendChild(gridWrap);

  var cluesDiv = document.createElement('div'); cluesDiv.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px 16px;';
  var hClues = document.createElement('div'); var vClues = document.createElement('div');
  hClues.innerHTML = '<div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--fg3);margin-bottom:6px;">→ Horizontal</div>';
  vClues.innerHTML = '<div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--fg3);margin-bottom:6px;">↓ Vertical</div>';
  puzzle.words.forEach(function(entry, idx) {
    var clueEl = document.createElement('div'); clueEl.style.cssText = 'font-size:0.8rem;margin-bottom:4px;color:var(--fg2);line-height:1.4;';
    clueEl.innerHTML = '<strong style="color:var(--gold);">' + (idx + 1) + '.</strong> ' + entry.clue;
    if (entry.dir === 'H') hClues.appendChild(clueEl); else vClues.appendChild(clueEl);
  });
  cluesDiv.appendChild(hClues); cluesDiv.appendChild(vClues); p.appendChild(cluesDiv);

  var btnRow = document.createElement('div'); btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;padding:8px 16px 16px;';
  var resetBtn = document.createElement('button'); resetBtn.className = 'btn btn-secondary'; resetBtn.textContent = '🔄 Effacer';
  resetBtn.onclick = function() { S.cwAns = {}; SS('cwAns', {}); pgMotCroises(); };
  var nextBtn = document.createElement('button'); nextBtn.className = 'btn btn-gold'; nextBtn.textContent = '🎲 Grille suivante';
  nextBtn.onclick = function() { _cwPuzzleIdx = (_cwPuzzleIdx + 1) % CW_PUZZLES.length; SS('cwPuzzleIdx', _cwPuzzleIdx); S.cwAns = {}; SS('cwAns', {}); pgMotCroises(); };
  btnRow.appendChild(resetBtn); btnRow.appendChild(nextBtn); p.appendChild(btnRow);

  if (progress === 100) {
    var winDiv = document.createElement('div'); winDiv.style.cssText = 'margin:0 16px 16px;padding:12px;background:var(--green-bg);border-radius:12px;text-align:center;font-weight:800;color:var(--green);';
    winDiv.textContent = '🎉 Grille complétée !'; p.appendChild(winDiv);
  }
  m.innerHTML = ''; m.appendChild(p);
}

function showCWInput(r, c, puzzle, grid) {
  var modal = document.createElement('div'); modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:600;';
  var card = document.createElement('div'); card.style.cssText = 'background:var(--bg2);border-radius:16px;padding:20px;width:280px;max-width:90vw;text-align:center;border:1px solid var(--border);';
  card.innerHTML = '<div style="font-weight:800;margin-bottom:8px;">Case (' + (r+1) + ', ' + (c+1) + ')</div><div style="font-size:0.8rem;color:var(--fg3);margin-bottom:12px;">Entrez une lettre</div>';
  
  var kb = document.createElement('div'); kb.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0;';
  function setLetter(l) {
    if (!l) return;
    S.cwAns = S.cwAns || {};
    S.cwAns[r + ',' + c] = l.toUpperCase().charAt(0);
    SS('cwAns', S.cwAns);
    modal.remove(); document.removeEventListener('keydown', keyHandler); pgMotCroises();
  }
  for (var i = 0; i < 26; i++) {
    var ch = String.fromCharCode(65 + i);
    var btn = document.createElement('button'); btn.textContent = ch;
    btn.style.cssText = 'padding:8px 0;border-radius:6px;border:1px solid var(--border);background:var(--bg3);color:var(--fg0);font-weight:700;cursor:pointer;';
    btn.onclick = function(l){ return function(){ setLetter(l); }; }(ch);
    kb.appendChild(btn);
  }
  card.appendChild(kb);

  var actions = document.createElement('div'); actions.style.cssText = 'display:flex;gap:8px;margin-top:8px;';
  var delBtn = document.createElement('button'); delBtn.textContent = '✕ Effacer';
  delBtn.style.cssText = 'flex:1;padding:8px;border-radius:8px;border:1px solid var(--red);background:transparent;color:var(--red);font-weight:700;cursor:pointer;';
  delBtn.onclick = function(){ if (S.cwAns) delete S.cwAns[r + ',' + c]; SS('cwAns', S.cwAns || {}); modal.remove(); document.removeEventListener('keydown', keyHandler); pgMotCroises(); };
  var cancelBtn = document.createElement('button'); cancelBtn.textContent = 'Annuler';
  cancelBtn.style.cssText = 'flex:1;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg1);color:var(--fg2);font-weight:700;cursor:pointer;';
  cancelBtn.onclick = function(){ modal.remove(); document.removeEventListener('keydown', keyHandler); };
  actions.appendChild(delBtn); actions.appendChild(cancelBtn); card.appendChild(actions);

  modal.appendChild(card); document.body.appendChild(modal);
  modal.addEventListener('click', function(e){ if (e.target === modal) { modal.remove(); document.removeEventListener('keydown', keyHandler); } });

  var keyHandler = function(e) {
    if (/^[a-zA-Z]$/.test(e.key)) setLetter(e.key);
    else if (e.key === 'Backspace' || e.key === 'Delete') delBtn.click();
    else if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', keyHandler); }
  };
  document.addEventListener('keydown', keyHandler);
}

/* ═══════════════════════════════════════════
   MEMORY ISLAMIQUE
   ═══════════════════════════════════════════ */

function initMemory() {
  // Liste des paires (chaque paire a un id unique)
  var pairs = [
    { type: 'text', text: 'ﷲ', pairId: 0 },       // Allah en arabe
    { type: 'text', text: 'ﷺ', pairId: 1 },       // SAW
    { type: 'text', text: 'مكة', pairId: 2 },     // Makkah
    { type: 'text', text: 'مدينة', pairId: 3 },   // Madinah
    { type: 'text', text: 'قرآن', pairId: 4 },    // Quran
    { type: 'text', text: 'صلاة', pairId: 5 },    // Salat
    { type: 'text', text: 'زكاة', pairId: 6 },    // Zakat
    { type: 'text', text: 'حج', pairId: 7 },      // Hajj
    { type: 'text', text: 'صوم', pairId: 8 },     // Sawm
    { type: 'text', text: 'إيمان', pairId: 9 },   // Iman
    { type: 'emoji', text: '🕋', pairId: 10 },
    { type: 'emoji', text: '🌙', pairId: 11 },
    { type: 'emoji', text: '🤲', pairId: 12 },
    { type: 'emoji', text: '📖', pairId: 13 },
    { type: 'emoji', text: '🕌', pairId: 14 },
    { type: 'emoji', text: '🧕', pairId: 15 }
  ];

  // Créer deux cartes par paire
  var cards = [];
  pairs.forEach(function(p) {
    cards.push({ id: cards.length, pairId: p.pairId, type: p.type, text: p.text });
    cards.push({ id: cards.length, pairId: p.pairId, type: p.type, text: p.text });
  });

  // Mélanger les cartes (Fisher-Yates)
  for (var i = cards.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = cards[i];
    cards[i] = cards[j];
    cards[j] = tmp;
  }

  S.memoryState = {
    cards: cards,
    flipped: [],
    matched: [],
    attempts: 0,
    found: 0,
    totalPairs: pairs.length
  };
  S.memoryReset = false;
}

function pgMemory() {
  if (typeof hasAccess === 'function' && !hasAccess('jeux')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', []);
    return;
  }
  var m = getMain();
  if (!m) return;

  // Nettoyer clavier éventuel (utilisé par d'autres jeux)
  if (typeof _cleanupGameKeyboard === 'function') _cleanupGameKeyboard();

  // Initialiser le jeu si besoin
  if (!S.memoryState || S.memoryReset) {
    initMemory();
  }
  var ms = S.memoryState;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '600px';
  p.style.margin = '0 auto';

  // En-tête
  var header = document.createElement('div');
  header.style.cssText = 'padding:16px;text-align:center;border-bottom:1px solid var(--border);background:var(--bg0);';
  header.innerHTML = '<h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);margin:0 0 4px;">Memory Islamique</h1>' +
    '<p style="font-size:12px;color:var(--fg2);">Retrouve les paires</p>';
  p.appendChild(header);

  // Barre d'état
  var status = document.createElement('div');
  status.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 16px;border-bottom:1px solid var(--border);background:var(--bg1);font-size:12px;';
  status.innerHTML = '<span>Paires : <b style="color:var(--gold);">' + ms.found + '/' + ms.totalPairs + '</b></span>' +
    '<span>Essais : <b>' + ms.attempts + '</b></span>' +
    '<button class="btn btn-secondary btn-sm" onclick="S.memoryReset=true;pgMemory()">🔄 Nouveau</button>';
  p.appendChild(status);

  // Grille de cartes
  var grid = document.createElement('div');
  var cols = window.innerWidth > 500 ? 6 : 4;
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:6px;padding:12px;';

  ms.cards.forEach(function(card, index) {
    var btn = document.createElement('button');
    var isFlipped = ms.flipped.indexOf(index) !== -1;
    var isMatched = ms.matched.indexOf(index) !== -1;
    var revealed = isFlipped || isMatched;
    var cardHeight = window.innerWidth > 500 ? 70 : 58;

     btn.style.cssText = 'height:' + cardHeight + 'px;border-radius:12px;border:2px solid ' +
      (isMatched ? 'var(--green)' : isFlipped ? 'var(--gold)' : 'var(--border)') +
      ';background:' + (isMatched ? 'var(--green-bg)' : isFlipped ? 'var(--gold-bg)' : 'var(--bg2)') +
      ';cursor:' + (revealed ? 'default' : 'pointer') +
      ';font-size:' + (card.type === 'text' ? '1.2rem' : '1.5rem') +
      ';font-weight:800;color:' + (isMatched ? 'var(--green)' : isFlipped ? 'var(--gold)' : 'var(--fg3)') +
      ';transition:.15s;font-family:var(--font);display:flex;align-items:center;justify-content:center;';

    btn.textContent = revealed ? card.text : '?';

    if (!revealed && !isMatched) {
      btn.addEventListener('click', function(idx) {
        return function() {
          if (ms.flipped.length >= 2) return; // déjà 2 cartes retournées
          if (ms.flipped.indexOf(idx) !== -1) return; // déjà retournée

          // Retourner la carte
          ms.flipped.push(idx);

          // Si deux cartes sont retournées
          if (ms.flipped.length === 2) {
            ms.attempts++;
            var c1 = ms.flipped[0];
            var c2 = ms.flipped[1];
            if (ms.cards[c1].pairId === ms.cards[c2].pairId) {
              // Paire trouvée
              ms.matched.push(c1, c2);
              ms.found++;
              ms.flipped = [];
              S.memoryState = ms;
              pgMemory(); // redessiner
            } else {
              // Pas de paire : afficher les deux faces brièvement
              S.memoryState = ms;
              pgMemory(); // montrer les cartes
              setTimeout(function() {
                ms.flipped = [];
                S.memoryState = ms;
                pgMemory();
              }, 800);
            }
          } else {
            S.memoryState = ms;
            pgMemory();
          }
        };
      }(index));
    }
    grid.appendChild(btn);
  });

  p.appendChild(grid);

  // Victoire
  if (ms.found === ms.totalPairs) {
    var win = document.createElement('div');
    win.style.cssText = 'margin:16px;padding:16px;background:var(--green-bg);border-radius:12px;text-align:center;font-weight:800;color:var(--green);font-size:1rem;';
    win.innerHTML = '🎉 Félicitations !<br>Terminé en <b>' + ms.attempts + '</b> essais.<br><button class="btn btn-primary" style="margin-top:10px" onclick="S.memoryReset=true;pgMemory()">Rejouer</button>';
    p.appendChild(win);
  }

  m.innerHTML = '';
  m.appendChild(p);
}