function showAuthPage(mode) {
  mode = mode || 'login';

  const old = document.getElementById('_authPage');
  if (old) old.remove();

  // Injection unique des styles (ne pas toucher, c'est ta version verte)
  if (!document.getElementById('_authStyles')) {
    const style = document.createElement('style');
    style.id = '_authStyles';
    style.textContent = `
      .auth-page {
        position: fixed; inset: 0; z-index: 2000;
        display: flex; align-items: center; justify-content: center;
        background: #04050A;
        animation: authFadeIn 0.4s ease;
      }
      @keyframes authFadeIn { from { opacity: 0; } to { opacity: 1; } }
      .auth-panel {
        width: 440px; max-width: 90%;
        background: rgba(8,10,18,0.9); backdrop-filter: blur(20px);
        border-radius: 24px;
        padding: 40px 32px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(44,155,94,0.15);
        display: flex; flex-direction: column; align-items: center;
        animation: authSlideUp 0.6s ease;
        max-height: 90vh; overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
      @keyframes authSlideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .auth-logo { width: 64px; height: 64px; margin-bottom: 20px; }
      .auth-logo img { width: 100%; height: 100%; object-fit: contain; }
      .auth-title {
        font-size: 1.6rem; font-weight: 800; color: #EEE9DC;
        margin-bottom: 4px; text-align: center;
      }
      .auth-subtitle {
        font-size: 0.9rem; color: #7A7260; margin-bottom: 28px;
        text-align: center;
      }
      .auth-tabs {
        display: flex; gap: 4px; background: #10121F; border-radius: 12px;
        padding: 4px; margin-bottom: 24px; width: 100%;
      }
      .auth-tab {
        flex: 1; padding: 10px; border: none; background: transparent;
        color: #7A7260; font-family: 'Inter', sans-serif; font-size: 0.9rem;
        font-weight: 600; border-radius: 10px; cursor: pointer; transition: 0.2s;
      }
      .auth-tab.active {
        background: #07080F; color: #EEE9DC; box-shadow: 0 1px 4px rgba(0,0,0,0.4);
      }
      .auth-tab:hover:not(.active) { color: #BDB59A; }

      .auth-google {
        width: 100%; padding: 12px; border-radius: 12px;
        border: 1px solid #dadce0; background: #fff; color: #333;
        font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 600;
        cursor: pointer; display: flex; align-items: center; justify-content: center;
        gap: 10px; transition: 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        height: 48px;
      }
      .auth-google:hover { background: #f8f9fa; box-shadow: 0 2px 6px rgba(0,0,0,0.12); }
      .auth-google:active { background: #e8eaed; }

      .auth-divider {
        text-align: center; font-size: 0.8rem; color: #7A7260;
        margin: 24px 0 20px; position: relative; width: 100%;
      }
      .auth-divider::before, .auth-divider::after {
        content: ''; position: absolute; top: 50%; width: calc(50% - 30px); height: 1px;
        background: rgba(255,255,255,0.06);
      }
      .auth-divider::before { left: 0; }
      .auth-divider::after { right: 0; }

      .auth-form { display: flex; flex-direction: column; gap: 16px; width: 100%; }
      .auth-input-wrap { position: relative; }
      .auth-input-icon {
        position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
        color: #7A7260; display: flex; align-items: center; pointer-events: none;
      }
      .auth-input {
        width: 100%; height: 48px; padding: 0 16px 0 44px;
        border-radius: 12px; border: 1.5px solid rgba(44,155,94,0.15);
        background: #0B0D18; color: #EEE9DC;
        font-family: 'Inter', sans-serif; font-size: 1rem;
        outline: none; transition: border-color 0.2s, box-shadow 0.2s;
      }
      .auth-input:focus {
        border-color: #4CDB8C; box-shadow: 0 0 0 3px rgba(44,155,94,0.08);
      }
      .auth-input.error { border-color: #E08080; }
      .auth-input::placeholder { color: #7A7260; }

      .auth-eye {
        position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
        background: none; border: none; color: #7A7260; cursor: pointer;
      }

      .auth-submit {
        width: 100%; height: 52px; padding: 0; border-radius: 12px; border: none;
        background: linear-gradient(135deg, #2C9B5E, #1E6B40);
        color: #000; font-family: 'Inter', sans-serif; font-size: 1rem;
        font-weight: 800; cursor: pointer; transition: 0.2s; margin-top: 8px;
        display: flex; align-items: center; justify-content: center;
      }
      .auth-submit:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(44,155,94,0.35); }
      .auth-submit:active { transform: scale(0.98); }

      .auth-err {
        display: none; background: rgba(204,68,68,0.08);
        border: 1px solid rgba(204,68,68,0.25); color: #E08080;
        padding: 10px 14px; border-radius: 8px; font-size: 0.8rem;
        line-height: 1.5; margin-bottom: 2px; text-align: center;
      }

      .auth-switch {
        text-align: center; font-size: 0.85rem; color: #7A7260; margin-top: 12px;
      }
      .auth-switch button {
        background: none; border: none; color: #4CDB8C; cursor: pointer;
        font-weight: 700; font-size: 0.85rem; font-family: 'Inter', sans-serif;
        text-decoration: underline; text-underline-offset: 4px;
      }
      .auth-switch button:hover { color: #8EECB0; }

      .auth-skip {
        display: block; margin: 24px auto 0; text-align: center;
        background: none; border: none; color: #7A7260;
        font-family: 'Inter', sans-serif; font-size: 0.8rem;
        cursor: pointer; transition: color 0.2s;
        text-decoration: underline; text-underline-offset: 4px;
      }
      .auth-skip:hover { color: #4CDB8C; }

      .auth-secure {
        display: flex; align-items: center; justify-content: center;
        gap: 6px; font-size: 0.75rem; color: #7A7260; margin-top: 12px;
      }
      .auth-secure svg { width: 14px; height: 14px; }

      @media (max-width: 500px) {
        .auth-panel {
          max-width: 100%; border-radius: 0; height: 100dvh;
          justify-content: center; padding: 24px;
        }
        .auth-input { font-size: 16px; }
      }
    `;
    document.head.appendChild(style);
  }

  // Cache l'interface
  ['topbar','dock','pcSb','mobSb','wrap'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.setProperty('display','none','important');
  });

  const page = document.createElement('div');
  page.id = '_authPage';
  page.className = 'auth-page';

  const panel = document.createElement('div');
  panel.className = 'auth-panel';

  // Logo
  const logo = document.createElement('div');
  logo.className = 'auth-logo';
  logo.innerHTML = '<img src="icon-192.png" alt="MuslimOs">';
  panel.appendChild(logo);

  const title = document.createElement('div');
  title.className = 'auth-title';
  title.textContent = 'MuslimOs';
  panel.appendChild(title);

  const subtitle = document.createElement('div');
  subtitle.className = 'auth-subtitle';
  subtitle.textContent = 'Ton compagnon islamique tout-en-un';
  panel.appendChild(subtitle);

  // Onglets
  const tabs = document.createElement('div');
  tabs.className = 'auth-tabs';
  const tabLogin = document.createElement('button');
  tabLogin.className = 'auth-tab';
  tabLogin.textContent = 'Connexion';
  const tabRegister = document.createElement('button');
  tabRegister.className = 'auth-tab';
  tabRegister.textContent = 'Inscription';

  const setActiveTab = (activeMode) => {
    mode = activeMode;
    tabLogin.className = 'auth-tab' + (mode === 'login' ? ' active' : '');
    tabRegister.className = 'auth-tab' + (mode === 'register' ? ' active' : '');
    buildForm();
  };

  tabLogin.addEventListener('click', () => setActiveTab('login'));
  tabRegister.addEventListener('click', () => setActiveTab('register'));
  tabs.appendChild(tabLogin);
  tabs.appendChild(tabRegister);
  panel.appendChild(tabs);

  // Google
  const googleBtn = document.createElement('button');
  googleBtn.className = 'auth-google';
  googleBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
    Continuer avec Google
  `;
  googleBtn.addEventListener('click', () => {
    googleBtn.disabled = true;
    googleBtn.style.opacity = '0.7';
    googleBtn.textContent = 'Connexion...';
    if (window.triggerGoogle) {
      window.triggerGoogle().catch(() => {
        googleBtn.disabled = false;
        googleBtn.style.opacity = '1';
        googleBtn.innerHTML = 'Réessayer Google';
      });
    }
  });
  panel.appendChild(googleBtn);

  const divider = document.createElement('div');
  divider.className = 'auth-divider';
  divider.textContent = 'ou avec ton email';
  panel.appendChild(divider);

  const formWrapper = document.createElement('div');
  formWrapper.style.width = '100%';
  formWrapper.style.maxWidth = '100%';

  const form = document.createElement('div');
  form.className = 'auth-form';
  const err = document.createElement('div');
  err.className = 'auth-err';
  form.appendChild(err);

  function makeInput(type, id, placeholder, iconSVG) {
    const wrap = document.createElement('div');
    wrap.className = 'auth-input-wrap';
    if (iconSVG) {
      const ico = document.createElement('span');
      ico.className = 'auth-input-icon';
      ico.innerHTML = iconSVG;
      wrap.appendChild(ico);
    }
    const input = document.createElement('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    input.className = 'auth-input';
    input.autocomplete = type === 'email' ? 'email' : type === 'password' ? 'current-password' : 'off';
    wrap.appendChild(input);

    input.addEventListener('blur', () => {
      if (id === 'au_email') {
        const val = input.value.trim();
        if (val && !val.includes('@')) input.classList.add('error');
        else input.classList.remove('error');
      } else if (id === 'au_pwd') {
        if (input.value.length > 0 && input.value.length < 6) input.classList.add('error');
        else input.classList.remove('error');
      } else if (id === 'au_pwd2') {
        const pwd = document.getElementById('au_pwd')?.value;
        if (input.value && pwd && input.value !== pwd) input.classList.add('error');
        else input.classList.remove('error');
      }
    });

    if (type === 'password') {
      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'auth-eye';
      eye.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
      let visible = false;
      eye.addEventListener('click', () => { visible = !visible; input.type = visible ? 'text' : 'password'; });
      wrap.appendChild(eye);
    }
    return wrap;
  }

  const submitBtn = document.createElement('button');
  submitBtn.className = 'auth-submit';

  function buildForm() {
    form.innerHTML = '';
    form.appendChild(err);
    err.style.display = 'none';
    err.textContent = '';

    form.appendChild(makeInput('email', 'au_email', 'Adresse email',
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'));

    if (mode === 'register') {
      form.appendChild(makeInput('text', 'au_name', 'Ton prénom ou pseudo',
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'));
    }

    form.appendChild(makeInput('password', 'au_pwd', 'Mot de passe',
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'));

    if (mode === 'register') {
      form.appendChild(makeInput('password', 'au_pwd2', 'Confirmer le mot de passe',
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'));
    }

    submitBtn.textContent = mode === 'login' ? 'Se connecter' : 'Créer mon compte';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    form.appendChild(submitBtn);

    const secure = document.createElement('div');
    secure.className = 'auth-secure';
    secure.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Connexion sécurisée';
    form.appendChild(secure);

    const switchWrap = document.createElement('div');
    switchWrap.className = 'auth-switch';
    if (mode === 'login') {
      switchWrap.innerHTML = 'Pas de compte ? <button id="switchToRegister">Inscription</button>';
    } else {
      switchWrap.innerHTML = 'Déjà un compte ? <button id="switchToLogin">Connexion</button>';
    }
    form.appendChild(switchWrap);

    setTimeout(() => {
      const switchBtn = document.getElementById('switchToRegister') || document.getElementById('switchToLogin');
      if (switchBtn) {
        switchBtn.addEventListener('click', () => {
          if (mode === 'login') setActiveTab('register');
          else setActiveTab('login');
        });
      }
    }, 0);

    setTimeout(() => document.getElementById('au_email')?.focus(), 100);
  }

  function showError(msg) {
    err.textContent = msg;
    err.style.display = 'block';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    submitBtn.textContent = mode === 'login' ? 'Se connecter' : 'Créer mon compte';
  }

  submitBtn.addEventListener('click', () => {
    const email = document.getElementById('au_email')?.value?.trim();
    const pwd = document.getElementById('au_pwd')?.value;
    const name = document.getElementById('au_name')?.value?.trim();
    const pwd2 = document.getElementById('au_pwd2')?.value;

    if (!email || !email.includes('@')) return showError('Email invalide');
    if (!pwd || pwd.length < 6) return showError('Mot de passe : 6 caractères minimum');
    if (mode === 'register' && pwd2 && pwd !== pwd2) return showError('Les mots de passe ne correspondent pas');

    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.6';
    submitBtn.textContent = mode === 'login' ? 'Connexion...' : 'Création...';
    err.style.display = 'none';

    const handleErr = (e) => {
      let msg = 'Erreur de connexion';
      const code = e?.code;
      if (code === 'auth/wrong-password') msg = 'Mot de passe incorrect';
      else if (code === 'auth/user-not-found') msg = 'Aucun compte avec cet email';
      else if (code === 'auth/invalid-credential' || code === 'auth/invalid-email') msg = 'Email ou mot de passe incorrect';
      else if (code === 'auth/too-many-requests') msg = 'Trop de tentatives';
      else if (code === 'auth/email-already-in-use') msg = 'Email déjà utilisé';
      else if (code === 'auth/weak-password') msg = 'Mot de passe trop faible';
      showError(msg);
    };

    if (mode === 'login') {
      if (window.fbLoginEmail) window.fbLoginEmail(email, pwd).catch(handleErr);
    } else {
      const displayName = name || email.split('@')[0];
      if (window.fbRegisterEmail) window.fbRegisterEmail(email, pwd, displayName).catch(handleErr);
    }
  });

  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !submitBtn.disabled) submitBtn.click();
  });

  buildForm();
  formWrapper.appendChild(form);
  panel.appendChild(formWrapper);

  const skip = document.createElement('button');
  skip.className = 'auth-skip';
  skip.textContent = 'Continuer sans compte';
  skip.addEventListener('click', () => {
    page.remove();
    ['topbar','dock','pcSb','mobSb','wrap'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.removeProperty('display');
    });
    window.S.user = null;
    window.S.page = 'dash';
    if (window.nav) window.nav('dash');
  });
  panel.appendChild(skip);

  page.appendChild(panel);
  document.body.appendChild(page);
}