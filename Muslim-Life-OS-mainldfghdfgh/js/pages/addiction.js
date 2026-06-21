/* MuslimOs — pages/addiction (IA premium, adapté au thème jour/nuit) */
var MISTRAL_API_KEY = 'oHm6MHmjiUs5U8jOak6mSuDoiBna04lV';
var MISTRAL_MODEL = 'mistral-tiny';

function pgAddiction() {
  if (typeof hasAccess === 'function' && !hasAccess('IA')) { showPaywallPage('starter', 'IA', 'dash'); return; }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  if (typeof S === 'undefined') window.S = {};
  if (!S.iaState) {
    S.iaState = {
      history: [],
      favorites: {},
      currentId: '',
      messages: [],
      lastUserText: '',
      sending: false,
      sidebarOpen: window.innerWidth > 768
    };
  }
  var state = S.iaState;

  function loadHistory() {
    try {
      var saved = localStorage.getItem('muslimos_ia_hist');
      state.history = saved ? JSON.parse(saved) : [];
      saved = localStorage.getItem('muslimos_ia_favs');
      state.favorites = saved ? JSON.parse(saved) : {};
      state.currentId = localStorage.getItem('muslimos_ia_curr') || '';
      var chat = findChat(state.currentId);
      if (!chat) {
        state.currentId = Date.now().toString();
        chat = { id: state.currentId, title: 'Nouveau chat', messages: [] };
        state.history.unshift(chat);
        saveAll();
      }
      state.messages = chat.messages || [];
    } catch(e) {
      state.history = []; state.favorites = {}; state.currentId = Date.now().toString();
      state.messages = [];
      saveAll();
    }
  }

  function findChat(id) {
    for (var i = 0; i < state.history.length; i++) {
      if (state.history[i].id === id) return state.history[i];
    }
    return null;
  }

  function saveAll() {
    var chat = findChat(state.currentId);
    if (chat) {
      chat.messages = state.messages;
      chat.title = state.messages.length ? state.messages[0].content.slice(0,35) + (state.messages[0].content.length>35?'...':'') : 'Nouveau chat';
    }
    localStorage.setItem('muslimos_ia_hist', JSON.stringify(state.history));
    localStorage.setItem('muslimos_ia_curr', state.currentId);
    localStorage.setItem('muslimos_ia_favs', JSON.stringify(state.favorites));
  }

  loadHistory();

  // ═══════════════ STYLES (utilisent les variables du thème) ═══════════════
  var style = document.createElement('style');
  style.textContent = `
    .ia-root { display:flex; height:100%; background:var(--bg0); color:var(--fg0); font-family:var(--font); overflow:hidden; position:relative; }
    .ia-root * { box-sizing:border-box; margin:0; padding:0; }

    .ia-overlay { display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:15; opacity:0; transition:opacity 0.25s; }
    .ia-overlay.show { display:block; opacity:1; }

    .ia-side { width:280px; min-width:280px; background:var(--bg1); border-right:1px solid var(--border); display:flex; flex-direction:column; flex-shrink:0; transition: margin-left 0.25s ease; z-index:20; margin-left:0; }
    .ia-side.hidden { margin-left:-280px; }
    .ia-side-head { display:flex; align-items:center; gap:10px; padding:14px 12px; border-bottom:1px solid var(--border); }
    .ia-side-logo { width:30px; height:30px; border-radius:8px; overflow:hidden; flex-shrink:0; }
    .ia-side-logo img { width:100%; height:100%; object-fit:cover; }
    .ia-side-title { font-size:14px; font-weight:700; color:var(--fg0); }
    .ia-btn-new { background:var(--green); color:#000; border:none; padding:7px 14px; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer; margin:10px; }
    .ia-btn-new:hover { background:var(--green-dark, #1e6b40); }
    .ia-side-sections { flex:1; overflow-y:auto; }
    .ia-side-section { padding:12px 10px 4px; }
    .ia-side-section-title { font-size:10px; font-weight:700; color:var(--fg3); text-transform:uppercase; letter-spacing:.5px; padding:0 6px; margin-bottom:6px; }
    .ia-side-item { display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; cursor:pointer; font-size:13px; color:var(--fg2); transition:background .12s; position:relative; }
    .ia-side-item:hover { background:var(--bg3); }
    .ia-side-item.active { background:var(--gold-bg); color:var(--gold); }
    .ia-side-item-title { flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .ia-side-item-actions { display:flex; gap:4px; opacity:0; transition:opacity .15s; }
    .ia-side-item:hover .ia-side-item-actions { opacity:1; }
    .ia-btn-icon { background:none; border:none; color:var(--fg3); font-size:16px; cursor:pointer; padding:4px; border-radius:6px; transition:all .15s; }
    .ia-btn-icon:hover { background:var(--bg3); color:var(--fg0); }

    .ia-main { flex:1; display:flex; flex-direction:column; min-width:0; background:var(--bg0); }
    .ia-hdr { display:flex; align-items:center; gap:12px; padding:10px 18px; background:var(--bg1); border-bottom:1px solid var(--border); flex-shrink:0; }
    .ia-hdr-menu { background:none; border:none; color:var(--fg2); font-size:20px; cursor:pointer; padding:4px; border-radius:6px; display:flex; align-items:center; }
    .ia-hdr-menu:hover { background:var(--bg3); }
    .ia-hdr-title { flex:1; font-size:14px; font-weight:600; }
    .ia-hdr-fav { background:none; border:none; color:var(--fg3); font-size:16px; cursor:pointer; padding:4px; }
    .ia-hdr-fav.active, .ia-hdr-fav:hover { color:var(--gold); }
    .ia-back-btn { background:none; border:1px solid var(--border); color:var(--fg2); padding:5px 12px; border-radius:6px; font-size:11px; cursor:pointer; }
    .ia-back-btn:hover { border-color:var(--border2); color:var(--fg0); }

    .ia-chat { flex:1; overflow-y:auto; padding:16px 20px; display:flex; flex-direction:column; gap:14px; }
    .ia-chat::-webkit-scrollbar { width:4px; } .ia-chat::-webkit-scrollbar-thumb { background:var(--border); border-radius:4px; }
    .ia-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; text-align:center; }
    .ia-empty-logo { width:64px; height:64px; border-radius:50%; overflow:hidden; opacity:.7; }
    .ia-empty-logo img { width:100%; height:100%; object-fit:cover; }
    .ia-empty-title { font-size:18px; font-weight:700; color:var(--fg0); }
    .ia-empty-sub { font-size:13px; color:var(--fg3); max-width:380px; line-height:1.5; }
    .ia-sugs { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:8px; }
    .ia-sug { padding:7px 15px; border-radius:20px; border:1px solid var(--border); background:var(--bg1); color:var(--fg2); font-size:12px; cursor:pointer; transition:all .12s; }
    .ia-sug:hover { border-color:var(--gold); color:var(--gold); background:var(--gold-bg); }

    .ia-msg { display:flex; gap:10px; animation:iaFade .18s ease; }
    @keyframes iaFade { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    .ia-msg.ai { justify-content:flex-start; } .ia-msg.user { justify-content:flex-end; }
    .ia-msg-av { width:30px; height:30px; border-radius:50%; overflow:hidden; flex-shrink:0; margin-top:2px; border:2px solid var(--gold-border, rgba(200,168,75,0.2)); }
    .ia-msg-av img { width:100%; height:100%; object-fit:cover; }
    .ia-bub { max-width:70%; padding:12px 16px; font-size:14px; line-height:1.65; word-wrap:break-word; white-space:pre-wrap; border-radius:14px; }
    .ia-bub.ai { background:var(--bg1); color:var(--fg0); border:1px solid var(--border); }
    .ia-bub.user { background:var(--green); color:#000; }
    .ia-bub-actions { display:flex; gap:8px; margin-top:6px; justify-content:flex-end; }
    .ia-bub-actions button { background:none; border:none; color:var(--fg3); font-size:13px; cursor:pointer; padding:2px 4px; border-radius:4px; }
    .ia-bub-actions button:hover { color:var(--gold); background:var(--gold-bg); }
    .ia-load { display:flex; align-items:center; gap:8px; padding:12px 16px; background:var(--bg1); border:1px solid var(--border); border-radius:14px; align-self:flex-start; }
    .ia-load-d { width:6px; height:6px; border-radius:50%; background:var(--fg3); animation:iaDot 1.2s infinite; }
    .ia-load-d:nth-child(2){animation-delay:.2s} .ia-load-d:nth-child(3){animation-delay:.4s}
    @keyframes iaDot { 0%,60%,100%{transform:translateY(0);opacity:.4} 30%{transform:translateY(-5px);opacity:1} }
    .ia-bar { display:flex; gap:8px; padding:12px 16px; background:var(--bg1); border-top:1px solid var(--border); flex-shrink:0; align-items:flex-end; }
    .ia-inp { flex:1; resize:none; border-radius:12px; border:1px solid var(--border); background:var(--bg0); color:var(--fg0); font-family:var(--font); font-size:14px; padding:10px 14px; outline:none; line-height:1.5; max-height:110px; transition:border-color .15s; }
    .ia-inp:focus { border-color:var(--gold); }
    .ia-snd { width:40px; height:40px; border-radius:50%; border:none; background:var(--green); color:#000; font-size:16px; cursor:pointer; flex-shrink:0; display:flex; align-items:center; justify-content:center; }
    .ia-snd:disabled { opacity:.4; cursor:default; }
    .ia-snd:hover { background:var(--green-dark, #1e6b40); }

    @media(max-width:768px){
      .ia-side { position:fixed; left:0; top:0; bottom:0; z-index:30; margin-left:0; transform:translateX(-100%); transition:transform 0.25s ease; }
      .ia-side:not(.hidden) { transform:translateX(0); }
      .ia-side.hidden { transform:translateX(-100%); margin-left:0; }
      .ia-bub { max-width:85%; }
      .ia-chat { padding:12px 10px; }
      .ia-bar { padding:8px 10px; }
    }
  `;
  document.head.appendChild(style);

  // ═══════════════ DOM ═══════════════
  var root = document.createElement('div'); root.className = 'ia-root';
  var overlay = document.createElement('div'); overlay.className = 'ia-overlay';
  overlay.addEventListener('click', function() { closeSidebar(); });
  root.appendChild(overlay);

  var side = document.createElement('div'); side.className = 'ia-side' + (state.sidebarOpen ? '' : ' hidden');
  var sideHead = document.createElement('div'); sideHead.className = 'ia-side-head';
  var logo = document.createElement('div'); logo.className = 'ia-side-logo'; logo.innerHTML = '<img src="icon-192.png" alt="MuslimOs">';
  var sideTitle = document.createElement('span'); sideTitle.className = 'ia-side-title'; sideTitle.textContent = 'MuslimOs IA';
  sideHead.appendChild(logo); sideHead.appendChild(sideTitle);
  side.appendChild(sideHead);

  var sideSections = document.createElement('div'); sideSections.className = 'ia-side-sections';
  var favSection = document.createElement('div'); favSection.className = 'ia-side-section';
  favSection.innerHTML = '<div class="ia-side-section-title">★ Favoris</div><div id="iaFavList"></div>';
  sideSections.appendChild(favSection);
  var recSection = document.createElement('div'); recSection.className = 'ia-side-section';
  recSection.innerHTML = '<div class="ia-side-section-title">Récents</div><div id="iaRecList"></div>';
  sideSections.appendChild(recSection);
  side.appendChild(sideSections);

  var newBtn = document.createElement('button'); newBtn.className = 'ia-btn-new'; newBtn.textContent = '+ Nouveau chat';
  newBtn.addEventListener('click', newChat);
  side.appendChild(newBtn);
  root.appendChild(side);

  var main = document.createElement('div'); main.className = 'ia-main';
  var hdr = document.createElement('div'); hdr.className = 'ia-hdr';
  var menuBtn = document.createElement('button'); menuBtn.className = 'ia-hdr-menu'; menuBtn.innerHTML = '☰';
  menuBtn.addEventListener('click', toggleSidebar);
  var hdrTitle = document.createElement('div'); hdrTitle.className = 'ia-hdr-title'; hdrTitle.textContent = 'MuslimOs IA';
  var hdrFav = document.createElement('button'); hdrFav.className = 'ia-hdr-fav'; hdrFav.innerHTML = '☆';
  hdrFav.title = 'Ajouter aux favoris';
  hdrFav.addEventListener('click', function() { toggleFavorite(state.currentId); });
  var backBtn = document.createElement('button'); backBtn.className = 'ia-back-btn'; backBtn.textContent = 'Retour';
  backBtn.addEventListener('click', function() { if (typeof goBack === 'function') goBack(); });
  hdr.appendChild(menuBtn); hdr.appendChild(hdrTitle); hdr.appendChild(hdrFav); hdr.appendChild(backBtn);
  main.appendChild(hdr);

  var chatDiv = document.createElement('div'); chatDiv.id = 'iaChat'; chatDiv.className = 'ia-chat';
  main.appendChild(chatDiv);

  var bar = document.createElement('div'); bar.className = 'ia-bar';
  var inp = document.createElement('textarea'); inp.className = 'ia-inp'; inp.placeholder = 'Posez votre question...'; inp.rows = 1;
  inp.addEventListener('input', function() { this.style.height = 'auto'; this.style.height = this.scrollHeight + 'px'; });
  
  // 🔥 Gestion de la touche Entrée (Shift+Entrée pour saut de ligne)
  inp.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  var snd = document.createElement('button'); snd.className = 'ia-snd'; snd.innerHTML = '→';
  snd.addEventListener('click', function() { sendMessage(); });
  bar.appendChild(inp); bar.appendChild(snd);
  main.appendChild(bar);
  root.appendChild(main);

  m.innerHTML = ''; m.appendChild(root);

  // ═══════════════ FONCTIONS ═══════════════
  function openSidebar() {
    state.sidebarOpen = true;
    side.classList.remove('hidden');
    if (window.innerWidth <= 768) overlay.classList.add('show');
  }

  function closeSidebar() {
    state.sidebarOpen = false;
    side.classList.add('hidden');
    if (window.innerWidth <= 768) overlay.classList.remove('show');
  }

  function toggleSidebar() {
    if (state.sidebarOpen) closeSidebar();
    else openSidebar();
  }

  function scrollEnd() { chatDiv.scrollTop = chatDiv.scrollHeight; }

  function renderSidebar() {
    var favList = document.getElementById('iaFavList');
    var recList = document.getElementById('iaRecList');
    favList.innerHTML = ''; recList.innerHTML = '';
    for (var i = 0; i < state.history.length; i++) {
      (function(chat) {
        var isFav = state.favorites[chat.id] === true;
        var isCurrent = chat.id === state.currentId;
        var item = document.createElement('div');
        item.className = 'ia-side-item' + (isCurrent ? ' active' : '');
        item.innerHTML = '<span class="ia-side-item-title">' + chat.title + '</span>';
        var actions = document.createElement('div'); actions.className = 'ia-side-item-actions';
        var favBtn = document.createElement('button'); favBtn.className = 'ia-btn-icon'; favBtn.innerHTML = isFav ? '★' : '☆';
        favBtn.title = isFav ? 'Retirer des favoris' : 'Ajouter aux favoris';
        favBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleFavorite(chat.id); });
        var delBtn = document.createElement('button'); delBtn.className = 'ia-btn-icon'; delBtn.innerHTML = '✕';
        delBtn.title = 'Supprimer';
        delBtn.addEventListener('click', function(e) { e.stopPropagation(); deleteChat(chat.id); });
        actions.appendChild(favBtn); actions.appendChild(delBtn);
        item.appendChild(actions);
        item.addEventListener('click', function() { if (chat.id !== state.currentId) switchChat(chat.id); if (window.innerWidth <= 768) closeSidebar(); });
        if (isFav) favList.appendChild(item);
        else recList.appendChild(item);
      })(state.history[i]);
    }
  }

  function updateHeaderFav() {
    var isFav = state.favorites[state.currentId] === true;
    hdrFav.classList.toggle('active', isFav);
    hdrFav.title = isFav ? 'Retirer des favoris' : 'Ajouter aux favoris';
    hdrFav.innerHTML = isFav ? '★' : '☆';
  }

  function toggleFavorite(chatId) {
    if (state.favorites[chatId]) delete state.favorites[chatId];
    else state.favorites[chatId] = true;
    saveAll();
    renderSidebar();
    updateHeaderFav();
  }

  function addMessage(role, content, isErr) {
    var row = document.createElement('div'); row.className = 'ia-msg ' + (role === 'assistant' ? 'ai' : 'user');
    var av = document.createElement('div'); av.className = 'ia-msg-av'; av.innerHTML = '<img src="icon-192.png" alt="IA">';
    var bub = document.createElement('div'); bub.className = 'ia-bub ' + (role === 'assistant' ? 'ai' : 'user');
    if (isErr) {
      bub.innerHTML = '<span style="color:var(--red)">Erreur réseau.</span> ';
      var retry = document.createElement('button');
      retry.style.cssText = 'background:none;border:1px solid var(--red);color:var(--red);padding:4px 8px;border-radius:6px;cursor:pointer;font-size:12px;margin-left:6px;';
      retry.textContent = 'Réessayer';
      retry.addEventListener('click', function() { row.remove(); state.messages.pop(); saveAll(); sendMessage(state.lastUserText); });
      bub.appendChild(retry);
    } else {
      bub.textContent = content;
      if (role === 'assistant') {
        var actionsDiv = document.createElement('div'); actionsDiv.className = 'ia-bub-actions';
        var copyBtn = document.createElement('button'); copyBtn.innerHTML = '📄'; copyBtn.title = 'Copier';
        copyBtn.addEventListener('click', function() { navigator.clipboard.writeText(content); copyBtn.innerHTML = '✓'; setTimeout(function() { copyBtn.innerHTML = '📄'; }, 1500); });
        var regenBtn = document.createElement('button'); regenBtn.innerHTML = '↻'; regenBtn.title = 'Régénérer';
        regenBtn.addEventListener('click', function() { row.remove(); state.messages.pop(); saveAll(); sendMessage(state.lastUserText); });
        actionsDiv.appendChild(copyBtn); actionsDiv.appendChild(regenBtn);
        bub.appendChild(actionsDiv);
      }
    }
    if (role === 'assistant') { row.appendChild(av); row.appendChild(bub); }
    else { row.appendChild(bub); row.appendChild(av); }
    chatDiv.appendChild(row); scrollEnd();
    return row;
  }

  function showLoading() {
    var row = document.createElement('div'); row.className = 'ia-msg ai';
    var av = document.createElement('div'); av.className = 'ia-msg-av'; av.innerHTML = '<img src="icon-192.png" alt="IA">';
    var ld = document.createElement('div'); ld.className = 'ia-load';
    ld.innerHTML = '<span class="ia-load-d"></span><span class="ia-load-d"></span><span class="ia-load-d"></span>';
    row.appendChild(av); row.appendChild(ld);
    chatDiv.appendChild(row); scrollEnd();
    return row;
  }

  function switchChat(chatId) {
    var chat = findChat(chatId);
    if (!chat) { chat = { id: chatId, title: 'Nouveau chat', messages: [] }; state.history.unshift(chat); }
    state.currentId = chatId;
    state.messages = chat.messages || [];
    state.lastUserText = '';
    chatDiv.innerHTML = '';
    if (state.messages.length) {
      for (var i = 0; i < state.messages.length; i++) {
        addMessage(state.messages[i].role, state.messages[i].content, state.messages[i].isErr);
      }
    } else {
      showEmptyState();
    }
    saveAll();
    renderSidebar();
    updateHeaderFav();
    inp.focus();
  }

  function deleteChat(chatId) {
    if (chatId === state.currentId) {
      var other = null;
      for (var i = 0; i < state.history.length; i++) {
        if (state.history[i].id !== chatId) { other = state.history[i]; break; }
      }
      if (other) switchChat(other.id);
      else newChat();
    }
    state.history = state.history.filter(function(h) { return h.id !== chatId; });
    delete state.favorites[chatId];
    saveAll();
    renderSidebar();
    updateHeaderFav();
  }

  function newChat() {
    var id = Date.now().toString();
    var chat = { id: id, title: 'Nouveau chat', messages: [] };
    state.history.unshift(chat);
    state.currentId = id;
    state.messages = [];
    state.lastUserText = '';
    chatDiv.innerHTML = '';
    showEmptyState();
    saveAll();
    renderSidebar();
    updateHeaderFav();
    inp.focus();
  }

  function showEmptyState() {
    var empty = document.createElement('div'); empty.className = 'ia-empty';
    empty.innerHTML = '<div class="ia-empty-logo"><img src="icon-192.png" alt="MuslimOs IA"></div><div class="ia-empty-title">MuslimOs IA</div><div class="ia-empty-sub">Posez une question et obtenez une réponse fondée sur le Coran et les hadiths authentiques.</div>';
    var sugs = document.createElement('div'); sugs.className = 'ia-sugs';
    var suggestions = ['Comment faire la prière ?', 'Qu\'est-ce que le Tawhid ?', 'Hadith sur la patience', 'Conseils Ramadan', 'Se repentir sincèrement'];
    for (var i = 0; i < suggestions.length; i++) {
      (function(s) {
        var el = document.createElement('span'); el.className = 'ia-sug'; el.textContent = s;
        el.addEventListener('click', function() { inp.value = s; sendMessage(); });
        sugs.appendChild(el);
      })(suggestions[i]);
    }
    empty.appendChild(sugs);
    chatDiv.appendChild(empty);
  }

  function sendMessage(text) {
    if (state.sending) return;
    var txt = text || inp.value.trim();
    if (!txt) return;
    state.lastUserText = txt;
    if (!text) {
      var emptyEl = chatDiv.querySelector('.ia-empty');
      if (emptyEl) emptyEl.remove();
      addMessage('user', txt);
      inp.value = ''; inp.style.height = 'auto';
      state.messages.push({ role: 'user', content: txt });
      saveAll();
    }
    state.sending = true;
    snd.disabled = true;
    var loader = showLoading();
    var chatIdSnapshot = state.currentId;

    fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + MISTRAL_API_KEY },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        messages: [
          { role: 'system', content: 'Tu es MuslimOs IA, assistant de MuslimOs. Réponds en français, max 5 phrases, basé sur le Coran et les hadiths authentiques.' },
          { role: 'user', content: txt }
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    })
    .then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function(data) {
      loader.remove();
      if (state.currentId !== chatIdSnapshot) { state.sending = false; snd.disabled = false; return; }
      var reply = (data.choices?.[0]?.message?.content) || '';
      reply = reply.trim();
      if (!reply || reply.length < 2) throw new Error('Réponse vide');
      addMessage('assistant', reply);
      state.messages.push({ role: 'assistant', content: reply });
      saveAll();
      state.sending = false; snd.disabled = false; inp.focus();
    })
    .catch(function(e) {
      loader.remove();
      if (state.currentId !== chatIdSnapshot) { state.sending = false; snd.disabled = false; return; }
      addMessage('assistant', '', true);
      state.messages.push({ role: 'assistant', content: '', isErr: true });
      saveAll();
      state.sending = false; snd.disabled = false;
    });
  }

  // Rendu initial
  if (state.messages.length) {
    for (var i = 0; i < state.messages.length; i++) {
      addMessage(state.messages[i].role, state.messages[i].content, state.messages[i].isErr);
    }
  } else {
    showEmptyState();
  }
  renderSidebar();
  updateHeaderFav();
  if (window.innerWidth <= 768) { side.classList.add('hidden'); state.sidebarOpen = false; }
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) { side.classList.remove('hidden'); overlay.classList.remove('show'); state.sidebarOpen = true; }
    else { side.classList.add('hidden'); overlay.classList.remove('show'); state.sidebarOpen = false; }
  });
  setTimeout(function() { inp.focus(); }, 300);
}