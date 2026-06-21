/* MuslimOs — Données et variables globales (PG protégé) */
var LS, SS; // Définies dans core.js, on les appelle plus tard
window._logo64 = 'icon-192.png';

/* ══ STORAGE ══ */
/* ══ ABONNEMENT ══ */
var PLANS = {
  starter:{id:'starter',name:'Starter',price_monthly:2.99,price_yearly:1.99,
    features:['Coran 114 sourates + sous-titres AR/FR','Adhkar illimités','Tasbih numérique','Douas (18 catégories)','Tracker prières','Calendrier hijri','Calculateur Zakat','Quiz islamique','Jeux islamiques'],
    color:'#4AD898',gradient:'linear-gradient(135deg,#0A2A1A,#1A4A2E)'},
  premium:{id:'premium',name:'Premium',price_monthly:5.99,price_yearly:3.99,
    features:['Tout Starter','Journal islamique privé','IA Soutien islamique (chat)','Hadiths toutes collections','Dessin islamique','Notes sécurisées'],
    color:'#90B8F0',gradient:'linear-gradient(135deg,#0A1830,#1A3060)',popular:true},
  ultimate:{id:'ultimate',name:'Ultimate',price_monthly:9.99,price_yearly:6.99,
    features:['Tout Premium','Savants islamiques (27 biographies)','Femmes de l Islam','Export PDF journal','Stats avancées','Support prioritaire'],
    color:'#F0A060',gradient:'linear-gradient(135deg,#201008,#3A2010)'}
};

function isPremium() {
  if (window._fbSubscription) {
    if (window._fbSubscription.status === 'active' && window._fbSubscription.expiry > Date.now()) {
      return true;
    }
    if (window._fbSubscription.expiry && Date.now() > window._fbSubscription.expiry) {
      localStorage.removeItem('subscription');
      return false;
    }
  }
  var sub = LS('subscription', null);
  if (!sub) return false;
  if (sub.plan === 'lifetime') return true;
  var expiry = sub.expiry || 0;
  var valid = Date.now() < expiry;
  if (!valid) {
    localStorage.removeItem('subscription');
  }
  return valid;
}

function activateSubscription(plan, months) {
  var expiry = Date.now() + (months * 30 * 24 * 3600 * 1000);
  var subData = { plan: plan, expiry: expiry, activated: Date.now(), status: 'active' };
  SS('subscription', subData);
  if (window._fbSaveSubscription) window._fbSaveSubscription(subData);
  else if (window._fbSaveProfile) window._fbSaveProfile();
  if (window._fbSubscription) window._fbSubscription = subData;
  toast('🎉 Abonnement ' + plan + ' activé !');
  setTimeout(function() { navSub('shop'); renderPCSb(); renderMobSb(); }, 500);
}

function cancelSubscription() {
  SS('subscription', null);
  toast('Abonnement annulé');
  pgSettings();
}

/* ══ STATE ══ */
var S = {
  page:'dash',sub:null,surah:null,
  theme:LS('theme','night'),city:LS('city','Paris'),user:LS('user',null),
  coranFilter:{type:'all',juz:0,search:''},
  tsbIdx:LS('tsbIdx',0),tsbCnt:LS('tsbCnt',0),
  qzI:LS('qzI',0),qzScore:LS('qzScore',0),qzAns:false,qzLast:-1,
  qzDiff:LS('qzDiff','medium'),qzStarted:false,quizTimer:null,quizTimerLeft:0,
  dkType:LS('dkType','matin'),dkCounts:LS('dkCounts',{}),
  duaCat:-1,hadithCat:-1,scholarIdx:-1,hadithPage:1,
  fastMonth:LS('fastMonth',null),fastYear:LS('fastYear',null),
  fastData:LS('fastData',{}),coranTrack:LS('coranTrack',{}),
  hijriM:LS('hijriM',0),hijriY:LS('hijriY',0),
  wordState:null,cwAns:LS('cwAns',{}),
  noteSearch:'',notesPIN:LS('notesPIN',''),
  journalEditIdx:-1,journalSearch:'',_sameSubNav:false
};

/* ══ SUNNAH API CONFIG ══ */
var SUNNAH_API_KEY='';
var HADITH_API_MAP={
  'Sahih Al-Bukhari':'ara-bukhari',
  'Sahih Muslim':'ara-muslim',
  'Sunan Abu Dawud':'ara-abudawud',
  'Sunan At-Tirmidhi':'ara-tirmidhi',
  "Sunan An-Nasa'i":'ara-nasai',
  'Sunan Ibn Majah':'ara-ibnmajah',
  'Riyad As-Salihin':'ara-riyadussalihin',
  '40 Hadiths An-Nawawi':'ara-nawawi40',
  'Al-Muwatta (Imam Malik)':'ara-malik'
};
var HADITH_API_BASE='https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/';
var SUNNAH_MAP={'Sahih Al-Bukhari':'bukhari','Sahih Muslim':'muslim'};

/* ══ ICONS ══ */
var IC={
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  tools:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  scroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  grad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 9h6a2 2 0 0 1 0 4H8"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.44-3.14Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.44-3.14Z"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
  brush:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 3a3 3 0 0 1 0 6L5 21l-4 1 1-4L18 3z"/><path d="M15 6l3 3"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  msg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  praying:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11.5V8a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"/><path d="M14 10V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v4"/><path d="M10 10.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34L4 19c-.93-.93-.87-2.26.04-3.19l.08-.08A2 2 0 0 1 5.5 15H10"/></svg>',
};

/* ══ NAV DATA ══ */
var MAIN_PAGES=['dash','coran','coranvideo','tracker','outils','plus','shop'];

var SB_BOTTOM=[
  {id:'shop',ico:'<span style="font-size:16px">✨</span>',l:'Premium'},
  {id:'dons',ico:'<span style="font-size:16px">🤍</span>',l:'Dons'},
  {id:'contact',ico:'<span style="font-size:16px">💬</span>',l:'Contact'},
  {id:'settings',ico:'<span style="font-size:16px">⚙️</span>',l:'Parametres'}
];

/* ══ NAVIGATION ══ */
/* ══ SIDEBAR ══ */
function renderSidebars(){var pcSb=document.getElementById('pcSb');var mobSb=document.getElementById('mobSb');var pcScroll=pcSb&&pcSb.querySelector('.sb-scroll')?pcSb.querySelector('.sb-scroll').scrollTop:0;var mobScroll=mobSb&&mobSb.querySelector('.sb-scroll')?mobSb.querySelector('.sb-scroll').scrollTop:0;renderPCSb();renderMobSb();setTimeout(function(){var ps=document.querySelector('#pcSb .sb-scroll');if(ps)ps.scrollTop=pcScroll;var ms=document.querySelector('#mobSb .sb-scroll');if(ms)ms.scrollTop=mobScroll;},0);}
function showMobileMenu(){
  var existing=document.getElementById('_mobileMenu');if(existing){existing.remove();return;}
  var bg=document.createElement('div');bg.id='_mobileMenu';
  bg.style.cssText='position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;justify-content:flex-end';
  var overlay=document.createElement('div');overlay.style.cssText='flex:1;background:rgba(0,0,0,.5)';
  overlay.addEventListener('click',function(){bg.remove();});
  var sheet=document.createElement('div');
  sheet.style.cssText='background:var(--bg2);border-radius:20px 20px 0 0;border-top:1px solid var(--border2);padding:8px 0 max(20px,env(safe-area-inset-bottom));max-height:80vh;overflow-y:auto';
  sheet.innerHTML='<div style="width:40px;height:4px;background:var(--border2);border-radius:2px;margin:8px auto 12px"></div>';
  var sections=[
    {label:'Principal',items:[{id:'dash',ico:'🏠',l:'Accueil'},{id:'coranvideo',ico:'📖',l:'Coran'},{id:'tracker',ico:'📊',l:'Tracker'}]},
    {label:'Ibadah',items:[{id:'adhkar',ico:'🤲',l:'Adhkar'},{id:'tasbih',ico:'🌙',l:'Tasbih'},{id:'duas',ico:'💫',l:'Douas'},{id:'jeune',ico:'🌙',l:'Jeûne'}]},
    {label:'Savoir',items:[{id:'hadiths',ico:'📜',l:'Hadiths'},{id:'scholars',ico:'🎓',l:'Savants'}]},
    {label:'Outils',items:[{id:'outils',ico:'🔧',l:'Outils & Jeux'},{id:'zakat',ico:'💰',l:'Zakat'},{id:'hijri',ico:'📅',l:'Calendrier'}]},
    {label:'Personnel',items:[{id:'objectifs',ico:'📝',l:'Notes'},{id:'journal',ico:'✍️',l:'Journal'}]},
    {label:'App',items:[{id:'shop',ico:'✨',l:'Premium'},{id:'contact',ico:'💬',l:'Contact'},{id:'settings',ico:'⚙️',l:'Parametres'}]}
  ];
  sections.forEach(function(sec){
    var lbl=document.createElement('div');lbl.style.cssText='font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:var(--fg3);padding:10px 20px 4px';lbl.textContent=sec.label;sheet.appendChild(lbl);
    var grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:0 12px';
    sec.items.forEach(function(item){
      var btn=document.createElement('button');
      var isActive=S.page===item.id||S.sub===item.id;
      btn.style.cssText='display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px;border-radius:12px;background:'+(isActive?'var(--gold-bg)':'var(--bg3)')+';border:1px solid '+(isActive?'var(--gold)':'transparent')+';cursor:pointer;font-family:var(--font)';
      btn.innerHTML='<span style="font-size:1.4rem">'+item.ico+'</span><span style="font-size:10px;font-weight:700;color:'+(isActive?'var(--gold)':'var(--fg1)')+'">'+item.l+'</span>';
      btn.addEventListener('click',(function(id){return function(){bg.remove();var mp=['dash','coran','coranvideo','tracker','outils','plus','shop'];if(mp.indexOf(id)>=0)nav(id);else navSub(id);};})(item.id));
      grid.appendChild(btn);
    });
    sheet.appendChild(grid);
  });
  bg.appendChild(overlay);bg.appendChild(sheet);document.body.appendChild(bg);
  sheet.style.transform='translateY(100%)';sheet.style.transition='transform .28s cubic-bezier(.32,0,.67,0)';
  requestAnimationFrame(function(){sheet.style.transform='translateY(0)';});
}
window.addEventListener('scroll',function(){var tb=document.getElementById('topbar');if(tb)tb.classList.toggle('scrolled',window.scrollY>10);},{passive:true});

/* ══ THEME ══ */
var THEMES=[{k:'night',l:'🌙 Nuit',d:'Ciel étoilé',dot:'linear-gradient(135deg,#020510,#1A2A50)'},{k:'day',l:'☀️ Jour',d:'Ciel & lumière',dot:'linear-gradient(135deg,#87CEEB,#F5A520)'}];

document.addEventListener('click',function(e){var p=document.getElementById('themePanel'),b=document.getElementById('themeBtn');if(p&&p.classList.contains('show')&&!p.contains(e.target)&&b&&!b.contains(e.target))p.classList.remove('show');});

/* ══ SKY ══ */
var skyAnim=null,skyStars=[],skyMode='night',skyClouds=[],moonAngle=0;
window.addEventListener('resize',function(){renderDock();if(skyAnim){var c=document.getElementById('sky');if(c){var dpr2=window.devicePixelRatio||1;c.width=window.innerWidth*dpr2;c.height=window.innerHeight*dpr2;c.style.width=window.innerWidth+'px';c.style.height=window.innerHeight+'px';delete c.ctx;}}},{passive:true});

/* ══ AUDIO ══ */
var AU={el:null,surah:0,playing:false};
var PLAY_SVG='<svg viewBox="0 0 24 24" width="14" height="14" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
var PAUSE_SVG='<svg viewBox="0 0 24 24" width="14" height="14" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

/* ══ HELPERS ══ */
var MONTHS_FR = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
var HM_NAMES = ['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Thani','Rajab',"Sha'ban",'Ramadan','Shawwal',"Dhul Qi'dah",'Dhul Hijjah'];
var SL_NAMES = ['Fajr','Dhuhr','Asr','Maghrib','Isha'];

// Icônes SVG pour les prières (remplacement des émojis)
var SL_ICONS = [
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
];

var DAY_NAMES = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
var _acTimer = null;
var DUAS=[
  {cat:'Matin',ar:'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ',fr:'Au nom d Allah, avec Lequel rien ne cause de tort.',src:'Abu Dawud'},
  {cat:'Matin',ar:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',fr:'Nous entrons dans le matin et le règne appartient à Allah.',src:'Muslim'},
  {cat:'Soir',ar:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ',fr:'Nous entrons dans le soir et le règne appartient à Allah.',src:'Muslim'},
  {cat:'Soir',ar:'اللَّهُمَّ بِكَ أَمْسَيْنَا',fr:'O Allah, c est grâce à Toi que nous entrons dans le soir.',src:'Tirmidhi'},
  {cat:'Réveil',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا',fr:'Louange à Allah qui nous a donné la vie après la mort.',src:'Bukhari'},
  {cat:'Sommeil',ar:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',fr:'En Ton nom, ô Allah, je meurs et je vis.',src:'Bukhari'},
  {cat:'Sommeil',ar:'اللَّهُمَّ قِنِي عَذَابَكَ',fr:'O Allah, protège-moi de Ton châtiment.',src:'Abu Dawud'},
  {cat:'Repas',ar:'بِسْمِ اللَّهِ',fr:'Au nom d Allah.',src:'Bukhari'},
  {cat:'Repas',ar:'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا',fr:'O Allah, bénis-nous dans ce que Tu nous as accordé.',src:'Ibn As-Sunni'},
  {cat:'Après repas',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا',fr:'Louange à Allah qui nous a nourris.',src:'Abu Dawud'},
  {cat:'Entrée maison',ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ',fr:'O Allah, je Te demande le bienfait de l entrée.',src:'Abu Dawud'},
  {cat:'Sortie maison',ar:'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ',fr:'Au nom d Allah, je m en remets à Allah.',src:'Abu Dawud'},
  {cat:'Mosquée',ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',fr:'O Allah, ouvre-moi les portes de Ta miséricorde.',src:'Muslim'},
  {cat:'Wudhu',ar:'بِسْمِ اللَّهِ',fr:'Au nom d Allah (avant le wudhu).',src:'Abu Dawud'},
  {cat:'Prière',ar:'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ',fr:'Gloire et louange à Toi, ô Allah.',src:'Abu Dawud'},
  {cat:'Après prière',ar:'أَسْتَغْفِرُ اللَّهَ (x3)',fr:'Je demande pardon à Allah (3 fois).',src:'Muslim'},
  {cat:'Après prière',ar:'اللَّهُمَّ أَنْتَ السَّلَامُ',fr:'O Allah, Tu es la Paix.',src:'Muslim'},
  {cat:'Voyage',ar:'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا الْبِرَّ',fr:'O Allah, nous Te demandons la piété dans ce voyage.',src:'Muslim'},
  {cat:'Véhicule',ar:'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا',fr:'Gloire à Celui qui nous a assujetti cela.',src:'Abu Dawud'},
  {cat:'Pluie',ar:'اللَّهُمَّ صَيِّبًا نَافِعًا',fr:'O Allah, qu une pluie bienfaisante tombe.',src:'Bukhari'},
  {cat:'Inquiétude',ar:'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ',fr:'Il n y a de dieu qu Allah le Grand, le Doux.',src:'Bukhari'},
  {cat:'Tristesse',ar:'اللَّهُمَّ إِنِّي عَبْدُكَ',fr:'O Allah, je suis Ton serviteur.',src:'Ahmad'},
  {cat:'Anxiété',ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',fr:'Allah nous suffit, quel excellent Garant !',src:'Bukhari'},
  {cat:'Difficulté',ar:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',fr:'Il n y a de force qu en Allah.',src:'Bukhari'},
  {cat:'Colère',ar:'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',fr:'Je cherche refuge auprès d Allah contre le Shaytan.',src:'Bukhari'},
  {cat:'Pardon',ar:'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ',fr:'O Allah, pardonne-moi tous mes péchés.',src:'Muslim'},
  {cat:'Tawbah',ar:'أَسْتَغْفِرُ اللَّهَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',fr:'Je demande pardon à Allah le Vivant et je me repens.',src:'Tirmidhi'},
  {cat:'Malade',ar:'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ',fr:'O Allah, Seigneur des hommes, chasse la souffrance.',src:'Bukhari'},
  {cat:'Guérison',ar:'أَسْأَلُ اللَّهَ الْعَظِيمَ أَنْ يَشْفِيَكَ',fr:'Je demande à Allah le Magnifique de te guérir.',src:'Tirmidhi'},
  {cat:'Pour autrui',ar:'بَارَكَ اللَّهُ لَكَ',fr:'Qu Allah te bénisse.',src:'Abu Dawud'},
  {cat:'Mariage',ar:'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ',fr:'Qu Allah te bénisse et répande Sa bénédiction.',src:'Abu Dawud'},
  {cat:'Nouveau-né',ar:'بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ',fr:'Qu Allah te bénisse dans ce qui t a été accordé.',src:'Ibn As-Sunni'},
  {cat:'Éternuement',ar:'الْحَمْدُ لِلَّهِ',fr:'Louange à Allah (quand on éternue).',src:'Bukhari'},
  {cat:'Miroir',ar:'اللَّهُمَّ حَسِّنْ خُلُقِي',fr:'O Allah, embellis mon caractère.',src:'Ahmad'},
  {cat:'Marché',ar:'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',fr:'Il n y a de dieu qu Allah seul, sans associé.',src:'Tirmidhi'},
  {cat:'Janaza',ar:'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ',fr:'O Allah, pardonne-lui et fais-lui miséricorde.',src:'Muslim'},
  {cat:'Cimetière',ar:'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ',fr:'Que la paix soit sur vous, habitants de ces demeures.',src:'Muslim'},
  {cat:'Dua du Prophète',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً',fr:'Seigneur, accorde-nous le bien en ce monde et dans l au-delà.',src:'Bukhari'},
  {cat:'Dua du Prophète',ar:'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ',fr:'O Allah, aide-moi à Te faire Ton dhikr et à Te remercier.',src:'Abu Dawud'},
  {cat:'Qunut',ar:'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ',fr:'O Allah, guide-moi parmi ceux que Tu as guidés.',src:'Abu Dawud'},
  {cat:'Istikhara',ar:'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ',fr:'O Allah, je Te consulte par Ta science.',src:'Bukhari'},
  {cat:'Rizq',ar:'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ',fr:'O Allah, préserve-moi par Ton licite.',src:'Tirmidhi'},
  {cat:'Connaissance',ar:'رَبِّ زِدْنِي عِلْمًا',fr:'Seigneur, accroîs ma science.',src:'Coran 20:114'},
  {cat:'Protection',ar:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ',fr:'Je cherche refuge dans les paroles parfaites d Allah.',src:'Bukhari'},
  {cat:'Parents',ar:'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',fr:'Seigneur, aie pitié d eux comme ils m ont élevé.',src:'Coran 17:24'},
  {cat:'Confiance',ar:'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ',fr:'Allah me suffit, il n y a de dieu que Lui.',src:'Coran 9:129'},
  {cat:'Repentir',ar:'سَيِّدُ الِاسْتِغْفَارِ',fr:'Le Maître de la demande de pardon.',src:'Bukhari'},
  {cat:'Louanges',ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',fr:'Gloire et louange à Allah.',src:'Muslim'},
  {cat:'Louanges',ar:'سُبْحَانَ اللَّهِ الْعَظِيمِ',fr:'Gloire à Allah le Grand.',src:'Bukhari'},
  {cat:'Salawat',ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',fr:'O Allah, envoie Tes bénédictions sur Muhammad.',src:'Bukhari'},
  {cat:'Nuit du Destin',ar:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',fr:'O Allah, Tu aimes le pardon, pardonne-moi.',src:'Tirmidhi'},
  {cat:'Jeûne',ar:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ',fr:'La soif est partie et les veines sont désaltérées.',src:'Abu Dawud'},
  {cat:'Iftar',ar:'اللَّهُمَّ لَكَ صُمْتُ',fr:'O Allah, c est pour Toi que j ai jeûné.',src:'Abu Dawud'},
  {cat:'Épreuve',ar:'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',fr:'Nous appartenons à Allah et c est à Lui que nous retournons.',src:'Coran 2:156'},
  {cat:'Vendredi',ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ',fr:'O Allah, envoie Tes bénédictions sur Muhammad le Prophète.',src:'Muslim'},
  {cat:'Haj/Umra',ar:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ',fr:'Me voici à Toi, ô Allah.',src:'Bukhari'},
  {cat:'Shahada',ar:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ',fr:'J atteste qu il n y a de dieu qu Allah.',src:'Muslim'},
  {cat:'Endettement',ar:'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ',fr:'O Allah, préserve-moi par Ton licite de Ton illicite.',src:'Tirmidhi'},
  {cat:'Gratitude',ar:'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ',fr:'Seigneur, inspire-moi à être reconnaissant pour Tes bienfaits.',src:'Coran 27:19'},
];
// ══ MEMORY ISLAMIQUE ══
var MEMORY_CARDS=[
  ['ALLAH','الله'],['CORAN','القرآن'],['ISLAM','الإسلام'],['IMAN','الإيمان'],
  ['SALAT','الصلاة'],['ZAKAT','الزكاة'],['SAWM','الصوم'],['HAJJ','الحج'],
  ['SALAM','السلام'],['RAHMA','الرحمة'],['TAQWA','التقوى'],['SABR','الصبر'],
  ['SHUKR','الشكر'],['TAWBA','التوبة'],['DUA','الدعاء'],['NOUR','النور'],
  ['HUDA','الهدى'],['BIRR','البر'],['IHSAN','الإحسان'],['WALI','الولي'],
  ['KAABA','الكعبة'],['FAJR','الفجر'],['JANNAH','الجنة'],['HIDAYA','الهداية'],
  ['ADHAN','الأذان'],['WUDU','الوضوء'],['SUNNA','السنة'],['QUDS','القدس'],
  ['NABI','النبي'],['RASUL','الرسول']
];
function shuffleArr(a){var b=a.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=b[i];b[i]=b[j];b[j]=t;}return b;}
function initMemory(){
  S.memoryReset=false;
  // Pick 8-12 random pairs
  var n=window.innerWidth>500?12:8;
  var picks=shuffleArr(MEMORY_CARDS).slice(0,n);
  var cards=[];
  picks.forEach(function(pair){
    cards.push({text:pair[0],type:'fr',pair:pair[0]});
    cards.push({text:pair[1],type:'ar',pair:pair[0]});
  });
  cards=shuffleArr(cards);
  S.memoryState={cards:cards,flipped:[],matched:[],attempts:0,found:0,totalPairs:n,lock:false};
}
function flipMemoryCard(idx){
  var ms=S.memoryState;
  if(ms.lock||ms.flipped.length>=2||ms.flipped.indexOf(idx)>=0||ms.matched.indexOf(idx)>=0)return;
  ms.flipped.push(idx);
  if(ms.flipped.length===2){
    ms.attempts++;
    var a=ms.cards[ms.flipped[0]],b=ms.cards[ms.flipped[1]];
    if(a.pair===b.pair){
      ms.matched=ms.matched.concat(ms.flipped);ms.flipped=[];ms.found++;
    }else{
      ms.lock=true;
      setTimeout(function(){ms.flipped=[];ms.lock=false;pgMemory();},1000);
    }
  }
}

// ══ VERSET MYSTERE ══
var VERSET_QUESTIONS=[];
(function(){
  var data=[
    {ar:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",fr:"Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux",sourate:"Al-Fatiha",num:1,verset:1},
    {ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",fr:"Louange à Allah, Seigneur des mondes",sourate:"Al-Fatiha",num:1,verset:2},
    {ar:"إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ",fr:"Les croyants ne sont que des frères",sourate:"Al-Hujurat",num:49,verset:10},
    {ar:"وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",fr:"Je n'ai créé les djinns et les hommes que pour qu'ils M'adorent",sourate:"Adh-Dhariyat",num:51,verset:56},
    {ar:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",fr:"C'est par l'évocation d'Allah que les cœurs se tranquillisent",sourate:"Ar-Ra'd",num:13,verset:28},
    {ar:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",fr:"Car avec la difficulté vient la facilité",sourate:"Al-Inshirah",num:94,verset:5},
    {ar:"وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ",fr:"Il est avec vous où que vous soyez",sourate:"Al-Hadid",num:57,verset:4},
    {ar:"وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ",fr:"Ne désespérez pas de la miséricorde d'Allah",sourate:"Yusuf",num:12,verset:87},
    {ar:"اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ",fr:"Allah est la Lumière des cieux et de la terre",sourate:"An-Nur",num:24,verset:35},
    {ar:"وَاصْبِرُوا إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",fr:"Et soyez endurants. Allah est avec les endurants",sourate:"Al-Anfal",num:8,verset:46},
    {ar:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",fr:"Allah ne charge une âme que de ce qu'elle peut supporter",sourate:"Al-Baqarah",num:2,verset:286},
    {ar:"قُلْ هُوَ اللَّهُ أَحَدٌ",fr:"Dis : Il est Allah, Unique",sourate:"Al-Ikhlas",num:112,verset:1},
    {ar:"إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا",fr:"Allah est avec ceux qui Le craignent",sourate:"An-Nahl",num:16,verset:128},
    {ar:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً",fr:"Seigneur, accorde-nous le bien en ce monde",sourate:"Al-Baqarah",num:2,verset:201},
    {ar:"يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ",fr:"Ô vous qui croyez ! Cherchez secours dans l'endurance et la prière",sourate:"Al-Baqarah",num:2,verset:153},
    {ar:"وَلَذِكْرُ اللَّهِ أَكْبَرُ",fr:"Le rappel d'Allah est certes plus grand",sourate:"Al-Ankabut",num:29,verset:45},
    {ar:"إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ",fr:"Allah ne laisse pas perdre la récompense des bienfaisants",sourate:"At-Tawbah",num:9,verset:120},
    {ar:"وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",fr:"Quiconque s'en remet à Allah, Il lui suffit",sourate:"At-Talaq",num:65,verset:3},
    {ar:"إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",fr:"Nous sommes à Allah et c'est à Lui que nous retournerons",sourate:"Al-Baqarah",num:2,verset:156},
    {ar:"وَقُل رَّبِّ زِدْنِي عِلْمًا",fr:"Et dis : Seigneur, accrois mes connaissances",sourate:"Ta-Ha",num:20,verset:114}
  ];
  VERSET_QUESTIONS=data;
})();
function initVerset(){
  S.versetReset=false;
  var order=shuffleArr(VERSET_QUESTIONS.map(function(_,i){return i;}));
  // Generate options for each question
  var opts=VERSET_QUESTIONS.map(function(q,i){
    var wrong=shuffleArr(VERSET_QUESTIONS.filter(function(_,j){return j!==i;})).slice(0,3);
    var choices=[q].concat(wrong);
    return shuffleArr(choices);
  });
  S.versetState={qi:0,score:0,order:order,opts:opts,answered:false};
}


// ══ DESSIN / PAINT ══
function hexToRgb(hex){var r=parseInt(hex.slice(1,3),16);var g=parseInt(hex.slice(3,5),16);var b=parseInt(hex.slice(5,7),16);return{r:r,g:g,b:b};}
function createDessin(){
  var d=LS('drawings',[]);
  d.push({title:'',data:'',ts:Date.now(),pinned:false,locked:false});
  SS('drawings',d);S.dessinsIdx=d.length-1;pgDessin();
}

function saveDessin(idx){
  var dd=LS('drawings',[]);var c=document.querySelector('canvas[data-dessin]');
  if(!c)return;
  if(dd[idx]){dd[idx].data=c.toDataURL();dd[idx].ts=Date.now();SS('drawings',dd);}
}
function toggleDessinLock(idx){
  var dd=LS('drawings',[]);if(!dd[idx])return;
  var pin=LS('notesPIN','');
  if(!dd[idx].locked){
    if(!pin){showPin('Créer un PIN',function(np){SS('notesPIN',np);dd[idx].locked=true;SS('drawings',dd);toast('Verrouillé 🔒');renderDessinEditor(idx);});return;}
    showPin('PIN pour verrouiller',function(e){if(e===LS('notesPIN','')){dd[idx].locked=true;SS('drawings',dd);toast('Verrouillé 🔒');renderDessinEditor(idx);}else toast('Incorrect ❌');});
  }else{
    showPin('PIN pour déverrouiller',function(e){if(e===LS('notesPIN','')){dd[idx].locked=false;SS('drawings',dd);toast('Déverrouillé');renderDessinEditor(idx);}else toast('Incorrect ❌');});
  }
}

var NOTE_CAT_COLORS={Deen:'#C8A84B',Dunya:'#4A90D9',Santé:'#28B469',Finance:'#E05272',Personnel:'#9B7FD4'};
function formatDate(ts){if(!ts)return'';var d=new Date(ts);return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});}

var SCHOLARS_DATA=[
  {name:"Muhammad ﷺ",ar:"محمد ﷺ",era:"Prophète",dates:"570–632",
   desc:"Le Sceau des Prophètes, dernier messager d'Allah envoyé pour l'humanité entière. Né à La Mecque, il reçut la Révélation à 40 ans. Sa vie est le modèle parfait pour tout musulman.",icon:"🌙",
   works:"Le Coran (révélé par Allah via Jibreel), la Sunna (paroles et actes transmis dans les hadiths), les traités de Hudaybiyya et de Médine.",
   contributions:"Unification de la péninsule arabique sous l Islam, établissement des bases de la jurisprudence islamique, du droit, de l éthique et de la gouvernance islamique.",
   quotes:"Je n ai été envoyé que pour parfaire les bonnes moeurs. (Muwatta) — La miséricorde n est retirée que de celui qui est lui-meme sans miséricorde. (Tirmidhi)"},
  {name:"Abu Bakr As-Siddiq",ar:"أبو بكر الصديق",era:"Compagnon",dates:"573–634",
   desc:"Premier calife de l'Islam, plus proche ami du Prophète ﷺ. Premier homme libre adulte à embrasser l'Islam. Légendaire pour sa générosité, sa piété et sa fermeté face à l'apostasie.",icon:"⭐",
   works:"Compilation des premiers fragments du Coran après la bataille de Yamama. Nombreux discours et lettres préservés dans les ouvrages historiques.",
   contributions:"Premier calife de l Islam. Réunification de la péninsule arabique après les guerres de Ridda. Lancement des conquêtes en Syrie et en Irak. Préservation de l unité de la Oumma.",
   quotes:"Continuez à faire le bien car les mauvaises actions endurcissent le coeur. — O Allah, fais que les meilleurs de mes actes soient les derniers."},
  {name:"Omar ibn Al-Khattab",ar:"عمر بن الخطاب",era:"Compagnon",dates:"584–644",
   desc:"Deuxième calife, surnommé 'Al-Faruq'. Sa justice et sa rigueur sont proverbiales. Sous son règne, l'empire islamique s'étendit considérablement en moins de 10 ans.",icon:"⚔️",
   works:"Établissement du calendrier hégirien. Codification des lois administratives de l État islamique. Fondation de nombreuses villes comme Koufa et Bassora.",
   contributions:"Deuxième calife. Expansion de l Empire islamique en Perse, Égypte, Syrie. Création d un système administratif, judiciaire et fiscal sophistiqué. Institution de la police islamique (Hisba).",
   quotes:"Celui qui garde le silence face à une injustice est un diable muet. — Apprenez l arabe car il fortifie l intelligence et développe la noblesse."},
  {name:"Uthman ibn Affan",ar:"عثمان بن عفان",era:"Compagnon",dates:"577–656",
   desc:"Troisième calife, surnommé 'Dhul Nurayn'. Il ordonna la compilation officielle du Coran en un recueil unique, l'un des actes les plus importants de l'histoire islamique.",icon:"📖",
   works:"Compilation officielle du Mushaf (Coran écrit) et distribution de copies dans tout l Empire. Expansion de la Mosquée du Prophète à Médine.",
   contributions:"Troisième calife. Standardisation du Coran dans une seule lecture (qira a) pour préserver l unité de la Oumma. Expansion navale de l Empire islamique. Construction de la première flotte islamique.",
   quotes:"Si nos coeurs étaient purs, nous ne nous lasserions jamais de la parole d Allah. — La générosité est le moyen le plus simple d acquérir la noblesse."},
  {name:"Ali ibn Abi Talib",ar:"علي بن أبي طالب",era:"Compagnon",dates:"600–661",
   desc:"Quatrième calife, cousin et gendre du Prophète ﷺ. Parmi les premiers musulmans, célèbre pour sa bravoure, sa sagesse et sa connaissance exceptionnelle de l'Islam.",icon:"🦁",
   works:"Nahj Al-Balagha (recueil de ses discours, lettres et aphorismes). Nombreux avis juridiques et interprétations coraniques.",
   contributions:"Quatrième calife et cousin du Prophète ﷺ. Grand savant, juriste et orateur. Connu pour sa sagesse, sa bravoure et sa justice. Fondement du droit islamique chiite et sunnite.",
   quotes:"La valeur de chaque homme se mesure à l importance de ce qu il accomplit. — Connais-toi toi-meme et tu connaîtras Allah."},
  {name:"Imam Abu Hanifa",ar:"الإمام أبو حنيفة",era:"Savant",dates:"699–767",
   desc:"Fondateur de l'école hanafite, la plus répandue dans le monde. Surnommé 'Al-Imam Al-Azam', il est célèbre pour ses raisonnements juridiques rigoureux basés sur l'ijtihad.",icon:"⚖️",
   works:"Al-Fiqh Al-Akbar (théologie), Al-Alim wal-Muta allim, Al-Wasiyya. Fondateur du Madhab Hanafi transmis par ses élèves Abu Yusuf et Al-Shaybani.",
   contributions:"Fondateur du Madhab Hanafi, l école juridique la plus suivie au monde (50% des musulmans). Pionnier du droit islamique systématique. A codifié la méthodologie du fiqh islamique.",
   quotes:"Quand un hadith est authentique, c est mon opinion. — La meilleure forme d adoration est d attendre le soulagement d Allah avec patience."},
  {name:"Imam Malik",ar:"الإمام مالك",era:"Savant",dates:"711–795",
   desc:"Fondateur de l'école malékite. Auteur du 'Muwatta', premier grand recueil de hadiths et jurisprudence. Il fut l'imam incontesté de Médine pendant des décennies.",icon:"🕌",
   works:"Al-Muwatta (le recueil de hadiths le plus ancien encore existant). Nombreuses fatwas compilées par ses élèves dans les ouvrages du Madhab Maliki.",
   contributions:"Fondateur du Madhab Maliki. Imam de Médine et gardien de la pratique des Compagnons. A établi la pratique médinoise comme source juridique. Son Muwatta est l un des six livres canoniques.",
   quotes:"La connaissance ne s acquiert pas par beaucoup d apprentissage, mais c est une lumière qu Allah met dans le coeur. — Médine purifie ce qu il y a de mauvais comme le feu purifie la rouille de l argent."},
  {name:"Imam Ash-Shafi'i",ar:"الإمام الشافعي",era:"Savant",dates:"767–820",
   desc:"Fondateur de l'école shafi'ite et père de l'Usul Al-Fiqh. Disciple d'Imam Malik, il synthétisa brillamment Sunna et raisonnement juridique.",icon:"✨",
   works:"Al-Risala (premier traité d usul al-fiqh), Al-Umm (encyclopédie juridique en 9 volumes), Musnad Ash-Shafi i, Diwan (poésie).",
   contributions:"Fondateur du Madhab Shafi i et du premier cadre systématique d usul al-fiqh (sources du droit islamique). A défini la méthodologie d interprétation du Coran et de la Sunna. Hafiz du Coran à 7 ans.",
   quotes:"Tout savant qui ne protège pas sa connaissance est comme celui qui allume un feu et n en tire aucune lumière. — Celui qui veut le monde doit avoir de la science ; celui qui veut l au-delà doit avoir de la science."},
  {name:"Imam Ahmad ibn Hanbal",ar:"الإمام أحمد بن حنبل",era:"Savant",dates:"780–855",
   desc:"Fondateur de l'école hanbalite. Auteur du 'Musnad Ahmad'. Célèbre pour sa résistance courageuse face à la persecution du calife abbasside qui voulait lui imposer la doctrine mutazilite.",icon:"💪",
   works:"Al-Musnad (recueil de 30 000 hadiths), Al-Aqida (traité de théologie), Kitab Al-Ilal, Kitab Az-Zuhd.",
   contributions:"Fondateur du Madhab Hanbali. Symbole de la résistance contre la doctrine Mu tazilite sous le calife Al-Ma mun. Emprisonné et torturé pendant 3 ans mais n a jamais renié la parole d Allah.",
   quotes:"Si tu vois un homme qui aime Abu Hanifa et Malik, sache que c est un homme de Sunna. — La Sunna pour nous est celle d Ibn Abbas, d Ibn Omar et de leurs semblables."},
  {name:"Imam Al-Bukhari",ar:"الإمام البخاري",era:"Savant",dates:"810–870",
   desc:"Le plus grand collecteur de hadiths de l'histoire. Son 'Sahih Al-Bukhari' est le livre le plus authentique après le Coran. Il a sélectionné parmi plus de 600 000 hadiths.",icon:"📚",
   works:"Sahih Al-Bukhari (7563 hadiths sur 600 000 examinés), Al-Adab Al-Mufrad, At-Tarikh Al-Kabir (encyclopédie biographique en 8 volumes).",
   contributions:"Auteur du livre le plus authentique après le Coran. A parcouru tout le monde islamique pour collecter et vérifier les hadiths. A établi la science du rijal (biographie des transmetteurs de hadiths).",
   quotes:"J ai mémorisé 100 000 hadiths authentiques et 200 000 non authentiques. — Je n ai jamais inséré un hadith dans mon Sahih sans avoir fait un bain rituel et prié deux rakats."},
  {name:"Imam Muslim",ar:"الإمام مسلم",era:"Savant",dates:"815–875",
   desc:"Auteur du 'Sahih Muslim', deuxième recueil le plus authentique. Disciple d'Al-Bukhari, il a consacré sa vie à collecter et vérifier les traditions prophétiques avec une rigueur exemplaire.",icon:"📜",
   works:"Sahih Muslim (5362 hadiths sélectionnés sur 300 000 examinés), Al-Musnad Al-Kabir, Al-Asma wal-Kuna, Al-Ilal.",
   contributions:"Auteur du deuxième livre le plus authentique de l Islam. A innové dans la présentation des hadiths en regroupant les variantes d un même récit. Son Sahih est considéré supérieur à celui de Bukhari par certains savants pour sa méthode.",
   quotes:"L homme qui ne dit pas la vérité sur le Prophète n est pas digne de transmettre la science. — J ai présenté ce livre à Abu Zur a et tout hadith qu il a jugé défectueux, je l ai abandonné."},
  {name:"Imam Al-Ghazali",ar:"الإمام الغزالي",era:"Savant",dates:"1058–1111",
   desc:"L'un des plus grands théologiens et mystiques de l'Islam. Son 'Ihya Ulum Ad-Din' est un chef-d'œuvre inégalé de la spiritualité islamique, étudié dans le monde entier.",icon:"🌟",
   works:"Ihya Ulum Ad-Din (4 volumes), Tahafut Al-Falasifa, Al-Munqidh min Ad-Dalal, Minhaj Al-Abidin, Kimiya-yi Sa adat.",
   contributions:"Surnommé Hujjat Al-Islam (la Preuve de l Islam). A réconcilié la jurisprudence, la théologie et le soufisme. A réfuté la philosophie grecque dans Tahafut Al-Falasifa. Sa crise spirituelle et son retour à la foi ont inspiré des millions.",
   quotes:"Le coeur a six maladies : l amour du monde, l amour de la richesse, l amour du rang, l amour du pouvoir, l amour de la renommée et l amour de l oisiveté. — La connaissance sans action est folie, et l action sans connaissance est néant."},
  {name:"Ibn Taymiyya",ar:"ابن تيمية",era:"Savant",dates:"1263–1328",
   desc:"Théologien réformateur hanbali de Damas. Auteur d'innombrables ouvrages sur la théologie, le fiqh et la spiritualité. Connu pour son indépendance intellectuelle et son retour aux sources.",icon:"⚡",
   works:"Majmu Al-Fatawa (37 volumes), Minhaj As-Sunna An-Nabawiyya, Al-Aqida Al-Wasitiyya, As-Siyasa Ash-Shar iyya, Dar Ta arud Al-Aql wan-Naql.",
   contributions:"Réformateur islamique du 13ème siècle. A défendu Damas contre les Mongols. A combattu les innovations religieuses et les pratiques hétérodoxes. Source d inspiration pour de nombreux mouvements de réforme islamique jusqu à aujourd hui.",
   quotes:"Ce que font tes ennemis de toi ? Mon jardin est dans ma poitrine, il va avec moi où que j aille. Mon emprisonnement est une retraite, mon exil un voyage, et mon exécution un martyre. — La science sans action est une preuve contre celui qui la possède."},
  {name:"Ibn Qayyim Al-Jawziyya",ar:"ابن قيم الجوزية",era:"Savant",dates:"1292–1350",
   desc:"Disciple d'Ibn Taymiyya et auteur prolifique. Ses œuvres sur la spiritualité, la médecine prophétique et la jurisprudence sont des références majeures encore étudiées dans le monde entier.",icon:"🌿",
   works:"Madarij As-Salikin, Zad Al-Ma ad (5 volumes), Ighathat Al-Lahfan, Rawdat Al-Muhibbin, Shifa Al-Alil, Al-Fawa id.",
   contributions:"Disciple et défenseur d Ibn Taymiyya. A développé une psychologie islamique du coeur et des états spirituels. Ses ouvrages sur l amour divin, la repentance et la purification de l âme sont indépassés.",
   quotes:"Le coeur dans son voyage vers Allah est comme un oiseau : l amour est sa tête, la crainte et l espoir sont ses deux ailes. — La patience et la gratitude sont les deux montures du voyageur vers Allah."},
  {name:"Ibn Kathir",ar:"ابن كثير",era:"Savant",dates:"1301–1373",
   desc:"Historien et exégète du Coran. Son 'Tafsir Al-Quran Al-Adhim' est l'une des exégèses les plus utilisées dans le monde islamique. Auteur d'une monumentale histoire universelle.",icon:"📰",
   works:"Tafsir Ibn Kathir (8 volumes, la référence du tafsir), Al-Bidaya wan-Nihaya (encyclopédie historique en 14 volumes), Al-Ba ith Al-Hathith.",
   contributions:"Grand exégète et historien du 14ème siècle. Son Tafsir est la référence mondiale pour l explication du Coran par le Coran et par la Sunna. Al-Bidaya wan-Nihaya est la chronique islamique la plus complète.",
   quotes:"La meilleure façon d expliquer le Coran est par le Coran lui-meme, puis par la Sunna, puis par les paroles des Compagnons. — Quiconque veut être heureux dans ce monde et dans l au-delà, qu il s attache au Coran."},
  {name:"Ibn Hajar Al-Asqalani",ar:"ابن حجر العسقلاني",era:"Savant",dates:"1372–1449",
   desc:"Maître absolu du hadith. Son 'Fath Al-Bari', commentaire du Sahih Bukhari en 13 volumes, est la référence ultime. Juge suprême d'Égypte, il produisit plus de 150 ouvrages.",icon:"🏅",
   works:"Fath Al-Bari (13 volumes, commentaire du Sahih Bukhari), Al-Isaba fi Tamyiz As-Sahaba (biographies des Compagnons), Bulugh Al-Maram, Lisan Al-Mizan.",
   contributions:"Imam des hafiz (mémorisateurs de hadiths) du 15ème siècle. Son Fath Al-Bari est le commentaire du Sahih Bukhari par excellence. A compilé les biographies de plus de 12 000 Compagnons du Prophète.",
   quotes:"Celui qui sait que le temps est précieux ne le gaspille pas. — La connaissance est un trésor et son détenteur est semblable à un homme riche qui distribue aux pauvres."},
  {name:"Imam As-Suyuti",ar:"الإمام السيوطي",era:"Savant",dates:"1445–1505",
   desc:"L'un des savants les plus prolifiques de l'Islam avec plus de 600 œuvres. Spécialiste du Coran, du hadith et du fiqh. Auteur du fameux tafsir 'Al-Jalalayn'.",icon:"✍️",
   works:"Al-Itqan fi Ulum Al-Qur an, Tafsir Al-Jalalayn (avec Al-Mahalli), Al-Jami As-Saghir, Al-Ashbah wan-Naza ir.",
   contributions:"Polymathe du 15ème siècle avec plus de 600 ouvrages écrits. A maîtrisé toutes les sciences islamiques. Son Tafsir Al-Jalalayn est l un des tafsirs les plus étudiés dans les madrasas mondiales.",
   quotes:"J ai reçu en songe la bonne nouvelle que j allais entrer au Paradis sans jugement. — Quiconque veut apprendre les sciences islamiques doit commencer par Al-Itqan."},
  {name:"Ibn Abidine",ar:"ابن عابدين",era:"Savant",dates:"1784–1836",
   desc:"Grand juriste hanafite syrien. Auteur du monumental 'Radd Al-Muhtar', encyclopédie de jurisprudence hanafite en 8 volumes, référence dans les universités islamiques mondiales.",icon:"📕",
   works:"Radd Al-Muhtar ala Ad-Durr Al-Mukhtar (Hashiyat Ibn Abidin, 8 volumes), la référence du fiqh hanafi classique.",
   contributions:"Le plus grand juriste hanafi des temps modernes. Sa Hashiya est la source principale du droit hanafi jusqu à aujourd hui dans les tribunaux islamiques du monde entier.",
   quotes:"La jurisprudence islamique est une miséricorde pour la Oumma, car elle lui permet d adapter les lois aux réalités changeantes."},
  {name:"Jamal Ad-Din Al-Afghani",ar:"جمال الدين الأفغاني",era:"Réformateur",dates:"1838–1897",
   desc:"Philosophe et réformateur islamique. Pionnier du mouvement de renaissance (Nahda), il prôna l'union du monde musulman face au colonialisme européen.",icon:"🌍",
   works:"Al-Urwa Al-Wuthqa (journal avec Abduh), Tatimmat Al-Bayan fi Tarikh Al-Afghan, La Réfutation des Matérialistes.",
   contributions:"Père du mouvement de réforme islamique (Islah) et du panislamisme du 19ème siècle. A voyagé dans tout le monde islamique pour réveiller les musulmans face au colonialisme.",
   quotes:"L Islam est une religion de raison et de liberté. — L union des musulmans est la seule voie pour résister à la domination occidentale."},
  {name:"Mohammed Abduh",ar:"محمد عبده",era:"Réformateur",dates:"1849–1905",
   desc:"Grand mufti d'Égypte. Disciple d'Al-Afghani, il chercha à réconcilier l'Islam et la modernité. Ses réformes de l'université Al-Azhar marquèrent durablement la pensée islamique.",icon:"🎓",
   works:"Risalat At-Tawhid, Tafsir Al-Manar (avec Rashid Rida), Al-Islam wan-Nasraniyya, commentaires du Coran.",
   contributions:"Grand Mufti d Égypte et réformateur islamique. A modernisé Al-Azhar et le droit islamique. A promu la compatibilité de l Islam avec la modernité et la raison.",
   quotes:"J ai trouvé l Islam en Occident mais pas de musulmans, et en Orient des musulmans mais pas l Islam. — La raison et la révélation ne se contredisent jamais."},
  {name:"Hassan Al-Banna",ar:"حسن البنا",era:"Penseur",dates:"1906–1949",
   desc:"Fondateur des Frères Musulmans en Égypte. Prédicateur charismatique qui chercha à revivifier l'Islam dans la société moderne face à l'influence occidentale.",icon:"📢",
   works:"Majmuat Rasa il Al-Banna (recueil de lettres), Entre hier et aujourd hui, Notre mission.",
   contributions:"Fondateur des Frères Musulmans en Égypte (1928). A développé un mouvement islamique global basé sur l éducation, le service social et la réforme politique. Martyr assassiné en 1949.",
   quotes:"Allah est notre but, le Prophète notre guide, le Coran notre constitution, le Jihad notre voie, la mort pour Allah notre plus haute aspiration. — L Islam est foi et adoration, patrie et nationalité, religion et État."},
  {name:"Cheikh Ibn Baz",ar:"الشيخ ابن باز",era:"Savant",dates:"1910–1999",
   desc:"Grand mufti d'Arabie Saoudite, l'une des plus grandes références islamiques du XXe siècle. Il dirigea l'Université Islamique de Médine. Aveugle depuis l'âge de 20 ans, rien ne l'arrêta.",icon:"🕌",
   works:"Majmu Fatawa Ibn Baz (30 volumes), At-Tahqiq wal-Idah, Al-Aqida As-Sahiha.",
   contributions:"Grand Mufti d Arabie Saoudite (1993-1999). Aveugle depuis l âge de 20 ans mais parmi les plus grands savants du 20ème siècle. Connu pour ses fatwas sur les questions contemporaines et sa generosité.",
   quotes:"La priorité est la correction de la foi, puis de l adoration, puis du caractère. — Le savant doit être courageux dans la vérité et ne pas craindre les critiques."},
  {name:"Cheikh Al-Albani",ar:"الشيخ الألباني",era:"Savant",dates:"1914–1999",
   desc:"Le plus grand spécialiste du hadith du XXe siècle. D'origine albanaise installé en Jordanie. Ses travaux de classification des hadiths (sahih/da'if) sont une référence mondiale incontournable.",icon:"📗",
   works:"Silsilat Al-Ahadith As-Sahiha (9 volumes), Silsilat Al-Ahadith Ad-Da ifa (13 volumes), Sahih et Da if Abu Dawud, Tirmidhi, Ibn Majah.",
   contributions:"Plus grand muhaddith (spécialiste du hadith) du 20ème siècle. A passé sa vie à authentifier ou affaiblir les hadiths. A révolutionné l accès à la science du hadith pour les savants contemporains.",
   quotes:"L essentiel dans la religion est la preuve, non l opinion. — Il est obligatoire pour tout musulman d appliquer le hadith du Prophète même si ce hadith contredit l opinion du plus grand savant."},
  {name:"Cheikh Al-Uthaymin",ar:"الشيخ ابن عثيمين",era:"Savant",dates:"1925–2001",
   desc:"Grand savant saoudien réputé pour la clarté de ses explications. Ses centaines de cours audio sur la jurisprudence et la théologie continuent d'être suivis par des millions de musulmans.",icon:"🎙️",
   works:"Sharh Al-Aqida Al-Wasitiyya, Sharh Riyadh As-Salihin, Al-Qawl Al-Mufid, Fatawa Nur ala Ad-Darb (nombreux volumes).",
   contributions:"Parmi les plus grands savants saoudiens du 20ème siècle avec Ibn Baz et Al-Albani. Pédagogue exceptionnel, ses cours à la Mosquée de Unayzah ont attiré des milliers d étudiants pendant des décennies.",
   quotes:"Le but de la science n est pas l accumulation d informations mais la transformation du comportement. — Qui ne s améliore pas chaque jour régresse."},
  {name:"Cheikh Nuh Ali Salman",ar:"نوح علي سلمان",era:"Savant",dates:"1940–2010",
   desc:"Grand mufti de Jordanie pendant plusieurs décennies. Figure de référence de l'école chaféite en Orient. Ses enseignements sur le fiqh et la spiritualité font partie du patrimoine islamique.",icon:"🏛️",
   works:"Enseignements transmis oralement, nombreuses fatwas sur le fiqh chafiite, commentaires du Coran.",
   contributions:"Grand mufti de Jordanie et référence du madhab chafiite en Jordanie. Formé à Al-Azhar, il a formé des générations de savants jordaniens.",
   quotes:"La science islamique est un héritage sacré que chaque génération doit transmettre fidèlement à la suivante."},
  {name:"Yusuf Al-Qaradawi",ar:"يوسف القرضاوي",era:"Savant",dates:"1926–2022",
   desc:"L'un des savants islamiques les plus influents du XXe et XXIe siècle. Fondateur du Conseil Européen de la Fatwa. Auteur de plus de 170 livres dont 'Al-Halal wal Haram fil Islam'.",icon:"🌐",
   works:"Al-Halal wal-Haram fil-Islam, Fiqh Az-Zakat (2 volumes), Al-Ijtihad Al-Mu asir, Al-Sahwa Al-Islamiyya.",
   contributions:"L un des savants islamiques les plus influents du 20ème siècle. A popularisé le fiqh des minorités musulmanes en Occident. Fondateur de l Union Internationale des Savants Musulmans.",
   quotes:"L Islam est un message universel pour toute l humanité, non une religion de tribu ou de race. — Le renouveau islamique passe par l ijtihad et non par le taqlid aveugle."},
  {name:"Cheikh Ibn Al-Fawzan",ar:"صالح الفوزان",era:"Savant vivant",dates:"1933–",
   desc:"Membre du Conseil des Grands Oulémas d'Arabie Saoudite. Référence incontournable du fiqh et de l'aqida contemporains. Ses cours sont suivis par des millions de musulmans dans le monde.",icon:"🌟",
   works:"Sharh Al-Aqida At-Tahawiyya, Al-Mulakhkhas Al-Fiqhi (2 volumes), I anat Al-Mustafid bi Sharh Kitab At-Tawhid.",
   contributions:"Membre du Comité des Grands Savants d Arabie Saoudite depuis 1986. Référence mondiale en matière de aqida sunnite et de fiqh hanbalite. Ses réponses aux questions contemporaines sont très suivies.",
   quotes:"La priorité absolue est de corriger la croyance avant tout autre acte. — La vraie suivance de la Sunna est dans le coeur avant d être dans les actes extérieurs."}
];
var SCHOLARS=SCHOLARS_DATA;;
var QUIZ_WORDS=[
{word:"PROPHETE",hints:["Personne envoyée par Allah","A reçu une révélation divine","Le dernier est Muhammad ﷺ"],category:"Islam"},
{word:"RAMADAN",hints:["Mois du calendrier hégirien","Période de jeûne","Le Coran y fut révélé"],category:"Calendrier"},
{word:"MOSQUEE",hints:["Lieu de culte islamique","On y fait la prière collective","Il y en a plus d'un million dans le monde"],category:"Lieux"},
{word:"SHAHADA",hints:["Déclaration de foi","Premier pilier de l'Islam","Commence par 'Achaduanlaililahaillallah'"],category:"Pilliers"},
{word:"CORAN",hints:["Livre sacré de l'Islam","Révélé à Muhammad ﷺ","Contient 114 sourates"],category:"Islam"},
{word:"SALAT",hints:["Prière rituelle","Second pilier de l'Islam","Accomplie 5 fois par jour"],category:"Pilliers"},
{word:"MINARET",hints:["Tour architecturale","Partie de la mosquée","D'où l'adhan est lancé"],category:"Lieux"},
{word:"HADITH",hints:["Paroles du Prophète","Source de jurisprudence","Collectés par Bukhari et Muslim"],category:"Islam"},
{word:"TAWHID",hints:["Unicité divine","Fondement de la foi","Oppose le polythéisme"],category:"Théologie"},
{word:"KAABA",hints:["Cube sacré","À La Mecque","Direction de la prière"],category:"Lieux"},
{word:"ZAKAT",hints:["Troisième pilier","Aumône obligatoire","2,5% des biens"],category:"Pilliers"},
{word:"ADHAN",hints:["Appel à la prière","Chanté par le muezzin","5 fois par jour"],category:"Pratiques"},
{word:"WUDU",hints:["Purification rituelle","Avant la prière","Inclut mains, visage et pieds"],category:"Pratiques"},
{word:"SUNNA",hints:["Tradition du Prophète","Complément du Coran","Guide de vie"],category:"Islam"},
{word:"JIHAD",hints:["Effort intérieur","Combat spirituel","Contre les tentations"],category:"Spiritualité"},
{word:"TAWBAH",hints:["Repentir sincère","Retour vers Allah","Efface les péchés"],category:"Spiritualité"},
{word:"DUAA",hints:["Supplication à Allah","Peut être en toute langue","Exaucée par Allah"],category:"Pratiques"},
{word:"PARADIS",hints:["Demeure éternelle","Récompense des croyants","En arabe: Jannah"],category:"Eschatologie"},
{word:"SAHABA",hints:["Compagnons du Prophète","Témoins directs","Transmetteurs des hadiths"],category:"Histoire"}
];
var SOURATES=[
{n:1,ar:"الفاتحة",fr:"L'Ouverture",ph:"Al-Fatiha",v:7,j:1,type:"M",theme:"Fondement"},{n:2,ar:"البقرة",fr:"La Vache",ph:"Al-Baqara",v:286,j:1,type:"MD",theme:"Loi"},{n:3,ar:"آل عمران",fr:"La Famille d'Imran",ph:"Al Imran",v:200,j:3,type:"MD",theme:"Foi"},{n:4,ar:"النساء",fr:"Les Femmes",ph:"An-Nisa",v:176,j:4,type:"MD",theme:"Loi"},{n:5,ar:"المائدة",fr:"La Table Servie",ph:"Al-Ma'ida",v:120,j:6,type:"MD",theme:"Loi"},{n:6,ar:"الأنعام",fr:"Les Bestiaux",ph:"Al-An'am",v:165,j:7,type:"M",theme:"Foi"},{n:7,ar:"الأعراف",fr:"Les Murailles",ph:"Al-A'raf",v:206,j:8,type:"M",theme:"Histoire"},{n:8,ar:"الأنفال",fr:"Le Butin",ph:"Al-Anfal",v:75,j:9,type:"MD",theme:"Jihad"},{n:9,ar:"التوبة",fr:"Le Repentir",ph:"At-Tawba",v:129,j:10,type:"MD",theme:"Loi"},{n:10,ar:"يونس",fr:"Jonas",ph:"Yunus",v:109,j:11,type:"M",theme:"Histoire"},
{n:11,ar:"هود",fr:"Houd",ph:"Hud",v:123,j:11,type:"M",theme:"Histoire"},{n:12,ar:"يوسف",fr:"Joseph",ph:"Yusuf",v:111,j:12,type:"M",theme:"Histoire"},{n:13,ar:"الرعد",fr:"Le Tonnerre",ph:"Ar-Ra'd",v:43,j:13,type:"MD",theme:"Foi"},{n:14,ar:"إبراهيم",fr:"Abraham",ph:"Ibrahim",v:52,j:13,type:"M",theme:"Histoire"},{n:15,ar:"الحجر",fr:"Al-Hijr",ph:"Al-Hijr",v:99,j:14,type:"M",theme:"Histoire"},{n:16,ar:"النحل",fr:"Les Abeilles",ph:"An-Nahl",v:128,j:14,type:"M",theme:"Création"},{n:17,ar:"الإسراء",fr:"Le Voyage Nocturne",ph:"Al-Isra",v:111,j:15,type:"M",theme:"Spirituel"},{n:18,ar:"الكهف",fr:"La Caverne",ph:"Al-Kahf",v:110,j:15,type:"M",theme:"Spirituel"},{n:19,ar:"مريم",fr:"Marie",ph:"Maryam",v:98,j:16,type:"M",theme:"Histoire"},{n:20,ar:"طه",fr:"Ta-Ha",ph:"Ta-Ha",v:135,j:16,type:"M",theme:"Histoire"},
{n:21,ar:"الأنبياء",fr:"Les Prophètes",ph:"Al-Anbiya",v:112,j:17,type:"M",theme:"Histoire"},{n:22,ar:"الحج",fr:"Le Pèlerinage",ph:"Al-Hajj",v:78,j:17,type:"MD",theme:"Culte"},{n:23,ar:"المؤمنون",fr:"Les Croyants",ph:"Al-Mu'minun",v:118,j:18,type:"M",theme:"Foi"},{n:24,ar:"النور",fr:"La Lumière",ph:"An-Nur",v:64,j:18,type:"MD",theme:"Loi"},{n:25,ar:"الفرقان",fr:"Le Discernement",ph:"Al-Furqan",v:77,j:18,type:"M",theme:"Foi"},{n:26,ar:"الشعراء",fr:"Les Poètes",ph:"Ash-Shu'ara",v:227,j:19,type:"M",theme:"Histoire"},{n:27,ar:"النمل",fr:"Les Fourmis",ph:"An-Naml",v:93,j:19,type:"M",theme:"Histoire"},{n:28,ar:"القصص",fr:"Le Récit",ph:"Al-Qasas",v:88,j:20,type:"M",theme:"Histoire"},{n:29,ar:"العنكبوت",fr:"L'Araignée",ph:"Al-Ankabut",v:69,j:20,type:"M",theme:"Foi"},{n:30,ar:"الروم",fr:"Les Romains",ph:"Ar-Rum",v:60,j:21,type:"M",theme:"Histoire"},
{n:31,ar:"لقمان",fr:"Luqman",ph:"Luqman",v:34,j:21,type:"M",theme:"Sagesse"},{n:32,ar:"السجدة",fr:"La Prosternation",ph:"As-Sajda",v:30,j:21,type:"M",theme:"Spirituel"},{n:33,ar:"الأحزاب",fr:"Les Coalisés",ph:"Al-Ahzab",v:73,j:21,type:"MD",theme:"Loi"},{n:34,ar:"سبأ",fr:"Saba",ph:"Saba",v:54,j:22,type:"M",theme:"Histoire"},{n:35,ar:"فاطر",fr:"Le Créateur",ph:"Fatir",v:45,j:22,type:"M",theme:"Création"},{n:36,ar:"يس",fr:"Ya-Sin",ph:"Ya-Sin",v:83,j:22,type:"M",theme:"Spirituel"},{n:37,ar:"الصافات",fr:"Les Rangées",ph:"As-Saffat",v:182,j:23,type:"M",theme:"Foi"},{n:38,ar:"ص",fr:"Sad",ph:"Sad",v:88,j:23,type:"M",theme:"Histoire"},{n:39,ar:"الزمر",fr:"Les Groupes",ph:"Az-Zumar",v:75,j:23,type:"M",theme:"Foi"},{n:40,ar:"غافر",fr:"Le Pardonneur",ph:"Ghafir",v:85,j:24,type:"M",theme:"Foi"},
{n:41,ar:"فصلت",fr:"Les Versets Détaillés",ph:"Fussilat",v:54,j:24,type:"M",theme:"Foi"},{n:42,ar:"الشورى",fr:"La Consultation",ph:"Ash-Shura",v:53,j:25,type:"M",theme:"Loi"},{n:43,ar:"الزخرف",fr:"L'Ornement",ph:"Az-Zukhruf",v:89,j:25,type:"M",theme:"Foi"},{n:44,ar:"الدخان",fr:"La Fumée",ph:"Ad-Dukhan",v:59,j:25,type:"M",theme:"Eschatologie"},{n:45,ar:"الجاثية",fr:"L'Agenouillée",ph:"Al-Jathiya",v:37,j:25,type:"M",theme:"Foi"},{n:46,ar:"الأحقاف",fr:"Al-Ahqaf",ph:"Al-Ahqaf",v:35,j:26,type:"M",theme:"Histoire"},{n:47,ar:"محمد",fr:"Muhammad",ph:"Muhammad",v:38,j:26,type:"MD",theme:"Jihad"},{n:48,ar:"الفتح",fr:"La Victoire",ph:"Al-Fath",v:29,j:26,type:"MD",theme:"Histoire"},{n:49,ar:"الحجرات",fr:"Les Appartements",ph:"Al-Hujurat",v:18,j:26,type:"MD",theme:"Comportement"},{n:50,ar:"ق",fr:"Qaf",ph:"Qaf",v:45,j:26,type:"M",theme:"Eschatologie"},
{n:51,ar:"الذاريات",fr:"Qui Éparpillent",ph:"Adh-Dhariyat",v:60,j:26,type:"M",theme:"Création"},{n:52,ar:"الطور",fr:"Le Mont",ph:"At-Tur",v:49,j:27,type:"M",theme:"Eschatologie"},{n:53,ar:"النجم",fr:"L'Étoile",ph:"An-Najm",v:62,j:27,type:"M",theme:"Foi"},{n:54,ar:"القمر",fr:"La Lune",ph:"Al-Qamar",v:55,j:27,type:"M",theme:"Eschatologie"},{n:55,ar:"الرحمن",fr:"Le Miséricordieux",ph:"Ar-Rahman",v:78,j:27,type:"M",theme:"Création"},{n:56,ar:"الواقعة",fr:"L'Événement",ph:"Al-Waqi'a",v:96,j:27,type:"M",theme:"Eschatologie"},{n:57,ar:"الحديد",fr:"Le Fer",ph:"Al-Hadid",v:29,j:27,type:"MD",theme:"Foi"},{n:58,ar:"المجادلة",fr:"La Discussion",ph:"Al-Mujadila",v:22,j:28,type:"MD",theme:"Loi"},{n:59,ar:"الحشر",fr:"L'Exode",ph:"Al-Hashr",v:24,j:28,type:"MD",theme:"Histoire"},{n:60,ar:"الممتحنة",fr:"L'Éprouvée",ph:"Al-Mumtahina",v:13,j:28,type:"MD",theme:"Loi"},
{n:61,ar:"الصف",fr:"Le Rang",ph:"As-Saff",v:14,j:28,type:"MD",theme:"Foi"},{n:62,ar:"الجمعة",fr:"Le Vendredi",ph:"Al-Jumu'a",v:11,j:28,type:"MD",theme:"Culte"},{n:63,ar:"المنافقون",fr:"Les Hypocrites",ph:"Al-Munafiqun",v:11,j:28,type:"MD",theme:"Foi"},{n:64,ar:"التغابن",fr:"La Perte Mutuelle",ph:"At-Taghabun",v:18,j:28,type:"MD",theme:"Eschatologie"},{n:65,ar:"الطلاق",fr:"Le Divorce",ph:"At-Talaq",v:12,j:28,type:"MD",theme:"Loi"},{n:66,ar:"التحريم",fr:"L'Interdiction",ph:"At-Tahrim",v:12,j:28,type:"MD",theme:"Loi"},{n:67,ar:"الملك",fr:"La Royauté",ph:"Al-Mulk",v:30,j:29,type:"M",theme:"Foi"},{n:68,ar:"القلم",fr:"La Plume",ph:"Al-Qalam",v:52,j:29,type:"M",theme:"Comportement"},{n:69,ar:"الحاقة",fr:"Celle qui montre la Vérité",ph:"Al-Haqqa",v:52,j:29,type:"M",theme:"Eschatologie"},{n:70,ar:"المعارج",fr:"Les Voies d'Ascension",ph:"Al-Ma'arij",v:44,j:29,type:"M",theme:"Eschatologie"},
{n:71,ar:"نوح",fr:"Noé",ph:"Nuh",v:28,j:29,type:"M",theme:"Histoire"},{n:72,ar:"الجن",fr:"Les Djinns",ph:"Al-Jinn",v:28,j:29,type:"M",theme:"Foi"},{n:73,ar:"المزمل",fr:"L'Enveloppé",ph:"Al-Muzzammil",v:20,j:29,type:"M",theme:"Culte"},{n:74,ar:"المدثر",fr:"Le Revêtu d'un Manteau",ph:"Al-Muddaththir",v:56,j:29,type:"M",theme:"Foi"},{n:75,ar:"القيامة",fr:"La Résurrection",ph:"Al-Qiyama",v:40,j:29,type:"M",theme:"Eschatologie"},{n:76,ar:"الإنسان",fr:"L'Homme",ph:"Al-Insan",v:31,j:29,type:"MD",theme:"Création"},{n:77,ar:"المرسلات",fr:"Les Envoyés",ph:"Al-Mursalat",v:50,j:29,type:"M",theme:"Eschatologie"},{n:78,ar:"النبأ",fr:"La Nouvelle",ph:"An-Naba",v:40,j:30,type:"M",theme:"Eschatologie"},{n:79,ar:"النازعات",fr:"Les Anges qui Arrachent",ph:"An-Nazi'at",v:46,j:30,type:"M",theme:"Eschatologie"},{n:80,ar:"عبس",fr:"Il s'est Renfrogné",ph:"Abasa",v:42,j:30,type:"M",theme:"Comportement"},
{n:81,ar:"التكوير",fr:"L'Obscurcissement",ph:"At-Takwir",v:29,j:30,type:"M",theme:"Eschatologie"},{n:82,ar:"الانفطار",fr:"La Rupture",ph:"Al-Infitar",v:19,j:30,type:"M",theme:"Eschatologie"},{n:83,ar:"المطففين",fr:"Les Fraudeurs",ph:"Al-Mutaffifin",v:36,j:30,type:"M",theme:"Comportement"},{n:84,ar:"الانشقاق",fr:"La Déchirure",ph:"Al-Inshiqaq",v:25,j:30,type:"M",theme:"Eschatologie"},{n:85,ar:"البروج",fr:"Les Constellations",ph:"Al-Buruj",v:22,j:30,type:"M",theme:"Histoire"},{n:86,ar:"الطارق",fr:"L'Astre Nocturne",ph:"At-Tariq",v:17,j:30,type:"M",theme:"Création"},{n:87,ar:"الأعلى",fr:"Le Très-Haut",ph:"Al-A'la",v:19,j:30,type:"M",theme:"Foi"},{n:88,ar:"الغاشية",fr:"L'Enveloppante",ph:"Al-Ghashiya",v:26,j:30,type:"M",theme:"Eschatologie"},{n:89,ar:"الفجر",fr:"L'Aube",ph:"Al-Fajr",v:30,j:30,type:"M",theme:"Spirituel"},{n:90,ar:"البلد",fr:"La Cité",ph:"Al-Balad",v:20,j:30,type:"M",theme:"Comportement"},
{n:91,ar:"الشمس",fr:"Le Soleil",ph:"Ash-Shams",v:15,j:30,type:"M",theme:"Création"},{n:92,ar:"الليل",fr:"La Nuit",ph:"Al-Layl",v:21,j:30,type:"M",theme:"Spirituel"},{n:93,ar:"الضحى",fr:"Le Jour Montant",ph:"Ad-Duha",v:11,j:30,type:"M",theme:"Spirituel"},{n:94,ar:"الشرح",fr:"L'Ouverture de la Poitrine",ph:"Ash-Sharh",v:8,j:30,type:"M",theme:"Spirituel"},{n:95,ar:"التين",fr:"Le Figuier",ph:"At-Tin",v:8,j:30,type:"M",theme:"Foi"},{n:96,ar:"العلق",fr:"L'Adhérence",ph:"Al-Alaq",v:19,j:30,type:"M",theme:"Science"},{n:97,ar:"القدر",fr:"La Destinée",ph:"Al-Qadr",v:5,j:30,type:"M",theme:"Spirituel"},{n:98,ar:"البينة",fr:"La Preuve",ph:"Al-Bayyina",v:8,j:30,type:"MD",theme:"Foi"},{n:99,ar:"الزلزلة",fr:"La Secousse",ph:"Az-Zalzala",v:8,j:30,type:"MD",theme:"Eschatologie"},{n:100,ar:"العاديات",fr:"Les Coursiers",ph:"Al-Adiyat",v:11,j:30,type:"M",theme:"Foi"},
{n:101,ar:"القارعة",fr:"Le Fracas",ph:"Al-Qari'a",v:11,j:30,type:"M",theme:"Eschatologie"},{n:102,ar:"التكاثر",fr:"La Course aux Richesses",ph:"At-Takathur",v:8,j:30,type:"M",theme:"Comportement"},{n:103,ar:"العصر",fr:"Le Temps",ph:"Al-Asr",v:3,j:30,type:"M",theme:"Foi"},{n:104,ar:"الهمزة",fr:"Le Calomniateur",ph:"Al-Humaza",v:9,j:30,type:"M",theme:"Comportement"},{n:105,ar:"الفيل",fr:"L'Éléphant",ph:"Al-Fil",v:5,j:30,type:"M",theme:"Histoire"},{n:106,ar:"قريش",fr:"Quraysh",ph:"Quraysh",v:4,j:30,type:"M",theme:"Histoire"},{n:107,ar:"الماعون",fr:"L'Ustensile",ph:"Al-Ma'un",v:7,j:30,type:"M",theme:"Comportement"},{n:108,ar:"الكوثر",fr:"L'Abondance",ph:"Al-Kawthar",v:3,j:30,type:"M",theme:"Spirituel"},{n:109,ar:"الكافرون",fr:"Les Infidèles",ph:"Al-Kafirun",v:6,j:30,type:"M",theme:"Foi"},{n:110,ar:"النصر",fr:"Le Secours",ph:"An-Nasr",v:3,j:30,type:"MD",theme:"Histoire"},
{n:111,ar:"المسد",fr:"Les Fibres",ph:"Al-Masad",v:5,j:30,type:"M",theme:"Histoire"},{n:112,ar:"الإخلاص",fr:"Le Monothéisme Pur",ph:"Al-Ikhlas",v:4,j:30,type:"M",theme:"Foi"},{n:113,ar:"الفلق",fr:"L'Aube Naissante",ph:"Al-Falaq",v:5,j:30,type:"M",theme:"Protection"},{n:114,ar:"الناس",fr:"Les Hommes",ph:"An-Nas",v:6,j:30,type:"M",theme:"Protection"}
]
var HADITHS_CAT=[
  {cat:"Sahih Al-Bukhari",icon:"📗",items:[
    {ar:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",fr:"Les actes ne valent que par les intentions",src:"Bukhari 1",narrator:"Omar ibn Al-Khattab RA"},
    {ar:"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",fr:"Le musulman est celui dont les autres musulmans sont préservés de sa langue et de sa main",src:"Bukhari 10",narrator:"Abdullah ibn Amr RA"},
    {ar:"بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ",fr:"L'Islam est bâti sur cinq piliers : la Shahada, la prière, la Zakat, le jeûne du Ramadan et le pèlerinage",src:"Bukhari 8",narrator:"Ibn Umar RA"},
    {ar:"أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",fr:"Les actes les plus aimés d'Allah sont ceux qui sont constants, même s'ils sont peu nombreux",src:"Bukhari 6464",narrator:"Aisha RA"},
    {ar:"لَا يَدْخُلُ الْجَنَّةَ قَاطِعُ رَحِمٍ",fr:"Celui qui rompt les liens de parenté n'entrera pas au Paradis",src:"Bukhari 5984",narrator:"Jubayr ibn Mut'im RA"},
    {ar:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",fr:"Celui qui croit en Allah et au Jour Dernier qu'il dise du bien ou qu'il se taise",src:"Bukhari 6018",narrator:"Abu Hurayra RA"},
    {ar:"إِنَّ اللَّهَ يَنْهَى عَنِ الْكِبْرِ",fr:"Allah interdit l'orgueil",src:"Bukhari 6061",narrator:"Abdullah ibn Mas'ud RA"},
    {ar:"الدِّينُ النَّصِيحَةُ",fr:"La religion c'est le conseil sincère",src:"Muslim 55",narrator:"Tamim al-Dari RA"},
    {ar:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",fr:"Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne",src:"Bukhari 5027",narrator:"Uthman ibn Affan RA"},
    {ar:"مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",fr:"Celui qui jeûne le Ramadan avec foi et sincérité sera pardonné de ses péchés passés",src:"Bukhari 2014",narrator:"Abu Hurayra RA"},
    {ar:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",fr:"Aucun d'entre vous ne croit vraiment tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même",src:"Bukhari 13",narrator:"Anas ibn Malik RA"},
    {ar:"مَنْ غَشَّ فَلَيْسَ مِنِّي",fr:"Celui qui triche n'est pas des miens",src:"Muslim 101",narrator:"Abu Hurayra RA"}
  ]},
  {cat:"Sahih Muslim",icon:"📘",items:[
    {ar:"الطَّهُورُ شَطْرُ الْإِيمَانِ",fr:"La pureté est la moitié de la foi",src:"Muslim 223",narrator:"Abu Malik al-Ash'ari RA"},
    {ar:"كُلُّ مَعْرُوفٍ صَدَقَةٌ",fr:"Toute bonne action est une aumône",src:"Muslim 1005",narrator:"Jabir ibn Abdullah RA"},
    {ar:"خَيْرُ الصَّدَقَةِ مَا كَانَ عَنْ ظَهْرِ غِنًى",fr:"La meilleure aumône est celle donnée dans l'aisance",src:"Muslim 1034",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ مَاتَ وَهُوَ يَعْلَمُ أَنَّهُ لَا إِلَهَ إِلَّا اللَّهُ دَخَلَ الْجَنَّةَ",fr:"Quiconque meurt en sachant qu'il n'y a de divinité qu'Allah entrera au Paradis",src:"Muslim 26",narrator:"Uthman ibn Affan RA"},
    {ar:"أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا",fr:"Le croyant le plus accompli dans la foi est celui qui a le meilleur caractère",src:"Muslim 2672",narrator:"Abu Hurayra RA"},
    {ar:"إِنَّ مِنْ أَكْبَرِ الْكَبَائِرِ أَنْ يَلْعَنَ الرَّجُلُ وَالِدَيْهِ",fr:"Parmi les plus grands péchés figure le fait de maudire ses parents",src:"Muslim 90",narrator:"Abdullah ibn Amr RA"},
    {ar:"لَا تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا",fr:"Vous n'entrerez pas au Paradis tant que vous ne croirez pas",src:"Muslim 54",narrator:"Abu Hurayra RA"},
    {ar:"كُلُّ أَمْرٍ ذِي بَالٍ لَا يُبْدَأُ فِيهِ بِحَمْدِ اللَّهِ فَهُوَ أَجْذَمُ",fr:"Tout acte d'importance qui ne commence pas par la louange d'Allah est imparfait",src:"Muslim",narrator:"Abu Hurayra RA"},
    {ar:"إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ",fr:"Allah est Doux et Il aime la douceur",src:"Muslim 2593",narrator:"Aisha RA"},
    {ar:"اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ",fr:"Crains Allah où que tu sois",src:"Tirmidhi 1987",narrator:"Abu Dharr RA"},
    {ar:"الصِّيَامُ جُنَّةٌ",fr:"Le jeûne est un bouclier",src:"Muslim 1151",narrator:"Abu Hurayra RA"},
    {ar:"أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ صِيَامُ شَهْرِ اللَّهِ الْمُحَرَّمِ",fr:"Le meilleur jeûne après Ramadan est celui du mois sacré de Muharram",src:"Muslim 1163",narrator:"Abu Hurayra RA"}
  ]},
  {cat:"Riyad As-Salihin",icon:"🌿",items:[
    {ar:"الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ",fr:"La pudeur est une branche de la foi",src:"Riyad 680",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ كَفَلَ يَتِيمًا لَهُ أَوْ لِغَيْرِهِ كُنْتُ أَنَا وَهُوَ فِي الْجَنَّةِ كَهَاتَيْنِ",fr:"Celui qui prend soin d'un orphelin — que ce soit son enfant ou non — et moi serons au Paradis comme ceci (en montrant ses deux doigts)",src:"Muslim 2983",narrator:"Sahl ibn Saad RA"},
    {ar:"إِيَّاكُمْ وَالظَّنَّ فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ",fr:"Méfiez-vous des suppositions car les suppositions sont le mensonge le plus trompeur",src:"Bukhari 6066",narrator:"Abu Hurayra RA"},
    {ar:"لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ",fr:"La richesse n'est pas dans l'abondance des biens matériels, mais la vraie richesse est la richesse intérieure",src:"Bukhari 6446",narrator:"Abu Hurayra RA"},
    {ar:"أَعِنِّي عَلَى نَفْسِكَ بِكَثْرَةِ السُّجُودِ",fr:"Aide-moi pour toi en faisant beaucoup de prosternations",src:"Muslim 489",narrator:"Rabi'a ibn Ka'b RA"},
    {ar:"اسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ",fr:"Cherche l'aide d'Allah et ne te décourage pas",src:"Muslim 2664",narrator:"Ibn Abbas RA"},
    {ar:"خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ",fr:"Le meilleur des gens est celui qui est le plus utile aux autres",src:"Al-Mu'jam",narrator:"Jabir RA"},
    {ar:"مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ",fr:"Celui qui aime rencontrer Allah, Allah aime le rencontrer",src:"Bukhari 6507",narrator:"Aisha RA"},
    {ar:"إِذَا أَحَبَّ اللَّهُ عَبْدًا نَادَى جِبْرِيلَ",fr:"Quand Allah aime un serviteur, Il appelle Jibreel et dit : J'aime untel, aime-le",src:"Bukhari 7485",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ تَوَاضَعَ لِلَّهِ رَفَعَهُ اللَّهُ",fr:"Celui qui s'humilie pour Allah, Allah l'élève",src:"Muslim 2588",narrator:"Abu Hurayra RA"}
  ]},
  {cat:"40 Hadiths An-Nawawi",icon:"📙",items:[
    {ar:"انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا",fr:"Aide ton frère qu'il soit oppresseur ou opprimé",src:"Bukhari 2444",narrator:"Anas ibn Malik RA"},
    {ar:"لَا ضَرَرَ وَلَا ضِرَارَ",fr:"Pas de tort causé et pas de tort en retour",src:"Ibn Majah 2341 - N°32 An-Nawawi",narrator:"Sa'd ibn Abi Waqqas RA"},
    {ar:"إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ",fr:"Allah a prescrit la bienfaisance en toutes choses",src:"Muslim 1955 - N°17 An-Nawawi",narrator:"Shaddad ibn Aws RA"},
    {ar:"الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ",fr:"Le licite est évident et l'illicite est évident",src:"Bukhari 52 - N°6 An-Nawawi",narrator:"Nu'man ibn Bashir RA"},
    {ar:"دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ",fr:"Laisse ce qui te doute pour ce qui ne te doute pas",src:"Tirmidhi 2518 - N°11 An-Nawawi",narrator:"Al-Hasan ibn Ali RA"},
    {ar:"لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا",fr:"Ne déprécie aucune bonne action, même rencontrer ton frère avec un visage souriant",src:"Muslim 2626 - N°16 An-Nawawi",narrator:"Abu Dharr RA"},
    {ar:"مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ",fr:"La perfection de l'Islam d'une personne est qu'elle abandonne ce qui ne la concerne pas",src:"Tirmidhi 2317 - N°12 An-Nawawi",narrator:"Abu Hurayra RA"},
    {ar:"لَا يَزَالُ الرَّجُلُ يَسْأَلُ حَتَّى يَأْتِيَ يَوْمَ الْقِيَامَةِ وَلَيْسَ فِي وَجْهِهِ مُزْعَةُ لَحْمٍ",fr:"L'homme continue de demander jusqu'à ce qu'il vienne au Jour de la Résurrection sans chair sur le visage",src:"Bukhari 1474 - N°29 An-Nawawi",narrator:"Amr ibn Shuayb RA"},
    {ar:"اعْبُدِ اللَّهَ كَأَنَّكَ تَرَاهُ",fr:"Adore Allah comme si tu Le voyais",src:"Bukhari 50 - N°2 An-Nawawi",narrator:"Umar ibn Al-Khattab RA"},
    {ar:"الْمُسْلِمُ مِرْآةُ الْمُسْلِمِ",fr:"Le musulman est le miroir du musulman",src:"Abu Dawud - N°35 An-Nawawi",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",fr:"Celui qui guide vers le bien aura une récompense semblable à celle de celui qui l'accomplit",src:"Muslim 1893 - N°34 An-Nawawi",narrator:"Abu Mas'ud RA"}
  ]},
  {cat:"Al-Muwatta (Imam Malik)",icon:"🏛️",items:[
    {ar:"تَرَكْتُ فِيكُمْ أَمْرَيْنِ لَنْ تَضِلُّوا مَا تَمَسَّكْتُمْ بِهِمَا كِتَابَ اللَّهِ وَسُنَّةَ نَبِيِّهِ",fr:"Je vous laisse deux choses, vous ne vous égarerez jamais tant que vous vous y tiendrez : le Livre d'Allah et la Sunna de Son Prophète",src:"Muwatta 1661",narrator:"Malik ibn Anas RA"},
    {ar:"أَدِّ الْأَمَانَةَ إِلَى مَنِ ائْتَمَنَكَ",fr:"Rends le dépôt à celui qui t'a fait confiance",src:"Muwatta",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ كَانَ لَهُ إِمَامٌ فَقِرَاءَةُ الْإِمَامِ لَهُ قِرَاءَةٌ",fr:"Celui qui a un imam, la récitation de l'imam lui suffit",src:"Muwatta 1/95",narrator:"Jaber ibn Abdullah RA"},
    {ar:"خُذُوا عَنِّي مَنَاسِكَكُمْ",fr:"Prenez de moi les rites de votre pèlerinage",src:"Muslim 1297",narrator:"Jabir RA"},
    {ar:"الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",fr:"Ce bas monde est la prison du croyant et le paradis du mécréant",src:"Muslim 2956",narrator:"Abu Hurayra RA"},
    {ar:"بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ",fr:"J'ai été envoyé pour parfaire les nobles caractères",src:"Muwatta",narrator:"Abu Hurayra RA"},
    {ar:"أَلَا كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ",fr:"Sachez que chacun de vous est un berger et chacun est responsable de son troupeau",src:"Bukhari 893",narrator:"Abdullah ibn Umar RA"},
    {ar:"إِنَّمَا الشِّفَاءُ فِي ثَلَاثَةٍ",fr:"La guérison est dans trois choses : dans l'eau de miel, dans la saignée et dans la cautérisation",src:"Bukhari 5681",narrator:"Ibn Abbas RA"},
    {ar:"خَيْرُ الصَّدَقَةِ مَا أَبْقَتْ غِنًى",fr:"La meilleure aumône est celle qui laisse la richesse",src:"Muwatta",narrator:"Hakim ibn Hizam RA"},
    {ar:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ",fr:"Celui qui emprunte un chemin pour y chercher une connaissance, Allah lui facilitera un chemin vers le Paradis",src:"Muslim 2699",narrator:"Abu Hurayra RA"}
  ]},
  {cat:"Musnad Ahmad",icon:"⚡",items:[
    {ar:"إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا",fr:"Parmi les meilleurs d'entre vous sont ceux qui ont le meilleur caractère",src:"Ahmad 7396",narrator:"Abdullah ibn Amr RA"},
    {ar:"مَنْ أَهَانَ وَالِدَيْهِ فَأَهَانَهُ اللَّهُ",fr:"Celui qui humilie ses parents, Allah l'humiliera",src:"Ahmad",narrator:"Anas RA"},
    {ar:"الصَّلَاةُ خَيْرٌ مَوْضُوعٍ فَمَنِ اسْتَطَاعَ أَنْ يَسْتَكْثِرَ مِنْهَا فَلْيَسْتَكْثِرْ",fr:"La prière est la meilleure chose établie, que celui qui peut en accomplir plus en accomplisse davantage",src:"Ahmad",narrator:"Thawban RA"},
    {ar:"لَيْسَ بِكَذَّابٍ مَنْ أَصْلَحَ بَيْنَ النَّاسِ",fr:"N'est pas menteur celui qui cherche à réconcilier les gens",src:"Bukhari 2692",narrator:"Umm Kulthum RA"},
    {ar:"اتَّقِ دَعْوَةَ الْمَظْلُومِ فَإِنَّهَا لَيْسَ بَيْنَهَا وَبَيْنَ اللَّهِ حِجَابٌ",fr:"Crains la supplication de l'opprimé car entre elle et Allah il n'y a pas de voile",src:"Bukhari 2448",narrator:"Ibn Abbas RA"},
    {ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ",fr:"Ô Allah, je cherche refuge en Toi contre l'incapacité et la paresse",src:"Bukhari 6367",narrator:"Anas ibn Malik RA"},
    {ar:"مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا فَيَأْكُلُ مِنْهُ إِنْسَانٌ إِلَّا كَانَ لَهُ صَدَقَةٌ",fr:"Tout musulman qui plante un arbre dont un être humain, un oiseau ou une bête mange, cela lui sera compté comme aumône",src:"Muslim 1553",narrator:"Anas ibn Malik RA"},
    {ar:"مَنْ قَرَأَ آيَةَ الْكُرْسِيِّ فِي دُبُرِ كُلِّ صَلَاةٍ مَكْتُوبَةٍ",fr:"Celui qui récite l'Ayat Al-Kursi après chaque prière obligatoire, rien ne l'empêchera d'entrer au Paradis sauf la mort",src:"An-Nasa'i 9928",narrator:"Abu Umama RA"},
    {ar:"بَشِّرُوا وَلَا تُنَفِّرُوا",fr:"Donnez de bonnes nouvelles et ne repoussez pas les gens",src:"Bukhari 69",narrator:"Abu Musa RA"},
    {ar:"إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ",fr:"La douceur n'est jamais dans une chose sans l'embellir",src:"Muslim 2594",narrator:"Aisha RA"}
  ]},
  {cat:"Foi (Imān)",icon:"🌟",items:[
    {ar:"الْإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً",fr:"La foi comporte soixante-dix et quelques branches",src:"Muslim 35",narrator:"Abu Hurayra RA"},
    {ar:"أَفْضَلُ الْإِيمَانِ أَنْ تَعْلَمَ أَنَّ اللَّهَ مَعَكَ حَيْثُمَا كُنْتَ",fr:"La meilleure partie de la foi est de savoir qu'Allah est avec toi où que tu sois",src:"Bayhaqi",narrator:"Ubada ibn As-Samit RA"},
    {ar:"مَنْ آمَنَ بِاللَّهِ وَرَسُولِهِ وَأَقَامَ الصَّلَاةَ وَصَامَ رَمَضَانَ كَانَ حَقًّا عَلَى اللَّهِ أَنْ يُدْخِلَهُ الْجَنَّةَ",fr:"Quiconque croit en Allah et Son messager, accomplit la prière et jeûne Ramadan, Allah le fera entrer au Paradis",src:"Bukhari 2790",narrator:"Abu Hurayra RA"},
    {ar:"ذَاقَ طَعْمَ الْإِيمَانِ مَنْ رَضِيَ بِاللَّهِ رَبًّا",fr:"A goûté la saveur de la foi celui qui accepte Allah comme Seigneur, l'Islam comme religion et Muhammad ﷺ comme Prophète",src:"Muslim 34",narrator:"Al-Abbas ibn Abd Al-Muttalib RA"},
    {ar:"لَا إِيمَانَ لِمَنْ لَا أَمَانَةَ لَهُ",fr:"Il n'y a pas de foi pour celui qui n'a pas la fidélité",src:"Ahmad 12567",narrator:"Anas ibn Malik RA"},
    {ar:"وَاللَّهِ لَا يُؤْمِنُ مَنْ لَا يَأْمَنُ جَارُهُ بَوَائِقَهُ",fr:"Par Allah ! Ne croit pas vraiment celui dont le voisin n'est pas à l'abri de ses méfaits",src:"Bukhari 6016",narrator:"Abu Shurayh RA"},
    {ar:"الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",fr:"Le croyant est au croyant comme une construction dont les parties se renforcent mutuellement",src:"Bukhari 481",narrator:"Abu Musa RA"},
    {ar:"إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ",fr:"Allah ne regarde pas vos formes ni vos biens, mais Il regarde vos cœurs et vos actes",src:"Muslim 2564",narrator:"Abu Hurayra RA"},
    {ar:"مَنْ أَحَبَّ أَنْ يَعْلَمَ مَا لَهُ عِنْدَ اللَّهِ فَلْيَنْظُرْ مَا لِلَّهِ عِنْدَهُ",fr:"Celui qui veut savoir ce qu'il a auprès d'Allah qu'il regarde ce qu'Allah a auprès de lui",src:"Hakim",narrator:"Aisha RA"},
    {ar:"لَنْ يَغْلِبَ عُسْرٌ يُسْرَيْنِ",fr:"Jamais une difficulté ne vaincra deux facilités",src:"Ahmad",narrator:"Ibn Mas'ud RA"}
  ]},
  {cat:"Comportement",icon:"💎",items:[
    {ar:"إِنَّ مِنْ أَخْلَصِ مَنَازِلَ الصِّدِّيقِينَ الصِّدْقَ",fr:"La vérité est parmi les rangs les plus sincères des Véridiques",src:"Ahmad",narrator:"Ibn Mas'ud RA"},
    {ar:"أَكْثِرُوا مِنَ الصَّلَاةِ عَلَيَّ يَوْمَ الْجُمُعَةِ",fr:"Multipliez les prières sur moi le jour du vendredi",src:"Bayhaqi",narrator:"Aws ibn Aws RA"},
    {ar:"مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ فَلْيَصِلْ رَحِمَهُ",fr:"Celui qui veut que sa subsistance soit abondante, qu'il maintienne les liens de parenté",src:"Bukhari 2067",narrator:"Anas ibn Malik RA"},
    {ar:"عَلَيْكَ بِالصِّدْقِ فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ",fr:"Tiens-toi à la vérité car la vérité guide vers la vertu",src:"Bukhari 6094",narrator:"Abdullah ibn Mas'ud RA"},
    {ar:"إِيَّاكُمْ وَالْكَذِبَ فَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ",fr:"Méfiez-vous du mensonge car le mensonge mène à la perversité",src:"Bukhari 6094",narrator:"Abdullah ibn Mas'ud RA"},
    {ar:"التَّائِبُ مِنَ الذَّنْبِ كَمَنْ لَا ذَنْبَ لَهُ",fr:"Celui qui se repent d'un péché est comme celui qui n'en a commis aucun",src:"Ibn Majah 4250",narrator:"Ibn Abbas RA"},
    {ar:"مَنْ تَصَبَّرَ صَبَّرَهُ اللَّهُ",fr:"Celui qui s'efforce d'être patient, Allah lui accordera la patience",src:"Bukhari 1469",narrator:"Abu Said Al-Khudri RA"},
    {ar:"أَوَّلُ مَا يُحَاسَبُ بِهِ الْعَبْدُ يَوْمَ الْقِيَامَةِ الصَّلَاةُ",fr:"La première chose pour laquelle le serviteur sera jugé au Jour de la Résurrection est la prière",src:"Tirmidhi 413",narrator:"Abu Hurayra RA"},
    {ar:"لِكُلِّ دَاءٍ دَوَاءٌ",fr:"Pour chaque maladie il y a un remède",src:"Muslim 2204",narrator:"Jabir ibn Abdullah RA"},
    {ar:"الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",fr:"La bonne parole est une aumône",src:"Bukhari 2989",narrator:"Abu Hurayra RA"}
  ]},
  {cat:"Patience & Épreuve",icon:"🌙",items:[
    {ar:"عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ",fr:"Étonnant est le cas du croyant ! Tout dans son cas est bon pour lui",src:"Muslim 2999",narrator:"Suhayb RA"},
    {ar:"مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ",fr:"Aucune fatigue, maladie, souci ou peine n'affecte un musulman, pas même l'épine qui le pique, sans qu'Allah n'expie ses fautes",src:"Bukhari 5641",narrator:"Abu Said et Abu Hurayra RA"},
    {ar:"إِنَّ عِظَمَ الْجَزَاءِ مَعَ عِظَمِ الْبَلَاءِ",fr:"La grandeur de la récompense est proportionnelle à la grandeur de l'épreuve",src:"Tirmidhi 2396",narrator:"Anas ibn Malik RA"},
    {ar:"مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُصِبْ مِنْهُ",fr:"Celui qu'Allah veut du bien pour lui, Il l'affecte d'une épreuve",src:"Bukhari 5645",narrator:"Abu Hurayra RA"},
    {ar:"مَا مِنْ مُصِيبَةٍ تُصِيبُ الْمُسْلِمَ إِلَّا كَفَّرَ اللَّهُ بِهَا عَنْهُ",fr:"Il n'y a pas d'épreuve qui touche un musulman sans qu'Allah n'expie ses fautes par elle",src:"Bukhari 5318",narrator:"Aisha RA"},
    {ar:"الصَّبْرُ الصَّبْرُ فِي أَوَّلِ الصَّدْمَةِ",fr:"La patience, la patience lors du premier choc",src:"Bukhari 1283",narrator:"Anas ibn Malik RA"},
    {ar:"إِنَّ اللَّهَ إِذَا أَحَبَّ قَوْمًا ابْتَلَاهُمْ",fr:"Quand Allah aime un peuple, Il l'éprouve",src:"Ahmad 25663",narrator:"Mahmud ibn Labid RA"},
    {ar:"الدُّعَاءُ هُوَ الْعِبَادَةُ",fr:"La supplication est l'adoration même",src:"Tirmidhi 3247",narrator:"An-Nu'man ibn Bashir RA"},
    {ar:"رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",fr:"Seigneur, pardonne-moi et accepte mon repentir, Tu es le Tout-Repentant, le Très Miséricordieux",src:"Ibn Majah",narrator:"Aisha RA"},
    {ar:"أَشَدُّ النَّاسِ بَلَاءً الْأَنْبِيَاءُ ثُمَّ الْأَمْثَلُ فَالْأَمْثَلُ",fr:"Les gens les plus éprouvés sont les prophètes, puis ceux qui leur ressemblent en vertu",src:"Tirmidhi 2398",narrator:"Sa'd ibn Abi Waqqas RA"}
  ]},
  {cat:"Science & Savoir",icon:"🌍",items:[
    {ar:"طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",fr:"La recherche du savoir est une obligation pour tout musulman",src:"Ibn Majah 224",narrator:"Anas ibn Malik RA"},
    {ar:"مَنْ خَرَجَ فِي طَلَبِ الْعِلْمِ فَهُوَ فِي سَبِيلِ اللَّهِ",fr:"Celui qui sort pour chercher le savoir est dans le chemin d'Allah",src:"Tirmidhi 2647",narrator:"Anas ibn Malik RA"},
    {ar:"إِنَّ الْعُلَمَاءَ وَرَثَةُ الْأَنْبِيَاءِ",fr:"Les savants sont les héritiers des prophètes",src:"Abu Dawud 3641",narrator:"Abu Al-Darda RA"},
    {ar:"فَضْلُ الْعَالِمِ عَلَى الْعَابِدِ كَفَضْلِ الْقَمَرِ لَيْلَةَ الْبَدْرِ عَلَى سَائِرِ الْكَوَاكِبِ",fr:"La supériorité du savant sur le simple adorateur est comme la supériorité de la pleine lune sur les étoiles",src:"Abu Dawud 3641",narrator:"Abu Al-Darda RA"},
    {ar:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي",fr:"Ô Allah, fais-moi profiter de ce que Tu m'as enseigné",src:"Tirmidhi 3599",narrator:"Abu Hurayra RA"},
    {ar:"وَمَا يَتَعَلَّمُ عَالِمٌ عِلْمًا إِلَّا ازْدَادَ مِنَ اللَّهِ خَوْفًا",fr:"Aucun savant n'acquiert une connaissance sans qu'elle n'augmente sa crainte d'Allah",src:"Ibn Majah",narrator:"Ibn Mas'ud RA"},
    {ar:"اكْتُبُوا الْعِلْمَ فَإِنَّكُمْ لَا تَحْفَظُونَهُ إِلَّا بِالْكِتَابَةِ",fr:"Écrivez le savoir car vous ne le retenez que par l'écriture",src:"Daraqutni",narrator:"Abdullah ibn Amr RA"},
    {ar:"مَنْ أَرَادَ الدُّنْيَا فَعَلَيْهِ بِالْعِلْمِ",fr:"Celui qui veut ce bas monde doit avoir le savoir, et celui qui veut l'Au-delà doit avoir le savoir",src:"Bayhaqi",narrator:"Muadh ibn Jabal RA"},
    {ar:"إِنَّ اللَّهَ لَا يَقْبِضُ الْعِلْمَ انْتِزَاعًا",fr:"Allah ne retire pas le savoir en l'arrachant aux cœurs des hommes, mais Il le retire en prenant les savants",src:"Bukhari 100",narrator:"Abdullah ibn Amr RA"},
    {ar:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",fr:"Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne",src:"Bukhari 5027",narrator:"Uthman ibn Affan RA"}
  ]}
];
var QUIZ_EASY=[
  {q:"Combien de piliers l'Islam possède-t-il ?",o:["3","4","5","6"],a:2},
  {q:"Quelle est la première sourate du Coran ?",o:["Al-Baqara","Al-Fatiha","Al-Ikhlas","Yasin"],a:1},
  {q:"Combien de fois par jour un musulman doit-il prier ?",o:["3","4","5","7"],a:2},
  {q:"Quel mois les musulmans jeûnent-ils ?",o:["Sha'ban","Rajab","Ramadan","Dhul Hijjah"],a:2},
  {q:"Comment s'appelle la ville sainte des musulmans ?",o:["Médine","Jérusalem","La Mecque","Damas"],a:2},
  {q:"Quel est le livre sacré de l'Islam ?",o:["La Bible","Le Coran","La Torah","Les Évangiles"],a:1},
  {q:"Comment dit-on paix en arabe ?",o:["Salam","Sabah","Shukran","Insha Allah"],a:0},
  {q:"Combien de sourates contient le Coran ?",o:["99","100","114","120"],a:2},
  {q:"Qu'est-ce que la Zakat ?",o:["Le jeûne","L'aumône obligatoire","La prière","Le pèlerinage"],a:1},
  {q:"Comment s'appelle la prière du matin ?",o:["Dhuhr","Asr","Fajr","Isha"],a:2},
  {q:"Quel est le 2e pilier de l'Islam ?",o:["La Zakat","La Shahada","La Salat","Le Hajj"],a:2},
  {q:"Comment s'appelle le pèlerinage à La Mecque ?",o:["Umra","Ziyara","Hijra","Hajj"],a:3},
  {q:"Que signifie Alhamdulillah ?",o:["Allah est grand","Louange à Allah","Au nom d'Allah","S'il plait à Allah"],a:1},
  {q:"Quel prophète a construit l'Arche ?",o:["Ibrahim","Moussa","Nouh","Issa"],a:2},
  {q:"Combien de fois le mot Allah apparait dans la Fatiha ?",o:["1","2","3","4"],a:0}
];
var QUIZ_MEDIUM=[
  {q:"Combien de juz contient le Coran ?",o:["20","25","30","40"],a:2},
  {q:"Quel est le nom du dernier prophète envoyé par Allah ?",o:["Ibrahim ﷺ","Issa ﷺ","Moussa ﷺ","Muhammad ﷺ"],a:3},
  {q:"Qu'est-ce que le Hadith ?",o:["Une sourate du Coran","Les paroles du Prophète ﷺ","La prière du vendredi","Le calendrier islamique"],a:1},
  {q:"Combien de rakats pour la prière du Fajr ?",o:["2","3","4","5"],a:0},
  {q:"Quelle est la dernière sourate du Coran ?",o:["Al-Falaq","An-Nas","Al-Ikhlas","Al-Fatiha"],a:1},
  {q:"Qu'est-ce que la Sunna ?",o:["Le jeûne du Ramadan","La tradition du Prophète ﷺ","La prière obligatoire","Le pèlerinage"],a:1},
  {q:"Combien de fois la Fatiha est-elle récitée par jour (5 prières) ?",o:["12","17","22","25"],a:1},
  {q:"Quel prophète a reçu les Tables de la Loi ?",o:["Ibrahim ﷺ","Daoud ﷺ","Moussa ﷺ","Souleyman ﷺ"],a:2},
  {q:"Qu'est-ce que le Minaret ?",o:["La salle de prière","La tour de la mosquée","L'autel islamique","La bibliothèque islamique"],a:1},
  {q:"Qu'est-ce que l'Adhan ?",o:["La prière collective","L'appel à la prière","Le sermon du vendredi","Le chant coranique"],a:1},
  {q:"Quel est le nom de la femme du Prophète ﷺ surnommée 'Mère des croyants' ?",o:["Fatima","Khadija","Aicha","Hafsa"],a:1},
  {q:"Combien de rakats pour la prière de Dhuhr ?",o:["2","3","4","5"],a:2},
  {q:"Qu'est-ce que la Shahada ?",o:["La prière du soir","La déclaration de foi","L'aumône","Le pèlerinage"],a:1},
  {q:"Dans quelle ville se trouve la mosquée Al-Aqsa ?",o:["La Mecque","Médine","Jérusalem","Damas"],a:2},
  {q:"Qu'est-ce que le Takbir ?",o:["«Allahu Akbar»","«SubhanAllah»","«Alhamdulillah»","«La ilaha illa Allah»"],a:0}
];
var QUIZ_HARD=[
  {q:"Combien d'années a duré la révélation du Coran ?",o:["10 ans","15 ans","23 ans","30 ans"],a:2},
  {q:"Quel était le premier nom de la ville de Médine ?",o:["Yathrib","Karbala","Taïf","Khaybar"],a:0},
  {q:"Quelle sourate est surnommée 'le cœur du Coran' ?",o:["Al-Fatiha","Al-Baqara","Yasin","Al-Kahf"],a:2},
  {q:"Combien de prophètes sont mentionnés par leur nom dans le Coran ?",o:["20","25","30","35"],a:1},
  {q:"Quel fut le premier compagnon à accepter l'Islam parmi les hommes libres adultes ?",o:["Omar ibn al-Khattab","Ali ibn Abi Talib","Abu Bakr","Uthman ibn Affan"],a:2},
  {q:"Dans quel mois du calendrier islamique la nuit de Laylat al-Qadr se trouve-t-elle ?",o:["Rajab","Sha'ban","Ramadan","Muharram"],a:2},
  {q:"Qu'est-ce que le Tawaf ?",o:["La course entre Safa et Marwa","Les 7 tours autour de la Kaaba","La prière en groupe","Le sacrifice rituel"],a:1},
  {q:"Combien d'années le Prophète ﷺ a-t-il vécu ?",o:["55 ans","60 ans","63 ans","70 ans"],a:2},
  {q:"Quelle est la sourate la plus longue du Coran ?",o:["Al-Imran","Al-Baqara","An-Nisa","Al-Maida"],a:1},
  {q:"Qu'est-ce que le Nisab en matière de Zakat ?",o:["La date limite de versement","Le seuil minimum de richesse taxable","Le taux de 2,5%","Le bénéficiaire de la Zakat"],a:1},
  {q:"Quel calife a ordonné la compilation officielle du Coran en un seul recueil ?",o:["Abu Bakr","Omar","Uthman","Ali"],a:2},
  {q:"Combien de jours dure le Hajj ?",o:["3 jours","5 jours","7 jours","10 jours"],a:1},
  {q:"Qu'est-ce que l'Isnad dans un Hadith ?",o:["Le texte du hadith","La chaîne des transmetteurs","La signification légale","La catégorie du hadith"],a:1},
  {q:"Quelle sourate commence par les lettres 'Alif Lam Mim' ?",o:["Al-Fatiha","Al-Baqara","Al-Kahf","An-Nour"],a:1},
  {q:"Quel est le nom du voyage nocturne du Prophète ﷺ vers Jérusalem puis les cieux ?",o:["Hijra","Isra wal Mi'raj","Badr","Uhud"],a:1}
];
var QUIZ=QUIZ_MEDIUM;
// Shuffle pool for no-repeat gameplay
function buildQuizPool(diff){
  var bank=diff==='easy'?QUIZ_EASY:diff==='hard'?QUIZ_HARD:QUIZ_MEDIUM;
  // Pick all 15 + shuffle, ensure 30 questions by repeating shuffled order
  var pool=bank.slice();
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t;}
  // Extend to 30 with second shuffle pass
  var pool2=bank.slice();
  for(var i2=pool2.length-1;i2>0;i2--){var j2=Math.floor(Math.random()*(i2+1));var t2=pool2[i2];pool2[i2]=pool2[j2];pool2[j2]=t2;}
  return pool.concat(pool2).slice(0,30);
}
var QUIZ_BANKS={easy:QUIZ_EASY,medium:QUIZ_MEDIUM,hard:QUIZ_HARD};
var QUIZ_SESSION=null; // Built fresh each game
var MAIN_MAP={coran:'coran',coranvideo:'coran',coranwatch:'coran',
  hadiths:'hadiths',scholars:'scholars',femmes:'femmes',prophets:'prophets',qibla:'qibla',zakat:'zakat',hijri:'hijri',quiz:'quiz',motcache:'motcache',motcroises:'motcroises',memory:'memory',verset:'verset',
  adhkar:'adhkar',tasbih:'tasbih',duas:'duas',jeune:'jeune',objectifs:'objectifs',journal:'journal',dessin:'dessin',addiction:'addiction',dons:'dons',contact:'contact',settings:'settings'
};
var PAGE_TITLE={
  dash:'Muslim Os',coran:'Coran',tracker:'Tracker',outils:'Outils',plus:'Plus',
  adhkar:'Adhkar',tasbih:'Tasbih',duas:'Douas',jeune:'Jeûne',
  hadiths:'Hadiths',scholars:'Savants',femmes:'Femmes de l\'Islam',prophets:'Les Prophètes',zakat:'Zakat',hijri:'Calendrier Hijri',
  quiz:'Quiz',motcache:'Mot Caché',motcroises:'Mots Croisés',memory:'Memory Islamique',verset:'Verset Mystère',
  objectifs:'Notes',journal:'Journal',dessin:'Dessin',shop:'Abonnements',dons:'Dons & Soutien',contact:'Contact',settings:'Paramètres'
};
var DOCK_ITEMS=[
  {id:'dash',ico:IC.home,l:'Accueil'},
  {id:'coran',ico:IC.book,l:'Coran'},
  {id:'tracker',ico:IC.chart,l:'Tracker'},
  {id:'outils',ico:IC.brain,l:'Outils'},
  {id:'plus',ico:IC.more,l:'Plus'}
];


var SB_NAV=[
  {sec:'Principal'},
  {id:'dash',ico:IC.home,l:'Accueil'},
  {id:'coran',ico:IC.book,l:'Coran'},
  {id:'tracker',ico:IC.chart,l:'Tracker'},
  {sec:'Ibadah'},
  {id:'adhkar',ico:IC.praying,l:'Adhkar'},
  {id:'tasbih',ico:IC.moon,l:'Tasbih'},
  {id:'duas',ico:IC.hand,l:'Douas'},
  {id:'jeune',ico:IC.moon,l:'Jeûne'},
  {sec:'Savoir'},
  {id:'hadiths',ico:IC.scroll,l:'Hadiths'},
  {id:'scholars',ico:IC.grad,l:'Savants'},
  {id:'femmes',ico:IC.note,l:'Femmes de l\'Islam'},
  {id:'prophets',ico:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',l:'Les Prophètes'},
  {sec:'Outils'},
  {id:'qibla',ico:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',l:'Qibla'},
  {id:'zakat',ico:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M8 12h8"/></svg>',l:'Zakat'},
  {id:'hijri',ico:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',l:'Hijri'},
  {sec:'Jeux'},
  {id:'quiz',ico:IC.brain,l:'Quiz'},
  {id:'motcache',ico:IC.text,l:'Mot Caché'},
  {id:'motcroises',ico:IC.grid,l:'Mots Croisés'},
  {id:'memory',ico:IC.brain,l:'Memory Islamique'},
  {id:'verset',ico:IC.scroll,l:'Verset du Jour'},
  {sec:'Personnel'},
  {id:'addiction', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/><path d="M9 11a3 3 0 0 1 6 0"/></svg>', l:'IA'},
  {id:'dessin',ico:IC.brush,l:'Dessin'},
  {id:'journal',ico:IC.pen,l:'Journal'},
  {sec:'App'},
  {id:'shop', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px"><path d="M2 18 L2 10 L5 13 L10 7 L14 13 L19 7 L22 10 L22 18 Z"/><path d="M4 18 L20 18 L20 21 L4 21 Z"/></svg>', l:'Abonnement'},
  {id:'dons',ico:IC.coin,l:'Dons & Soutien'},
  {id:'contact',ico:IC.msg,l:'Contact'},
  {id:'settings',ico:IC.gear,l:'Paramètres'}
,
];

// ── NAV FUNCTIONS
// Navigation stack
function setPage(html){
  var m=document.getElementById('main');if(m)m.innerHTML=html;
}
// ── SIDEBAR RENDER
// ── TOPBAR SCROLL
window.addEventListener('scroll',function(){
  var tb=document.getElementById('topbar');
  if(tb)tb.classList.toggle('scrolled',window.scrollY>10);
},{passive:true});

// ── THEME
var THEMES=[{k:'night',l:'🌙 Nuit',d:'Ciel étoilé',dot:'linear-gradient(135deg,#020510,#1A2A50)'},{k:'day',l:'☀️ Jour',d:'Ciel & lumière',dot:'linear-gradient(135deg,#87CEEB,#F5A520)'}];
function getAutoTheme(){var h=new Date().getHours();return(h>=6&&h<20)?'day':(h>=20&&h<22)?'dark':'night';}
function setTheme(t){S.theme=t;SS('theme',t);applyTheme(t);renderThemePanel();toast('Thème : '+THEMES.find(function(x){return x.k===t;}).l);}
function renderThemePanel(){
  var el=document.getElementById('themePanel');if(!el)return;el.innerHTML='';
  THEMES.forEach(function(t){
    var row=document.createElement('div');row.className='tp-row'+(S.theme===t.k?' active':'');
    row.innerHTML='<div class="tp-dot" style="background:'+t.dot+'"></div><div><div style="font-size:12px;font-weight:700">'+t.l+'</div><div style="font-size:10px;color:var(--fg2)">'+t.d+'</div></div>'+(S.theme===t.k?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':'');
    row.addEventListener('click',(function(k){return function(){setTheme(k);};})(t.k));
    el.appendChild(row);
  });
}
document.addEventListener('click',function(e){
  var p=document.getElementById('themePanel'),b=document.getElementById('themeBtn');
  if(p&&p.classList.contains('show')&&!p.contains(e.target)&&b&&!b.contains(e.target))p.classList.remove('show');
});

// ── SKY CANVAS
var skyAnim=null,skyStars=[],skyMode='night',skyClouds=[];
var moonAngle=0;
function initSky(mode){
  skyMode=mode;
  var c=document.getElementById('sky');
  c.width=window.innerWidth;c.height=window.innerHeight;
  if(mode==='night'&&!skyStars.length){
    for(var i=0;i<240;i++)skyStars.push({x:Math.random(),y:Math.random()*.9,r:.2+Math.random()*.7,tw:Math.random()*Math.PI*2,sp:.012+Math.random()*.04,mv:Math.random()>.7,vx:(Math.random()-.5)*.0002});
    var h=new Date().getHours()+new Date().getMinutes()/60;
    moonPhase=h>=20?(h-20)/9:h<=5?(h+4)/9:0;
  }
  if(mode==='day'&&!skyClouds.length){
    for(var j=0;j<7;j++)skyClouds.push({x:Math.random()*1.4-.2,y:.04+Math.random()*.3,w:.08+Math.random()*.14,h:.03+Math.random()*.035,sp:.00006+Math.random()*.0001,a:.45+Math.random()*.3});
  }
  if(skyAnim)cancelAnimationFrame(skyAnim);
  animateSky();
}
function animateSky(){
  var c=document.getElementById('sky');if(!c||!document.body.classList.contains('sky-active'))return;
  var ctx=c.ctx||(c.ctx=c.getContext('2d')),W=c.width,H=c.height;
  ctx.clearRect(0,0,W,H);
  if(skyMode==='night'){
    var bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#050505');bg.addColorStop(1,'#080808');
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    skyStars.forEach(function(s){
      s.tw+=s.sp;if(s.mv){s.x+=s.vx;if(s.x>1)s.x=0;if(s.x<0)s.x=1;}
      var a=.28+Math.sin(s.tw)*.38;
      ctx.beginPath();ctx.arc(s.x*W,s.y*H,s.r,0,Math.PI*2);
      ctx.fillStyle='rgba(200,225,255,'+a+')';ctx.fill();
    });
    moonPhase+=.00006;if(moonPhase>1)moonAngle=0;
    var mA=Math.PI+moonPhase*Math.PI,mR=Math.min(W,H)*.42;
    var mx=Math.max(26,Math.min(W-26,W/2+Math.cos(mA)*mR));
    var my=Math.max(18,Math.min(H*.7,H*.84+Math.sin(mA)*mR));
    var gl=ctx.createRadialGradient(mx,my,0,mx,my,55);gl.addColorStop(0,'rgba(160,195,255,.2)');gl.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gl;ctx.beginPath();ctx.arc(mx,my,55,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(mx,my,17,0,Math.PI*2);ctx.fillStyle='#BDD0F8';ctx.fill();
    ctx.beginPath();ctx.arc(mx+5,my,14,0,Math.PI*2);ctx.fillStyle='rgba(3,8,18,.94)';ctx.fill();
  } else {
    var sb2=ctx.createLinearGradient(0,0,0,H);sb2.addColorStop(0,'#7CC8F8');sb2.addColorStop(1,'#C8E8F8');
    ctx.fillStyle=sb2;ctx.fillRect(0,0,W,H);
    var sH=new Date().getHours()+new Date().getMinutes()/60;
    var sP=Math.max(0,Math.min(1,(sH-6)/14));
    var sA=Math.PI-sP*Math.PI,sR=Math.min(W,H)*.43;
    var sx=Math.max(26,Math.min(W-26,W/2+Math.cos(sA)*sR));
    var sy=Math.max(18,Math.min(H*.65,H*.84+Math.sin(sA)*sR));
    var sg=ctx.createRadialGradient(sx,sy,0,sx,sy,72);sg.addColorStop(0,'rgba(255,215,40,.6)');sg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,72,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(sx,sy,20,0,Math.PI*2);ctx.fillStyle='#FFD020';ctx.fill();
    skyClouds.forEach(function(cl){
      cl.x+=cl.sp;if(cl.x>1.4)cl.x=-.3;
      ctx.save();ctx.globalAlpha=cl.a;ctx.fillStyle='rgba(255,255,255,.92)';
      ctx.beginPath();ctx.ellipse(cl.x*W,cl.y*H,cl.w*W/2,cl.h*H/2,0,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(cl.x*W-cl.w*W*.2,cl.y*H+cl.h*H*.12,cl.w*W*.28,cl.h*H*.34,0,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(cl.x*W+cl.w*W*.2,cl.y*H+cl.h*H*.1,cl.w*W*.3,cl.h*H*.32,0,0,Math.PI*2);ctx.fill();
      ctx.restore();
    });
  }
  skyAnim=requestAnimationFrame(animateSky);
}
window.addEventListener('resize',function(){
  if(skyAnim){var c=document.getElementById('sky');if(c){c.width=window.innerWidth;c.height=window.innerHeight;delete c.ctx;}}
},{passive:true});

// ── AUDIO
var AU={el:null,surah:0,playing:false};
function stopAudio(){
  if(AU.el){AU.el.pause();AU.el.src='';AU.el=null;}
  AU.playing=false;AU.surah=0;AU.loaded=false;
  var bar=document.getElementById('audioBar');if(bar)bar.classList.remove('show');
  closeFP();updateAudioUI();
}
function seekA(d){if(!AU.el)return;AU.el.currentTime=Math.max(0,Math.min(AU.el.duration||0,AU.el.currentTime+d));}
function seekClick(e,el){if(!AU.el||!AU.el.duration)return;var r=el.getBoundingClientRect();AU.el.currentTime=((e.clientX-r.left)/r.width)*AU.el.duration;}
function prevSurah(){if(!AU.surah)return;var n=Math.max(1,AU.surah-1);if(AU.el){AU.el.pause();AU.el=null;}AU.playing=false;playAudio(n);}
function nextSurah(){if(!AU.surah)return;var n=Math.min(114,AU.surah+1);if(AU.el){AU.el.pause();AU.el=null;}AU.playing=false;playAudio(n);}
function syncAudio(){
  if(!AU.el)return;
  var p=AU.el.duration?(AU.el.currentTime/AU.el.duration*100):0;
  ['aProgFill','fpProgFill','qvProg'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.width=p+'%';});
  ['aCur','fpCur'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=fmtT(AU.el.currentTime);});
  ['aDur','fpDur'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=fmtT(AU.el.duration);});
  var timeEl=document.getElementById('qvTime');
  if(timeEl) timeEl.textContent = fmtT(AU.el.currentTime)+' / '+fmtT(AU.el.duration);

  // Synchronisation des sous‑titres via les timings réels
  if(QV_STATE && QV_STATE.verses && QV_STATE.verses.length>0){
    var ct=AU.el.currentTime;
    var found=false;
    for(var i=0;i<QV_STATE.verses.length;i++){
      var v=QV_STATE.verses[i];
      if(ct>=v.start && ct<v.end){
        var subsEl=document.getElementById('qvSubs');
        if(subsEl) _qvShowSub(v, subsEl);
        // Surbrillance dans la liste
        document.querySelectorAll('#qvVersesList > div').forEach(function(el){el.style.background='';});
        var active=document.getElementById('qv_v_'+v.idx);
        if(active) active.style.background='rgba(44,155,94,.08)';
        found=true;
        break;
      }
    }
    if(!found){
      var subsEl=document.getElementById('qvSubs');
      if(subsEl) subsEl.innerHTML='';
    }
  }
}

// ── HELPERS
function fmtT(s){if(!s||!isFinite(s))return'0:00';return Math.floor(s/60)+':'+(Math.floor(s%60)+'').padStart(2,'0');}
var MONTHS_FR=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
var HM_NAMES=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Thani','Rajab','Sha\'ban','Ramadan','Shawwal','Dhul Qi\'dah','Dhul Hijjah'];
var SL_NAMES=['Fajr','Dhuhr','Asr','Maghrib','Isha'];

// Icônes SVG pour les prières (remplacement des émojis 🌅 ☀️ ⛅ 🌇 🌙)
var SL_ICONS=[
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
];

var DAY_NAMES=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
function playBell(){}
function modal(html,id){
  id=id||'_modal';
  var bg=document.createElement('div');bg.className='modal-bg';bg.id=id;
  bg.innerHTML=html;
  bg.addEventListener('click',function(e){if(e.target===bg)bg.remove();});
  document.body.appendChild(bg);
  return bg;
}
function closeModal(id){var e=document.getElementById(id||'_modal');if(e)e.remove();}
// Autocomplete
var _acTimer=null;
// Prayer loader
// Auth

function triggerGoogle(){try{google.accounts.id.prompt();}catch(e){toast('Configurez Google Client ID');}}
function loginEmail(){
  var e=document.getElementById('au_e'),p=document.getElementById('au_p');
  if(!e||!e.value.trim()){toast('Email requis');return;}
  var uid='u_'+btoa(e.value.trim()).replace(/[+=]/g,'');
  var stored=LS('user_'+uid,null);
  if(!stored){toast('Compte introuvable');return;}
  if(stored.pass&&p.value!==stored.pass){toast('Mot de passe incorrect');return;}
  loginUser(stored);
}
function registerEmail(){
  var e=document.getElementById('au_e'),p=document.getElementById('au_p');
  if(!e||!e.value.trim()){toast('Email requis');return;}
  var uid='u_'+btoa(e.value.trim()).replace(/[+=]/g,'');
  var user={id:uid,name:e.value.split('@')[0],email:e.value.trim(),pass:p?p.value:'',avatar:''};
  SS('user_'+uid,user);loginUser(user);
}
function loginUser(user){S.user=user;SS('user',user);closeModal();updateUserUI();toast('Bienvenue '+user.name+' 👋');}
function logoutUser(){S.user=null;SS('user',null);updateUserUI();toast('Déconnecté');}
function updateUserUI(){
  var btn=document.getElementById('userBtn');if(!btn)return;
  if(S.user){
    if(S.user.avatar){btn.innerHTML='<img class="user-av" src="'+S.user.avatar+'" alt="">';}
    else{btn.innerHTML='<div style="width:22px;height:22px;border-radius:50%;background:var(--gold-grad);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#fff">'+S.user.name.charAt(0).toUpperCase()+'</div>';}
    btn.onclick=function(e){e.stopPropagation();showUserDropdown(btn);};
  }else{
    btn.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    btn.onclick=function(e){e.stopPropagation();showUserDropdown(btn);};
  }
}
function showUserDropdown(anchor){
  // Remove existing dropdown
  var existing=document.getElementById('_userDrop');if(existing)existing.remove();
  var drop=document.createElement('div');drop.id='_userDrop';
  drop.style.cssText='position:fixed;z-index:9999;background:var(--bg2);border:1px solid var(--border2);border-radius:14px;box-shadow:0 8px 40px rgba(0,0,0,.45);min-width:200px;overflow:hidden;animation:pgIn .14s ease';
  var rect=anchor.getBoundingClientRect();
  drop.style.top=(rect.bottom+6)+'px';
  drop.style.right=(window.innerWidth-rect.right)+'px';
  var header='';
  if(S.user){
    header='<div style="padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px">'
      +(S.user.avatar?'<img src="'+S.user.avatar+'" style="width:36px;height:36px;border-radius:50%;border:2px solid var(--gold)" alt="">':'<div style="width:36px;height:36px;border-radius:50%;background:var(--gold-grad);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;color:#fff">'+S.user.name.charAt(0).toUpperCase()+'</div>')
      +'<div><div style="font-weight:800;font-size:13px">'+S.user.name+'</div><div style="font-size:11px;color:var(--fg2)">'+S.user.email+'</div></div>'
      +'</div>';
  }else{
    header='<div style="padding:14px 16px;border-bottom:1px solid var(--border)"><div style="font-weight:700;font-size:13px">Non connecté</div><div style="font-size:11px;color:var(--fg2)">Créez un compte pour synchroniser</div></div>';
  }
  drop.innerHTML=header;
  var items=[];
  if(S.user){
    items.push({ico:'✏️',l:'Modifier le profil',fn:function(){drop.remove();showEditProfile();}});
  }
  items.push({ico:'⚙️',l:'Paramètres',fn:function(){drop.remove();navSub('settings');}});
  if(S.user){
    items.push({ico:'🚪',l:'Se déconnecter',fn:function(){drop.remove();logoutUser();},red:true});
  }else{
    items.push({ico:'🔑',l:'Se connecter',fn:function(){drop.remove();showAuthPage('login');}});
    items.push({ico:'📝',l:'Créer un compte',fn:function(){drop.remove();showAuth();}});
  }
  items.forEach(function(item){
    var d=document.createElement('div');
    d.style.cssText='display:flex;align-items:center;gap:10px;padding:11px 16px;cursor:pointer;font-size:13px;font-weight:600;transition:.1s;color:'+(item.red?'var(--red)':'var(--fg0)');
    d.innerHTML='<span style="font-size:16px;width:20px;text-align:center">'+item.ico+'</span>'+item.l;
    d.addEventListener('click',item.fn);
    d.addEventListener('mouseover',function(){this.style.background='var(--bg3)';});
    d.addEventListener('mouseout',function(){this.style.background='';});
    drop.appendChild(d);
  });
  document.body.appendChild(drop);
  // Close on outside click
  setTimeout(function(){
    document.addEventListener('click',function closeDrop(e){if(!drop.contains(e.target)){drop.remove();document.removeEventListener('click',closeDrop);}});
  },10);
}
function showEditProfile(){
  var html='<div class="modal"><div class="modal-title">Modifier le profil</div><div class="modal-sub">Changer le nom affiché</div>'
    +'<input class="input" id="ep_name" placeholder="Votre nom" value="'+(S.user?S.user.name:'')+'" style="margin-bottom:14px">'
    +'<div style="display:flex;gap:8px"><button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Annuler</button>'
    +'<button class="btn btn-primary" style="flex:1" onclick="saveProfile()">Enregistrer</button></div></div>';
  modal(html);
}
function saveProfile(){
  var n=document.getElementById('ep_name');if(!n||!n.value.trim())return toast("Nom requis");
  if(S.user){S.user.name=n.value.trim();SS('user',S.user);SS('user_'+S.user.id,S.user);}
  closeModal();updateUserUI();toast('Profil mis à jour ✓');
}





var AYAHS=[
{ar:"إِنَّ مَعَ الْعُسْرِ يُسْرًا",fr:"Certes, avec la difficulté vient la facilité",ref:"Ash-Sharh 94:6"},
{ar:"فَاذْكُرُونِي أَذْكُرْكُمْ",fr:"Souvenez-vous de Moi, Je me souviendrai de vous",ref:"Al-Baqara 2:152"},
{ar:"وَتَوَكَّلْ عَلَى اللَّهِ",fr:"Et place ta confiance en Allah",ref:"Al-Ahzab 33:3"},
{ar:"وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",fr:"Quiconque craint Allah, Il lui donnera une issue",ref:"At-Talaq 65:2"},
{ar:"فَاصْبِرْ صَبْرًا جَمِيلًا",fr:"Patiente d'une belle patience",ref:"Al-Ma'arij 70:5"},
{ar:"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",fr:"Allah nous suffit, quel excellent Protecteur",ref:"Al-Imran 3:173"},
{ar:"وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",fr:"Ton Seigneur t'accordera Ses faveurs et tu seras satisfait",ref:"Ad-Duha 93:5"}
];

function refreshDashVerse() {
  S.dashAyahIdx = Math.floor(Math.random() * AYAHS.length);
  // Appeler pgDash seulement si elle existe déjà
  if (typeof pgDash === 'function') pgDash();
}

function getWeekKeyFor(d){var dow=d.getDay(),diff=d.getDate()-dow+(dow===0?-6:1);var dd=new Date(d);dd.setDate(diff);return dd.toISOString().split('T')[0];}

// ── DASHBOARD

function makeSbItem(item,active){if(item.sec){var s=document.createElement('div');s.className='sb-sec';s.textContent=item.sec;return s;}var d=document.createElement('button');d.className='sb-item'+(active?' active':'');d.setAttribute('data-id',item.id||'');if(item.id==='shop')d.style.cssText='display:flex;align-items:center;gap:10px;padding:9px 12px 9px 16px;margin:8px 8px 4px;border-radius:10px;cursor:pointer;font-size:13.5px;font-weight:700;color:var(--gold2);background:var(--gold-bg);border:1px solid rgba(123,159,212,.2);transition:.15s;width:calc(100% - 16px);font-family:var(--font);text-align:left';var ico=document.createElement('span');ico.className='sb-ico';ico.innerHTML=item.ico||'';var lbl=document.createElement('span');lbl.textContent=item.l||'';d.appendChild(ico);d.appendChild(lbl);d.addEventListener('click',function(){navFromSb(item.id);closeMob&&closeMob();});return d;}
// ── CORAN
function pgSurahReader(n){
  var s=SOURATES[n-1];if(!s){S.surah=null;return pgCoran();}
  var m=getMain();
  var p=document.createElement('div');p.className='page';
  var hdr=document.createElement('div');hdr.className='sub-hdr';
  var back=document.createElement('button');back.className='back';back.innerHTML='← Sourates';
  back.addEventListener('click',function(){S.surah=null;pgCoran();});hdr.appendChild(back);
  var info=document.createElement('div');info.style.cssText='flex:1;text-align:center';
  info.innerHTML='<div style="font-weight:800;font-size:14px">'+s.fr+'</div><div style="font-size:10px;color:var(--fg2)">'+s.ph+' · '+s.v+' versets</div>';
  hdr.appendChild(info);
  var pb=document.createElement('button');pb.className='btn btn-primary btn-sm';pb.innerHTML='▶ Écouter';
  pb.addEventListener('click',function(){playAudio(n);openFP();});hdr.appendChild(pb);
  p.appendChild(hdr);
  var bism=document.createElement('div');bism.style.cssText='padding:16px 20px;text-align:center;background:var(--bg1);border-bottom:1px solid var(--border)';
  bism.innerHTML='<div style="font-family:var(--font-ar);font-size:1.3rem;direction:rtl;color:var(--gold2);line-height:3">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>';
  p.appendChild(bism);
  var vc=document.createElement('div');vc.id='versesWrap';
  vc.innerHTML='<div style="padding:30px;text-align:center;color:var(--fg2)">Chargement...</div>';
  p.appendChild(vc);
  var pad=document.createElement('div');pad.style.cssText='height:130px';p.appendChild(pad);
  m.innerHTML='';m.appendChild(p);
  Promise.all([
    fetch('https://api.alquran.cloud/v1/surah/'+n).then(function(r){return r.json();}),
    fetch('https://api.alquran.cloud/v1/surah/'+n+'/fr.hamidullah').then(function(r){return r.json();})
  ]).then(function(res){
    var ar=res[0].data,fr=res[1].data;
    if(!ar||!ar.ayahs){vc.innerHTML='<div style="padding:20px;text-align:center;color:var(--fg2)">Connexion requise.</div>';return;}
    var g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:1fr 1fr;width:100%';
    ar.ayahs.forEach(function(v,i){
      var frV=fr&&fr.ayahs?fr.ayahs[i]:null;
      var arDiv=document.createElement('div');
      arDiv.style.cssText='padding:18px 20px;text-align:right;direction:rtl;font-family:var(--font-ar);font-size:1.3rem;line-height:2.8;color:var(--fg0);border-right:1px solid var(--border);border-bottom:1px solid var(--border);background:var(--bg1)';
      arDiv.innerHTML='<div style="font-size:8px;color:var(--gold);font-weight:700;direction:ltr;text-align:left">'+v.numberInSurah+'</div>'+v.text;
      var frDiv=document.createElement('div');
      frDiv.style.cssText='padding:18px 20px;font-size:15px;line-height:1.9;color:var(--fg1);border-bottom:1px solid var(--border)';
      frDiv.innerHTML='<div style="font-size:8px;color:var(--gold);font-weight:700;margin-bottom:4px">'+v.numberInSurah+'</div>'+(frV?frV.text:'—');
      g.appendChild(arDiv);g.appendChild(frDiv);
    });
    vc.innerHTML='';vc.appendChild(g);
    if(window.innerWidth<768)g.style.gridTemplateColumns='1fr';
  }).catch(function(){vc.innerHTML='<div style="padding:20px;text-align:center;color:var(--fg2)">Connexion requise.</div>';});
  if(AU.surah!==n)setTimeout(function(){playAudio(n);},80);
}

// ── TRACKER
// ── OUTILS
// ── ADHKAR
var AM=[
{ar:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ",ph:"Asbahna wa asbahal-mulku lillah",fr:"Nous nous sommes éveillés et la royauté appartient à Allah",n:1},
{ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"SubhanAllahi wa bihamdihi",fr:"Gloire et louange à Allah",n:100},
{ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ",ph:"La ilaha illAllahu wahdahu",fr:"Nulle divinité sauf Allah, Seul sans associé",n:10},
{ar:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ",ph:"Bismillahi alladhi la yadurru",fr:"Au nom d'Allah, rien ne peut nuire avec Son nom",n:3},
{ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ",ph:"Allahumma inni as'alukal-afiya",fr:"Ô Allah, je Te demande le bien-être",n:3},
{ar:"رَضِيتُ بِاللَّهِ رَبًّا",ph:"Raditu billahi rabban",fr:"J'agrée Allah comme Seigneur et l'Islam comme religion",n:3},
{ar:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ",ph:"Audhu bikalimati-llahi at-tammati",fr:"Je cherche refuge dans les paroles parfaites d'Allah",n:3},
{ar:"اللَّهُمَّ عَافِنِي فِي بَدَنِي",ph:"Allahumma afini fi badani",fr:"Ô Allah, préserve-moi en mon corps, en mon ouïe et en ma vue",n:3},
{ar:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ",ph:"Hasbiyallahu la ilaha illa huwa",fr:"Allah me suffit, il n'y a de divinité que Lui",n:7},
{ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ",ph:"Allahumma inni audhu bika minal-hammi",fr:"Ô Allah, je me réfugie en Toi contre l'anxiété",n:1}
];
var AS=[
{ar:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ",ph:"Amsayna wa amsal-mulku lillah",fr:"Nous voilà au soir et la royauté appartient à Allah",n:1},
{ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"SubhanAllahi wa bihamdihi",fr:"Gloire et louange à Allah",n:100},
{ar:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ",ph:"Audhu bikalimati-llahi at-tammati",fr:"Je cherche refuge dans les paroles parfaites d'Allah",n:3},
{ar:"اللَّهُمَّ بِكَ أَمْسَيْنَا",ph:"Allahumma bika amsayna",fr:"Ô Allah, par Toi nous entrons dans le soir",n:1},
{ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ",ph:"Allahumma inni as'alukal-afiya",fr:"Ô Allah, je Te demande le bien-être",n:3},
{ar:"اللَّهُمَّ عَافِنِي فِي بَدَنِي",ph:"Allahumma afini fi badani",fr:"Ô Allah, préserve-moi en mon corps",n:3},
{ar:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ",ph:"Hasbiyallahu la ilaha illa huwa",fr:"Allah me suffit, il n'y a de divinité que Lui",n:7}
];
var TP_LIST=[
{l:"SubhanAllah",ar:"سُبْحَانَ اللَّهِ",t:33},
{l:"Alhamdulillah",ar:"الْحَمْدُ لِلَّهِ",t:33},
{l:"Allahu Akbar",ar:"اللَّهُ أَكْبَرُ",t:34},
{l:"La ilaha illAllah",ar:"لَا إِلَهَ إِلَّا اللَّهُ",t:100},
{l:"Astaghfirullah",ar:"أَسْتَغْفِرُ اللَّهَ",t:100},
{l:"Libre",ar:"",t:Infinity}
];
// ── TASBIH
// ── JEUNE
function showFastPicker(){
  var html='<div class="modal"><div class="modal-title">Aller à une date</div><div class="modal-sub">Choisir mois et année</div>'
    +'<select class="input" id="fp_m" style="margin-bottom:10px">'
    +MONTHS_FR.map(function(m,i){return'<option value="'+i+'"'+(i===S.fastMonth?' selected':'')+'>'+m+'</option>';}).join('')
    +'</select>'
    +'<input class="input" type="number" id="fp_y" value="'+S.fastYear+'" style="margin-bottom:16px">'
    +'<div style="display:flex;gap:8px"><button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Annuler</button>'
    +'<button class="btn btn-primary" style="flex:1" onclick="applyFastDate()">Aller</button></div></div>';
  modal(html);
}
function applyFastDate(){
  var m=document.getElementById('fp_m'),y=document.getElementById('fp_y');
  if(m)S.fastMonth=parseInt(m.value);if(y)S.fastYear=parseInt(y.value)||S.fastYear;
  SS('fastMonth',S.fastMonth);SS('fastYear',S.fastYear);closeModal();pgJeune();
}

// ── HADITHS

function _toggleHadithBM(btn){
  var key=btn.getAttribute('data-bm');
  var bm=LS('hadithBM',{});
  if(bm[key]){delete bm[key];btn.style.color='var(--fg3)';toast('Marque-page retiré');}
  else{bm[key]={key:key,date:Date.now()};btn.style.color='var(--gold)';toast('Marque-page ajouté !');}
  SS('hadithBM',bm);
}
var FEMMES_PROPHETE = [
  {
    name: "Khadijah bint Khuwaylid",
    ar: "خديجة بنت خويلد",
    title: "Mère des croyants",
    dates: "555–620",
    desc: "Première épouse du Prophète ﷺ et première croyante de l'Islam. Femme d'affaires respectée, elle proposa le mariage à Muhammad. Elle le soutint lors de la première révélation en lui disant : 'Réjouis-toi ! Par Allah, Il ne t'humiliera jamais.' Elle mourut avant l'Hégire. Le Prophète ﷺ l'aima profondément toute sa vie.",
    icon: "💛",
    virtues: "Khadijah fut la première à croire au message, elle mit sa fortune au service de l'Islam et fut un soutien moral indéfectible. Le Prophète ﷺ dit d'elle : 'Elle a cru en moi quand les gens mécroyaient, elle m'a soutenu financièrement quand les gens me privaient, et Allah m'a accordé des enfants d'elle alors qu'Il ne m'en a pas accordé d'autres femmes.'",
    works: "Soutien financier et logistique de la da'wa naissante, protection sociale, éducation de ses filles.",
    role: "Première épouse, première croyante, pilier de la mission prophétique à La Mecque.",
    quotes: "Par Celui qui détient mon âme, j'espère que tu seras le prophète de cette communauté. (Hadith)"
  },
  {
    name: "Sawdah bint Zam'ah",
    ar: "سودة بنت زمعة",
    title: "Mère des croyants",
    dates: "?–674",
    desc: "Deuxième épouse du Prophète ﷺ, veuve qui avait souffert pour l'Islam. Femme généreuse connue pour son humour. Elle céda sa nuit au Prophète ﷺ à Aisha par amour pour lui.",
    icon: "🌿",
    virtues: "Patiente, généreuse, elle sacrifia son propre confort pour préserver l'harmonie familiale. Elle avait un sens de l'humour qui plaisait au Prophète.",
    works: "Transmission de hadiths, charité discrète.",
    role: "Deuxième épouse, elle offrit sa nuit à Aisha pour que le Prophète soit auprès de celle qu'il aimait le plus après Khadijah.",
    quotes: "Ô Messager d'Allah, je te donne ma nuit à Aisha, car je ne cherche que la satisfaction d'Allah. (Hadith)"
  },
  {
    name: "Aisha bint Abi Bakr",
    ar: "عائشة بنت أبي بكر",
    title: "Mère des croyants · Al-Siddiqah",
    dates: "613–678",
    desc: "Troisième épouse et la plus aimée du Prophète ﷺ après Khadijah. Savante exceptionnelle : elle transmit plus de 2 000 hadiths. Les Compagnons venaient la consulter sur les questions les plus complexes. Elle dirigea la Bataille du Chameau. Elle est surnommée 'la Véridique'.",
    icon: "⭐",
    virtues: "Grande savante, mémoire prodigieuse, elle fut une référence juridique et théologique. Le Prophète ﷺ dit : 'Prenez la moitié de votre religion de cette femme au teint clair (Aisha).'",
    works: "Transmission de plus de 2 000 hadiths, tafsir, fiqh, histoire. Ses élèves furent les plus grands savants de Médine.",
    role: "Épouse, savante, enseignante, conseillère politique. Elle joua un rôle majeur dans la transmission du savoir islamique.",
    quotes: "Le Prophète ﷺ m'a dit : 'Aisha, voici Jibril qui te salue.' Je répondis : 'Et sur lui la paix et la miséricorde d'Allah.' (Hadith)"
  },
  {
    name: "Hafsah bint Omar",
    ar: "حفصة بنت عمر",
    title: "Mère des croyants",
    dates: "605–665",
    desc: "Fille du calife Omar ibn Al-Khattab. Veuve confiée au Prophète ﷺ par son père. Savante qui maîtrisait la lecture et l'écriture — chose rare à l'époque. Le premier manuscrit officiel du Coran lui fut confié après sa compilation sous Abu Bakr.",
    icon: "📖",
    virtues: "Elle était lettrée, pieuse et jalouse de sa foi. Le Prophète ﷺ la répudia puis la reprit sur ordre d'Allah, montrant ainsi son rang élevé.",
    works: "Gardienne du manuscrit original du Coran (Mushaf). Transmission de hadiths.",
    role: "Gardienne du Coran, elle préserva le texte sacré jusqu'à sa compilation définitive sous Uthman.",
    quotes: "Le Prophète ﷺ m'a dit : 'Hafsah, crains Allah, car la piété est la meilleure des provisions.' (Hadith)"
  },
  {
    name: "Zaynab bint Khuzaymah",
    ar: "زينب بنت خزيمة",
    title: "Mère des croyants · Mère des pauvres",
    dates: "?–625",
    desc: "Surnommée 'Mère des pauvres' pour sa générosité légendaire. Elle mourut peu après son mariage avec le Prophète ﷺ, de son vivant. Elle fut parmi les premières à embrasser l'Islam.",
    icon: "💚",
    virtues: "Extrêmement charitable, elle nourrissait les indigents et les orphelins. Sa générosité était proverbiale.",
    works: "Soutien aux pauvres, actions caritatives.",
    role: "Épouse du Prophète, modèle de charité. Elle incarne la compassion envers les plus démunis.",
    quotes: "Le Prophète ﷺ a dit à son sujet : 'Elle est la mère des pauvres, car elle ne les laissait jamais partir les mains vides.' (Hadith)"
  },
  {
    name: "Umm Salamah Hind",
    ar: "أم سلمة هند",
    title: "Mère des croyants",
    dates: "596–683",
    desc: "Veuve du martyr Abu Salamah. Femme de grande sagesse : le Prophète ﷺ la consultait souvent. C'est elle qui, lors de la trêve d'Al-Hudaybiyah, conseilla au Prophète de procéder lui-même au sacrifice pour encourager les Compagnons hésitants.",
    icon: "🌺",
    virtues: "Très intelligente et perspicace, elle était une conseillère avisée. Sa patience dans l'épreuve (perte de son premier mari) fut récompensée par son mariage avec le Prophète.",
    works: "Conseils politiques et juridiques, transmission de hadiths.",
    role: "Conseillère du Prophète, elle joua un rôle décisif lors du traité d'Al-Hudaybiyah.",
    quotes: "Ô Messager d'Allah, lève-toi et sacrifie ton offrande sans parler à personne, et ils te suivront. (Hadith)"
  },
  {
    name: "Zaynab bint Jahsh",
    ar: "زينب بنت جحش",
    title: "Mère des croyants",
    dates: "590–641",
    desc: "Cousine du Prophète ﷺ, son mariage est mentionné dans le Coran (33:37). Connue pour sa piété, ses prières nocturnes et sa générosité. Elle disait avec fierté : 'C'est Allah qui m'a mariée du haut des cieux.'",
    icon: "🌸",
    virtues: "Très pieuse, elle jeûnait souvent et passait ses nuits en prière. Elle était réputée pour sa générosité et sa bonté envers les pauvres.",
    works: "Œuvres de charité, prières surérogatoires, transmission de hadiths.",
    role: "Épouse mentionnée dans le Coran, symbole de l'obéissance à Allah. Son mariage abolit l'adoption préislamique.",
    quotes: "Mon mariage a été célébré dans les cieux avant de l'être sur terre. (Hadith)"
  },
  {
    name: "Juwayriyah bint Al-Harith",
    ar: "جويرية بنت الحارث",
    title: "Mère des croyants",
    dates: "608–673",
    desc: "Son mariage avec le Prophète ﷺ entraîna la libération de 100 familles de son clan. Le Prophète ﷺ dit qu'il n'y avait pas de femme plus bénite pour son peuple qu'elle.",
    icon: "🕊️",
    virtues: "Sa foi profonde et sa noblesse d'âme touchèrent le Prophète. Elle fut un instrument de libération pour tout un clan.",
    works: "Prière, dhikr abondant, charité.",
    role: "Épouse bénie, son mariage eut un impact social immense en libérant les captifs de son peuple.",
    quotes: "Le Prophète ﷺ lui dit : 'Veux-tu que je te donne mieux que cela ?' Elle répondit oui, et il l'épousa, libérant ainsi son peuple. (Hadith)"
  },
  {
    name: "Umm Habibah Ramlah",
    ar: "أم حبيبة رملة",
    title: "Mère des croyants",
    dates: "589–666",
    desc: "Fille d'Abu Sufyan. Elle migra en Abyssinie et résista aux pressions pour apostasier. Le Prophète ﷺ lui demanda en mariage par lettre tandis qu'elle était encore en exil. Femme de conviction remarquable.",
    icon: "🦅",
    virtues: "Sa foi inébranlable face à l'adversité (exil, mort de son premier mari) força l'admiration. Elle refusa de retourner auprès de son père polythéiste.",
    works: "Transmission de hadiths, éducation de ses enfants.",
    role: "Épouse exilée, symbole de fidélité et de patience. Son mariage renforça les liens avec les Quraysh après l'Islam.",
    quotes: "Le Prophète ﷺ envoya le Negus pour conclure le mariage, et il dit : 'Elle est ma femme dans ce monde et dans l'au-delà.' (Hadith)"
  },
  {
    name: "Safiyyah bint Huyayy",
    ar: "صفية بنت حيي",
    title: "Mère des croyants",
    dates: "612–670",
    desc: "D'origine juive, descendante du Prophète Aaron ﷺ. Elle embrassa l'Islam de tout son cœur. Femme de haute noblesse qui répondit avec dignité aux provocations sur ses origines.",
    icon: "🌟",
    virtues: "D'une beauté remarquable et d'une grande noblesse de caractère, elle convertit son amour pour le Prophète en une foi sincère. Elle était très attachée à la Sunna.",
    works: "Transmission de hadiths, œuvres de bienfaisance.",
    role: "Épouse d'origine noble, elle montra que l'Islam transcende les lignées. Le Prophète la défendit toujours contre les jalousies.",
    quotes: "Le Prophète ﷺ lui dit : 'Tu es la fille d'un prophète (Aaron), et ton oncle est un prophète (Moïse), et tu es l'épouse d'un prophète.' (Hadith)"
  },
  {
    name: "Maymunah bint Al-Harith",
    ar: "ميمونة بنت الحارث",
    title: "Mère des croyants",
    dates: "594–673",
    desc: "Dernière épouse du Prophète ﷺ, sœur de lait du Prophète ﷺ selon certaines sources. Connue pour sa générosité, sa piété et sa connaissance. Elle mourut à l'endroit même où elle s'était mariée.",
    icon: "🌙",
    virtues: "Très pieuse et dévouée, elle était réputée pour sa douceur et sa proximité avec le Prophète. Elle transmit plusieurs hadiths.",
    works: "Transmission de hadiths, maintien des liens familiaux.",
    role: "Dernière épouse, elle fut un témoin privilégié des dernières années du Prophète. Sa vie illustre la simplicité et la piété.",
    quotes: "Le Prophète ﷺ a dit : 'Maymunah est une femme de bien, elle maintient les liens de parenté.' (Hadith)"
  }
];

var GRANDES_FEMMES=[
  {name:"Fatimah Az-Zahra",ar:"فاطمة الزهراء",era:"Compagnon",dates:"605–632",
   desc:"Fille bien-aimée du Prophète ﷺ, épouse d'Ali ibn Abi Talib et mère d'Al-Hassan et Al-Hussein. Surnommée 'Az-Zahra' (la Brillante) et 'Sayyidatu Nisa Al-Alamin' (Maîtresse des femmes des mondes). Elle mourut 6 mois après son père. Sa patience face à l'adversité est légendaire.",
   virtues:"Connue pour sa piété exceptionnelle, sa générosité envers les pauvres et son attachement constant à la prière. Elle jeûnait souvent et passait ses nuits en adoration. Le Prophète ﷺ dit : 'Fatimah est une partie de moi. Ce qui la blesse me blesse.'",
   role:"Elle est le modèle de la femme musulmane parfaite : fille dévouée, épouse fidèle, mère aimante et femme de foi. Sa vie témoigne que la véritable noblesse réside dans la piété.",
   quote:"La plus chère des paroles à Allah est Subhan Allah wa bihamdihi.",icon:"🌹",dates_mort:632},
  {name:"Asma bint Abi Bakr",ar:"أسماء بنت أبي بكر",era:"Compagnon",dates:"595–693",
   desc:"Surnommée 'Dhatul Nitaqayn' (Celle aux deux ceintures) pour avoir fendu sa ceinture pour aider le Prophète ﷺ lors de l'Hégire. Femme courageuse qui vivait à 100 ans avec toute sa lucidité. Elle encouragea son fils Abd Allah ibn Az-Zubayr à mourir avec honneur.",icon:"⚔️",dates_mort:693,
   virtues:"Surnommee Dhatul Nitaqayn (Celle aux deux ceintures). Connue pour son courage, sa generosite et sa fermete face a l adversite. Elle vecut jusqu a 100 ans et ne perdit jamais un oeil ni une dent.",
   role:"Elle a joue un role crucial dans l Hegire en portant de la nourriture au Prophete et a Abu Bakr. Mere d Abdullah ibn Al-Zubayr, elle l encouragea a mourir noblement plutot que de capituler.",
   quote:"Mon fils, si tu es dans le vrai, fais ce que tu as decide. Ne meurs pas comme un esclave."},
  {name:"Sumayyah bint Khayyat",ar:"سمية بنت خياط",era:"Compagnon",dates:"?–615",
   desc:"Première martyre de l'Islam. Elle fut torturée avec son fils Ammar et son mari Yassir pour avoir refusé d'apostasier. Le Prophète ﷺ passait devant eux et disait : 'Patience famille de Yassir, votre rendez-vous est le Paradis.' Elle fut tuée par Abu Jahl.",icon:"🏆",dates_mort:615,
   virtues:"Premiere martyre de l Islam. Femme d une foi inebralable qui refusa de renier sa foi meme sous la torture la plus severe.",
   role:"Son martyre est un pilier de l histoire islamique. Elle symbolise la dignite, la force de foi et le sacrifice supreme pour Allah.",
   quote:"Je temoigne qu il n y a de dieu qu Allah, et que Muhammad est Son messager. (Ses dernieres paroles)"},
  {name:"Rufayda Al-Aslamiyah",ar:"رفيدة الأسلمية",era:"Compagnon",dates:"?–?",
   desc:"Considérée comme la première infirmière de l'Islam. Elle dressa une tente dans la mosquée du Prophète ﷺ pour soigner les blessés lors des batailles. Elle forma d'autres femmes aux soins médicaux. Pionnière de la médecine islamique.",icon:"🏥",dates_mort:640,
   virtues:"Premiere infirmiere de l Islam. Dotee d une compassion exceptionnelle et d un savoir medical. Elle soignait les blesses sans distinction.",
   role:"Elle installa sa tente-hopital pres de la mosquee du Prophete et forma d autres femmes aux soins medicaux. Precurseure de la medecine islamique.",
   quote:"Je suis au service d Allah en servant Ses serviteurs malades."},
  {name:"Nusaybah bint Ka'b",ar:"نسيبة بنت كعب",era:"Compagnon",dates:"?–634",
   desc:"Guerrière légendaire qui combattit dans plusieurs batailles. Lors de la Bataille d'Uhud, elle protégea le Prophète ﷺ de son corps et reçut 12 blessures. Le Prophète ﷺ dit : 'Où que je me tourne, je vois Nusaybah combattre pour me défendre.'",icon:"🛡️",dates_mort:634,
   virtues:"Guerriere exceptionnelle et femme de grande foi. Elle combattit lors de la bataille d Uhud et protegea le Prophete de son propre corps, recevant 12 blessures.",
   role:"Symbole du courage feminin en Islam. Le Prophete dit d elle : Ou que je regardais lors d Uhud, je voyais Nusaybah combattre pour me proteger.",
   quote:"O Messager d Allah, je te protegerai tant que j aurai de la force."},
  {name:"Khawlah bint Al-Azwar",ar:"خولة بنت الأزور",era:"Compagnon",dates:"?–640",
   desc:"L'une des plus grandes guerrières de l'histoire islamique. Elle combattit en Syrie pour libérer son frère Dhiraar prisonnier. Sa bravoure était telle que Khalid ibn Al-Walid la prit d'abord pour un homme. Surnommée 'La Lionne de l'Islam'.",icon:"🦁",dates_mort:640,
   virtues:"Guerriere legendaire et stratege militaire. Connue pour son courage surhumain au combat. Elle fut capture puis s echappa en ralliant les prisonnieres a la contre-attaque.",
   role:"Elle participa aux grandes conquetes islamiques en Syrie. Khalid ibn Al-Walid lui-meme admira ses prouesses militaires.",
   quote:"La mort sur le champ de bataille est plus douce que la vie dans la honte."},
  {name:"Aisha bint Sa'd ibn Abi Waqqas",ar:"عائشة بنت سعد",era:"Savante",dates:"?–730",
   desc:"Grande savante de Médine, fille du Compagnon Sa'd ibn Abi Waqqas. Elle transmit de nombreux hadiths et fut consultée par les grands savants de son époque sur les questions juridiques islamiques.",icon:"📚",dates_mort:730,
   virtues:"Grande savante du hadith de la 2eme generation. Connue pour sa memoire prodigieuse et sa piete profonde.",
   role:"Elle transmit de nombreux hadiths et forma une generation de savants. Son pere Sa d ibn Abi Waqqas etait l un des dix a qui le paradis fut promis.",
   quote:"La science est la meilleure heritiere que l on puisse laisser."},
  {name:"Fatimah bint Al-Mundhir",ar:"فاطمة بنت المنذر",era:"Savante",dates:"?–748",
   desc:"Petite-fille d'Asma bint Abi Bakr et épouse de Hisham ibn Urwah. Grande savante qui transmit de nombreux hadiths. Elle est mentionnée dans les 6 grands recueils de hadiths (Kutub As-Sittah).",icon:"✍️",dates_mort:748,
   virtues:"Savante du hadith de la generation des successeurs. Petite-fille d Asma bint Abi Bakr. Connue pour sa piete et son attachement aux actes d adoration.",
   role:"Elle transmit de nombreux hadiths a travers son mari Hisham ibn Urwa. Elle est l une des rares femmes dont les rapports de hadith font autorite.",
   quote:"Seek knowledge, for it illuminates the path to Allah."},
  {name:"Nafisah bint Al-Hassan",ar:"نفيسة بنت الحسن",era:"Savante",dates:"762–824",
   desc:"Arrière-petite-fille du Prophète ﷺ et grande savante. L'Imam Ash-Shafi'i lui rendit visite et pria derrière elle. Connue pour sa piété, son ascétisme et ses dons de guérison. Elle enseigna le Coran et les hadiths pendant des décennies.",icon:"🌟",dates_mort:824,
   virtues:"Arriere-petite-fille d Al-Hassan ibn Ali. Connue pour ses jeunes prolonges, ses prieres nocturnes et sa profonde connaissance du Coran et du fiqh. Elle fut l enseignante de l imam Al-Shafii.",
   role:"Grande savante respectee par les plus grands imams de son epoque. Imam Al-Shafii venait apprendre chez elle et demanda qu elle prie sur son cercueil.",
   quote:"Je n ai accompli aucune bonne action digne d etre mentionnee sauf la recitation du Coran."},
  {name:"Fatimah Al-Fihri",ar:"فاطمة الفهري",era:"Réformatrice",dates:"800–880",
   desc:"Fondatrice de l'Université Al-Qarawiyyin à Fès (Maroc) en 859, reconnue comme la plus ancienne université au monde en activité continue. Femme de vision, elle hérita d'une fortune et la consacra entièrement à l'éducation islamique.",icon:"🎓",dates_mort:880,
   virtues:"Fondatrice de la premiere universite du monde. Femme de grande vision, generosite et foi. Elle utilisa toute sa fortune pour servir la communaute musulmane.",
   role:"Elle fonda en 859 l Universite Al-Qarawiyyin a Fes (Maroc), reconnue comme la plus ancienne universite en activite continue dans le monde.",
   quote:"La connaissance est un don d Allah. Il faut la partager avec tous ceux qui cherchent."},
  {name:"Shajarat Al-Durr",ar:"شجرة الدر",era:"Dirigeante",dates:"?–1257",
   desc:"Sultane d'Égypte, première femme à régner sur l'Égypte depuis Cléopâtre. Elle joua un rôle crucial dans la défense de l'Égypte lors de la 7e Croisade et captura le roi de France Louis IX. Son nom signifie 'Arbre de perles'.",icon:"👑",dates_mort:1257,
   virtues:"Femme d Etat d exception. Premiere femme a diriger un Etat islamique apres la mort de son mari le sultan. Connue pour sa sagesse politique et son courage.",
   role:"Sultane d Egypte, elle organisa la resistance contre les Croisades et contribua a la victoire de Mansoura (1250). Symbole du leadership feminin en Islam.",
   quote:"Je gouverne au nom d Allah et pour la protection de l Islam."},
  {name:"Zaynab Al-Ghazali",ar:"زينب الغزالي",era:"Militante",dates:"1917–2005",
   desc:"Figure majeure du mouvement islamique égyptien. Fondatrice de l'Association des Femmes Musulmanes. Emprisonnée et torturée pendant 6 ans mais refusa de renoncer à ses convictions. Auteure de nombreux ouvrages sur l'Islam et la condition féminine.",icon:"💪",dates_mort:2005,
   virtues:"Militante islamique du 20eme siecle. Fondatrice de l Association des Femmes Musulmanes d Egypte. Emprisonnee et torturee mais jamais brisee dans sa foi.",
   role:"Elle consacra sa vie au renouveau islamique et a l education des femmes. Malgre les persecutions, elle continua son oeuvre jusqu a sa mort en 2005.",
   quote:"Nous vivons pour Allah et nous mourons pour Allah. C est la seule voie qui vaille."}
];
// ── ZAKAT
// ── HIJRI
function showHijriHelp(){
  var info=[
    {n:'Muharram',d:'1er mois — Premier mois sacré. Le jeûne de \'Achoura (10 Muharram) est recommandé.'},
    {n:'Safar',d:'2e mois — Mois du "vide". Aucune interdiction particulière.'},
    {n:'Rabi al-Awwal',d:'3e mois — Mois de naissance du Prophète ﷺ (12 Rabi al-Awwal).'},
    {n:'Rabi al-Thani',d:'4e mois — Deuxième Rabi\'. Pas d\'événement majeur.'},
    {n:'Jumada al-Ula',d:'5e mois — Premier des deux Jumada.'},
    {n:'Jumada al-Thani',d:'6e mois — Second des deux Jumada.'},
    {n:'Rajab',d:'7e mois — Mois sacré. La nuit du Mi\'raj se trouve dans ce mois.'},
    {n:'Sha\'ban',d:'8e mois — Mois de nombreux jeûnes volontaires. La nuit du Bara\'at le 15.'},
    {n:'Ramadan',d:'9e mois — Mois béni du jeûne obligatoire. Laylat al-Qadr dans les 10 dernières nuits.'},
    {n:'Shawwal',d:'10e mois — Mois de l\'Aïd al-Fitr (1er Shawwal). Les 6 jours de jeûne de Shawwal.'},
    {n:'Dhul Qi\'dah',d:'11e mois — Mois sacré. Début de la saison du pèlerinage.'},
    {n:'Dhul Hijjah',d:'12e mois — Mois du Hajj. Les 10 premiers jours sont parmi les plus bénis. Aïd al-Adha le 10.'}
  ];
  var html='<div class="modal" style="max-width:500px;max-height:75vh;overflow-y:auto;padding:0">'
    +'<div style="padding:16px 20px;border-bottom:1px solid var(--border);font-weight:800;font-size:1rem;position:sticky;top:0;background:var(--bg2);display:flex;justify-content:space-between;align-items:center">📅 Les 12 mois du calendrier Hijri <button onclick="closeModal()" style="background:none;border:none;font-size:18px;cursor:pointer;color:var(--fg2)">✕</button></div>';
  info.forEach(function(m){
    html+='<div style="padding:12px 20px;border-bottom:1px solid var(--border)">'
      +'<div style="font-weight:800;font-size:14px;color:var(--gold);margin-bottom:3px">'+m.n+'</div>'
      +'<div style="font-size:13px;color:var(--fg1);line-height:1.65">'+m.d+'</div>'
      +'</div>';
  });
  html+='</div>';
  modal(html);
}
function showHijriDatePicker(){
  var html='<div class="modal" style="text-align:center"><div class="modal-title">📅 Choisir une date</div><div class="modal-sub">Naviguer vers mois et année</div>'
    +'<div style="margin-bottom:10px"><label style="font-size:11px;font-weight:700;color:var(--fg2);display:block;margin-bottom:4px;text-align:left">Mois</label>'
    +'<select class="input" id="hdp_m">'+HM_NAMES.map(function(n,i){return'<option value="'+(i+1)+'"'+(S.hijriM===(i+1)?' selected':'')+'>'+n+'</option>';}).join('')+'</select></div>'
    +'<div style="margin-bottom:16px"><label style="font-size:11px;font-weight:700;color:var(--fg2);display:block;margin-bottom:4px;text-align:left">Année (AH)</label>'
    +'<div style="display:flex;gap:8px;align-items:center">'
    +'<button onclick="var y=document.getElementById(\'hdp_y\');y.value=parseInt(y.value)-1" class="btn btn-secondary btn-sm">−</button>'
    +'<input class="input" type="number" id="hdp_y" value="'+(S.hijriY||1446)+'" style="text-align:center;font-size:16px;font-weight:800">'
    +'<button onclick="var y=document.getElementById(\'hdp_y\');y.value=parseInt(y.value)+1" class="btn btn-secondary btn-sm">+</button>'
    +'</div></div>'
    +'<div style="display:flex;gap:8px"><button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Annuler</button>'
    +'<button class="btn btn-primary" style="flex:1" onclick="applyHijriDate()">Aller</button></div></div>';
  modal(html);
}
function applyHijriDate(){
  var m2=document.getElementById('hdp_m'),y=document.getElementById('hdp_y');
  if(m2)S.hijriM=parseInt(m2.value);if(y)S.hijriY=parseInt(y.value)||1446;
  SS('hijriM',S.hijriM);SS('hijriY',S.hijriY);closeModal();
  var p=document.getElementById('main');if(p)renderHijriCal(p.querySelector('.page'));
  pgHijri();
}

function renderHijriCal(p){
  var c=document.getElementById('hijriCalWrap');if(!c)return;
  var title=HM_NAMES[(S.hijriM||1)-1]+' '+(S.hijriY||1446)+' AH';
  c.innerHTML='<div style="padding:10px 18px;font-size:14px;font-weight:800;color:var(--gold);text-align:center;border-bottom:1px solid var(--border)">'+title+'</div>';
  var days=(S.hijriM||1)%2===1?30:29;
  var grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(7,1fr);gap:3px;padding:12px 16px';
  ['Lu','Ma','Me','Je','Ve','Sa','Di'].forEach(function(d){var h=document.createElement('div');h.style.cssText='text-align:center;font-size:9px;font-weight:800;color:var(--fg2);padding:4px';h.textContent=d;grid.appendChild(h);});
  fetch('https://api.aladhan.com/v1/hToG/1-'+S.hijriM+'-'+S.hijriY)
  .then(function(r){return r.json();}).then(function(data){
    var g=data.data.gregorian.date,pts=g.split('-');
    var dow=new Date(pts[2]+'-'+pts[1]+'-'+pts[0]).getDay();
    var start=dow===0?6:dow-1;
    for(var e=0;e<start;e++){var emp=document.createElement('div');grid.appendChild(emp);}
    for(var d=1;d<=days;d++){var dc=document.createElement('div');dc.style.cssText='aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;background:var(--bg2);color:var(--fg1);border:1px solid var(--border);cursor:pointer;transition:.1s';dc.textContent=d;grid.appendChild(dc);}
    c.appendChild(grid);
  }).catch(function(){
    for(var d=1;d<=days;d++){var dc=document.createElement('div');dc.style.cssText='aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;background:var(--bg2);color:var(--fg1);border:1px solid var(--border)';dc.textContent=d;grid.appendChild(dc);}
    c.appendChild(grid);
  });
}

/* ═══════════════════════════════════════
   JEUX
═══════════════════════════════════════ */
// ── QUIZ
var DIFF_TIME={easy:30,medium:20,hard:10};
// ── MOT CACHE
function initWordGame(){
  // Track used words per session to avoid repeats
  if(!S.wordSession){S.wordSession={used:[],pool:shuffleWordPool()};}
  if(S.wordSession.used.length>=QUIZ_WORDS.length)S.wordSession={used:[],pool:shuffleWordPool()};
  // Pick next word not yet used
  var item=null;
  for(var wi=0;wi<S.wordSession.pool.length;wi++){
    var pidx=S.wordSession.pool[wi];
    if(S.wordSession.used.indexOf(pidx)<0){item=QUIZ_WORDS[pidx];S.wordSession.used.push(pidx);break;}
  }
  if(!item)item=QUIZ_WORDS[Math.floor(Math.random()*QUIZ_WORDS.length)];
  var word=(item.word||item.w||'ALLAH').toUpperCase();
  var def=(item.hints&&item.hints[0])||item.d||item.hint||'';
  var cat=item.category||item.cat||'Islam';
  S.wordState={word:word,def:def,cat:cat,guesses:[]};
}
function shuffleWordPool(){
  var a=QUIZ_WORDS.map(function(_,i){return i;});
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}

/* pages/jeux.js – version finale */
var _cwPuzzleIdx = LS('cwPuzzleIdx', 0);
var CW_GRID = 10;

function pgMotCroises() {
  if (typeof hasAccess === 'function' && !hasAccess('jeux')) { showPaywall('Premium', []); return; }
  var m = getMain(); if (!m) return;
  if (typeof CW_PUZZLES === 'undefined' || !CW_PUZZLES.length) {
    m.innerHTML = '<div class="page" style="padding:40px;text-align:center;color:var(--fg2);">Aucune grille disponible.</div>';
    return;
  }
  var p = document.createElement('div'); p.className = 'page'; p.style.animation = 'pageIn .3s ease-out';
  p.style.maxWidth = '600px'; p.style.margin = '0 auto';

  var puzzle = CW_PUZZLES[_cwPuzzleIdx % CW_PUZZLES.length];
  var grid = [];
  for (var r = 0; r < CW_GRID; r++) {
    grid.push([]);
    for (var c = 0; c < CW_GRID; c++) grid[r].push({ letter:'', black:true, num:0, wordIndex:-1 });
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
      if (!grid[r][c].black) {
        totalCells++;
        if (S.cwAns && S.cwAns[r + ',' + c]) filledCells++;
      }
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

  var cellSize = Math.min(36, Math.floor((window.innerWidth - 40) / CW_GRID));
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
  var hClues = document.createElement('div'), vClues = document.createElement('div');
  hClues.innerHTML = '<div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--fg3);margin-bottom:6px;">→ Horizontal</div>';
  vClues.innerHTML = '<div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--fg3);margin-bottom:6px;">↓ Vertical</div>';
  puzzle.words.forEach(function(entry, idx) {
    var clueEl = document.createElement('div');
    clueEl.style.cssText = 'font-size:0.8rem;margin-bottom:4px;color:var(--fg2);line-height:1.4;';
    clueEl.innerHTML = '<strong style="color:var(--gold);">' + (idx+1) + '.</strong> ' + entry.clue;
    if (entry.dir === 'H') hClues.appendChild(clueEl); else vClues.appendChild(clueEl);
  });
  cluesDiv.appendChild(hClues); cluesDiv.appendChild(vClues); p.appendChild(cluesDiv);

  var btnRow = document.createElement('div'); btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;padding:8px 16px 16px;';
  var resetBtn = document.createElement('button'); resetBtn.className = 'btn btn-secondary'; resetBtn.textContent = '🔄 Effacer';
  resetBtn.onclick = function(){ S.cwAns = {}; SS('cwAns', {}); pgMotCroises(); };
  var nextBtn = document.createElement('button'); nextBtn.className = 'btn btn-gold'; nextBtn.textContent = '🎲 Grille suivante';
  nextBtn.onclick = function(){ _cwPuzzleIdx = (_cwPuzzleIdx + 1) % CW_PUZZLES.length; SS('cwPuzzleIdx', _cwPuzzleIdx); S.cwAns = {}; SS('cwAns', {}); pgMotCroises(); };
  btnRow.appendChild(resetBtn); btnRow.appendChild(nextBtn); p.appendChild(btnRow);

  if (progress === 100) {
    var winDiv = document.createElement('div'); winDiv.style.cssText = 'margin:0 16px 16px;padding:12px;background:var(--green-bg);border-radius:12px;text-align:center;font-weight:800;color:var(--green);';
    winDiv.textContent = '🎉 Grille complétée !'; p.appendChild(winDiv);
  }
  m.innerHTML = ''; m.appendChild(p);
}

function showCWInput(r, c, puzzle, grid) {
  var expected = grid[r][c].letter;
  var modal = document.createElement('div'); modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:600;';
  var card = document.createElement('div'); card.style.cssText = 'background:var(--bg2);border-radius:16px;padding:20px;width:280px;max-width:90vw;text-align:center;border:1px solid var(--border);';
  card.innerHTML = '<div style="font-weight:800;">Case (' + (r+1) + ', ' + (c+1) + ')</div><div style="font-size:0.8rem;color:var(--fg3);">Lettre attendue : ' + (expected ? expected.toUpperCase() : '?') + '</div>';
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

// ── SHOP
function showPaymentSheet(plan,annual){
  var price=annual?plan.yearly:plan.monthly;
  var overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:600;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(8px)';
  overlay.addEventListener('click',function(e){if(e.target===overlay)overlay.remove();});
  var sheet=document.createElement('div');
  sheet.style.cssText='background:var(--bg2);border-radius:22px 22px 0 0;padding:24px 20px max(28px,env(safe-area-inset-bottom));width:100%;max-width:480px;border-top:1px solid var(--border2);transform:translateY(100%);transition:transform .3s cubic-bezier(.32,0,.2,1)';
  sheet.innerHTML='<div style="width:36px;height:4px;background:var(--border2);border-radius:2px;margin:0 auto 20px"></div>'
    +'<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">'
    +'<div style="font-size:2rem">'+plan.icon+'</div>'
    +'<div><div style="font-size:1.1rem;font-weight:800">'+plan.name+'</div>'
    +'<div style="font-size:13px;color:var(--fg2)">'+price+'EUR/mois - '+(annual?'facturation annuelle':'facturation mensuelle')+'</div></div>'
    +(annual?'<div style="margin-left:auto;background:rgba(74,216,152,.15);color:#4AD898;padding:4px 10px;border-radius:8px;font-size:11px;font-weight:800">-33%</div>':'')
    +'</div>'
    +'<div style="padding:10px 14px;background:var(--green-bg);border:1px solid var(--green);border-radius:10px;font-size:12px;color:var(--green);margin-bottom:16px;line-height:1.6">'
    +'30 jours satisfait ou rembourse - Annulable a tout moment'
    +'</div>';
  // Ajouter bouton Ko-fi en premier
  var kofiBtn=document.createElement('button');
  kofiBtn.style.cssText='width:100%;padding:14px 16px;border-radius:12px;border:none;background:#FF5E5B;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;font-family:var(--font);font-size:15px;font-weight:800;margin-bottom:10px';
  kofiBtn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="white"><path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916z"/></svg>Payer via Ko-fi (recommande)';
  var price2=annual?plan.yearly:plan.monthly;
  kofiBtn.addEventListener('click',function(){
    var url='https://ko-fi.com/muslimos?amount='+price2;
    window.open(url,'_blank');
    overlay.remove();
    toast('Merci ! Revenez ici apres le paiement pour activer.');
    setTimeout(function(){activateSubscription(plan.id,annual?12:1);},5000);
  });
  sheet.appendChild(kofiBtn);
  var divLine=document.createElement('div');divLine.style.cssText='display:flex;align-items:center;gap:10px;margin-bottom:12px;color:var(--fg3);font-size:11px';divLine.innerHTML='<div style="flex:1;height:1px;background:var(--border)"></div>ou<div style="flex:1;height:1px;background:var(--border)"></div>';sheet.appendChild(divLine);
  var methods=[
    {l:'Carte bancaire',ico:'💳',primary:true},
    {l:'Apple Pay',ico:'🍎'},
    {l:'Google Pay',ico:'🔵'},
    {l:'PayPal',ico:'🅿️'}
  ];
  methods.forEach(function(meth){
    var btn=document.createElement('button');
    btn.style.cssText='width:100%;padding:13px 16px;border-radius:12px;border:1.5px solid '+(meth.primary?'var(--gold)':'var(--border)')+';background:'+(meth.primary?'var(--gold-grad)':'var(--bg1)')+';display:flex;align-items:center;gap:12px;cursor:pointer;font-family:var(--font);font-size:14px;font-weight:'+(meth.primary?800:700)+';color:'+(meth.primary?'#fff':'var(--fg0)')+';margin-bottom:8px;transition:.1s';
    btn.innerHTML='<span style="font-size:1.3rem">'+meth.ico+'</span>'+meth.l+'<span style="margin-left:auto;font-size:12px;opacity:.6">'+price+'EUR/mois</span>';
    btn.addEventListener('click',function(){overlay.remove();_processPayment(plan,annual);});
    if(!meth.primary){btn.addEventListener('mouseover',function(){this.style.borderColor='var(--gold)';});btn.addEventListener('mouseout',function(){this.style.borderColor='var(--border)';});}
    sheet.appendChild(btn);
  });
  var cancelBtn=document.createElement('button');cancelBtn.style.cssText='width:100%;padding:11px;background:none;border:none;color:var(--fg3);font-family:var(--font);font-size:13px;cursor:pointer;margin-top:2px';cancelBtn.textContent='Résilier';
  cancelBtn.addEventListener('click',function(){overlay.remove();});sheet.appendChild(cancelBtn);
  overlay.appendChild(sheet);document.body.appendChild(overlay);
  requestAnimationFrame(function(){sheet.style.transform='translateY(0)';});
}

function _processPayment(plan, annual) {
  if (!window.fbCurrentUser) {
    toast('Connectez-vous d\'abord');
    return;
  }

  // Si l'utilisateur est déjà Premium, ne rien faire
  if (isPremium()) {
    toast('Vous êtes déjà abonné !');
    return;
  }

  // Appeler la Cloud Function pour créer la session Checkout
  var createCheckout = firebase.functions().httpsCallable('createCheckoutSession');
  
  createCheckout({
    uid: window.fbCurrentUser.uid,
    email: window.fbCurrentUser.email,
    successUrl: window.location.origin + '/app.html?stripe_success=1',
    cancelUrl: window.location.origin + '/app.html?stripe_cancel=1'
  }).then(function(result) {
    var sessionId = result.data.sessionId;
    // Rediriger vers Stripe Checkout
    return stripe.redirectToCheckout({ sessionId: sessionId });
  }).catch(function(error) {
    console.error('Erreur Checkout:', error);
    toast('Erreur lors de la création du paiement');
  });
}

function _showStripeWaiting(plan){
  var overlay=document.createElement('div');overlay.id='_stripeWait';overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:700;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(8px)';
  var card=document.createElement('div');card.style.cssText='background:var(--bg2);border-radius:20px;padding:28px;max-width:340px;width:100%;text-align:center;border:1px solid var(--border)';
  card.innerHTML='<div style="font-size:2.5rem;margin-bottom:14px">💳</div>'
    +'<div style="font-size:1rem;font-weight:800;color:var(--fg0);margin-bottom:8px">Paiement Stripe ouvert</div>'
    +'<div style="font-size:13px;color:var(--fg2);line-height:1.7;margin-bottom:20px">Complète le paiement dans l\'onglet Stripe. Une fois payé, tu recevras une confirmation par email.<br><br><strong style="color:var(--orange)">Ton accès sera activé automatiquement dans les quelques minutes suivant le paiement.</strong></div>';
  var infoBox=document.createElement('div');infoBox.style.cssText='background:rgba(123,159,212,.08);border:1px solid rgba(123,159,212,.2);border-radius:12px;padding:12px;margin-bottom:16px;font-size:12px;color:var(--fg2);line-height:1.7;text-align:left';
  infoBox.innerHTML='<strong style="color:var(--gold2)">Comment ça marche ?</strong><br>1. Tu pais sur Stripe<br>2. Stripe nous notifie automatiquement<br>3. Ton compte est activé (délai max 5 min)<br>4. Actualise la page si besoin';
  card.appendChild(infoBox);
  var closeBtn=document.createElement('button');closeBtn.style.cssText='width:100%;padding:11px;border-radius:10px;border:none;background:rgba(255,255,255,.06);color:var(--fg2);font-family:var(--font);font-size:13px;cursor:pointer';closeBtn.textContent='Fermer';
  closeBtn.addEventListener('click',function(){overlay.remove();});
  card.appendChild(closeBtn);
  overlay.appendChild(card);document.body.appendChild(overlay);
}

function _showSuccessOverlay(plan){
  var fmap={
    starter:['Coran 114 sourates + sous-titres AR/FR','Adhkar illimites','Tasbih','Douas 18 categories','Tracker prieres','Quiz islamique'],
    premium:['Tout Starter','Journal islamique prive','IA Soutien islamique','Hadiths complets','Dessin islamique','Notes securisees'],
    ultimate:['Tout Premium','Savants islamiques (27)','Femmes de l Islam','Export PDF','Support prioritaire']
  };
  var feats=fmap[plan.id]||[];
  var overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:700;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px)';
  var card=document.createElement('div');card.style.cssText='background:linear-gradient(160deg,#0A1F40,#1A3A6A);border:1px solid rgba(144,184,240,.25);border-radius:24px;padding:32px 24px;max-width:340px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center';
  var icoEl=document.createElement('div');icoEl.style.cssText='font-size:3.5rem;margin-bottom:14px';icoEl.textContent='🎉';
  var titleEl=document.createElement('div');titleEl.style.cssText='font-size:1.4rem;font-weight:900;color:#fff;margin-bottom:6px';titleEl.textContent='MashaAllah !';
  var subEl=document.createElement('div');subEl.style.cssText='font-size:1rem;color:rgba(144,184,240,.9);font-weight:700;margin-bottom:16px';subEl.textContent=plan.name+' active';
  var featList=document.createElement('div');featList.style.cssText='background:rgba(255,255,255,.05);border-radius:12px;padding:14px;margin-bottom:18px;text-align:left';
  feats.forEach(function(f){var fi=document.createElement('div');fi.style.cssText='display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(255,255,255,.85);padding:4px 0';fi.innerHTML='<span style="color:#4AD898">&#10003;</span>'+htmlEsc(f);featList.appendChild(fi);});
  var verseEl=document.createElement('div');verseEl.style.cssText='font-family:var(--font-ar);direction:rtl;font-size:1rem;color:rgba(144,184,240,.7);margin-bottom:20px';verseEl.textContent='ومن يتّق اللّه يجعل له مخرجا';
  var btn=document.createElement('button');btn.className='btn btn-primary';btn.style.cssText='width:100%;padding:14px;font-size:15px;border-radius:14px';btn.textContent='Explorer Muslim Os Premium';
  btn.addEventListener('click',function(){overlay.remove();nav('dash');});
  card.appendChild(icoEl);card.appendChild(titleEl);card.appendChild(subEl);card.appendChild(featList);card.appendChild(verseEl);card.appendChild(btn);
  overlay.appendChild(card);document.body.appendChild(overlay);
}
// ── DONS


// ── DONS
// IMPORTANT: Only public key used here (safe for frontend)
// Private key must NEVER be in client code
var _STRIPE_PK='pk_live_51TMCmGHLP3xcsDlK89f4SRarjscZTgXOAyzORwEKrKpLFYwm5xApyPdZ1SuivRRtEXodxhCgEHCVp1fpaYaY2bQC00LGSy0gUj';
// ── CONTACT
// ── SETTINGS

function _getAllData(){
  var data={};
  var keys=['mlo_tracker','mlo_notes','mlo_journal','mlo_objectifs','mlo_tasbih',
            'mlo_settings','subscription','coranProgress','mlo_dkCounts','mlo_fastDays',
            'mlo_zakat','mlo_lang','mlo_pin'];
  keys.forEach(function(k){var v=localStorage.getItem(k);if(v)data[k]=v;});
  return data;
}
function _restoreData(data){
  Object.keys(data).forEach(function(k){localStorage.setItem(k,data[k]);});
  // Recharger l'état
  try{var s=JSON.parse(localStorage.getItem('mlo_settings')||'{}');if(s.theme)applyTheme(s.theme);}catch(e){}
}
function _settCancelSub(){
  // Ouvrir le Portail Client Stripe - l'utilisateur gère son abonnement directement
  var overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:700;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(8px)';
  var card=document.createElement('div');card.style.cssText='background:var(--bg2);border-radius:20px;padding:28px;max-width:360px;width:100%;border:1px solid var(--border)';

  var ico=document.createElement('div');ico.style.cssText='font-size:2.5rem;text-align:center;margin-bottom:14px';ico.textContent='💳';

  var title=document.createElement('div');title.style.cssText='font-size:1rem;font-weight:800;color:var(--fg0);margin-bottom:8px;text-align:center';title.textContent='Gérer votre abonnement';

  var desc=document.createElement('div');desc.style.cssText='font-size:13px;color:var(--fg2);line-height:1.7;margin-bottom:18px;text-align:center';
  desc.textContent='Pour résilier ou modifier votre abonnement, vous serez redirigé vers le portail de gestion sécurisé Stripe.';

  var infoBox=document.createElement('div');infoBox.style.cssText='background:rgba(251,191,36,.07);border:1px solid rgba(251,191,36,.2);border-radius:10px;padding:11px 14px;margin-bottom:18px;font-size:12px;color:var(--fg2);line-height:1.6';
  infoBox.innerHTML='<strong style="color:var(--orange)">⚠️ Important :</strong> La résiliation doit être faite sur Stripe pour arrêter les prélèvements. Annuler uniquement dans l\'app n\'arrête pas le paiement.';

  var stripeBtn=document.createElement('button');stripeBtn.style.cssText='width:100%;padding:13px;border-radius:12px;border:none;background:linear-gradient(135deg,#635BFF,#4A46CC);color:#fff;font-family:var(--font);font-size:14px;font-weight:800;cursor:pointer;margin-bottom:8px;display:flex;align-items:center;justify-content:center;gap:9px';
  stripeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>Gérer sur Stripe';
  stripeBtn.addEventListener('click',function(){
    overlay.remove();
    // Ouvrir le portail client Stripe
    // URL du portail - à configurer sur dashboard.stripe.com → Settings → Customer portal
    var portalUrl='https://billing.stripe.com/p/login/CONFIGURE_TON_PORTAIL';
    window.open(portalUrl,'_blank');
    toast('Portail Stripe ouvert dans un nouvel onglet');
  });

  var closeBtn=document.createElement('button');closeBtn.style.cssText='width:100%;padding:11px;border-radius:12px;border:none;background:rgba(255,255,255,.06);color:var(--fg3);font-family:var(--font);font-size:13px;cursor:pointer';
  closeBtn.textContent='Annuler';closeBtn.addEventListener('click',function(){overlay.remove();});

  card.appendChild(ico);card.appendChild(title);card.appendChild(desc);card.appendChild(infoBox);card.appendChild(stripeBtn);card.appendChild(closeBtn);
  overlay.appendChild(card);document.body.appendChild(overlay);
}


// ══ QURAN VIDEO - CRUNCHYROLL STYLE ══
// Animated canvas + audio + synced subtitles

var QV_STATE = {
  surahIdx: null,    // current surah number (1-114)
  playing: false,
  audio: null,
  particles: [],
  showAr: true,
  showFr: true,
  verses: [],        // [{ar, fr, start, end}]
  verseIdx: 0,
  animFrame: null
};

// ── Quran Series Page (like Crunchyroll /series/...)
function pgCoranVideo(){pgCoran();}

// ── Quran Watch Page (like Crunchyroll /watch/...)
function _qvSaveProgress(n){
  if(!AU.el)return;
  var prog=LS('coranProgress',{});
  prog[n]={pos:AU.el.currentTime||0,duration:AU.el.duration||0,lastPlayed:Date.now()};
  SS('coranProgress',prog);
}

function _qvLoadVerses(n, listEl, subsEl){
  Promise.all([
    fetch('https://api.alquran.cloud/v1/surah/'+n).then(function(r){return r.json();}),
    fetch('https://api.alquran.cloud/v1/surah/'+n+'/fr.hamidullah').then(function(r){return r.json();})
  ]).then(function(res){
    var ar=res[0].data, fr=res[1].data;
    if(!ar||!ar.ayahs){listEl.innerHTML='<div style="padding:20px;text-align:center;color:rgba(255,255,255,.4)">Connexion requise</div>';return;}

    // Stocker verses pour sync
    QV_STATE.verses=ar.ayahs.map(function(v,i){
      return{ar:v.text,fr:fr&&fr.ayahs&&fr.ayahs[i]?fr.ayahs[i].text:'',start:0,end:0,idx:i,num:v.numberInSurah};
    });

    // Sync timing quand audio chargé
    function setTiming(){
      if(!AU.el||!AU.el.duration)return;
      var dur=AU.el.duration, total=QV_STATE.verses.length;
      QV_STATE.verses.forEach(function(v,i){v.start=i/total*dur;v.end=(i+1)/total*dur;});
      if(QV_STATE.verses.length)_qvShowSub(QV_STATE.verses[0], subsEl);
    }
    if(AU.el&&AU.el.readyState>=2)setTiming();
    else if(AU.el){AU.el.addEventListener('loadedmetadata',setTiming);}
    setTimeout(setTiming, 2000);

    // Afficher liste des versets
    listEl.innerHTML='';
    ar.ayahs.forEach(function(v,i){
      var frText=fr&&fr.ayahs&&fr.ayahs[i]?fr.ayahs[i].text:'';
      var vDiv=document.createElement('div');
      vDiv.id='qv_v_'+i;
      vDiv.style.cssText='padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.05);transition:background .2s;cursor:pointer';
      vDiv.innerHTML='<div style="font-size:9px;font-weight:800;color:rgba(144,184,240,.6);margin-bottom:6px">'+v.numberInSurah+'</div>'
        +'<div style="font-family:var(--font-ar);font-size:1.3rem;direction:rtl;text-align:right;color:#fff;line-height:2.4;margin-bottom:8px">'+v.text+'</div>'
        +'<div style="font-size:13px;color:rgba(255,255,255,.6);line-height:1.75;font-style:italic">'+frText+'</div>';
      vDiv.addEventListener('click',(function(vi){return function(){
        if(!AU.el||!QV_STATE.verses[vi])return;
        AU.el.currentTime=QV_STATE.verses[vi].start;
        if(!AU.playing){AU.el.play();AU.playing=true;updateAudioUI();}
        vDiv.scrollIntoView({behavior:'smooth',block:'center'});
      };})(i));
      listEl.appendChild(vDiv);
    });
  }).catch(function(){listEl.innerHTML='<div style="padding:20px;text-align:center;color:rgba(255,255,255,.4)">Connexion requise pour les versets</div>';});
}

function _qvShowSub(verse, subsEl){
  if(!subsEl)return;
  subsEl.innerHTML='';
  if(QV_STATE.showAr&&verse.ar){
    var arEl=document.createElement('div');
    arEl.style.cssText='font-family:var(--font-ar);font-size:clamp(1rem,3vw,1.5rem);direction:rtl;color:#fff;text-align:center;line-height:2.2;text-shadow:0 2px 8px rgba(0,0,0,.9),0 0 20px rgba(144,184,240,.3);background:rgba(0,0,0,.5);padding:4px 16px;border-radius:6px';
    arEl.textContent=verse.ar;subsEl.appendChild(arEl);
  }
  if(QV_STATE.showFr&&verse.fr){
    var frEl=document.createElement('div');
    frEl.style.cssText='font-size:clamp(.8rem,2vw,1rem);color:rgba(255,220,80,.95);text-align:center;text-shadow:0 2px 6px rgba(0,0,0,.9);background:rgba(0,0,0,.5);padding:2px 14px;border-radius:6px';
    frEl.textContent=verse.fr;subsEl.appendChild(frEl);
  }
}


function qvInit(n,canvas){
  qvStop();
  QV_STATE.surahIdx=n;
  QV_STATE.showAr=true;QV_STATE.showFr=true;
  QV_STATE.verseIdx=0;QV_STATE.verses=[];

  // Canvas animation - fond selon thème
  var ctx=canvas.getContext('2d');
  var isDayTheme=document.documentElement.getAttribute('data-theme')==='day';
  if(isDayTheme){
    // Mode jour: fond blanc islamique simple (pas d'animation sombre)
    canvas.style.background='linear-gradient(160deg,#EEF2FF,#E0E7FF)';
    canvas.style.borderRadius='0';
  }
  if(!isDayTheme){
  function resize(){canvas.width=canvas.offsetWidth||window.innerWidth;canvas.height=canvas.offsetHeight||300;}
  resize();
  var pts=[];for(var i=0;i<50;i++)pts.push({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0003,vy:(Math.random()-.5)*.0003,r:Math.random()*1.2+.3,a:Math.random(),tw:Math.random()*Math.PI*2,sp:.008+Math.random()*.015});
  var CALI=['الله','بسم','الرحمن','الرحيم','الحمد','سبحان'];
  var words=[];for(var j=0;j<5;j++)words.push({text:CALI[j%CALI.length],x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0001,vy:-.00015-Math.random()*.0001,alpha:0,ta:.1+Math.random()*.08,size:.8+Math.random()*.5,rot:(Math.random()-.5)*.3});
  var mA=0;
  function anim(){
    if(!document.body.contains(canvas)){cancelAnimationFrame(QV_STATE.animFrame);return;}
    var W=canvas.width,H=canvas.height;
    ctx.clearRect(0,0,W,H);
    var bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#010810');bg.addColorStop(.5,'#031420');bg.addColorStop(1,'#010810');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    pts.forEach(function(p){p.tw+=p.sp;p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=1;if(p.x>1)p.x=0;if(p.y<0)p.y=1;if(p.y>1)p.y=0;var a=(.3+Math.sin(p.tw)*.3)*(p.a*.7+.3);ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.r,0,Math.PI*2);ctx.fillStyle='rgba(200,225,255,'+a+')';ctx.fill();});
    mA+=.003;var mx=W*.15+Math.cos(mA)*W*.04,my=H*.18+Math.sin(mA)*H*.04;
    var mgl=ctx.createRadialGradient(mx,my,0,mx,my,W*.06);mgl.addColorStop(0,'rgba(144,184,240,.15)');mgl.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=mgl;ctx.beginPath();ctx.arc(mx,my,W*.06,0,Math.PI*2);ctx.fill();
    var mr=W*.022;ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.fillStyle='#B8D0F0';ctx.fill();ctx.beginPath();ctx.arc(mx+mr*.5,my,mr*.82,0,Math.PI*2);ctx.fillStyle='rgba(2,12,30,.95)';ctx.fill();
    ctx.save();ctx.textBaseline='middle';ctx.textAlign='center';
    words.forEach(function(w){w.x+=w.vx;w.y+=w.vy;if(w.y<-.1){w.y=1.1;w.x=Math.random();w.alpha=0;}w.alpha+=(w.ta-w.alpha)*.02;ctx.save();ctx.translate(w.x*W,w.y*H);ctx.rotate(w.rot);ctx.font='bold '+(w.size*H*.07)+'px serif';ctx.fillStyle='rgba(144,184,240,'+w.alpha+')';ctx.fillText(w.text,0,0);ctx.restore();});
    ctx.restore();
    QV_STATE.animFrame=requestAnimationFrame(anim);
  }
  anim();

  } // end if(!isDayTheme)

  // Audio
  playAudio(n);

  // Sync progress bar + sous-titres + sauvegarde auto
  QV_STATE._syncInterval=setInterval(function(){
    if(!AU.el)return;
    var cur=AU.el.currentTime,dur=AU.el.duration||1;
    // Progress bar
    var prog=document.getElementById('qvProg');if(prog)prog.style.width=(cur/dur*100)+'%';
    var ti=document.getElementById('qvTime');if(ti)ti.textContent=_qvFmt(cur)+' / '+_qvFmt(dur);
    // Bouton play/pause
    var btn=document.getElementById('qvPlayBtn');
    if(btn)btn.innerHTML=AU.playing?'<svg viewBox="0 0 24 24" width="16" height="16" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
    // Sync sous-titres
    if(QV_STATE.verses.length>0){
      var vIdx=0;for(var vi=0;vi<QV_STATE.verses.length;vi++){if(cur>=QV_STATE.verses[vi].start)vIdx=vi;}
      if(vIdx!==QV_STATE.verseIdx){
        QV_STATE.verseIdx=vIdx;
        var subsEl=document.getElementById('qvSubs');
        if(subsEl)_qvShowSub(QV_STATE.verses[vIdx],subsEl);
        // Highlight verset actif dans la liste
        var activeVerse=document.getElementById('qv_v_'+vIdx);
        if(activeVerse){
          document.querySelectorAll('[id^="qv_v_"]').forEach(function(el){el.style.background='';});
          activeVerse.style.background='rgba(144,184,240,.08)';
        }
      }
    }
    // Sauvegarder position toutes les 5s
    if(Math.round(cur)%5===0&&cur>2)_qvSaveProgress(n);
  },500);
}

function qvUpdateSubs(verse){
  var subs=document.getElementById('qvSubs');if(!subs)return;
  subs.innerHTML='';
  if(QV_STATE.showAr&&verse.ar){
    var arEl=document.createElement('div');arEl.className='qv-sub-ar';arEl.textContent=verse.ar;
    subs.appendChild(arEl);
  }
  if(QV_STATE.showFr&&verse.fr){
    var frEl=document.createElement('div');frEl.className='qv-sub-fr';frEl.textContent=verse.fr;
    subs.appendChild(frEl);
  }
}

function qvToggle(){toggleAudio();}

function qvStop(){if(QV_STATE._syncInterval){clearInterval(QV_STATE._syncInterval);QV_STATE._syncInterval=null;}QV_STATE.playing=false;if(QV_STATE.animFrame){cancelAnimationFrame(QV_STATE.animFrame);QV_STATE.animFrame=null;}}

function _qvFmt(s){if(!s||!isFinite(s))return'0:00';return Math.floor(s/60)+':'+(Math.floor(s%60)+'').padStart(2,'0');}

// ══ PG PROTÉGÉ ══
var PG = {
  coran: function() { if (typeof pgCoran === 'function') pgCoran(); },
  tracker: function() { if (typeof pgTracker === 'function') pgTracker(); },
  outils: function() { if (typeof pgOutils === 'function') pgOutils(); },
  plus: function() { if (typeof pgPlus === 'function') pgPlus(); },
  adhkar: function() { if (typeof pgAdhkar === 'function') pgAdhkar(); },
  tasbih: function() { if (typeof pgTasbih === 'function') pgTasbih(); },
  duas: function() { if (typeof pgDuas === 'function') pgDuas(); },
  jeune: function() { if (typeof pgJeune === 'function') pgJeune(); },
  hadiths: function() { if (typeof pgHadiths === 'function') pgHadiths(); },
  scholars: function() { if (typeof pgScholars === 'function') pgScholars(); },
  femmes: function() { if (typeof pgFemmes === 'function') pgFemmes(); },
  zakat: function() { if (typeof pgZakat === 'function') pgZakat(); },
  hijri: function() { if (typeof pgHijri === 'function') pgHijri(); },
  quiz: function() { if (typeof pgQuiz === 'function') pgQuiz(); },
  motcache: function() { if (typeof pgMotCache === 'function') pgMotCache(); },
  motcroises: function() { if (typeof pgMotCroises === 'function') pgMotCroises(); },
  memory: function() { if (typeof pgMemory === 'function') pgMemory(); },
  verset: function() { if (typeof pgVerset === 'function') pgVerset(); },
  coranvideo: function() { if (typeof pgCoranVideo === 'function') pgCoranVideo(); },
  coranwatch: function() { if (typeof pgCoranWatch === 'function') pgCoranWatch(); },
  shop: function() { if (typeof pgShop === 'function') pgShop(); },
  objectifs: function() { if (typeof pgObjectifs === 'function') pgObjectifs(); },
  journal: function() { if (typeof pgJournal === 'function') pgJournal(); },
  dessin: function() { if (typeof pgDessin === 'function') pgDessin(); },
  addiction: function() { if (typeof pgAddiction === 'function') pgAddiction(); },
  dons: function() { if (typeof pgDons === 'function') pgDons(); },
  contact: function() { if (typeof pgContact === 'function') pgContact(); },
  settings: function() { if (typeof pgSettings === 'function') pgSettings(); },
  qibla: function() { if (typeof pgQibla === 'function') pgQibla(); }
};


// ── NAV FUNCTIONS
var _navBack=null;
function navFromSb(id){var mp=['dash','coran','coranvideo','tracker','outils','plus','shop'];if(mp.indexOf(id)>=0)nav(id);else navSub(id);}


function showUserProfileMenu(){
  var old=document.getElementById('_profileMenu');if(old){old.remove();return;}
  var fbU=window.fbGetUser?window.fbGetUser():null;
  if(!fbU){showAuth();return;}
  var btn=document.getElementById('userBtn');
  var rect=btn.getBoundingClientRect();
  var menu=document.createElement('div');menu.id='_profileMenu';
  menu.style.cssText='position:fixed;top:'+(rect.bottom+6)+'px;right:12px;background:var(--bg2);border:1px solid var(--border2);border-radius:14px;padding:6px;z-index:300;min-width:200px;box-shadow:0 8px 32px rgba(0,0,0,.4)';
  // User info
  var uinfo=document.createElement('div');uinfo.style.cssText='display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--border);margin-bottom:4px';
  if(fbU.photoURL){uinfo.innerHTML='<img src="'+fbU.photoURL+'" style="width:36px;height:36px;border-radius:50%;object-fit:cover">';}
  else{uinfo.innerHTML='<div style="width:36px;height:36px;border-radius:50%;background:var(--gold-grad);display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff">'+((fbU.displayName||fbU.email||'U').charAt(0).toUpperCase())+'</div>';}
  uinfo.innerHTML+='<div><div style="font-weight:700;font-size:13px">'+htmlEsc(fbU.displayName||'')+'</div><div style="font-size:11px;color:var(--fg2)">'+htmlEsc(fbU.email||'')+'</div></div>';
  menu.appendChild(uinfo);
  function menuItem(ico,label,fn,red){
    var item=document.createElement('button');
    item.style.cssText='width:100%;padding:9px 12px;border-radius:9px;border:none;background:none;display:flex;align-items:center;gap:10px;cursor:pointer;font-family:var(--font);font-size:13px;font-weight:600;color:'+(red?'var(--red)':'var(--fg0)')+';text-align:left';
    item.innerHTML='<span>'+ico+'</span><span>'+label+'</span>';
    item.addEventListener('click',function(){menu.remove();fn();});
    item.addEventListener('mouseover',function(){this.style.background='var(--bg3)';});
    item.addEventListener('mouseout',function(){this.style.background='none';});
    menu.appendChild(item);
  }
  menuItem('⚙️','Paramètres',function(){navSub('settings');});
  menuItem('☁️','Synchroniser',function(){if(window.fbSyncNow)window.fbSyncNow();});
  menuItem('🚪','Se déconnecter',function(){
    if(window.fbLogout)window.fbLogout().then(function(){
      // Clear local data on logout
      for(var k in localStorage){if(k.startsWith('mlo_'))delete localStorage[k];}
      window.location.reload();
    });
  },true);
  document.body.appendChild(menu);
  // Close on outside click
  setTimeout(function(){document.addEventListener('click',function close(e){if(!menu.contains(e.target)&&e.target!==btn){menu.remove();document.removeEventListener('click',close);}});},100);
}

window._S_init = function(){
  // Reload S state from localStorage
  try{
    var fresh=JSON.parse(localStorage.getItem('mlo_state')||'{}');
    if(fresh&&typeof fresh==='object')Object.assign(window.S||{},fresh);
  }catch(e){}
};

function customConfirm(msg, onOk, onCancel) {
  // Empêcher l'ouverture d'une deuxième modale
  if (window._confirmModalOpen) return;
  window._confirmModalOpen = true;

  // Supprimer toute modale résiduelle
  var old = document.getElementById('global-confirm-modal');
  if (old) old.remove();

  var bg = document.createElement('div');
  bg.id = 'global-confirm-modal';
  bg.style.cssText =
    'position:fixed;top:0;left:0;right:0;bottom:0;' +
    'background:rgba(0,0,0,0.75);' +
    'display:flex;align-items:center;justify-content:center;' +
    'z-index:100000;';

  var card = document.createElement('div');
  card.style.cssText =
    'background:var(--bg2, #131820);padding:24px;border-radius:16px;' +
    'max-width:320px;width:90%;text-align:center;' +
    'box-shadow:0 20px 40px rgba(0,0,0,0.5);' +
    'border:1px solid var(--border, #1e293b);';

  // Icône SVG (adaptative)
  var icon = document.createElement('div');
  icon.style.cssText = 'font-size:0;margin-bottom:12px;';
  icon.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
  card.appendChild(icon);

  var title = document.createElement('div');
  title.style.cssText = 'font-weight:800;font-size:16px;margin-bottom:8px;color:var(--fg0, #e2e8f0)';
  title.textContent = 'Confirmation';
  card.appendChild(title);

  var msgEl = document.createElement('div');
  msgEl.style.cssText = 'font-size:14px;color:var(--fg2, #94a3b8);margin-bottom:20px;line-height:1.6';
  msgEl.textContent = msg;
  card.appendChild(msgEl);

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:10px;';

  var cancelBtn = document.createElement('button');
  cancelBtn.textContent = 'Annuler';
  cancelBtn.style.cssText =
    'flex:1;padding:10px;border-radius:10px;' +
    'border:1px solid var(--border, #1e293b);' +
    'background:transparent;color:var(--fg2, #94a3b8);' +
    'font-size:14px;font-weight:600;cursor:pointer;';

  var okBtn = document.createElement('button');
  okBtn.textContent = 'Confirmer';
  okBtn.style.cssText =
    'flex:1;padding:10px;border-radius:10px;' +
    'border:none;background:var(--red, #d94545);' +
    'color:#fff;font-size:14px;font-weight:700;cursor:pointer;';

  btnRow.appendChild(cancelBtn);
  btnRow.appendChild(okBtn);
  card.appendChild(btnRow);
  bg.appendChild(card);
  document.body.appendChild(bg);

  // ═══ OBSERVATEUR POUR ÉVITER LA SUPPRESSION ACCIDENTELLE ═══
  var observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.removedNodes) {
        for (var i = 0; i < mutation.removedNodes.length; i++) {
          if (mutation.removedNodes[i] === bg) {
            document.body.appendChild(bg);
            return;
          }
        }
      }
    });
  });
  observer.observe(document.body, { childList: true, subtree: false });

  // ═══ FERMETURE ═══
  function closeModal(confirmed) {
    // 🔑 Désactiver l'observateur AVANT de supprimer
    observer.disconnect();
    bg.remove();
    window._confirmModalOpen = false;
    if (confirmed && typeof onOk === 'function') onOk();
    if (!confirmed && typeof onCancel === 'function') onCancel();
  }

  // Fermeture par clic sur l'overlay (avec délai)
  var allowOverlayClose = false;
  setTimeout(function() { allowOverlayClose = true; }, 300);
  bg.addEventListener('click', function(e) {
    if (allowOverlayClose && e.target === bg) {
      closeModal(false);
    }
  });

  // Empêcher le défilement derrière la modale
  bg.addEventListener('touchmove', function(e) { e.preventDefault(); }, { passive: false });

  // Boutons
  cancelBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    closeModal(false);
  });

  okBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    closeModal(true);
  });

  okBtn.focus();
}

window._launchApp=function(){
  var ls=document.getElementById('_loadScreen');var b=document.getElementById('_loadBar');if(b)b.style.width='100%';
  setTimeout(function(){
    if(ls)ls.remove();
    ['wrap','topbar','dock','pcSb','mobSb'].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display='';});
    if(window.applyTheme&&window.S)window.applyTheme(window.S.theme||'night');
    // Force rebuild sidebar
    var pcSb=document.getElementById('pcSb');if(pcSb)pcSb.innerHTML='';
    var mobSb=document.getElementById('mobSb');if(mobSb)mobSb.innerHTML='';
    if(window.S&&window._S_init)window._S_init();
    if(window.renderPCSb)window.renderPCSb();
    if(window.renderMobSb)window.renderMobSb();
    if(window.renderDock)window.renderDock();
    setTimeout(function(){
      if(window.nav)window.nav(window.S&&window.S.page||'dash');
      // Onboarding premier lancement
      if(!LS('mlo_onboarded',false)&&window.showOnboarding){
        setTimeout(function(){window.showOnboarding();},500);
      }
    },50);
    window._launchApp=null;
    // Retour navigateur via hashchange
    window.addEventListener('hashchange',function(){
      var h=window.location.hash.replace('#','');
      if(!h||!window.S)return;
      if(h.indexOf('sub-')===0){
        var id=h.replace('sub-','');
        if(window.PG&&window.PG[id]){window.S.sub=id;window.PG[id]();renderDock&&renderDock();renderPCSb&&renderPCSb();}
      } else if(h.indexOf('pg-')===0){
        var id2=h.replace('pg-','');
        if(window.PG&&window.PG[id2]){window.S.page=id2;window.S.sub=null;window.PG[id2]();renderDock&&renderDock();renderPCSb&&renderPCSb();}
      }
    });
  },300);
};

// Vérifier si retour depuis Stripe
(function(){
  var params=new URLSearchParams(window.location.search);
  if(params.get('stripe_success')==='1'){
    var plan=params.get('plan')||'starter';
    // Nettoyer l'URL
    window.history.replaceState({},document.title,window.location.pathname);
    // Attendre que l'app soit prête
    var tries=0;
    var interval=setInterval(function(){
      tries++;
      if(tries>20){clearInterval(interval);return;}
      if(window.activateSubscription){
        clearInterval(interval);
        activateSubscription(plan,1);
        setTimeout(function(){
          if(window._showSuccessOverlay){
            var PLANS2={starter:{id:'starter',name:'Starter'},premium:{id:'premium',name:'Premium'},ultimate:{id:'ultimate',name:'Ultimate'}};
            _showSuccessOverlay(PLANS2[plan]||PLANS2.starter);
          }
        },500);
      }
    },300);
  }
})();

// Charger l'abonnement depuis Firestore au lancement
window._loadFbSubscription = function() {
  if (!window.fbGetUser || !window.fbGetUser()) return;
  var uid = window.fbGetUser().uid;
  // On utilise l'API Firestore directement
  var apiKey = 'AIzaSyCAoLxFuPsxiZM5GiNydVWszVPbDRXZsnQ';
  var projectId = 'muslim-24781';
  var url = 'https://firestore.googleapis.com/v1/projects/'+projectId+'/databases/(default)/documents/users/'+uid+'/subscription?key='+apiKey;

  // Récupérer le token Firebase
  if (window._fbUser && window._fbUser.getIdToken) {
    window._fbUser.getIdToken().then(function(token) {
      return fetch(url, { headers: { 'Authorization': 'Bearer ' + token } });
    }).then(function(r) { return r.json(); }).then(function(doc) {
      if (doc.fields) {
        var sub = {};
        Object.keys(doc.fields).forEach(function(k) {
          var f = doc.fields[k];
          sub[k] = f.stringValue || parseInt(f.integerValue) || f.booleanValue;
        });
        window._fbSubscription = sub;
        // Mettre à jour localStorage aussi
        if (sub.status === 'active' && sub.expiry > Date.now()) {
          SS('subscription', { plan: sub.plan, expiry: sub.expiry, source: 'firebase' });
        }
        // Rerender si sur la page shop ou settings
        if (window.S && (window.S.sub === 'shop' || window.S.sub === 'settings')) {
          if (window.pgShop) pgShop();
        }
      }
    }).catch(function(e) { console.warn('loadFbSub:', e); });
  }
};

function _showHadithCollection(col){
  var m=getMain();var p=document.createElement('div');p.className='page';
  var bmc=Object.keys(LS('hadithBM',{})).length;
  var bmBtn=document.createElement('button');
  bmBtn.style.cssText='display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg2);cursor:pointer;font-size:12px;font-weight:700;color:var(--fg0);font-family:var(--font)';
  bmBtn.innerHTML='🔖'+(bmc>0?'<span style="background:var(--gold);color:#fff;border-radius:8px;font-size:9px;padding:0 5px">'+bmc+'</span>':'');
  bmBtn.addEventListener('click',_showHadithBM);
  p.appendChild(makeSubHdr(col.name,function(){window._noScrollReset=true;pgHadiths();},bmBtn));

  // Charger les hadiths de cette collection
  var hadiths=HADITHS&&HADITHS[col.id]?HADITHS[col.id]:[];

  if(!hadiths.length){
    var loading=document.createElement('div');loading.style.cssText='padding:40px;text-align:center;color:var(--fg3);font-size:14px';
    loading.innerHTML='<div style="font-size:2rem;margin-bottom:12px">'+col.ico+'</div><div style="font-weight:700;color:var(--fg1);margin-bottom:6px">'+col.name+'</div><div>Collection chargée depuis les données locales</div>';
    p.appendChild(loading);
    // Générer des hadiths de démonstration si pas de données
    var demoHadiths=_getDemoHadiths(col.id);
    demoHadiths.forEach(function(h){ p.appendChild(_makeHadithCard(h)); });
  }else{
    hadiths.forEach(function(h){ p.appendChild(_makeHadithCard(h)); });
  }

  var pad=document.createElement('div');pad.style.cssText='height:100px';p.appendChild(pad);
  m.innerHTML='';m.appendChild(p);
}

function _makeHadithCard(h){
  var card=document.createElement('div');
  card.style.cssText='padding:18px 20px;border-bottom:1px solid var(--border);border-left:3px solid var(--gold)';
  var bm=LS('hadithBM',{});var key=(h.text||h.fr||'').substring(0,60);
  var isBm=!!bm[key];

  var hdr=document.createElement('div');hdr.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:8px';
  var numEl=document.createElement('span');numEl.style.cssText='font-size:9px;font-weight:800;color:var(--gold2);text-transform:uppercase;letter-spacing:1px';numEl.textContent='Hadith '+(h.number||h.num||'');
  var bmBtn=document.createElement('button');bmBtn.style.cssText='background:none;border:none;cursor:pointer;font-size:16px;padding:2px 6px;transition:.12s;color:'+(isBm?'var(--gold2)':'var(--fg4)');
  bmBtn.textContent=isBm?'🔖':'🏷️';
  bmBtn.addEventListener('click',function(){
    var b=LS('hadithBM',{});
    if(b[key]){delete b[key];bmBtn.textContent='🏷️';bmBtn.style.color='var(--fg4)';toast('Marque-page retiré');}
    else{b[key]={key:key,text:h.text||h.fr||'',date:Date.now()};bmBtn.textContent='🔖';bmBtn.style.color='var(--gold2)';toast('Marque-page ajouté !');}
    SS('hadithBM',b);
  });
  hdr.appendChild(numEl);hdr.appendChild(bmBtn);card.appendChild(hdr);

  if(h.ar){
    var arEl=document.createElement('div');arEl.className='hadith-ar';arEl.textContent=h.ar;card.appendChild(arEl);
  }
  var textEl=document.createElement('div');textEl.className='hadith-fr';textEl.style.fontSize='14px';
  textEl.textContent=h.text||h.fr||h.content||'';card.appendChild(textEl);
  if(h.grade||h.book){
    var src=document.createElement('div');src.className='hadith-src';src.style.marginTop='8px';
    src.textContent=(h.book||'')+(h.grade?' · '+h.grade:'');card.appendChild(src);
  }
  return card;
}

function _getDemoHadiths(colId){
  // Hadiths de démonstration si les données ne sont pas chargées
  var demos={
    bukhari:[
      {num:1,text:'Les actes ne valent que par les intentions, et chaque homme n\'obtiendra que ce qu\'il a eu l\'intention de faire.',grade:'Sahih',book:'Bukhari'},
      {num:2,text:'L\'Islam est bâti sur cinq piliers : témoigner qu\'il n\'y a de dieu qu\'Allah et que Muhammad est Son Messager, accomplir la prière, acquitter la zakat, faire le pèlerinage à la Maison Sacrée et jeûner le Ramadan.',grade:'Sahih',book:'Bukhari'},
      {num:3,text:'Aucun de vous ne sera croyant parfait tant qu\'il n\'aimera pas pour son frère ce qu\'il aime pour lui-même.',grade:'Sahih',book:'Bukhari'}
    ],
    muslim:[
      {num:1,text:'La religion est sincérité. À qui ? Envers Allah, Son Livre, Son Prophète, les dirigeants des musulmans et leur communauté.',grade:'Sahih',book:'Muslim'},
      {num:2,text:'Méfiez-vous de la suspicion, car la suspicion est le plus mensonger des discours.',grade:'Sahih',book:'Muslim'}
    ]
  };
  return demos[colId]||demos.bukhari;
}


var MUSLIMOS_LOGO_SVG='<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5 5.2 3.5 6.2 3 7.7C1.8 8.2 1 9.3 1 10.5C1 12.2 2.5 13.5 4.2 13.5H19.8C21.5 13.5 23 12.2 23 10.5C23 9.3 22.2 8.2 21 7.7C20.5 6.2 19 5.2 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="rgba(144,184,240,.9)"/><path d="M8 15.5C8 14.7 8.7 14 9.5 14H14.5C15.3 14 16 14.7 16 15.5V22H8V15.5Z" fill="rgba(144,184,240,.7)"/><path d="M10.5 14H13.5V17H10.5V14Z" fill="rgba(255,255,255,.4)"/><circle cx="12" cy="11" r="1.5" fill="rgba(255,255,255,.8)"/></svg>';

document.addEventListener('DOMContentLoaded', function(){
  var _authObserver = new MutationObserver(function(muts){
    muts.forEach(function(mut){
      mut.removedNodes.forEach(function(node){
        if(node.id === '_authPage'){
          ['topbar','dock','pcSb','mobSb'].forEach(function(id){
            var el = document.getElementById(id);
            if(el) el.style.cssText = '';
          });
          var tb = document.getElementById('topbar');
          var dk = document.getElementById('dock');
          var sb = document.getElementById('pcSb');
          if(tb) tb.style.cssText = '';
          if(dk) dk.style.cssText = '';
          if(sb) sb.style.cssText = '';
          _authObserver.disconnect();
        }
      });
    });
  });
  _authObserver.observe(document.body, { childList: true });

  var _btn = document.getElementById('audioCloseBtn');
  if(_btn){
    _btn.addEventListener('click', function(e){ e.stopPropagation(); e.preventDefault(); stopAudio(); });
    _btn.addEventListener('touchend', function(e){ e.stopPropagation(); e.preventDefault(); stopAudio(); }, { passive: false });
  }

  if (typeof applyTheme === 'function' && window.S && window.S.theme) {
    applyTheme(window.S.theme);
  }
  if (typeof renderThemePanel === 'function') {
    renderThemePanel();
  }

  if(window._logo64){
    document.querySelectorAll('.sb-logo').forEach(function(el){
      el.src = 'data:image/png;base64,' + window._logo64;
    });
  }

  var _ls = document.createElement('div'); _ls.id = '_loadScreen';
  _ls.style.cssText = 'position:fixed;inset:0;z-index:3000;background:#08090F;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:var(--font)';
  _ls.innerHTML = '<div style="font-size:2.5rem">🕌</div><div style="font-size:1.1rem;font-weight:800;color:#fff">Muslim<span style="color:rgba(123,159,212,.9)">Os</span></div><div style="width:44px;height:3px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden"><div id="_loadBar" style="height:100%;width:0%;background:linear-gradient(135deg,#4A72C4,#7BA8F0);border-radius:2px;transition:width .4s"></div></div>';
  document.body.appendChild(_ls);

  setTimeout(function(){
    var b = document.getElementById('_loadBar');
    if(b) b.style.width = '55%';
  }, 100);

  setTimeout(function(){
    var l = document.getElementById('_loadScreen');
    if(l){ l.remove(); if(window.showLandingPage) window.showLandingPage(); }
  }, 5000);

  window.addEventListener('resize', function(){
    renderDock();
    if(skyAnim){
      var c = document.getElementById('sky');
      if(c){ c.width = window.innerWidth; c.height = window.innerHeight; delete c.ctx; }
    }
  });
});


if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(function(){});
}

function requestNotifPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(function(p) {
      SS('mlo_notif_pref', p === 'granted');
      if (p === 'granted') toast('Notifications activées');
    });
  }
}

function schedulePrayerNotifs(times) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  var PN = {
    fajr: 'Fajr',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha'
  };
  var now = new Date();
  Object.keys(times).forEach(function(k) {
    var p = (times[k] || '').split(':');
    if (p.length < 2) return;
    var t = new Date();
    t.setHours(+p[0], +p[1], 0, 0);
    var diff = t - now;
    if (diff > 60000 && diff < 86400000) {
      setTimeout(function() {
        if (Notification.permission === 'granted') {
          new Notification('MuslimOs · ' + PN[k], {
            body: 'Il est l\'heure de la prière.',
            icon: '/icon-192.png',
            tag: 'prayer-' + k
          });
        }
      }, diff - 60000);
    }
  });
}

setTimeout(function() {
  if (LS('mlo_notif_pref', false)) requestNotifPermission();
}, 8000);
// À ajouter à la fin de data.js (avant la dernière accolade)
async function recordPendingPayment(ref, plan) {
  if (!window.fbCurrentUser) return false;
  try {
    var recordFn = firebase.functions().httpsCallable('recordPendingPayment');
    var result = await recordFn({ ref: ref, plan: plan });
    return result.data.success;
  } catch (e) {
    console.warn('recordPendingPayment error:', e);
    return false;
  }
}