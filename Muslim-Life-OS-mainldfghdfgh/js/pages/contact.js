/* MuslimOs — pages/contact (Contact pro + Dons) */

// ═══════════════ PAGE CONTACT (refonte pro) ═══════════════
function pgContact() {
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '640px';
  p.style.margin = '0 auto';

  // ── Styles ──
  var style = document.createElement('style');
  style.textContent = `
    .cu-page { padding: 0 16px 40px; }
    .cu-hero { text-align: center; padding: 32px 0 20px; }
    .cu-hero h1 { font-size: 1.5rem; font-weight: 800; color: var(--fg0); margin: 0 0 6px; }
    .cu-hero p { font-size: 14px; color: var(--fg2); margin: 0; }

    .cu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 24px; }
    .cu-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 14px; padding: 18px 14px; cursor: pointer; transition: all .15s; display: flex; flex-direction: column; align-items: flex-start; }
    .cu-card:hover { border-color: var(--gold2); background: var(--bg1); transform: translateY(-1px); }
    .cu-card-icon { width: 36px; height: 36px; border-radius: 10px; background: var(--gold-bg); display: flex; align-items: center; justify-content: center; color: var(--gold); margin-bottom: 12px; }
    .cu-card-icon svg { width: 18px; height: 18px; }
    .cu-card-title { font-size: 14px; font-weight: 700; color: var(--fg0); margin-bottom: 4px; }
    .cu-card-sub { font-size: 12px; color: var(--fg3); }

    .cu-form { display: flex; flex-direction: column; gap: 14px; }
    .cu-field { }
    .cu-label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; color: var(--fg3); margin-bottom: 6px; }
    .cu-input, .cu-select, .cu-textarea {
      width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg0); color: var(--fg0); font-size: 14px; font-family: var(--font); outline: none; transition: border-color .15s;
    }
    .cu-input:focus, .cu-select:focus, .cu-textarea:focus { border-color: var(--gold); }
    .cu-textarea { resize: vertical; min-height: 120px; line-height: 1.6; }
    .cu-submit { width: 100%; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, #c8940c, #dba514); color: #000; font-size: 15px; font-weight: 700; cursor: pointer; transition: all .15s; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .cu-submit:hover { background: linear-gradient(135deg, #dba514, #e6b422); }
    .cu-submit:disabled { opacity: .6; cursor: default; }
    .cu-info { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 20px; }
    .cu-info-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; gap: 10px; align-items: center; }
    .cu-info-card-icon { width: 32px; height: 32px; border-radius: 8px; background: var(--gold-bg); display: flex; align-items: center; justify-content: center; color: var(--gold); flex-shrink: 0; }
    .cu-info-card-icon svg { width: 16px; height: 16px; }
    .cu-info-card-title { font-size: 12px; font-weight: 700; color: var(--fg0); margin-bottom: 2px; }
    .cu-info-card-sub { font-size: 11px; color: var(--fg3); }

    @keyframes cuFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    .cu-anim { animation: cuFadeUp .4s ease both; }
    .cu-anim:nth-child(1) { animation-delay: .1s; } .cu-anim:nth-child(2) { animation-delay: .2s; } .cu-anim:nth-child(3) { animation-delay: .3s; }
  `;
  document.head.appendChild(style);

  // ── Contenu ──
  var page = document.createElement('div');
  page.className = 'cu-page';

  // Hero
  var hero = document.createElement('div');
  hero.className = 'cu-hero cu-anim';
  hero.innerHTML = '<h1>Contactez-nous</h1><p>Nous sommes à votre écoute pour toute question, suggestion ou problème.</p>';
  page.appendChild(hero);

  // Cartes de contact
  var grid = document.createElement('div');
  grid.className = 'cu-grid cu-anim';
  var cards = [
    { id: 'support', title: 'Support', desc: 'Aide & questions', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
    { id: 'bug', title: 'Signaler un bug', desc: 'Rapport rapide', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>' },
    { id: 'suggestion', title: 'Suggestion', desc: 'Vos idées', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' },
    { id: 'partner', title: 'Partenariat', desc: 'Collaboration', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' }
  ];
  cards.forEach(function(card) {
    var div = document.createElement('div');
    div.className = 'cu-card';
    div.innerHTML = '<div class="cu-card-icon">' + card.icon + '</div><div class="cu-card-title">' + card.title + '</div><div class="cu-card-sub">' + card.desc + '</div>';
    div.addEventListener('click', function() {
      var subj = document.getElementById('cuSubject');
      if (subj) {
        subj.value = card.title;
        document.getElementById('cuMessage').focus();
      }
    });
    grid.appendChild(div);
  });
  page.appendChild(grid);

  // Formulaire
  var form = document.createElement('form');
  form.className = 'cu-form cu-anim';
  form.setAttribute('action', 'https://formspree.io/f/mojyvonz');
  form.setAttribute('method', 'POST');
  form.addEventListener('submit', function(e) { e.preventDefault(); sendMessage(); });

  // Nom
  var nameField = document.createElement('div');
  nameField.className = 'cu-field';
  nameField.innerHTML = '<label class="cu-label" for="cuName">Nom complet</label><input id="cuName" class="cu-input" type="text" placeholder="Votre nom" required>';
  form.appendChild(nameField);

  // Email
  var emailField = document.createElement('div');
  emailField.className = 'cu-field';
  emailField.innerHTML = '<label class="cu-label" for="cuEmail">Email</label><input id="cuEmail" class="cu-input" type="email" placeholder="vous@exemple.com" required>';
  form.appendChild(emailField);

  // Sujet
  var subjectField = document.createElement('div');
  subjectField.className = 'cu-field';
  subjectField.innerHTML = '<label class="cu-label" for="cuSubject">Sujet</label><select id="cuSubject" class="cu-select"><option>Support</option><option>Signaler un bug</option><option>Suggestion</option><option>Abonnement</option><option>Partenariat</option><option>Autre</option></select>';
  form.appendChild(subjectField);

  // Message
  var msgField = document.createElement('div');
  msgField.className = 'cu-field';
  msgField.innerHTML = '<label class="cu-label" for="cuMessage">Message</label><textarea id="cuMessage" class="cu-textarea" placeholder="Décrivez votre demande..." required></textarea>';
  form.appendChild(msgField);

  // Bouton
  var submitBtn = document.createElement('button');
  submitBtn.className = 'cu-submit';
  submitBtn.type = 'submit';
  submitBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Envoyer le message';
  form.appendChild(submitBtn);

  page.appendChild(form);

  // Infos
  var info = document.createElement('div');
  info.className = 'cu-info cu-anim';
  info.innerHTML =
    '<div class="cu-info-card">' +
      '<div class="cu-info-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>' +
      '<div><div class="cu-info-card-title">Réponse rapide</div><div class="cu-info-card-sub">Sous 24-48h</div></div>' +
    '</div>' +
    '<div class="cu-info-card">' +
      '<div class="cu-info-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div>' +
      '<div><div class="cu-info-card-title">Pour la Oummah</div><div class="cu-info-card-sub">Chaque avis compte</div></div>' +
    '</div>';
  page.appendChild(info);

  p.appendChild(page);
  m.innerHTML = ''; m.appendChild(p);

  // ── Fonction d'envoi ──
  function sendMessage() {
    var name = document.getElementById('cuName').value.trim();
    var email = document.getElementById('cuEmail').value.trim();
    var subject = document.getElementById('cuSubject').value;
    var message = document.getElementById('cuMessage').value.trim();
    if (!name || !email || !message) {
      if (typeof toast === 'function') toast('Veuillez remplir tous les champs.');
      return;
    }
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Envoi en cours...';
    fetch('https://formspree.io/f/mojyvonz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, email: email, subject: subject, message: message })
    }).then(function(r) {
      if (r.ok) {
        if (typeof toast === 'function') toast('Message envoyé avec succès !');
        document.getElementById('cuName').value = '';
        document.getElementById('cuEmail').value = '';
        document.getElementById('cuMessage').value = '';
      } else {
        if (typeof toast === 'function') toast("Erreur lors de l'envoi. Réessayez.");
      }
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Envoyer le message';
    }).catch(function() {
      if (typeof toast === 'function') toast('Problème de connexion. Réessayez.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Envoyer le message';
    });
  }
}

// ═══════════════ PAGE DONS (conservée) ═══════════════
function pgDons() {
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;
  var p = document.createElement('div'); p.className = 'page';
  p.appendChild(makeSubHdr('Soutenir Muslim Os', goBack));

  var hero = document.createElement('div');
  hero.style.cssText = 'padding:22px 20px;border-bottom:1px solid var(--border)';
  hero.innerHTML = '<div style="text-align:center;margin-bottom:14px"><div style="font-size:2.5rem">🤍</div><div style="font-size:1.2rem;font-weight:800;margin-top:8px">Soutenir Muslim Os</div></div>'
    + '<div style="font-size:14px;color:var(--fg1);line-height:1.8;background:var(--bg2);border-radius:12px;padding:14px 16px;border:1px solid var(--border)">'
    + '<div style="font-weight:800;color:var(--gold);margin-bottom:6px">Soyons honnêtes 🤝</div>'
    + 'Muslim Os est créé et maintenu par <strong>une seule personne</strong>. Les dons vont directement au créateur pour couvrir ses besoins et les frais du projet.<br><br>'
    + '<br><br>'
    + '<em style="color:var(--fg2)">Que tu donnes ou non, JazakAllah Khayr 🤍</em>'
    + '</div>';
  p.appendChild(hero);

  // Bouton Ko-fi direct
  var sec = document.createElement('div'); sec.style.cssText = 'padding:20px 18px;border-bottom:1px solid var(--border)';
  var koBtn = document.createElement('button');
  koBtn.style.cssText = 'width:100%;padding:18px;border-radius:14px;background:#FF5E5B;border:none;color:#fff;font-size:16px;font-weight:800;cursor:pointer;font-family:var(--font);display:flex;align-items:center;justify-content:center;gap:10px;transition:.1s';
  koBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682-.028-1.682-.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z"/></svg>'
    + '☕ Faire un don sur Ko-fi';
  koBtn.addEventListener('mouseover', function() { this.style.opacity = '.9'; });
  koBtn.addEventListener('mouseout', function() { this.style.opacity = '1'; });
  koBtn.addEventListener('click', function() { window.open('https://ko-fi.com/muslimos', '_blank'); });
  sec.appendChild(koBtn);
  var note = document.createElement('div');
  note.style.cssText = 'margin-top:10px;font-size:12px;color:var(--fg2);text-align:center';
  note.innerHTML = '🔒 Paiement sécurisé · Carte, Apple Pay, Google Pay, PayPal';
  sec.appendChild(note);
  p.appendChild(sec);

  var fpad = document.createElement('div'); fpad.style.cssText = 'height:130px'; p.appendChild(fpad);
  m.innerHTML = ''; m.appendChild(p);
}