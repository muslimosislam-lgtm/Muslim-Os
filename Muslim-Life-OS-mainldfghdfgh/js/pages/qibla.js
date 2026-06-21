/* MuslimOs — pages/qibla (Véritable boussole animée) */
function pgQibla() {
  if (!hasAccess('qibla')) { showPaywall('Premium', []); return; }
  const m = getMain();
  const p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';

  // Hero
  const hero = document.createElement('div');
  hero.style.cssText = 'padding:24px 20px;text-align:center;border-bottom:1px solid var(--border);background:var(--bg0);';
  hero.innerHTML = `<div style="font-family:var(--font-ar);font-size:2rem;color:var(--gold2);margin-bottom:6px">ٱلْقِبْلَة</div>
    <h1 style="font-size:1.3rem;font-weight:900;color:var(--fg0);margin:0 0 4px">Qibla</h1>
    <p style="font-size:13px;color:var(--fg2);margin:0">Direction de la Kaaba en temps réel</p>`;
  p.appendChild(hero);

  const content = document.createElement('div');
  content.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:24px 20px;gap:20px;';

  // Conteneur de la boussole
  const compassContainer = document.createElement('div');
  compassContainer.style.cssText = 'position:relative;width:min(300px, 80vw);height:min(300px, 80vw);';

  // Disque tournant (fond de la boussole)
  const disc = document.createElement('div');
  disc.id = 'qibla-disc';
  disc.style.cssText = 'width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 30% 30%, var(--bg2), var(--bg0));border:4px solid var(--gold);box-shadow:0 0 30px rgba(200,150,12,0.2),inset 0 0 20px rgba(0,0,0,0.3);position:absolute;top:0;left:0;transition:none;';

  // Graduations (traits tous les 10°)
  for (let deg = 0; deg < 360; deg += 10) {
    const tick = document.createElement('div');
    tick.style.cssText = `position:absolute;left:50%;top:50%;width:100%;height:100%;transform:translate(-50%,-50%) rotate(${deg}deg);`;
    const line = document.createElement('div');
    const isMajor = deg % 90 === 0;
    line.style.cssText = `position:absolute;top:4px;left:50%;width:${isMajor ? '3px' : '1px'};height:${isMajor ? '16px' : '10px'};background:${isMajor ? 'var(--gold)' : 'var(--fg4)'};transform:translateX(-50%);border-radius:2px;`;
    tick.appendChild(line);
    disc.appendChild(tick);
  }

  // Points cardinaux (tournent avec le disque)
  const cardinalPoints = ['N','E','S','O'];
  cardinalPoints.forEach((d, i) => {
    const angle = i * 90;
    const mark = document.createElement('div');
    mark.style.cssText = `position:absolute;left:50%;top:50%;width:100%;height:100%;transform:translate(-50%,-50%) rotate(${angle}deg);pointer-events:none;`;
    const lbl = document.createElement('span');
    lbl.style.cssText = `position:absolute;top:14px;left:50%;transform:translateX(-50%);font-size:16px;font-weight:900;color:${d==='N'?'var(--gold)':'var(--fg3)'};text-shadow:0 0 6px rgba(0,0,0,0.5);`;
    lbl.textContent = d;
    mark.appendChild(lbl);
    disc.appendChild(mark);
  });

  // Symbole Kaaba (positionné à l'angle Qibla sur le disque)
  const kaabaMarker = document.createElement('div');
  kaabaMarker.id = 'kaaba-marker';
  kaabaMarker.style.cssText = 'position:absolute;left:50%;top:50%;width:0;height:0;display:flex;justify-content:center;pointer-events:none;';
  const kaabaIcon = document.createElement('span');
  kaabaIcon.textContent = '🕋';
  kaabaIcon.style.cssText = 'font-size:24px;position:absolute;transform:translate(-50%,-50%);filter:drop-shadow(0 0 4px rgba(0,0,0,0.8));';
  kaabaMarker.appendChild(kaabaIcon);
  disc.appendChild(kaabaMarker);

  // Aiguille fixe (au-dessus du disque, pointe vers le haut)
  const fixedNeedle = document.createElement('div');
  fixedNeedle.style.cssText = 'position:absolute;top:50%;left:50%;width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-bottom:80px solid var(--gold);transform:translate(-50%,-100%);z-index:10;filter:drop-shadow(0 0 8px var(--gold));pointer-events:none;';

  // Petit cercle central
  const centerCircle = document.createElement('div');
  centerCircle.style.cssText = 'position:absolute;top:50%;left:50%;width:20px;height:20px;border-radius:50%;background:var(--gold);transform:translate(-50%,-50%);z-index:11;box-shadow:0 0 15px var(--gold);';

  compassContainer.appendChild(disc);
  compassContainer.appendChild(fixedNeedle);
  compassContainer.appendChild(centerCircle);
  content.appendChild(compassContainer);

  // Infos
  const infoBox = document.createElement('div');
  infoBox.id = 'qibla-info';
  infoBox.style.cssText = 'width:100%;padding:16px;background:var(--bg2);border-radius:16px;border:1px solid var(--border);text-align:center;min-height:100px;';
  infoBox.innerHTML = '<div style="font-size:14px;color:var(--fg3)">Recherche du GPS...</div>';
  content.appendChild(infoBox);

  // Bouton recalibrer
  const recalBtn = document.createElement('button');
  recalBtn.style.cssText = 'padding:12px 24px;border-radius:12px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-weight:700;font-size:14px;cursor:pointer;';
  recalBtn.textContent = '🔄 Recalculer';
  recalBtn.onclick = () => startQibla();
  content.appendChild(recalBtn);

  // Note
  const note = document.createElement('div');
  note.style.cssText = 'font-size:12px;color:var(--fg3);text-align:center;max-width:280px;line-height:1.6;padding:12px;background:var(--bg1);border-radius:12px;border:1px solid var(--border);';
  note.textContent = 'Alignez le symbole 🕋 avec l’aiguille dorée pour faire face à la Kaaba.';
  content.appendChild(note);

  p.appendChild(content);
  const pad = document.createElement('div'); pad.style.cssText = 'height:80px'; p.appendChild(pad);
  m.innerHTML = ''; m.appendChild(p);

  // ─── LOGIQUE ───────────────────────────────────────────────
  let qiblaAngle = 0;              // angle géographique de la Mecque
  let deviceHeading = 0;           // cap du téléphone (0 = Nord)
  let orientationActive = false;
  let orientationListener = null;

  // Filtre moyenne glissante pour le cap (8 échantillons)
  const headingBuffer = [];
  const BUFFER_SIZE = 8;

  // Verrouillage anti-tremblement (zone morte de 1°)
  let locked = false;
  const LOCK_THRESHOLD = 2.0;      // degrés en dessous desquels on verrouille
  const UNLOCK_THRESHOLD = 4.0;    // degrés au-dessus pour déverrouiller
  const ALIGN_COLOR = '#2ecc71';   // vert
  const UNALIGN_COLOR = '#e74c3c'; // rouge

  // Accumulateur d'angle pour le disque (non normalisé, pour éviter les sauts)
  let currentDiscAngle = 0;

  function computeQibla(lat, lng) {
    const KAABA_LAT = 21.4225, KAABA_LNG = 39.8262;
    const φ1 = lat * Math.PI / 180;
    const φ2 = KAABA_LAT * Math.PI / 180;
    const Δλ = (KAABA_LNG - lng) * Math.PI / 180;
    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
    const bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    const dist = 6371 * Math.acos(Math.sin(φ1)*Math.sin(φ2) + Math.cos(φ1)*Math.cos(φ2)*Math.cos(Δλ));
    return { angle: bearing, distance: dist };
  }

  function updateDisplay(angle, dist, lat, lng) {
    const dir = angle < 22.5 || angle >= 337.5 ? 'Nord' :
                angle < 67.5 ? 'Nord-Est' :
                angle < 112.5 ? 'Est' :
                angle < 157.5 ? 'Sud-Est' :
                angle < 202.5 ? 'Sud' :
                angle < 247.5 ? 'Sud-Ouest' :
                angle < 292.5 ? 'Ouest' : 'Nord-Ouest';
    infoBox.innerHTML = `<div style="font-size:16px;font-weight:700;color:var(--fg0);">Qibla : ${Math.round(angle)}°</div>
      <div style="font-size:14px;color:var(--gold2);margin:4px 0;">Direction ${dir}</div>
      <div style="font-size:13px;color:var(--fg3);">Distance : ${Math.round(dist)} km</div>
      <div style="font-size:11px;color:var(--fg4);">${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E</div>`;
  }

  // Positionnement du marqueur Kaaba sur le disque (angle fixe par rapport au Nord)
  function updateKaabaPosition(angleDeg) {
    const rad = angleDeg * Math.PI / 180;
    const radius = 115; // distance du centre (cadran 300px, rayon 150, on met un peu moins)
    const x = Math.sin(rad) * radius;
    const y = -Math.cos(rad) * radius;
    kaabaMarker.style.transform = `translate(-50%,-50%) translate(${x}px, ${y}px)`;
    // Contre-rotation pour que l'icône reste droite
    kaabaIcon.style.transform = `translate(-50%,-50%) rotate(${-angleDeg}deg)`;
  }

  // Mise à jour de la couleur du marqueur
  function updateKaabaColor(aligned) {
    kaabaIcon.style.color = aligned ? ALIGN_COLOR : UNALIGN_COLOR;
  }

  // Mise à jour du disque et de l'alignement
  function updateCompass() {
    if (!orientationActive) return;

    // L'angle cible pour le disque : -deviceHeading (pour que le Nord reste en haut)
    const targetDiscAngle = -deviceHeading;

    // Calcul de la différence la plus courte entre l'angle courant et la cible
    let currentMod = ((currentDiscAngle % 360) + 360) % 360;
    let targetMod = ((targetDiscAngle % 360) + 360) % 360;
    let delta = targetMod - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    // Appliquer un lissage (0.12)
    currentDiscAngle += delta * 0.12;
    if (Math.abs(delta) < 0.01) currentDiscAngle = targetDiscAngle;

    disc.style.transform = `rotate(${currentDiscAngle}deg)`;

    // Vérifier l'alignement : l'aiguille fixe est en haut. Le marqueur Kaaba se trouve à l'angle qiblaAngle sur le disque.
    // Quand le disque a tourné de -deviceHeading, le marqueur Kaaba est à la position (qiblaAngle - deviceHeading) par rapport au haut.
    // L'aiguille fixe pointe vers le haut (angle 0). L'alignement est parfait si (qiblaAngle - deviceHeading) % 360 ≈ 0.
    let alignDelta = (qiblaAngle - deviceHeading) % 360;
    if (alignDelta < 0) alignDelta += 360;
    if (alignDelta > 180) alignDelta = 360 - alignDelta; // distance minimale
    const absAlignDelta = Math.abs(alignDelta);

    if (!locked && absAlignDelta < LOCK_THRESHOLD) {
      locked = true;
    } else if (locked && absAlignDelta > UNLOCK_THRESHOLD) {
      locked = false;
    }

    if (locked) {
      // Forcer le disque exactement sur -deviceHeading (pour que le marqueur soit pile sous l'aiguille)
      // On ajuste currentDiscAngle pour éviter le saut
      const perfectAngle = -deviceHeading;
      currentDiscAngle += (perfectAngle - currentDiscAngle) * 0.3; // lissage encore plus fort
      disc.style.transform = `rotate(${currentDiscAngle}deg)`;
      updateKaabaColor(true);
    } else {
      updateKaabaColor(false);
    }
  }

  // Filtre du cap
  function addHeadingSample(rawHeading) {
    headingBuffer.push(rawHeading);
    if (headingBuffer.length > BUFFER_SIZE) headingBuffer.shift();
    const sum = headingBuffer.reduce((a,b) => a + b, 0);
    deviceHeading = sum / headingBuffer.length;
    orientationActive = true;
    updateCompass();
  }

  function onOrientation(e) {
    let heading = null;
    if (e.webkitCompassHeading !== undefined) {
      heading = e.webkitCompassHeading;
    } else if (e.absolute === true && e.alpha !== null) {
      heading = (360 - e.alpha) % 360;
    } else if (e.alpha !== null) {
      heading = (360 - e.alpha) % 360;
    }
    if (heading !== null) {
      addHeadingSample(heading);
    }
  }

  function startQibla() {
    infoBox.innerHTML = '<div style="font-size:14px;color:var(--fg3)">Recherche du GPS...</div>';
    if (!navigator.geolocation) {
      infoBox.innerHTML = '<div style="color:var(--red)">Géolocalisation non supportée</div>';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const { angle, distance } = computeQibla(latitude, longitude);
        qiblaAngle = angle;
        updateDisplay(angle, distance, latitude, longitude);
        updateKaabaPosition(angle);
        enableOrientation();
      },
      (err) => {
        infoBox.innerHTML = `<div style="color:var(--red)">Erreur GPS : ${err.message}</div>`;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function enableOrientation() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission()
        .then(state => {
          if (state === 'granted') listenOrientation();
          else orientationActive = false;
        })
        .catch(() => { orientationActive = false; });
    } else {
      listenOrientation();
    }
  }

  function listenOrientation() {
    if (orientationListener) {
      window.removeEventListener('deviceorientationabsolute', orientationListener);
      window.removeEventListener('deviceorientation', orientationListener);
    }
    orientationListener = onOrientation;
    if ('ondeviceorientationabsolute' in window) {
      window.addEventListener('deviceorientationabsolute', orientationListener);
    } else {
      window.addEventListener('deviceorientation', orientationListener);
    }
  }

  startQibla();
}