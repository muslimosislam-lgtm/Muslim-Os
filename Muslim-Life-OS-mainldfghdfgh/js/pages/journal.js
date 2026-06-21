/* MuslimOs — pages/journal (Journal Shukr – Design premium, adapté jour/nuit) */
function pgJournal() {
  if (typeof hasAccess === 'function' && !hasAccess('journal')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', ['Journal islamique privé', 'Écriture libre & guidée', 'Suivi de votre progression spirituelle']);
    return;
  }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var entries = LS('mlo_journal', []);

  // ── STYLES (utilisent les variables du thème) ──
  var style = document.createElement('style');
  style.textContent = `
    .jn-page { display:flex; flex-direction:column; height:100%; background:var(--bg0); color:var(--fg0); font-family:var(--font); }
    .jn-page * { box-sizing:border-box; margin:0; padding:0; }

    .jn-header { display:flex; align-items:center; justify-content:space-between; padding:14px 18px; background:var(--bg1); border-bottom:1px solid var(--border); flex-shrink:0; }
    .jn-header-title { font-size:18px; font-weight:700; color:var(--fg0); }
    .jn-new-btn { background:var(--gold); color:#000; border:none; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; transition:all .15s; }
    .jn-new-btn:hover { background:var(--gold2); }
    .jn-back-btn { background:transparent; border:1px solid var(--border); color:var(--fg2); padding:6px 12px; border-radius:6px; font-size:12px; cursor:pointer; margin-right:8px; }
    .jn-back-btn:hover { border-color:var(--border2); color:var(--fg0); }

    .jn-stats { display:flex; gap:8px; padding:12px 18px; background:var(--bg1); border-bottom:1px solid var(--border); }
    .jn-stat { flex:1; background:var(--bg2); border:1px solid var(--border); border-radius:10px; padding:10px; text-align:center; }
    .jn-stat-value { font-size:1.2rem; font-weight:800; color:var(--gold); }
    .jn-stat-label { font-size:10px; color:var(--fg3); text-transform:uppercase; letter-spacing:.5px; margin-top:2px; }

    .jn-list { flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:10px; }
    .jn-list::-webkit-scrollbar { width:4px; } .jn-list::-webkit-scrollbar-thumb { background:var(--border); border-radius:4px; }

    .jn-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; text-align:center; padding:40px 20px; color:var(--fg3); }
    .jn-empty-icon { font-size:3rem; opacity:.3; }
    .jn-empty-title { font-size:1rem; font-weight:700; color:var(--fg2); }
    .jn-empty-sub { font-size:13px; line-height:1.6; }

    .jn-card { background:var(--bg1); border:1px solid var(--border); border-radius:12px; padding:16px; cursor:pointer; transition:all .15s; position:relative; }
    .jn-card:hover { border-color:var(--gold); transform:translateY(-1px); box-shadow:0 4px 12px rgba(0,0,0,.2); }
    .jn-card-date { font-size:11px; color:var(--gold); font-weight:600; text-transform:uppercase; letter-spacing:.5px; margin-bottom:6px; display:flex; align-items:center; gap:6px; }
    .jn-card-mood { font-size:1.2rem; margin-left:auto; }
    .jn-card-title { font-size:15px; font-weight:700; color:var(--fg0); margin-bottom:6px; }
    .jn-card-preview { font-size:13px; color:var(--fg2); line-height:1.6; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .jn-card-words { font-size:10px; color:var(--fg3); margin-top:8px; }

    /* Éditeur */
    .jn-editor-overlay { position:fixed; top:0; left:0; right:0; bottom:0; z-index:500; background:var(--bg0); display:flex; flex-direction:column; }
    .jn-editor-header { display:flex; align-items:center; gap:8px; padding:8px 14px; background:var(--bg1); border-bottom:1px solid var(--border); flex-shrink:0; }
    .jn-editor-title { flex:1; background:var(--bg0); border:1px solid var(--border); color:var(--fg0); padding:8px 12px; border-radius:8px; font-size:15px; font-weight:700; outline:none; }
    .jn-editor-title:focus { border-color:var(--gold); }
    .jn-editor-btn { padding:6px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer; border:none; transition:all .15s; }
    .jn-editor-btn.save { background:var(--gold); color:#000; }
    .jn-editor-btn.save:hover { background:var(--gold2); }
    .jn-editor-btn.cancel { background:transparent; border:1px solid var(--border); color:var(--fg2); }
    .jn-editor-btn.cancel:hover { border-color:var(--border2); color:var(--fg0); }

    .jn-mood-bar { display:flex; align-items:center; gap:6px; padding:8px 14px; background:var(--bg1); border-bottom:1px solid var(--border); overflow-x:auto; flex-shrink:0; }
    .jn-mood-label { font-size:11px; color:var(--fg3); font-weight:600; flex-shrink:0; }
    .jn-mood-btn { width:34px; height:34px; border-radius:10px; font-size:1.1rem; border:2px solid transparent; background:transparent; cursor:pointer; flex-shrink:0; transition:all .15s; }
    .jn-mood-btn:hover { background:var(--bg2); }
    .jn-mood-btn.active { border-color:var(--gold); background:var(--gold-bg); }

    .jn-toolbar { display:flex; align-items:center; gap:4px; padding:6px 12px; background:var(--bg1); border-bottom:1px solid var(--border); flex-shrink:0; overflow-x:auto; }
    .jn-toolbar::-webkit-scrollbar { display:none; }
    .jn-tool-btn { width:30px; height:30px; border-radius:6px; border:1px solid transparent; background:transparent; color:var(--fg2); font-size:13px; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:all .15s; }
    .jn-tool-btn:hover { background:var(--bg2); color:var(--fg0); }
    .jn-tool-sep { width:1px; height:20px; background:var(--border); margin:0 4px; flex-shrink:0; }

    .jn-content { flex:1; overflow-y:auto; padding:20px; font-size:15px; line-height:1.8; color:var(--fg0); outline:none; background:var(--bg0); }
    .jn-content[data-placeholder]:empty:before { content:attr(data-placeholder); color:var(--fg3); pointer-events:none; }

    .jn-editor-footer { display:flex; align-items:center; justify-content:space-between; padding:8px 14px; background:var(--bg1); border-top:1px solid var(--border); flex-shrink:0; }
    .jn-word-count { font-size:11px; color:var(--fg3); }
    .jn-delete-btn { background:transparent; border:1px solid var(--red); color:var(--red); padding:5px 12px; border-radius:6px; font-size:11px; font-weight:600; cursor:pointer; }
    .jn-delete-btn:hover { background:var(--red-bg); }

    @media(max-width:600px) {
      .jn-content { padding:16px 14px; font-size:14px; }
      .jn-editor-title { font-size:14px; }
    }
  `;
  document.head.appendChild(style);

  // ═══════════════ PAGE PRINCIPALE ═══════════════
  var p = document.createElement('div');
  p.className = 'jn-page';

  // Header
  var header = document.createElement('div');
  header.className = 'jn-header';
  var title = document.createElement('h1');
  title.className = 'jn-header-title';
  title.textContent = 'Journal Shukr';
  var newBtn = document.createElement('button');
  newBtn.className = 'jn-new-btn';
  newBtn.textContent = '+ Nouvelle entrée';
  newBtn.addEventListener('click', function() { openEditor(null); });
  header.appendChild(title);
  header.appendChild(newBtn);
  p.appendChild(header);

  // Stats
  if (entries.length > 0) {
    var stats = document.createElement('div');
    stats.className = 'jn-stats';
    var thisMonth = entries.filter(function(e) {
      var d = new Date(e.date);
      var n = new Date();
      return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
    }).length;
    var totalWords = entries.reduce(function(sum, e) { return sum + (e.wordCount || (e.content || '').split(' ').length || 0); }, 0);
    [{ v: entries.length, l: 'Entrées' }, { v: thisMonth, l: 'Ce mois' }, { v: totalWords, l: 'Mots' }].forEach(function(s) {
      var stat = document.createElement('div');
      stat.className = 'jn-stat';
      stat.innerHTML = '<div class="jn-stat-value">' + s.v + '</div><div class="jn-stat-label">' + s.l + '</div>';
      stats.appendChild(stat);
    });
    p.appendChild(stats);
  }

  // Liste des entrées
  var list = document.createElement('div');
  list.className = 'jn-list';

  if (entries.length === 0) {
    list.className = 'jn-empty';
    list.innerHTML = '<div class="jn-empty-icon">✍️</div><div class="jn-empty-title">Votre journal vous attend</div><div class="jn-empty-sub">Écrivez vos réflexions, vos progrès spirituels,<br>vos objectifs islamiques...</div><button class="jn-new-btn" style="margin-top:8px;">Écrire ma première entrée</button>';
    list.querySelector('.jn-new-btn').addEventListener('click', function() { openEditor(null); });
  } else {
    entries.slice().reverse().forEach(function(entry) {
      var card = document.createElement('div');
      card.className = 'jn-card';
      var dateStr = new Date(entry.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      var preview = (entry.content || '').replace(/<[^>]+>/g, '').substring(0, 150) + ((entry.content || '').replace(/<[^>]+>/g, '').length > 150 ? '...' : '');
      card.innerHTML =
        '<div class="jn-card-date">' + dateStr + (entry.mood ? '<span class="jn-card-mood">' + entry.mood + '</span>' : '') + '</div>' +
        (entry.title ? '<div class="jn-card-title">' + entry.title + '</div>' : '') +
        '<div class="jn-card-preview">' + preview + '</div>' +
        '<div class="jn-card-words">' + (entry.wordCount || (entry.content || '').split(' ').length) + ' mots</div>';
      card.addEventListener('click', function() { openEditor(entry); });
      list.appendChild(card);
    });
  }
  p.appendChild(list);
    // ══ STYLES MOBILES JOURNAL ══
  var journalMobileStyle = document.createElement('style');
  journalMobileStyle.textContent = `
    @media (max-width: 859px) {
      .jn-tool-btn {
        width: 40px !important;
        height: 40px !important;
        min-width: 40px !important;
        min-height: 40px !important;
        font-size: 18px !important;
      }
      .jn-editor-btn {
        padding: 8px 16px !important;
        min-height: 40px !important;
        font-size: 14px !important;
      }
    }
  `;
  document.head.appendChild(journalMobileStyle);

  m.innerHTML = ''; m.appendChild(p);

  // ═══════════════ ÉDITEUR ═══════════════
  function openEditor(entry) {
    var editor = document.createElement('div');
    editor.className = 'jn-editor-overlay';

    // Header
    var edHeader = document.createElement('div');
    edHeader.className = 'jn-editor-header';
    var cancelBtn = document.createElement('button');
    cancelBtn.className = 'jn-editor-btn cancel';
    cancelBtn.textContent = '← Retour';
    cancelBtn.addEventListener('click', function() { editor.remove(); });
    var titleInput = document.createElement('input');
    titleInput.className = 'jn-editor-title';
    titleInput.type = 'text';
    titleInput.placeholder = 'Titre de l\'entrée...';
    titleInput.value = entry ? entry.title || '' : '';
    var saveBtn = document.createElement('button');
    saveBtn.className = 'jn-editor-btn save';
    saveBtn.textContent = '💾 Sauvegarder';
    saveBtn.addEventListener('click', saveEntry);
    edHeader.appendChild(cancelBtn);
    edHeader.appendChild(titleInput);
    edHeader.appendChild(saveBtn);
    editor.appendChild(edHeader);

    // Mood
    var moodBar = document.createElement('div');
    moodBar.className = 'jn-mood-bar';
    var moodLabel = document.createElement('span');
    moodLabel.className = 'jn-mood-label';
    moodLabel.textContent = 'Humeur :';
    moodBar.appendChild(moodLabel);
    var moods = ['😊', '🤲', '😔', '💪', '🌙', '☀️', '✨', '🫀', '😤', '🙏'];
    var selMood = entry ? entry.mood || '' : '';
    moods.forEach(function(m) {
      var btn = document.createElement('button');
      btn.className = 'jn-mood-btn' + (selMood === m ? ' active' : '');
      btn.textContent = m;
      btn.addEventListener('click', function() {
        selMood = selMood === m ? '' : m;
        moodBar.querySelectorAll('.jn-mood-btn').forEach(function(b) { b.classList.toggle('active', b.textContent === selMood); });
      });
      moodBar.appendChild(btn);
    });
    editor.appendChild(moodBar);

    // Toolbar avec icônes SVG
    var toolbar = document.createElement('div');
    toolbar.className = 'jn-toolbar';
    function tBtn(icon, cmd, val) {
      var btn = document.createElement('button');
      btn.className = 'jn-tool-btn';
      btn.innerHTML = icon;
      btn.title = cmd;
      btn.addEventListener('click', function(e) { e.preventDefault(); document.execCommand(cmd, false, val || null); content.focus(); });
      return btn;
    }
    // SVG pour gras, italique, souligné
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>', 'bold'));
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 4l-7 7-7-7"/><line x1="12" y1="11" x2="12" y2="21"/></svg>', 'italic'));
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="4" x2="20" y2="4"/><line x1="4" y1="20" x2="20" y2="20"/></svg>', 'underline'));
    var sep = document.createElement('div'); sep.className = 'jn-tool-sep'; toolbar.appendChild(sep);
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>', 'insertUnorderedList'));
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><line x1="4" y1="6" x2="4.01" y2="6"/><line x1="4" y1="12" x2="4.01" y2="12"/><line x1="4" y1="18" x2="4.01" y2="18"/></svg>', 'insertOrderedList'));
    toolbar.appendChild(sep.cloneNode());
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="10" y1="8" x2="12" y2="6"/><line x1="10" y1="16" x2="12" y2="18"/><line x1="14" y1="8" x2="12" y2="6"/><line x1="14" y1="16" x2="12" y2="18"/></svg>', 'outdent'));
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="14" y1="8" x2="12" y2="6"/><line x1="14" y1="16" x2="12" y2="18"/><line x1="10" y1="8" x2="12" y2="6"/><line x1="10" y1="16" x2="12" y2="18"/></svg>', 'indent'));
    toolbar.appendChild(sep.cloneNode());
    ['#e2e8f0', '#c8940c', '#34d399', '#f87171', '#f0a060', '#3b82f6'].forEach(function(c) {
      var cb = document.createElement('button');
      cb.style.cssText = 'width:22px;height:22px;border-radius:50%;background:' + c + ';border:1px solid rgba(255,255,255,.2);cursor:pointer;flex-shrink:0;';
      cb.addEventListener('click', function(e) { e.preventDefault(); document.execCommand('foreColor', false, c); content.focus(); });
      toolbar.appendChild(cb);
    });
    toolbar.appendChild(sep.cloneNode());
    toolbar.appendChild(tBtn('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>', 'removeFormat'));
    editor.appendChild(toolbar);

    // Zone de contenu
    var content = document.createElement('div');
    content.className = 'jn-content';
    content.contentEditable = 'true';
    content.setAttribute('data-placeholder', 'Écrivez vos pensées, réflexions islamiques, gratitudes...');
    if (entry) {
      content.innerHTML = entry.html || (entry.content || '').replace(/\n/g, '<br>');
    }
    editor.appendChild(content);

    // Footer
    var footer = document.createElement('div');
    footer.className = 'jn-editor-footer';
    var wordCount = document.createElement('span');
    wordCount.className = 'jn-word-count';
    wordCount.textContent = '0 mots';
    function updateWC() {
      var t = (content.innerText || content.textContent || '').trim();
      var w = t ? t.split(/\s+/).filter(function(x) { return x.length > 0; }).length : 0;
      wordCount.textContent = w + ' mot' + (w > 1 ? 's' : '');
    }
    content.addEventListener('input', updateWC);
    updateWC();
    footer.appendChild(wordCount);
    if (entry) {
      var delBtn = document.createElement('button');
      delBtn.className = 'jn-delete-btn';
      delBtn.textContent = '🗑 Supprimer';
      delBtn.addEventListener('click', function() {
        if (typeof customConfirm === 'function') {
          customConfirm('Supprimer cette entrée ?', function() {
            entries = entries.filter(function(e) { return e.id !== entry.id; });
            SS('mlo_journal', entries);
            editor.remove();
            pgJournal();
            if (typeof toast === 'function') toast('Entrée supprimée');
          });
        } else if (confirm('Supprimer cette entrée ?')) {
          entries = entries.filter(function(e) { return e.id !== entry.id; });
          SS('mlo_journal', entries);
          editor.remove();
          pgJournal();
        }
      });
      footer.appendChild(delBtn);
    }
    editor.appendChild(footer);

    document.body.appendChild(editor);
    setTimeout(function() {
      if (content.textContent === content.getAttribute('data-placeholder')) {
        titleInput.focus();
      } else {
        content.focus();
      }
    }, 200);

    function saveEntry() {
      var raw = (content.innerText || content.textContent || '').trim();
      var html = content.innerHTML;
      if (!raw || raw === content.getAttribute('data-placeholder')) {
        if (typeof toast === 'function') toast('Écrivez quelque chose !');
        return;
      }
      var newEntry = {
        id: entry ? entry.id : Date.now(),
        date: entry ? entry.date : new Date().toISOString(),
        title: titleInput.value.trim() || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }),
        content: raw,
        html: html,
        mood: selMood,
        wordCount: raw.split(/\s+/).filter(function(w) { return w.length > 0; }).length
      };
      entries = entries.filter(function(e) { return e.id !== newEntry.id; });
      entries.push(newEntry);
      entries.sort(function(a, b) { return new Date(a.date) - new Date(b.date); });
      SS('mlo_journal', entries);
      if (window._fbSaveProfile) window._fbSaveProfile();
      editor.remove();
      pgJournal();
      if (typeof toast === 'function') toast('Journal sauvegardé ✅');
    }

    // Raccourcis clavier
    editor.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveEntry();
      }
    });
  }
}