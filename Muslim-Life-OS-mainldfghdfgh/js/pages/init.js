/* MuslimOs — Init: PG map + _launchApp */
var PG={
  dash:pgDash, coran:pgCoran, tracker:pgTracker, outils:pgOutils, plus:pgPlus,
  adhkar:pgAdhkar, tasbih:pgTasbih, duas:pgDuas, jeune:pgJeune,
  hadiths:pgHadiths, scholars:pgScholars, femmes:pgFemmes, prophets:pgProphets,
  zakat:pgZakat, hijri:pgHijri,
  quiz:pgQuiz, motcache:pgMotCache, motcroises:pgMotCroises,
  memory:pgMemory, verset:pgVerset,
  coranvideo:pgCoranVideo, coranwatch:pgCoranWatch, shop:pgShop,
  objectifs:pgObjectifs, journal:pgJournal, dessin:pgDessin, addiction:pgAddiction,
  dons:pgDons, contact:pgContact, settings:pgSettings,
  qibla:pgQibla
};

window._launchApp=function(){
  var ls=document.getElementById('_loadScreen');var b=document.getElementById('_loadBar');if(b)b.style.width='100%';
  setTimeout(function(){
    if(ls)ls.remove();
    ['wrap','topbar','dock','pcSb','mobSb'].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display='';});
    // ⭐️ Appliquer le thème (ciel + classes body) après que #sky soit visible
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
}

// _S_init
window._S_init = window._S_init || function(){
  if(window.nav)window.nav(window.S&&window.S.page||'dash');
};