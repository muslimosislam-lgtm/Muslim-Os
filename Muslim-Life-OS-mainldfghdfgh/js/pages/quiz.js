/* MuslimOs — pages/quiz (Quiz Islamique – Nettoyage des timers corrigé) */

/* ══════════════════════════════════════════
   BANQUE DE QUESTIONS (inchangée)
   ══════════════════════════════════════════ */
var QUIZ_BANK = [
  // ── CORAN ──
  { q:'Quelle est la première sourate révélée ?', o:['Al-Fatiha','Al-Alaq','Al-Baqara','An-Nas'], a:1, theme:'coran', difficulty:'easy', explanation:'Sourate Al-Alaq (96:1-5) a été révélée en premier dans la grotte de Hira.' },
  { q:'Combien de sourates contient le Coran ?', o:['99','114','120','108'], a:1, theme:'coran', difficulty:'easy', explanation:'Le Coran comporte 114 sourates.' },
  { q:'Quelle est la plus longue sourate du Coran ?', o:['Al-Fatiha','Al-Baqara','Al-Imran','An-Nisa'], a:1, theme:'coran', difficulty:'easy', explanation:'Al-Baqara (286 versets) est la plus longue sourate.' },
  { q:'Que signifie le mot "Quran" ?', o:['Paix','Lecture/Récitation','Lumière','Guidée'], a:1, theme:'coran', difficulty:'easy', explanation:'Le mot Coran signifie "récitation".' },
  { q:'Quelle sourate est appelée "le cœur du Coran" ?', o:['Al-Fatiha','Ya-Sin','Al-Ikhlas','Ar-Rahman'], a:1, theme:'coran', difficulty:'medium', explanation:'Ya-Sin est surnommée le cœur du Coran.' },
  { q:'Dans quelle sourate trouve-t-on le verset du Trône (Ayat al-Kursi) ?', o:['Al-Fatiha','Al-Baqara','Al-Imran','Al-Ma\'ida'], a:1, theme:'coran', difficulty:'easy', explanation:'Ayat al-Kursi se trouve dans la sourate Al-Baqara (2:255).' },
  { q:'Quelle sourate est équivalente au tiers du Coran ?', o:['Al-Fatiha','Al-Ikhlas','Al-Falaq','An-Nas'], a:1, theme:'coran', difficulty:'easy', explanation:'Le Prophète (ﷺ) a dit que la sourate Al-Ikhlas équivaut au tiers du Coran.' },
  { q:'Combien de sourates sont médinoises ?', o:['28','86','20','50'], a:0, theme:'coran', difficulty:'hard', explanation:'28 sourates sont médinoises, les 86 autres sont mecquoises.' },
  { q:'Quel prophète est le plus mentionné dans le Coran ?', o:['Muhammad','Ibrahim','Musa','Isa'], a:2, theme:'coran', difficulty:'medium', explanation:'Musa (Moïse) est mentionné 136 fois, le plus cité.' },
  { q:'Quelle sourate ne commence pas par la basmala ?', o:['Al-Fatiha','At-Tawba','Al-Anfal','Al-Baqara'], a:1, theme:'coran', difficulty:'medium', explanation:'La sourate At-Tawba (9) est la seule sans basmala.' },
  { q:'Quelle sourate contient le plus de versets ?', o:['Al-Baqara','Al-Imran','An-Nisa','Al-Ma\'ida'], a:0, theme:'coran', difficulty:'easy', explanation:'Al-Baqara est la plus longue sourate avec 286 versets.' },
  { q:'Quelle sourate est appelée "la mère du Livre" ?', o:['Al-Fatiha','Al-Baqara','Ya-Sin','Al-Ikhlas'], a:0, theme:'coran', difficulty:'easy', explanation:'Al-Fatiha est appelée Umm al-Kitab (la mère du Livre).' },
  { q:'Quelle sourate raconte l\'histoire de Yusuf en détail ?', o:['Yusuf','Al-Anbiya','Maryam','Al-Qasas'], a:0, theme:'coran', difficulty:'easy', explanation:'La sourate Yusuf (12) est entièrement consacrée à l\'histoire de Joseph.' },

  // ── HADITH ──
  { q:'Quel est le recueil de hadiths considéré comme le plus authentique ?', o:['Sunan Abu Dawud','Sahih Muslim','Sahih al-Bukhari','Muwatta Malik'], a:2, theme:'hadith', difficulty:'easy', explanation:'Sahih al-Bukhari est le plus authentique après le Coran.' },
  { q:'Quel compagnon a rapporté le plus de hadiths ?', o:['Abu Bakr','Umar','Abu Hurayra','Aisha'], a:2, theme:'hadith', difficulty:'easy', explanation:'Abu Hurayra (رضي الله عنه) a rapporté 5374 hadiths.' },
  { q:'Que signifie "Sahih" pour un hadith ?', o:['Faible','Authentique','Bon','Inventé'], a:1, theme:'hadith', difficulty:'easy', explanation:'Un hadith sahih est authentique selon les critères des savants.' },
  { q:'Quel imam est célèbre pour son Muwatta ?', o:['Abu Hanifa','Malik ibn Anas','Ash-Shafi\'i','Ahmad ibn Hanbal'], a:1, theme:'hadith', difficulty:'medium', explanation:'L\'Imam Malik a compilé le Muwatta.' },
  { q:'Quel hadith parle de l\'intention (niyya) ?', o:['Hadith Jibril','Hadith des 73 sectes','Hadith "Les actions ne valent que par leurs intentions"','Hadith du jeûne'], a:2, theme:'hadith', difficulty:'easy', explanation:'Le premier hadith de Bukhari : "Les actions ne valent que par leurs intentions."' },
  { q:'Quelle épouse du Prophète (ﷺ) a rapporté de nombreux hadiths ?', o:['Khadija','Aisha','Hafsa','Zaynab'], a:1, theme:'hadith', difficulty:'easy', explanation:'Aisha (رضي الله عنها) a rapporté 2210 hadiths.' },
  { q:'Quel est le statut d\'un hadith "da\'if" ?', o:['Authentique','Bon','Faible','Mensonger'], a:2, theme:'hadith', difficulty:'easy', explanation:'Un hadith da\'if est faible mais peut être utilisé dans certains contextes.' },
  { q:'Quel hadith décrit l\'Islam, l\'Iman et l\'Ihsan ?', o:['Hadith Jibril','Hadith de la femme','Hadith du bédouin','Hadith des 73 sectes'], a:0, theme:'hadith', difficulty:'medium', explanation:'Le hadith Jibril rapporte les définitions de l\'Islam, l\'Iman et l\'Ihsan.' },

  // ── PROPHÈTES ──
  { q:'Quel prophète a construit l\'Arche ?', o:['Ibrahim','Musa','Nuh','Isa'], a:2, theme:'prophetes', difficulty:'easy', explanation:'Nuh (Noé) a construit l\'Arche sur ordre d\'Allah.' },
  { q:'Quel prophète a été jeté dans le feu ?', o:['Ibrahim','Lut','Yusuf','Musa'], a:0, theme:'prophetes', difficulty:'easy', explanation:'Ibrahim (Abraham) a été jeté dans le feu par Nimrod.' },
  { q:'Quel prophète est resté dans le ventre d\'une baleine ?', o:['Yunus','Idris','Ayyub','Sulayman'], a:0, theme:'prophetes', difficulty:'easy', explanation:'Yunus (Jonas) a été avalé par une baleine.' },
  { q:'Combien de prophètes sont mentionnés dans le Coran ?', o:['25','28','30','124000'], a:0, theme:'prophetes', difficulty:'medium', explanation:'25 prophètes sont mentionnés nommément dans le Coran.' },
  { q:'Quel prophète était roi et avait pouvoir sur les djinns ?', o:['Dawud','Sulayman','Ibrahim','Musa'], a:1, theme:'prophetes', difficulty:'easy', explanation:'Sulayman (Salomon) avait autorité sur les hommes, les djinns et les animaux.' },
  { q:'Quel prophète a parlé au berceau ?', o:['Yahya','Isa','Musa','Yusuf'], a:1, theme:'prophetes', difficulty:'easy', explanation:'Isa (Jésus) a parlé dès le berceau pour défendre sa mère Maryam.' },
  { q:'Quel prophète est connu pour sa patience extrême ?', o:['Ayyub','Yunus','Ya\'qub','Zakariyya'], a:0, theme:'prophetes', difficulty:'easy', explanation:'Ayyub (Job) est le modèle de patience face à l\'épreuve.' },
  { q:'Qui était le père de Yusuf ?', o:['Ibrahim','Ya\'qub','Ishaq','Dawud'], a:1, theme:'prophetes', difficulty:'easy', explanation:'Ya\'qub (Jacob) était le père de Yusuf (Joseph).' },
  { q:'Quel prophète a reçu le Zabur ?', o:['Musa','Isa','Dawud','Sulayman'], a:2, theme:'prophetes', difficulty:'medium', explanation:'Dawud (David) a reçu les Psaumes (Zabur).' },
  { q:'Combien d\'années Nuh a-t-il prêché ?', o:['100','350','500','950'], a:3, theme:'prophetes', difficulty:'medium', explanation:'Nuh (Noé) a prêché 950 ans selon le Coran.' },

  // ── FIQH ──
  { q:'Quel est le nombre de prières obligatoires par jour ?', o:['3','4','5','6'], a:2, theme:'fiqh', difficulty:'easy', explanation:'Les musulmans accomplissent 5 prières obligatoires par jour.' },
  { q:'Quelle est la durée minimum du jeûne de Ramadan ?', o:['28 jours','29 jours','30 jours','31 jours'], a:1, theme:'fiqh', difficulty:'medium', explanation:'Le mois lunaire peut être de 29 ou 30 jours, donc le jeûne dure au minimum 29 jours.' },
  { q:'Quel est le taux de la zakat sur l\'épargne ?', o:['1%','2,5%','5%','10%'], a:1, theme:'fiqh', difficulty:'easy', explanation:'La zakat sur l\'épargne et l\'or est de 2,5% (1/40).' },
  { q:'Quelle est la première prière de la journée ?', o:['Dhuhr','Asr','Fajr','Maghrib'], a:2, theme:'fiqh', difficulty:'easy', explanation:'Fajr est la première prière, avant l\'aube.' },
  { q:'Combien de rak\'ats dans la prière de Maghrib ?', o:['2','3','4','5'], a:1, theme:'fiqh', difficulty:'easy', explanation:'Maghrib comporte 3 rak\'ats obligatoires.' },
  { q:'Quelle est la condition pour que le pèlerinage (Hajj) soit obligatoire ?', o:['Être marié','Être riche','En avoir les moyens (capacité)','Avoir plus de 40 ans'], a:2, theme:'fiqh', difficulty:'easy', explanation:'Le Hajj est obligatoire pour celui qui en a les moyens (capacité financière et physique).' },
  { q:'Quel est le nombre de piliers de l\'Islam ?', o:['3','4','5','6'], a:2, theme:'fiqh', difficulty:'easy', explanation:'Les 5 piliers : Shahada, Salat, Zakat, Sawm, Hajj.' },
  { q:'Combien de fois le musulman doit-il accomplir le Hajj ?', o:['Une fois dans sa vie','Deux fois','Chaque année','Autant que possible'], a:0, theme:'fiqh', difficulty:'easy', explanation:'Le Hajj est obligatoire une fois dans la vie pour celui qui en a les moyens.' },
  { q:'Quelle est la direction de la Qibla ?', o:['Jérusalem','Médine','La Mecque','Damas'], a:2, theme:'fiqh', difficulty:'easy', explanation:'La Qibla est dirigée vers la Kaaba à La Mecque.' },
  { q:'Quel est le montant minimum (nisab) pour la zakat en or ?', o:['85g','100g','595g','200g'], a:0, theme:'fiqh', difficulty:'medium', explanation:'Le nisab est de 85 grammes d\'or ou 595 grammes d\'argent.' },

  // ── HISTOIRE ──
  { q:'En quelle année a eu lieu la Hijra ?', o:['570','610','622','632'], a:2, theme:'histoire', difficulty:'easy', explanation:'La Hijra (émigration à Médine) a eu lieu en 622 ap. J.-C.' },
  { q:'Qui était le premier calife de l\'Islam ?', o:['Umar','Uthman','Ali','Abu Bakr'], a:3, theme:'histoire', difficulty:'easy', explanation:'Abu Bakr as-Siddiq (رضي الله عنه) était le premier calife.' },
  { q:'Quelle bataille est la première grande victoire des musulmans ?', o:['Uhud','Badr','Khandaq','Hunayn'], a:1, theme:'histoire', difficulty:'easy', explanation:'La bataille de Badr (624) fut la première grande victoire.' },
  { q:'Qui a conquis Jérusalem sous le califat ?', o:['Abu Bakr','Umar ibn al-Khattab','Uthman','Ali'], a:1, theme:'histoire', difficulty:'medium', explanation:'Umar ibn al-Khattab a reçu les clés de Jérusalem en 637.' },
  { q:'Quel célèbre savant musulman a écrit "Al-Bidaya wa an-Nihaya" ?', o:['Ibn Khaldun','Ibn Kathir','Al-Ghazali','Ibn Sina'], a:1, theme:'histoire', difficulty:'hard', explanation:'Ibn Kathir est l\'auteur de "Al-Bidaya wa an-Nihaya".' },
  { q:'Qui était le fondateur de l\'Empire ottoman ?', o:['Mehmed II','Selim I','Osman I','Suleiman'], a:2, theme:'histoire', difficulty:'hard', explanation:'Osman I (1299-1326) est le fondateur de l\'Empire ottoman.' },
  { q:'Quel califat a duré le plus longtemps ?', o:['Rachidun','Omeyyade','Abbasside','Ottoman'], a:3, theme:'histoire', difficulty:'medium', explanation:'Le califat ottoman a duré de 1517 à 1924, soit plus de 400 ans.' },

  // ── GÉNÉRAL ──
  { q:'Que signifie "Islam" ?', o:['Paix','Soumission à Dieu','Lumière','Guidée'], a:1, theme:'general', difficulty:'easy', explanation:'Islam signifie soumission à la volonté d\'Allah.' },
  { q:'Quel ange est chargé de la révélation ?', o:['Mikaïl','Israfil','Jibril','Azraël'], a:2, theme:'general', difficulty:'easy', explanation:'Jibril (Gabriel) est l\'ange de la révélation.' },
  { q:'Quel jour de la semaine est le plus important ?', o:['Lundi','Jeudi','Vendredi','Samedi'], a:2, theme:'general', difficulty:'easy', explanation:'Le vendredi (Jumu\'ah) est le jour saint des musulmans.' },
  { q:'Combien y a-t-il de noms d\'Allah (asma al-husna) ?', o:['99','100','77','33'], a:0, theme:'general', difficulty:'easy', explanation:'Allah a 99 noms attribués (asma al-husna).' },
  { q:'Quelle est la première mosquée construite par le Prophète (ﷺ) ?', o:['Al-Aqsa','Quba','An-Nabawi','Al-Haram'], a:1, theme:'general', difficulty:'medium', explanation:'La mosquée de Quba est la première mosquée de l\'Islam.' },
  { q:'Quel mois du calendrier hijri est le jeûne ?', o:['Rajab','Sha\'ban','Ramadan','Shawwal'], a:2, theme:'general', difficulty:'easy', explanation:'Le jeûne obligatoire a lieu pendant le mois de Ramadan.' },
  { q:'Quel est le nom de la mère du Prophète (ﷺ) ?', o:['Amina','Halima','Khadija','Fatima'], a:0, theme:'general', difficulty:'easy', explanation:'Amina bint Wahb est la mère du Prophète (ﷺ).' },
  { q:'Quel est le nom du père du Prophète (ﷺ) ?', o:['Abu Talib','Abdullah','Abd al-Muttalib','Hamza'], a:1, theme:'general', difficulty:'easy', explanation:'Abdullah ibn Abd al-Muttalib est le père du Prophète (ﷺ).' },
  { q:'Quel est le nom de la première épouse du Prophète (ﷺ) ?', o:['Aisha','Hafsa','Khadija','Zaynab'], a:2, theme:'general', difficulty:'easy', explanation:'Khadija bint Khuwaylid était la première épouse du Prophète (ﷺ).' },
  { q:'Quelle est la Kaaba ?', o:['Un palais','Une mosquée','La maison sacrée d\'Allah','Une école'], a:2, theme:'general', difficulty:'easy', explanation:'La Kaaba est la Maison sacrée d\'Allah vers laquelle les musulmans prient.' }
];

// ── FONCTIONS UTILITAIRES ──
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function buildPool(theme, diff, count) {
  var pool = QUIZ_BANK.slice();
  if (theme !== 'all') pool = pool.filter(function(q){ return q.theme === theme; });
  if (diff !== 'all') pool = pool.filter(function(q){ return q.difficulty === diff; });
  pool = shuffle(pool);
  if (pool.length < count) {
    var extra = shuffle(QUIZ_BANK.filter(function(q){ return pool.indexOf(q) === -1; }));
    pool = pool.concat(extra);
  }
  return pool.slice(0, count);
}

var THEMES = [
  { id:'all', label:'🌍 Tous les thèmes' },
  { id:'coran', label:'📖 Coran' },
  { id:'hadith', label:'📜 Hadith' },
  { id:'prophetes', label:'👤 Prophètes' },
  { id:'fiqh', label:'⚖️ Fiqh' },
  { id:'histoire', label:'🏛️ Histoire' },
  { id:'general', label:'🧠 Général' }
];
var DIFFICULTIES = [
  { id:'easy', label:'🟢 Facile', time:30 },
  { id:'medium', label:'🟡 Moyen', time:20 },
  { id:'hard', label:'🔴 Difficile', time:10 },
  { id:'all', label:'🎲 Mixte', time:20 }
];

function quizToast(msg) {
  var old = document.getElementById('quiz-toast');
  if (old) old.remove();
  var t = document.createElement('div');
  t.id = 'quiz-toast';
  t.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:var(--bg2);color:var(--fg1);padding:10px 24px;border-radius:20px;font-size:13px;font-weight:700;z-index:200;box-shadow:0 8px 20px rgba(0,0,0,0.3);border:1px solid var(--border);animation:slideUpFade .3s ease;';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(function(){ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(function(){ t.remove(); },300); },2000);
}

/* ══════════════════════════════════════════
   PAGE PRINCIPALE (avec nettoyage timers)
   ══════════════════════════════════════════ */
function pgQuiz() {
  if (typeof hasAccess === 'function' && !hasAccess('quiz')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', []);
    return;
  }
  var m = getMain();
  if (!m) return;

  // 🔥 NETTOYAGE ABSOLU DES TIMERS
  if (S.quizTimer) { clearInterval(S.quizTimer); S.quizTimer = null; }
  if (S.quizTimeout) { clearTimeout(S.quizTimeout); S.quizTimeout = null; }

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '600px';
  p.style.margin = '0 auto';

  // Initialiser l'état global
  if (typeof S === 'undefined') window.S = {};
  if (!S.qzTheme) S.qzTheme = 'all';
  if (!S.qzDiff) S.qzDiff = 'easy';
  if (!S.qzCount) S.qzCount = 20;
  if (!S.qzI) S.qzI = 0;
  if (!S.qzScore) S.qzScore = 0;
  if (S.qzAns === undefined) S.qzAns = false;
  if (S.qzStarted === undefined) S.qzStarted = false;
  if (!S.qzResults) S.qzResults = [];

  // Si le quiz n'est pas démarré, on arrête tout et on affiche l'accueil
  if (!S.qzStarted) {
    S.qzI = 0; S.qzScore = 0; S.qzAns = false; S.qzResults = [];
    // Annuler d'éventuels timers résiduels
    if (S.quizTimer) { clearInterval(S.quizTimer); S.quizTimer = null; }
    if (S.quizTimeout) { clearTimeout(S.quizTimeout); S.quizTimeout = null; }

    var startScreen = document.createElement('div');
    startScreen.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;gap:12px;text-align:center;';

    startScreen.innerHTML = '<div style="font-size:4rem;">🧠</div><div style="font-size:1.4rem;font-weight:900;color:var(--fg0);">Quiz Islamique</div><div style="font-size:12px;color:var(--fg2);">Testez vos connaissances</div>';

    // Thème
    var themeDiv = document.createElement('div');
    themeDiv.style.cssText = 'margin-top:10px;width:100%;max-width:300px;';
    themeDiv.innerHTML = '<div style="font-size:11px;font-weight:700;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Thème</div>';
    var themeSelect = document.createElement('select');
    themeSelect.style.cssText = 'width:100%;padding:8px;border-radius:10px;border:1px solid var(--border);background:var(--bg1);color:var(--fg1);font-weight:700;';
    THEMES.forEach(function(t){
      var opt = document.createElement('option');
      opt.value = t.id; opt.textContent = t.label;
      if (S.qzTheme === t.id) opt.selected = true;
      themeSelect.appendChild(opt);
    });
    themeSelect.onchange = function(){ S.qzTheme = themeSelect.value; };
    themeDiv.appendChild(themeSelect);
    startScreen.appendChild(themeDiv);

    // Difficulté
    var diffDiv = document.createElement('div');
    diffDiv.style.cssText = 'margin-top:4px;width:100%;max-width:300px;';
    diffDiv.innerHTML = '<div style="font-size:11px;font-weight:700;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Difficulté</div>';
    var diffBtns = document.createElement('div');
    diffBtns.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;';
    DIFFICULTIES.forEach(function(d){
      var btn = document.createElement('button');
      btn.className = 'pill' + (S.qzDiff === d.id ? ' on' : '');
      btn.style.cssText = 'font-size:12px;padding:6px 14px;';
      btn.textContent = d.label + ' (' + d.time + 's)';
      btn.onclick = function(){
        S.qzDiff = d.id;
        diffBtns.querySelectorAll('button').forEach(function(b){ b.className = 'pill'; });
        btn.className = 'pill on';
      };
      diffBtns.appendChild(btn);
    });
    diffDiv.appendChild(diffBtns);
    startScreen.appendChild(diffDiv);

    // Nombre de questions
    var countDiv = document.createElement('div');
    countDiv.style.cssText = 'margin-top:4px;width:100%;max-width:300px;';
    countDiv.innerHTML = '<div style="font-size:11px;font-weight:700;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Nombre de questions</div>';
    var countBtns = document.createElement('div');
    countBtns.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;';
    [10, 20, 30].forEach(function(c){
      var btn = document.createElement('button');
      btn.className = 'pill' + (S.qzCount === c ? ' on' : '');
      btn.style.cssText = 'font-size:12px;padding:6px 14px;';
      btn.textContent = c;
      btn.onclick = function(){
        S.qzCount = c;
        countBtns.querySelectorAll('button').forEach(function(b){ b.className = 'pill'; });
        btn.className = 'pill on';
      };
      countBtns.appendChild(btn);
    });
    countDiv.appendChild(countBtns);
    startScreen.appendChild(countDiv);

    // Bouton Démarrer
    var startBtn = document.createElement('button');
    startBtn.className = 'btn btn-gold';
    startBtn.style.cssText = 'margin-top:20px;padding:12px 40px;font-size:16px;font-weight:700;';
    startBtn.textContent = '▶ Commencer le quiz';
    startBtn.onclick = function(){
      S.qzStarted = true;
      S.qzI = 0;
      S.qzScore = 0;
      S.qzAns = false;
      S.qzResults = [];
      S.quizData = buildPool(S.qzTheme, S.qzDiff, S.qzCount);
      pgQuiz();
    };
    startScreen.appendChild(startBtn);

    p.appendChild(startScreen);
    m.innerHTML = ''; m.appendChild(p);
    return;
  }

  // ── FIN DU QUIZ ──
  if (S.qzI >= S.qzCount) {
    var pct = Math.round(S.qzScore / S.qzCount * 100);
    var emoji = pct >= 80 ? '🏆' : pct >= 60 ? '🥈' : '🎖️';
    var endScreen = document.createElement('div');
    endScreen.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;padding:30px 20px;gap:12px;text-align:center;';

    endScreen.innerHTML = '<div style="font-size:4rem;">' + emoji + '</div>' +
      '<div style="font-size:1.5rem;font-weight:900;">Quiz terminé !</div>' +
      '<div style="font-size:1.2rem;color:var(--gold);font-weight:800;">' + S.qzScore + '/' + S.qzCount + ' — ' + pct + '%</div>' +
      '<div style="font-size:12px;color:var(--fg2);">' + (pct >= 80 ? 'Excellent ! MashaAllah !' : pct >= 60 ? 'Bien joué 👍' : 'Continuez à apprendre ✨') + '</div>';

    // Bilan détaillé
    var bilanDiv = document.createElement('div');
    bilanDiv.style.cssText = 'width:100%;max-width:400px;margin-top:16px;text-align:left;';
    var correctCount = S.qzResults.filter(function(r){ return r.correct; }).length;
    var wrongCount = S.qzResults.length - correctCount;
    bilanDiv.innerHTML = '<div style="font-weight:700;color:var(--fg1);margin-bottom:8px;">📊 Bilan</div>' +
      '<div style="font-size:14px;color:var(--fg2);">✅ Bonnes réponses : ' + correctCount + '</div>' +
      '<div style="font-size:14px;color:var(--fg2);">❌ Erreurs : ' + wrongCount + '</div>';

    var listDiv = document.createElement('div');
    listDiv.style.cssText = 'margin-top:12px;max-height:300px;overflow-y:auto;';
    S.qzResults.forEach(function(r, i){
      var q = S.quizData[i];
      var line = document.createElement('div');
      line.style.cssText = 'padding:6px 0;border-bottom:1px solid var(--border3);font-size:13px;';
      line.innerHTML = '<span style="color:' + (r.correct ? 'var(--green)' : 'var(--red)') + ';">' + (r.correct ? '✓' : '✗') + '</span> ' +
        q.q + ' <span style="color:var(--fg3);">(votre réponse : ' + ['A','B','C','D'][r.userAnswer] + ')</span>';
      listDiv.appendChild(line);
    });
    bilanDiv.appendChild(listDiv);
    endScreen.appendChild(bilanDiv);

    var replayBtn = document.createElement('button');
    replayBtn.className = 'btn btn-gold';
    replayBtn.textContent = 'Rejouer ↺';
    replayBtn.onclick = function(){
      S.qzStarted = false;
      S.qzI = 0; S.qzScore = 0; S.qzAns = false;
      // Nettoyage timers avant de relancer
      if (S.quizTimer) { clearInterval(S.quizTimer); S.quizTimer = null; }
      if (S.quizTimeout) { clearTimeout(S.quizTimeout); S.quizTimeout = null; }
      pgQuiz();
    };
    endScreen.appendChild(replayBtn);

    p.appendChild(endScreen);
    m.innerHTML = ''; m.appendChild(p);
    return;
  }

  // ── QUESTION EN COURS ──
  var questions = S.quizData || [];
  if (questions.length === 0 || S.qzI >= questions.length) {
    S.quizData = buildPool(S.qzTheme, S.qzDiff, S.qzCount);
    questions = S.quizData;
  }
  var q = questions[S.qzI];

  // Barre de progression + bouton quitter
  var progBlock = document.createElement('div');
  progBlock.style.cssText = 'background:var(--bg1);border-bottom:1px solid var(--border);';
  var topRow = document.createElement('div');
  topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:6px 16px 4px;font-size:11px;color:var(--fg2);font-weight:700;';
  topRow.innerHTML = '<span>Question ' + (S.qzI+1) + '/' + S.qzCount + '</span><span id="qzTimerNum"></span>';
  var quitBtn = document.createElement('button');
  quitBtn.textContent = '✕ Quitter';
  quitBtn.style.cssText = 'background:none;border:none;color:var(--fg3);font-weight:700;cursor:pointer;font-size:11px;';
  quitBtn.onclick = function(){
    // Arrêter tout timer et timeout, et revenir à l'accueil
    clearInterval(S.quizTimer);
    if (S.quizTimeout) clearTimeout(S.quizTimeout);
    S.quizTimer = null;
    S.quizTimeout = null;
    S.qzStarted = false;
    pgQuiz();
  };
  topRow.appendChild(quitBtn);
  progBlock.appendChild(topRow);

  var pb = document.createElement('div');
  pb.style.cssText = 'display:flex;gap:3px;padding:0 16px 7px;';
  var pFill = document.createElement('div');
  pFill.style.cssText = 'flex:' + (S.qzI+1) + ';height:4px;background:var(--gold-grad);border-radius:2px;transition:flex .4s;';
  var pRest = document.createElement('div');
  pRest.style.cssText = 'flex:' + (S.qzCount - S.qzI - 1) + ';height:4px;background:var(--bg3);border-radius:2px;';
  pb.appendChild(pFill); pb.appendChild(pRest);
  progBlock.appendChild(pb);

  // Timer bar
  if (!S.qzAns) {
    var tRow = document.createElement('div');
    tRow.style.cssText = 'padding:0 16px 8px;display:flex;align-items:center;gap:8px;';
    tRow.innerHTML = '<div style="flex:1;height:5px;background:var(--bg3);border-radius:3px;overflow:hidden"><div id="qzTimerBar" style="height:100%;width:100%;border-radius:3px;background:var(--green);transition:width 1s linear"></div></div>';
    progBlock.appendChild(tRow);
  }
  p.appendChild(progBlock);

  // Carte question
  var qCard = document.createElement('div');
  qCard.style.cssText = 'padding:18px 18px 12px;';
  qCard.innerHTML = '<div class="quiz-q" style="font-size:1.1rem;font-weight:700;margin-bottom:16px;">' + q.q + '</div>';

  var letters = ['A','B','C','D'];
  q.o.forEach(function(opt, i){
    var ob = document.createElement('div');
    ob.className = 'quiz-opt';
    if (S.qzAns) {
      if (i === q.a) ob.className += ' correct';
      else if (i === S.qzLast && i !== q.a) ob.className += ' wrong';
    }
    ob.innerHTML = '<div class="quiz-lbl">' + letters[i] + '</div><span>' + opt + '</span>';
    if (!S.qzAns) {
      ob.addEventListener('click', (function(idx){ return function(){
        clearInterval(S.quizTimer);
        S.qzLast = idx;
        S.qzAns = true;
        var correct = (idx === q.a);
        if (correct) {
          S.qzScore++;
        }
        S.qzResults.push({ correct: correct, userAnswer: idx });
        // Ne pas planifier de timeout ici, on va redessiner
        pgQuiz();
      };})(i));
    }
    qCard.appendChild(ob);
  });

  // Feedback après réponse
  if (S.qzAns) {
    var fbDiv = document.createElement('div');
    fbDiv.style.cssText = 'margin-top:16px;padding:16px;border-radius:12px;background:var(--bg1);';
    var isCorrect = (S.qzLast === q.a);
    fbDiv.innerHTML = '<div style="font-size:2rem;text-align:center;">' + (isCorrect ? '✅' : '❌') + '</div>' +
      '<div style="font-weight:700;color:' + (isCorrect ? 'var(--green)' : 'var(--red)') + ';text-align:center;margin:8px 0;">' + (isCorrect ? 'Bonne réponse !' : 'Mauvaise réponse') + '</div>' +
      '<div style="font-size:14px;color:var(--fg2);">' + (q.explanation || '') + '</div>';
    qCard.appendChild(fbDiv);

    var nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-gold';
    nextBtn.style.cssText = 'margin-top:12px;font-size:14px;width:100%;';
    nextBtn.textContent = 'Suivant →';
    nextBtn.onclick = function(){
      S.qzI++;
      S.qzAns = false;
      // Nettoyer tout timeout qui aurait pu être planifié
      if (S.quizTimeout) { clearTimeout(S.quizTimeout); S.quizTimeout = null; }
      pgQuiz();
    };
    qCard.appendChild(nextBtn);
  }

  p.appendChild(qCard);
  m.innerHTML = ''; m.appendChild(p);

  // Lancer le timer
  if (!S.qzAns) {
    var diffObj = DIFFICULTIES.find(function(d){ return d.id === S.qzDiff; });
    var time = diffObj ? diffObj.time : 30;
    S.quizTimerLeft = time;

    var timerBar = document.getElementById('qzTimerBar');
    var timerNum = document.getElementById('qzTimerNum');
    if (timerNum) timerNum.textContent = time + 's';

    // Annuler tout ancien timer avant d'en créer un nouveau
    if (S.quizTimer) { clearInterval(S.quizTimer); S.quizTimer = null; }

    setTimeout(function(){
      // Ne pas démarrer le timer si le quiz a été quitté entre-temps
      if (!S.qzStarted) return;
      S.quizTimer = setInterval(function(){
        S.quizTimerLeft--;
        if (timerNum) timerNum.textContent = S.quizTimerLeft + 's';
        if (timerBar) {
          var pct = S.quizTimerLeft / time * 100;
          timerBar.style.width = pct + '%';
          timerBar.style.background = pct > 50 ? 'var(--green)' : pct > 25 ? 'var(--gold)' : 'var(--red)';
        }
        if (S.quizTimerLeft <= 0) {
          clearInterval(S.quizTimer);
          S.quizTimer = null;
          if (!S.qzStarted) return; // si on a quitté entre-temps, on arrête
          S.qzAns = true;
          S.qzLast = -1;
          S.qzResults.push({ correct: false, userAnswer: -1 });
          quizToast('⏱ Temps écoulé !');
          // Planifier la redirection, mais seulement si on est toujours dans le quiz
          if (S.quizTimeout) clearTimeout(S.quizTimeout);
          S.quizTimeout = setTimeout(function(){
            if (S.qzStarted) pgQuiz(); // vérification supplémentaire
          }, 500);
        }
      }, 1000);
    }, 50);
  }
}