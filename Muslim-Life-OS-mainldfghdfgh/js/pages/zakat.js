/* MuslimOs — pages/zakat (Calculateur Zakat – adapté jour/nuit) */
function pgZakat() {
  if (typeof hasAccess === 'function' && !hasAccess('zakat')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', []);
    return;
  }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  // ═══════════════ STYLES (utilisent les variables du thème) ═══════════════
  var style = document.createElement('style');
  style.textContent = `
    .zk-page { background:var(--bg0); color:var(--fg0); font-family:var(--font); min-height:100%; padding-bottom:40px; }
    .zk-page * { box-sizing:border-box; margin:0; padding:0; }

    @keyframes zkFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    .zk-anim { animation:zkFadeUp .4s ease both; }

    .zk-hero { text-align:center; padding:28px 20px 20px; background:var(--bg1); border-bottom:1px solid var(--border); }
    .zk-hero-title { font-size:1.3rem; font-weight:800; color:var(--fg0); margin-bottom:4px; }
    .zk-hero-sub { font-size:13px; color:var(--fg3); }
    .zk-hero-nisab { display:flex; justify-content:center; gap:12px; margin-top:14px; flex-wrap:wrap; }
    .zk-nisab-item { background:var(--bg2); border:1px solid var(--border); border-radius:10px; padding:8px 16px; font-size:12px; }
    .zk-nisab-item span:first-child { color:var(--fg3); }
    .zk-nisab-item span:last-child { font-weight:700; color:var(--gold); margin-left:6px; }
    .zk-nisab-note { font-size:10px; color:var(--fg3); margin-top:6px; }

    .zk-form { padding:14px 18px; display:flex; flex-direction:column; gap:10px; max-width:500px; margin:0 auto; }
    .zk-field { display:flex; flex-direction:column; }
    .zk-label { display:flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:var(--fg2); margin-bottom:5px; }
    .zk-label-icon { width:18px; height:18px; opacity:.7; color:var(--fg3); }
    .zk-input { width:100%; padding:10px 14px; border-radius:10px; border:1px solid var(--border); background:var(--bg2); color:var(--fg0); font-size:14px; outline:none; transition:border-color .15s; }
    .zk-input:focus { border-color:var(--gold); }

    .zk-result { margin:0 18px 12px; padding:18px; background:var(--bg2); border:1px solid var(--border); border-radius:14px; text-align:center; min-height:70px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
    .zk-result.placeholder { color:var(--fg3); font-size:13px; }
    .zk-result.under { color:var(--gold); }
    .zk-result.under .zk-result-value { font-size:1.2rem; font-weight:700; }
    .zk-result.due .zk-result-value { font-size:2.4rem; font-weight:900; color:var(--green); }
    .zk-result.due .zk-result-label { font-size:14px; font-weight:700; color:var(--fg0); margin-top:4px; }
    .zk-result.due .zk-result-detail { font-size:11px; color:var(--fg3); margin-top:2px; }

    .zk-actions { display:flex; gap:8px; margin:0 18px 12px; max-width:500px; margin-left:auto; margin-right:auto; }
    .zk-btn { flex:1; padding:10px; border-radius:10px; font-size:13px; font-weight:700; cursor:pointer; border:none; transition:all .15s; text-align:center; }
    .zk-btn-save { background:var(--green); color:#fff; }
    .zk-btn-save:hover { background:var(--green-dark, #1e6b40); }
    .zk-btn-history { background:var(--bg3); color:var(--fg0); }
    .zk-btn-history:hover { background:var(--bg4); }

    .zk-history { margin:0 18px 12px; padding:14px; background:var(--bg2); border:1px solid var(--border); border-radius:14px; max-height:280px; overflow-y:auto; display:none; max-width:500px; margin-left:auto; margin-right:auto; }
    .zk-history-title { font-size:13px; font-weight:700; color:var(--fg0); margin-bottom:8px; }
    .zk-history-item { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--border); font-size:12px; color:var(--fg2); }
    .zk-history-item:last-child { border-bottom:none; }
    .zk-history-zakat { font-weight:700; color:var(--gold); }

    .zk-rules { margin:0 18px 16px; padding:14px; background:var(--bg2); border:1px solid var(--border); border-radius:14px; font-size:12px; color:var(--fg2); line-height:1.8; max-width:500px; margin-left:auto; margin-right:auto; }
    .zk-rules strong { color:var(--green); }

    .zk-toast { position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:var(--bg2); border:1px solid var(--border); border-radius:20px; padding:10px 24px; font-size:13px; font-weight:600; color:var(--fg0); box-shadow:0 8px 24px rgba(0,0,0,.3); z-index:200; animation:zkSlideUp .3s ease; pointer-events:none; }
    @keyframes zkSlideUp { from { opacity:0; transform:translateX(-50%) translateY(10px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
  `;
  document.head.appendChild(style);

  // ─── PAGE ───
  var p = document.createElement('div');
  p.className = 'zk-page';

  // Toast helper
  function showToast(msg) {
    var old = document.querySelector('.zk-toast');
    if (old) old.remove();
    var t = document.createElement('div');
    t.className = 'zk-toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function() {
      t.style.opacity = '0';
      t.style.transition = 'opacity .3s';
      setTimeout(function() { t.remove(); }, 300);
    }, 2000);
  }

  // ── Données ──
  var GOLD_PRICE = 80, SILVER_PRICE = 0.8;
  var NISAB_GOLD = 85 * GOLD_PRICE, NISAB_SILVER = 595 * SILVER_PRICE;

  // ── Hero ──
  var hero = document.createElement('div');
  hero.className = 'zk-hero zk-anim';
  hero.innerHTML =
    '<h1 class="zk-hero-title">Calculateur de Zakat</h1>' +
    '<p class="zk-hero-sub">Calculez votre zakat selon les règles islamiques</p>' +
    '<div class="zk-hero-nisab">' +
      '<div class="zk-nisab-item"><span>Nisab Or</span><span>' + NISAB_GOLD.toFixed(0) + ' €</span></div>' +
      '<div class="zk-nisab-item"><span>Nisab Argent</span><span>' + NISAB_SILVER.toFixed(0) + ' €</span></div>' +
    '</div>' +
    '<div class="zk-nisab-note">Référence : argent (plus prudent)</div>';
  p.appendChild(hero);

  // ── Formulaire ──
  var form = document.createElement('div');
  form.className = 'zk-form zk-anim';

  var inputs = {};
  var cats = [
    { id:'cash', label:'Liquidités & Banque', unit:'€', placeholder:'Espèces, comptes courants', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>' },
    { id:'gold', label:'Or (bijoux, lingots)', unit:'g', placeholder:'Poids total en grammes', conv:GOLD_PRICE, icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 12h8"/></svg>' },
    { id:'silver', label:'Argent (bijoux, lingots)', unit:'g', placeholder:'Poids total en grammes', conv:SILVER_PRICE, icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 12h8"/></svg>' },
    { id:'stocks', label:'Actions & Investissements', unit:'€', placeholder:'Valeur marchande actuelle', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' },
    { id:'inventory', label:'Stock commercial', unit:'€', placeholder:'Marchandises destinées à la vente', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' },
    { id:'receivables', label:'Créances certaines', unit:'€', placeholder:'Dettes à recevoir (sûres)', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' }
  ];

  cats.forEach(function(c) {
    var row = document.createElement('div');
    row.className = 'zk-field';
    var lbl = document.createElement('label');
    lbl.className = 'zk-label';
    lbl.innerHTML = '<span class="zk-label-icon">' + c.icon + '</span>' + c.label + ' <span style="font-size:10px;color:var(--fg3);">(' + c.unit + ')</span>';
    var inp = document.createElement('input');
    inp.type = 'number'; inp.min = '0'; inp.step = c.unit === 'g' ? '0.1' : '0.01';
    inp.placeholder = c.placeholder;
    inp.className = 'zk-input';
    inp.addEventListener('input', updateCalc);
    inputs[c.id] = { inp:inp, conv:c.conv || 1 };
    row.appendChild(lbl); row.appendChild(inp);
    form.appendChild(row);
  });

  // Dettes
  var debtRow = document.createElement('div');
  debtRow.className = 'zk-field';
  var debtLbl = document.createElement('label');
  debtLbl.className = 'zk-label';
  debtLbl.innerHTML = '<span class="zk-label-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg></span>Dettes à payer (déduction) <span style="font-size:10px;color:var(--fg3);">(€)</span>';
  var debtInp = document.createElement('input');
  debtInp.type = 'number'; debtInp.min = '0'; debtInp.step = '0.01';
  debtInp.placeholder = 'Total de vos dettes exigibles';
  debtInp.className = 'zk-input';
  debtInp.addEventListener('input', updateCalc);
  inputs['debts'] = { inp:debtInp, conv:1 };
  debtRow.appendChild(debtLbl); debtRow.appendChild(debtInp);
  form.appendChild(debtRow);

  p.appendChild(form);

  // ── Résultat ──
  var resultBox = document.createElement('div');
  resultBox.className = 'zk-result placeholder zk-anim';
  resultBox.textContent = 'Renseignez vos biens pour calculer';
  p.appendChild(resultBox);

  // ── Boutons ──
  var btnRow = document.createElement('div');
  btnRow.className = 'zk-actions zk-anim';
  var saveBtn = document.createElement('button');
  saveBtn.className = 'zk-btn zk-btn-save';
  saveBtn.textContent = 'Sauvegarder ce calcul';
  saveBtn.addEventListener('click', function() { saveCalculation(); });
  var histBtn = document.createElement('button');
  histBtn.className = 'zk-btn zk-btn-history';
  histBtn.textContent = 'Historique';
  histBtn.addEventListener('click', toggleHistory);
  btnRow.appendChild(saveBtn); btnRow.appendChild(histBtn);
  p.appendChild(btnRow);

  // ── Historique ──
  var historyContainer = document.createElement('div');
  historyContainer.className = 'zk-history';
  historyContainer.id = 'zkHistory';
  p.appendChild(historyContainer);

  function renderHistory() {
    var raw = localStorage.getItem('zakat_history');
    if (!raw) {
      historyContainer.innerHTML = '<div style="font-size:12px;color:var(--fg3);text-align:center;">Aucun historique</div>';
      return;
    }
    var data = JSON.parse(raw);
    if (!data.length) {
      historyContainer.innerHTML = '<div style="font-size:12px;color:var(--fg3);text-align:center;">Aucun historique</div>';
      return;
    }
    var html = '<div class="zk-history-title">Derniers calculs</div>';
    data.slice().reverse().forEach(function(item) {
      html += '<div class="zk-history-item"><span>' + item.date + ' — Net : ' + item.net + '€</span><span class="zk-history-zakat">' + item.zakat + '€</span></div>';
    });
    historyContainer.innerHTML = html;
  }

  function toggleHistory() {
    if (historyContainer.style.display === 'block') {
      historyContainer.style.display = 'none';
      histBtn.textContent = 'Historique';
    } else {
      renderHistory();
      historyContainer.style.display = 'block';
      histBtn.textContent = 'Cacher';
    }
  }

  // ── Règles ──
  var rules = document.createElement('div');
  rules.className = 'zk-rules zk-anim';
  rules.innerHTML =
    '<strong>Règles de la Zakat</strong><br>' +
    '• Nisab : 85g d\'or ou 595g d\'argent (réf. argent par défaut).<br>' +
    '• Hawl : un an lunaire de possession.<br>' +
    '• Taux standard : 2,5% sur la plupart des actifs.<br>' +
    '• Dettes déductibles : dettes personnelles exigibles retirées du total.';
  p.appendChild(rules);

  // ═══════════════ FONCTIONS ═══════════════
  function getNetWealth() {
    var total = 0;
    cats.forEach(function(c) {
      var val = parseFloat(inputs[c.id].inp.value) || 0;
      total += val * inputs[c.id].conv;
    });
    var debts = parseFloat(inputs['debts'].inp.value) || 0;
    return Math.max(0, total - debts);
  }

  function updateCalc() {
    var net = getNetWealth();
    if (net === 0) {
      resultBox.className = 'zk-result placeholder';
      resultBox.textContent = 'Renseignez vos biens pour calculer';
      return;
    }
    var nisab = NISAB_SILVER;
    if (net < nisab) {
      resultBox.className = 'zk-result under';
      resultBox.innerHTML = '<div class="zk-result-value">Pas de Zakat obligatoire</div><div style="font-size:12px;color:var(--fg3);">Richesse nette : ' + net.toFixed(0) + '€ < Nisab (' + nisab.toFixed(0) + '€)</div>';
      return;
    }
    var zakat = net * 0.025;
    resultBox.className = 'zk-result due';
    resultBox.innerHTML =
      '<div class="zk-result-value">' + zakat.toFixed(2) + ' €</div>' +
      '<div class="zk-result-label">Zakat à verser</div>' +
      '<div class="zk-result-detail">Richesse nette : ' + net.toFixed(0) + '€ &bull; Taux : 2,5%</div>';
  }

  function saveCalculation() {
    var net = getNetWealth();
    if (net === 0) { showToast('Veuillez entrer des montants'); return; }
    var assets = 0;
    cats.forEach(function(c) { assets += (parseFloat(inputs[c.id].inp.value) || 0) * inputs[c.id].conv; });
    var debts = parseFloat(inputs['debts'].inp.value) || 0;
    var zakat = net * 0.025;
    var entry = {
      date: new Date().toLocaleDateString('fr-FR'),
      assets: assets.toFixed(0),
      debts: debts.toFixed(0),
      net: net.toFixed(0),
      zakat: zakat.toFixed(2)
    };
    var hist = JSON.parse(localStorage.getItem('zakat_history') || '[]');
    hist.push(entry);
    if (hist.length > 20) hist.shift();
    localStorage.setItem('zakat_history', JSON.stringify(hist));
    showToast('Calcul sauvegardé');
    if (historyContainer.style.display === 'block') renderHistory();
  }

  m.innerHTML = '';
  m.appendChild(p);
}