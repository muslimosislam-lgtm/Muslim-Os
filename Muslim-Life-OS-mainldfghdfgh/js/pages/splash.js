(function() {
  var storedTheme = localStorage.getItem('mlo_theme') || 'night'; // priorité au thème sauvegardé
  var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = storedTheme === 'auto' ? (systemDark ? 'night' : 'day') : storedTheme;

  document.documentElement.setAttribute('data-theme', theme);
  document.body.classList.remove('sky-active', 'sky-day-mode');
  if (theme === 'night') document.body.classList.add('sky-active');

  // Stocker dans S.theme pour que le reste de l'application l'utilise
  window.S = window.S || {};
  window.S.theme = theme;

  // Cacher l'UI
  var elementsToHide = ['topbar', 'dock', 'pcSb', 'mobSb', 'wrap'];
  elementsToHide.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.style.setProperty('display', 'none', 'important');
  });

  // Création du splash
  var splash = document.createElement('div');
  splash.id = '_splashScreen';
  splash.style.cssText =
    'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;' +
    'background:' + (theme === 'night' ? '#0a0e1a' : '#f5f7fc') + ';transition:opacity 0.5s;font-family:var(--font, sans-serif);';

  var logo = document.createElement('div');
  logo.style.cssText = 'font-size:3rem;margin-bottom:12px;color:' + (theme === 'night' ? '#90b8f0' : '#1a2a4a') + ';';
  logo.textContent = '🕌';

  var title = document.createElement('div');
  title.style.cssText = 'font-size:1.5rem;font-weight:800;color:' + (theme === 'night' ? '#fff' : '#1a2a4a') + ';';
  title.textContent = 'MuslimOs';

  var barWrap = document.createElement('div');
  barWrap.style.cssText = 'width:200px;height:4px;margin-top:20px;border-radius:2px;overflow:hidden;background:' + (theme === 'night' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)') + ';';
  var bar = document.createElement('div');
  bar.id = '_splashBar';
  bar.style.cssText = 'height:100%;width:0%;background:' + (theme === 'night' ? '#90b8f0' : '#4a7cc4') + ';border-radius:2px;transition:width 0.1s linear;';
  barWrap.appendChild(bar);

  splash.appendChild(logo);
  splash.appendChild(title);
  splash.appendChild(barWrap);
  document.body.appendChild(splash);

  // Animation de la barre
  window._splashActive = true;
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var duration = 2500;
  var start = Date.now();

  function updateBar() {
    var elapsed = Date.now() - start;
    var raw = Math.min(elapsed / duration, 1);
    bar.style.width = (easeInOutCubic(raw) * 100) + '%';
    if (raw < 1) requestAnimationFrame(updateBar);
  }
  requestAnimationFrame(updateBar);

  // Attendre Firebase ou timeout
  var firebaseResolved = false;
  function onFirebaseReady() {
    firebaseResolved = true;
    window.removeEventListener('firebaseReady', onFirebaseReady);
    finishSplashIfReady();
  }
  window.addEventListener('firebaseReady', onFirebaseReady);
  setTimeout(function() {
    if (!firebaseResolved) {
      firebaseResolved = true;
      finishSplashIfReady();
    }
  }, 5000);

  var splashFinished = false;
  function finishSplashIfReady() {
    if (splashFinished || !firebaseResolved) return;
    splashFinished = true;
    var remaining = duration - (Date.now() - start);
    function hideSplash() {
      splash.style.opacity = '0';
      setTimeout(function() {
        splash.remove();
        window._splashActive = false;
        redirectAfterSplash();
      }, 500);
    }
    if (remaining > 0) {
      setTimeout(hideSplash, remaining);
    } else {
      hideSplash();
    }
  }

  // Redirection après le splash (sans réappliquer le thème)
  function redirectAfterSplash() {
    elementsToHide.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.style.removeProperty('display');
    });
    // Ne pas rappeler applyTheme, car S.theme est déjà bon
    var user = window.fbCurrentUser || (window.fbIsLoggedIn && window.fbIsLoggedIn());
    if (user) {
      if (window.nav) window.nav('dash');
    } else {
      if (typeof showAuthPage === 'function') {
        showAuthPage('login');
      }
    }
  }
})();