/* MuslimOs — pages/outils (Notes + Plus) – adapté au thème jour/nuit */

// ═══════════════════════════════════════
// PAGE NOTES (moderne)
// ═══════════════════════════════════════
function pgOutils() {
  if (typeof hasAccess === 'function' && !hasAccess('objectifs')) {
    if (typeof showPaywall === 'function') showPaywall('Premium', []);
    return;
  }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  // Stockage
  function loadNotes() { try { return JSON.parse(localStorage.getItem('notes') || '[]'); } catch(e) { return []; } }
  function saveNotes(n) { try { localStorage.setItem('notes', JSON.stringify(n)); } catch(e) {} }
  var notes = loadNotes();

  // Styles (utilise les variables globales du thème)
  var style = document.createElement('style');
  style.textContent = `
    .nt-page{display:flex;flex-direction:column;height:100%;background:var(--bg0);color:var(--fg0);font-family:var(--font)}
    .nt-page *{box-sizing:border-box;margin:0;padding:0}
    .nt-header{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--bg1);border-bottom:1px solid var(--border);flex-shrink:0}
    .nt-header-title{font-size:16px;font-weight:700;color:var(--fg0);flex:1}
    .nt-new-btn{background:var(--gold);color:#000;border:none;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer}
    .nt-new-btn:hover{background:var(--gold2)}
    .nt-back-btn{background:transparent;border:1px solid var(--border);color:var(--fg2);padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer}
    .nt-back-btn:hover{border-color:var(--border2);color:var(--fg0)}
    .nt-container{display:flex;flex:1;overflow:hidden}
    .nt-left{width:280px;border-right:1px solid var(--border);display:flex;flex-direction:column;flex-shrink:0}
    .nt-search-wrap{padding:8px 12px;border-bottom:1px solid var(--border)}
    .nt-search{width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg2);color:var(--fg0);font-size:13px;outline:none}
    .nt-search:focus{border-color:var(--gold)}
    .nt-list{flex:1;overflow-y:auto}
    .nt-list::-webkit-scrollbar{width:3px}
    .nt-list::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
    .nt-item{padding:12px 14px;border-bottom:1px solid var(--border);cursor:pointer;transition:background .1s}
    .nt-item:hover{background:var(--bg2)}
    .nt-item.active{background:var(--gold-bg);border-left:3px solid var(--gold)}
    .nt-item-title{font-weight:600;font-size:14px;color:var(--fg0);margin-bottom:4px;display:flex;align-items:center;gap:4px}
    .nt-item-preview{font-size:12px;color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .nt-item-date{font-size:11px;color:var(--fg3);margin-top:4px}
    .nt-empty{padding:24px;text-align:center;color:var(--fg3)}
    .nt-right{flex:1;padding:24px;overflow-y:auto;display:flex;flex-direction:column}
    .nt-placeholder{color:var(--fg3);text-align:center;margin-top:40px}
    .nt-right-title{font-size:22px;font-weight:700;margin-bottom:8px;color:var(--fg0)}
    .nt-right-date{font-size:12px;color:var(--fg3);margin-bottom:16px}
    .nt-right-body{font-size:15px;line-height:1.8;color:var(--fg0)}
    .nt-right-actions{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}
    .nt-action-btn{background:transparent;border:1px solid var(--border);color:var(--fg2);padding:6px 10px;border-radius:6px;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
    .nt-action-btn:hover{background:var(--bg2);color:var(--fg0)}
    .nt-delete-btn{color:var(--red);border-color:var(--red)}
    .nt-delete-btn:hover{background:var(--red-bg)}
    .nt-locked{text-align:center;padding:40px}
    .nt-locked span{font-size:3rem}
    .nt-edit-title{width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--bg2);color:var(--fg0);font-size:16px;font-weight:700;margin-bottom:12px;outline:none}
    .nt-edit-title:focus{border-color:var(--gold)}
    .nt-edit-body{min-height:250px;padding:12px;border-radius:8px;border:1px solid var(--border);background:var(--bg2);color:var(--fg0);font-size:15px;line-height:1.8;outline:none;overflow-y:auto}
    .nt-edit-body:focus{border-color:var(--gold)}
    .nt-save-btn{background:var(--gold);color:#000;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:600}
    .nt-save-btn:hover{background:var(--gold2)}
    .nt-cancel-btn{background:transparent;border:1px solid var(--border);color:var(--fg2);padding:8px 16px;border-radius:8px;cursor:pointer}
    .nt-cancel-btn:hover{background:var(--bg2);color:var(--fg0)}
    .nt-mobile-header{display:flex;align-items:center;padding:12px;background:var(--bg1);border-bottom:1px solid var(--border)}
    .nt-mobile-title{flex:1;font-weight:600}
    @media(max-width:767px){.nt-left{display:none}.nt-right{display:none}.nt-page.mobile .nt-left{display:flex;flex:1}.nt-page.mobile .nt-right{display:none}}
  `;
  document.head.appendChild(style);

  // ── DOM ──
  var isPC = window.innerWidth > 767;
  var p = document.createElement('div'); p.className = 'nt-page' + (isPC ? '' : ' mobile');
  var header = document.createElement('div'); header.className = 'nt-header';
  header.innerHTML = '<div class="nt-header-title">Notes</div><button class="nt-new-btn" id="ntNewBtn">+ Nouvelle note</button><button class="nt-back-btn" id="ntBackBtn">← Retour</button>';
  p.appendChild(header);
  var container = document.createElement('div'); container.className = 'nt-container';
  var left = document.createElement('div'); left.className = 'nt-left';
  var searchWrap = document.createElement('div'); searchWrap.className = 'nt-search-wrap';
  var searchInput = document.createElement('input'); searchInput.className = 'nt-search'; searchInput.type = 'text'; searchInput.placeholder = 'Rechercher...';
  searchWrap.appendChild(searchInput); left.appendChild(searchWrap);
  var listDiv = document.createElement('div'); listDiv.className = 'nt-list'; left.appendChild(listDiv);
  container.appendChild(left);
  var right = isPC ? document.createElement('div') : null;
  if (right) { right.className = 'nt-right'; right.innerHTML = '<div class="nt-placeholder">← Sélectionnez une note</div>'; container.appendChild(right); }
  p.appendChild(container);
  m.innerHTML = ''; m.appendChild(p);

  var activeIndex = -1;

  function formatDate(ts) {
    var d = new Date(ts), now = new Date(), diff = now - d;
    var mins = Math.floor(diff/60000), hours = Math.floor(diff/3600000), days = Math.floor(diff/86400000);
    if (mins<1) return "À l'instant"; if (mins<60) return 'Il y a '+mins+' min';
    if (hours<24) return 'Il y a '+hours+' h'; if (days<7) return 'Il y a '+days+' j';
    return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
  }

  function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  // Icônes SVG pour les actions
  var SVG = {
    edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    unpin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><path d="M7 11V7c0-2 1.5-3 3-3"/></svg>',
    delete: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    save: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>'
  };

  function renderList(filter) {
    listDiv.innerHTML = '';
    var filtered = notes.map(function(n,i){return {note:n,index:i};});
    filtered.sort(function(a,b){ return (b.note.pinned?1:0)-(a.note.pinned?1:0) || (b.note.ts||0)-(a.note.ts||0); });
    if (filter) { var q = filter.toLowerCase(); filtered = filtered.filter(function(x){ return (x.note.title||'').toLowerCase().indexOf(q)>=0 || (x.note.body||'').replace(/<[^>]+>/g,'').toLowerCase().indexOf(q)>=0; }); }
    if (!filtered.length) { listDiv.innerHTML = '<div class="nt-empty">Aucune note</div>'; return; }
    filtered.forEach(function(item){
      var note = item.note, idx = item.index;
      var el = document.createElement('div'); el.className = 'nt-item' + (idx===activeIndex?' active':'');
      var preview = (note.body||'').replace(/<[^>]+>/g,'').slice(0,80) || 'Vide';
      el.innerHTML = '<div class="nt-item-title">'+escHtml(note.title||'Sans titre')+(note.pinned?' 📌':'')+(note.locked?' 🔒':'')+'</div><div class="nt-item-preview">'+escHtml(preview)+'</div><div class="nt-item-date">'+formatDate(note.ts||Date.now())+'</div>';
      el.addEventListener('click', function(){ selectNote(idx); });
      listDiv.appendChild(el);
    });
    if (isPC && activeIndex<0 && filtered.length>0) selectNote(filtered[0].index);
  }

  function selectNote(idx) { activeIndex = idx; renderList(searchInput.value); if (isPC) renderRight(idx); else openMobileEditor(idx); }

  function renderRight(idx) {
    if (!right) return;
    right.innerHTML = '';
    var note = notes[idx];
    if (!note) return;
    if (note.locked) {
      right.innerHTML = '<div class="nt-locked"><span>🔒</span><p>Note verrouillée</p><button class="nt-action-btn" id="ntUnlockBtn">'+SVG.unlock+' Déverrouiller</button></div>';
      document.getElementById('ntUnlockBtn').addEventListener('click', function(){
        showPinPrompt('PIN', function(pin){
          if (pin === (localStorage.getItem('notesPIN')||'')) { note.locked = false; notes[idx] = note; saveNotes(notes); renderRight(idx); renderList(searchInput.value); }
          else { if (typeof toast==='function') toast('PIN incorrect'); else alert('PIN incorrect'); }
        });
      });
      return;
    }
    var actions = document.createElement('div'); actions.className = 'nt-right-actions';
    actions.innerHTML = '<button class="nt-action-btn" id="ntEditBtn">'+SVG.edit+' Modifier</button>'
      + '<button class="nt-action-btn" id="ntPinBtn">'+(note.pinned?SVG.unpin+' Désépingler':SVG.pin+' Épingler')+'</button>'
      + '<button class="nt-action-btn" id="ntLockBtn">'+(note.locked?SVG.unlock+' Déverrouiller':SVG.lock+' Verrouiller')+'</button>'
      + '<button class="nt-action-btn nt-delete-btn" id="ntDeleteBtn">'+SVG.delete+' Supprimer</button>';
    right.appendChild(actions);
    right.insertAdjacentHTML('beforeend', '<div class="nt-right-title">'+escHtml(note.title||'Sans titre')+'</div><div class="nt-right-date">'+formatDate(note.ts||Date.now())+'</div><div class="nt-right-body">'+(note.body||'<span style="color:var(--fg3)">Vide</span>')+'</div>');
    document.getElementById('ntEditBtn').addEventListener('click', function(){ editNoteRight(idx); });
    document.getElementById('ntPinBtn').addEventListener('click', function(){ note.pinned = !note.pinned; notes[idx] = note; saveNotes(notes); renderRight(idx); renderList(searchInput.value); });
    document.getElementById('ntLockBtn').addEventListener('click', function(){
      var cp = localStorage.getItem('notesPIN')||'';
      if (!cp) showPinPrompt('Créer un PIN', function(pin){ localStorage.setItem('notesPIN', pin); note.locked = true; notes[idx] = note; saveNotes(notes); renderRight(idx); renderList(searchInput.value); });
      else showPinPrompt('PIN', function(pin){ if (pin===cp) { note.locked = !note.locked; notes[idx] = note; saveNotes(notes); renderRight(idx); renderList(searchInput.value); } else { if (typeof toast==='function') toast('PIN incorrect'); else alert('PIN incorrect'); } });
    });
    document.getElementById('ntDeleteBtn').addEventListener('click', function(){
      if (typeof customConfirm==='function') customConfirm('Supprimer cette note ?', function(){ notes.splice(idx,1); saveNotes(notes); activeIndex = -1; renderList(searchInput.value); right.innerHTML = '<div class="nt-placeholder">← Sélectionnez une note</div>'; });
      else if (confirm('Supprimer cette note ?')) { notes.splice(idx,1); saveNotes(notes); activeIndex = -1; renderList(searchInput.value); right.innerHTML = '<div class="nt-placeholder">← Sélectionnez une note</div>'; }
    });
  }

  function editNoteRight(idx) {
    if (!right) return;
    right.innerHTML = '';
    var note = notes[idx]||{title:'',body:'',ts:Date.now()};
    var ti = document.createElement('input'); ti.className = 'nt-edit-title'; ti.value = note.title||''; ti.placeholder = 'Titre...';
    var be = document.createElement('div'); be.className = 'nt-edit-body'; be.contentEditable = 'true'; be.innerHTML = note.body||'';
    var sb = document.createElement('button'); sb.className = 'nt-save-btn'; sb.innerHTML = SVG.save+' Sauvegarder';
    var cb = document.createElement('button'); cb.className = 'nt-cancel-btn'; cb.textContent = 'Annuler';
    sb.addEventListener('click', function(){ note.title = ti.value||'Sans titre'; note.body = be.innerHTML; note.ts = Date.now(); notes[idx] = note; saveNotes(notes); renderRight(idx); renderList(searchInput.value); if (typeof toast==='function') toast('Note sauvegardée'); });
    cb.addEventListener('click', function(){ renderRight(idx); });
    right.appendChild(ti); right.appendChild(be);
    var br = document.createElement('div'); br.style.cssText = 'display:flex;gap:8px;margin-top:12px;'; br.appendChild(sb); br.appendChild(cb); right.appendChild(br);
    ti.focus();
  }

  function openMobileEditor(idx) {
    var note = notes[idx]||{title:'',body:'',ts:Date.now()};
    var ep = document.createElement('div'); ep.className = 'page'; ep.style.cssText = 'display:flex;flex-direction:column;height:100%;';
    ep.innerHTML = '<div class="nt-mobile-header"><button class="nt-back-btn" id="ntMobileBack">← Retour</button><span class="nt-mobile-title">Modifier la note</span><button class="nt-save-btn" id="ntMobileSave">'+SVG.save+'</button></div>';
    var ti = document.createElement('input'); ti.className = 'nt-edit-title'; ti.value = note.title||''; ti.placeholder = 'Titre...'; ep.appendChild(ti);
    var be = document.createElement('div'); be.className = 'nt-edit-body'; be.contentEditable = 'true'; be.innerHTML = note.body||''; ep.appendChild(be);
    m.innerHTML = ''; m.appendChild(ep);
    document.getElementById('ntMobileBack').addEventListener('click', function(){ pgOutils(); });
    document.getElementById('ntMobileSave').addEventListener('click', function(){ note.title = ti.value||'Sans titre'; note.body = be.innerHTML; note.ts = Date.now(); notes[idx] = note; saveNotes(notes); pgOutils(); if (typeof toast==='function') toast('Note sauvegardée'); });
    ti.focus();
  }

  function showPinPrompt(msg, cb) {
    var modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:999;';
    modal.innerHTML = '<div style="background:var(--bg2);padding:24px;border-radius:16px;text-align:center;width:280px;border:1px solid var(--border);"><div style="margin-bottom:12px;font-weight:700;color:var(--fg0);">'+msg+'</div><input type="password" id="pinInput" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg2);color:var(--fg0);margin-bottom:12px;outline:none;" autocomplete="off"><div style="display:flex;gap:8px;"><button id="pinOk" style="flex:1;padding:8px;border-radius:8px;background:var(--gold);color:#000;border:none;font-weight:700;cursor:pointer;">OK</button><button id="pinCancel" style="flex:1;padding:8px;border-radius:8px;background:transparent;border:1px solid var(--border);color:var(--fg2);cursor:pointer;">Annuler</button></div></div>';
    document.body.appendChild(modal);
    document.getElementById('pinOk').addEventListener('click', function(){ var v = document.getElementById('pinInput').value; modal.remove(); cb(v); });
    document.getElementById('pinCancel').addEventListener('click', function(){ modal.remove(); });
    document.getElementById('pinInput').focus();
  }

  function createNewNote() {
    var nn = {title:'',body:'',ts:Date.now(),pinned:false,locked:false};
    notes.push(nn); saveNotes(notes);
    var idx = notes.length-1;
    if (isPC) { activeIndex = idx; renderList(searchInput.value); if (right) editNoteRight(idx); }
    else openMobileEditor(idx);
  }

  document.getElementById('ntNewBtn').addEventListener('click', createNewNote);
  document.getElementById('ntBackBtn').addEventListener('click', function(){ if (typeof goBack==='function') goBack(); else if (typeof nav==='function') nav('dash'); });
  searchInput.addEventListener('input', function(){ renderList(this.value); });
  renderList('');
  if (isPC && notes.length>0) { activeIndex = 0; renderRight(0); renderList(''); }
}

// ═══════════════════════════════════════
// PAGE PLUS (conservée)
// ═══════════════════════════════════════
function pgPlus() {
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;
  var p = document.createElement('div'); p.className = 'page';
  var hdr = document.createElement('div'); hdr.className = 'sec-label'; hdr.innerHTML = '<div class="sec-title">Plus</div>'; p.appendChild(hdr);
  var items = [
    { id:'adhkar', ic:IC.praying, l:'Adhkar', s:'Matin & soir' },
    { id:'tasbih', ic:IC.moon, l:'Tasbih', s:'Compteur numérique' },
    { id:'duas', ic:IC.hand, l:'Douas', s:'8 catégories' },
    { id:'jeune', ic:IC.moon, l:'Jeûne', s:'Planification & suivi mensuel' },
    { id:'addiction', ic:IC.hand, l:'IA', s:'Assistant islamique IA' },
    { id:'objectifs', ic:IC.note, l:'Notes', s:'Sécurisées · PIN' },
    { id:'journal', ic:IC.pen, l:'Journal Shukr', s:'Éditeur style Word' },
    { id:'dons', ic:IC.star, l:'Dons & Soutien', s:'Soutenir Muslim Os' },
    { id:'contact', ic:IC.msg, l:'Contact & support', s:'Questions, bugs, suggestions' },
    { id:'settings', ic:IC.gear, l:'Paramètres', s:'Ville, thème, compte, données' }
  ];
  items.forEach(function(item) {
    var row = document.createElement('div'); row.className = 'row';
    row.innerHTML = '<div class="row-ico">'+item.ic+'</div><div class="row-body"><div class="row-title">'+item.l+'</div><div class="row-sub">'+item.s+'</div></div><div class="row-right row-chevron"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>';
    row.addEventListener('click', (function(id) { return function() { if (typeof navSub === 'function') navSub(id); else if (typeof nav === 'function') nav(id); }; })(item.id));
    p.appendChild(row);
  });
  var sp = document.createElement('div'); sp.style.cssText = 'height:80px'; p.appendChild(sp);
  m.innerHTML = ''; m.appendChild(p);
}

// ═══════════════════════════════════════
// ALIAS POUR COMPATIBILITÉ AVEC init.js
// ═══════════════════════════════════════
function pgObjectifs() { pgOutils(); }