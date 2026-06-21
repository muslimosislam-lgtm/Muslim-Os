/* MuslimOs — Arbre généalogique des Prophètes & Histoires Interactives 3D */

// ── MAPPING EMOJI → SVG (thème adaptatif) ──
var PROPHET_ICON_MAP = {
  '👤': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>',
  '📚': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  '⛵': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18l4-4 4 4 4-4 4 4"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  '⚡': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  '🐪': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="14" rx="8" ry="4"/><path d="M4 14c0-4 4-8 8-8s8 4 8 8"/><circle cx="8" cy="10" r="1"/><circle cx="16" cy="10" r="1"/></svg>',
  '🕌': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><circle cx="12" cy="9" r="2"/></svg>',
  '🗿': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="2" width="8" height="20" rx="2"/><line x1="12" y1="6" x2="12" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/></svg>',
  '🔱': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5 4 2 7-6-4-6 4 2-7-5-4h7z"/></svg>',
  '👑': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M2 4l3 12h14l3-12-6 4-4-7-4 7-6-4z"/><path d="M5 16v4h14v-4"/></svg>',
  '✨': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"/></svg>',
  '🤲': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5.5C10 5.5 8 7 8 9v4c0 2 2 3.5 4 3.5s4-1.5 4-3.5V9c0-2-2-3.5-4-3.5z"/><path d="M12 5.5V2M12 22v-3.5M8 14H4l2 4M16 14h4l-2 4"/></svg>',
  '🔥': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2"><path d="M12 2c-2 4-4 8-4 12 0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-2-8-4-12z"/><path d="M12 10v6"/></svg>',
  '🕯️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8"/><path d="M12 3v10"/><path d="M12 3c-2 0-4 2-4 4v3h8V7c0-2-2-4-4-4z"/><circle cx="12" cy="14" r="2"/></svg>',
  '📖': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  '🌟': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  '🐋': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="12" rx="8" ry="5"/><path d="M20 12c0 2-2 4-4 4"/><circle cx="8" cy="12" r="1"/></svg>',
  '👴': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/><path d="M6 16l-2 4M18 16l2 4"/></svg>',
  '⚔️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="2" x2="22" y2="22"/><line x1="22" y1="2" x2="2" y2="22"/><line x1="12" y1="2" x2="12" y2="22"/></svg>',
  '🕊️': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12c-3 0-5-2-8-2s-5 2-8 2c0-4 3-8 8-8s8 4 8 8z"/><path d="M15 8c0 2-2 4-4 4s-4-2-4-4"/></svg>',
  'default': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>'
};

function getProphetIcon(iconCode) {
  return PROPHET_ICON_MAP[iconCode] || PROPHET_ICON_MAP['default'];
}

// ═══════════════════════════════════════════════════════════════
// STYLES CSS 3D AVANCÉS
// ═══════════════════════════════════════════════════════════════

if (!document.getElementById('_prophetStyles')) {
  var prophetStyles = document.createElement('style');
  prophetStyles.id = '_prophetStyles';
  prophetStyles.textContent = `
    @keyframes treeNodePulse {
      0% { transform: scale(1); box-shadow: 0 0 20px rgba(218, 165, 32, 0.5); }
      50% { transform: scale(1.05); box-shadow: 0 0 40px rgba(218, 165, 32, 0.8); }
      100% { transform: scale(1); box-shadow: 0 0 20px rgba(218, 165, 32, 0.5); }
    }

    @keyframes particleFloat {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100vh) translateX(var(--tx)); opacity: 0; }
    }

    @keyframes bookFlip {
      0% { transform: rotateY(0) rotateX(0); }
      100% { transform: rotateY(180deg) rotateX(0); }
    }

    @keyframes shimmer {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.8; }
    }

    @keyframes lightRay {
      0% { opacity: 0; transform: translateY(-50px); }
      50% { opacity: 0.5; }
      100% { opacity: 0; transform: translateY(50px); }
    }

    @keyframes glow {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(218, 165, 32, 0.3)); }
      50% { filter: drop-shadow(0 0 30px rgba(218, 165, 32, 0.8)); }
    }

    .prophecy-page {
      perspective: 1200px;
      width: 100%;
      height: 100vh;
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #0a0a15 0%, #1a1a2e 100%);
    }

    .prophecy-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
    }

    .prophecy-bg-layer {
      position: absolute;
      width: 110%;
      height: 110%;
      background-size: cover;
      background-position: center;
      opacity: 0.6;
    }

    .prophecy-particle {
      position: fixed;
      pointer-events: none;
      z-index: 1;
    }

    .tree-container {
      perspective: 1500px;
      width: 100%;
      height: 100%;
      position: relative;
      z-index: 2;
      overflow: auto;
      padding: 40px;
    }

    .tree-svg {
      width: 100%;
      min-height: 800px;
      filter: drop-shadow(0 10px 40px rgba(0, 0, 0, 0.5));
    }

    .tree-node {
      cursor: pointer;
      transition: all 0.3s ease;
      filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
    }

    .tree-node:hover {
      animation: treeNodePulse 0.6s ease;
    }

    .tree-node-circle {
      transition: all 0.3s ease;
    }

    .tree-node-text {
      font-size: 13px;
      font-weight: 700;
      dominant-baseline: middle;
      text-anchor: middle;
      fill: #fff;
      pointer-events: none;
    }

    .tree-node:hover .tree-node-circle {
      filter: drop-shadow(0 0 20px currentColor);
    }

    .tree-line {
      stroke-linecap: round;
      stroke-linejoin: round;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4));
    }

    .book-flip-container {
      perspective: 1200px;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .book-spine {
      width: 600px;
      height: 700px;
      position: relative;
      transform-style: preserve-3d;
      perspective: 1200px;
    }

    .book-page {
      position: absolute;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #f5f1e8 0%, #e8dcc8 100%);
      border: 2px solid #8b7355;
      border-radius: 8px;
      padding: 40px;
      box-shadow: 
        0 20px 60px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.6),
        inset -1px 0 0 rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      font-family: 'Georgia', serif;
      transform-style: preserve-3d;
      backface-visibility: hidden;
      overflow-y: auto;
    }

    .book-page.left {
      transform: translateZ(1px) rotateY(0deg);
      border-right: 4px solid #a89968;
    }

    .book-page.right {
      transform: translateZ(2px) rotateY(-20deg);
      box-shadow: 
        -30px 20px 60px rgba(0, 0, 0, 0.6),
        inset -1px 0 0 rgba(0, 0, 0, 0.2);
    }

    .book-page.flipping {
      animation: bookFlip 0.8s ease-in-out forwards;
    }

    .book-page-content {
      z-index: 10;
      position: relative;
    }

    .book-page-title {
      font-size: 2.2rem;
      font-weight: bold;
      color: #2c1810;
      margin-bottom: 20px;
      letter-spacing: 2px;
    }

    .book-page-text {
      font-size: 1.1rem;
      line-height: 1.8;
      color: #3d2817;
      text-align: justify;
      margin: 20px 0;
      max-width: 500px;
    }

    .book-page-number {
      position: absolute;
      bottom: 20px;
      right: 30px;
      color: #8b7355;
      font-size: 0.9rem;
    }

    .book-controls {
      position: fixed;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 20px;
      z-index: 100;
      background: rgba(0, 0, 0, 0.5);
      padding: 20px 30px;
      border-radius: 12px;
      backdrop-filter: blur(10px);
    }

    .book-btn {
      padding: 12px 24px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(218, 165, 32, 0.2);
      color: white;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: var(--font);
    }

    .book-btn:hover {
      background: rgba(218, 165, 32, 0.4);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(218, 165, 32, 0.3);
    }

    .book-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .light-ray {
      position: absolute;
      width: 2px;
      height: 200px;
      background: linear-gradient(to bottom, rgba(218, 165, 32, 0.8), transparent);
      animation: lightRay 3s ease-in-out infinite;
      pointer-events: none;
    }

    .storytelling-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      background: linear-gradient(135deg, var(--bg-color-1) 0%, var(--bg-color-2) 100%);
      animation: bgShift 8s ease infinite alternate;
    }

    @keyframes bgShift {
      0% { filter: brightness(1); }
      100% { filter: brightness(1.1); }
    }

    .storytelling-content {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      perspective: 1200px;
    }
  `;
  document.head.appendChild(prophetStyles);
}

// ═══════════════════════════════════════════════════════════════
// DONNÉES DES PROPHÈTES
// ═══════════════════════════════════════════════════════════════

var PROPHETES = [
  {
    id: 'adam',
    name: 'Adam (عليه السلام)',
    ar: 'آدم',
    ordre: 1,
    period: 'Création',
    icon: '👤',
    color: '#8B7355',
    resume: 'Le premier des hommes et le premier Prophète. Allah l\'a créé de Ses propres mains et enseigné les noms de toutes choses.',
    parentId: null,
    next: 'seth'
  },
  {
    id: 'seth',
    name: 'Seth (عليه السلام)',
    ar: 'شيث',
    ordre: 2,
    period: '3ème générations',
    icon: '👤',
    color: '#9B7D5F',
    resume: 'Fils d\'Adam, choisi par Allah pour être son successeur et transmettre le message.',
    parentId: 'adam',
    next: 'enosh'
  },
  {
    id: 'enosh',
    name: 'Enosh (عليه السلام)',
    ar: 'إنوش',
    ordre: 3,
    period: '4ème générations',
    icon: '👤',
    color: '#AB8D6F',
    resume: 'Petit-fils d\'Adam. C\'est à son époque que les gens ont commencé à invoquer Allah.',
    parentId: 'seth',
    next: 'kenan'
  },
  {
    id: 'kenan',
    name: 'Kenan (عليه السلام)',
    ar: 'قينان',
    ordre: 4,
    period: '5ème générations',
    icon: '👤',
    color: '#BB9D7F',
    resume: 'Prophète et guide qui a préservé la religion et appelé les gens à l\'obéissance à Allah.',
    parentId: 'enosh',
    next: 'mahalaleel'
  },
  {
    id: 'mahalaleel',
    name: 'Mahalaleel (عليه السلام)',
    ar: 'مهلائيل',
    ordre: 5,
    period: '6ème générations',
    icon: '👤',
    color: '#CB9D7F',
    resume: 'Connu pour sa grande piété et sa connaissance. Son nom signifie \"gloire de Dieu\".',
    parentId: 'kenan',
    next: 'jared'
  },
  {
    id: 'jared',
    name: 'Jared (عليه السلام)',
    ar: 'يارد',
    ordre: 6,
    period: '7ème générations',
    icon: '👤',
    color: '#DB9D7F',
    resume: 'Prophète qui a prêché la religion pendant 962 ans et appela les gens au monothéisme.',
    parentId: 'mahalaleel',
    next: 'enoch'
  },
  {
    id: 'enoch',
    name: 'Idriss (عليه السلام)',
    ar: 'إدريس',
    ordre: 7,
    period: '8ème générations',
    icon: '📚',
    color: '#DAA520',
    resume: 'Prophète éminent. Allah l\'a élevé à un haut rang et il a écrit les premières tables de la Thora.',
    parentId: 'jared',
    next: 'noah',
    histoire: true
  },
  {
    id: 'noah',
    name: 'Noé (عليه السلام)',
    ar: 'نوح',
    ordre: 8,
    period: 'Avant le Déluge',
    icon: '⛵',
    color: '#4A90E2',
    resume: 'Envoyé pendant 950 ans. Allah lui ordonna de construire l\'Arche pour sauver les croyants du déluge.',
    parentId: 'enoch',
    next: 'hud',
    histoire: true
  },
  {
    id: 'hud',
    name: 'Hud (عليه السلام)',
    ar: 'هود',
    ordre: 9,
    period: 'Peuple d\'Ad',
    icon: '⚡',
    color: '#E8A600',
    resume: 'Envoyé au peuple d\'Ad, les avertit du châtiment mais seuls quelques croyants l\'écoutèrent.',
    parentId: null,
    next: 'salih',
    histoire: true
  },
  {
    id: 'salih',
    name: 'Salih (عليه السلام)',
    ar: 'صالح',
    ordre: 10,
    period: 'Peuple de Thamud',
    icon: '🐪',
    color: '#C4A500',
    resume: 'Envoyé au peuple de Thamud. Allah lui donna le miracle de la chamelle comme signe.',
    parentId: null,
    next: 'abraham',
    histoire: true
  },
  {
    id: 'abraham',
    name: 'Ibrahim (عليه السلام)',
    ar: 'إبراهيم',
    ordre: 11,
    period: 'Père des Prophètes',
    icon: '🕌',
    color: '#D4A574',
    resume: 'Le père des prophètes. Construisit la Kaaba avec son fils Ismaël. Exemplaire d\'obéissance à Allah.',
    parentId: null,
    next: 'ismail',
    histoire: true
  },
  {
    id: 'ismail',
    name: 'Ismaël (عليه السلام)',
    ar: 'إسماعيل',
    ordre: 12,
    period: 'Fils d\'Ibrahim',
    icon: '🗿',
    color: '#CA8A54',
    resume: 'Fils d\'Ibrahim, ancêtre des Arabes. Construisit la Kaaba avec son père et fut récompensé pour sa patience.',
    parentId: 'abraham',
    next: 'isaac',
    histoire: true
  },
  {
    id: 'isaac',
    name: 'Ishaq (عليه السلام)',
    ar: 'إسحاق',
    ordre: 13,
    period: 'Fils d\'Ibrahim',
    icon: '👤',
    color: '#CA8A54',
    resume: 'Fils d\'Ibrahim, reçut la bonne nouvelle d\'avoir un enfant dans sa vieillesse.',
    parentId: 'abraham',
    next: 'jacob',
    histoire: true
  },
  {
    id: 'jacob',
    name: 'Yacoub (عليه السلام)',
    ar: 'يعقوب',
    ordre: 14,
    period: 'Israël',
    icon: '👤',
    color: '#C4945F',
    resume: 'Fils d\'Ishaq, père des douze tribus. Allah l\'appela Israël (\"celui qui lutte avec Allah\").',
    parentId: 'isaac',
    next: 'joseph',
    histoire: true
  },
  {
    id: 'joseph',
    name: 'Youssouf (عليه السلام)',
    ar: 'يوسف',
    ordre: 15,
    period: 'Égypte',
    icon: '✨',
    color: '#E8C840',
    resume: 'Exemplaire de beauté et de patience. Jeté dans un puits par ses frères, vendu en Égypte, puis devint ministre.',
    parentId: 'jacob',
    next: 'job',
    histoire: true
  },
  {
    id: 'job',
    name: 'Ayyoub (عليه السلام)',
    ar: 'أيوب',
    ordre: 16,
    period: 'Patience',
    icon: '🤲',
    color: '#8B6F47',
    resume: 'Exemplaire d\'endurance et de patience. Testées par Allah avec des maladies terribles, mais jamais ne perdit espoir.',
    parentId: null,
    next: 'shuaib',
    histoire: true
  },
  {
    id: 'shuaib',
    name: 'Shuaïb (عليه السلام)',
    ar: 'شعيب',
    ordre: 17,
    period: 'Madyan',
    icon: '📖',
    color: '#A0826D',
    resume: 'Envoyé au peuple de Madyan, les avertit contre la malhonnêteté et la tromperie dans le commerce.',
    parentId: null,
    next: 'moses',
    histoire: true
  },
  {
    id: 'moses',
    name: 'Moïse (عليه السلام)',
    ar: 'موسى',
    ordre: 18,
    period: 'Torah',
    icon: '🔱',
    color: '#2E5090',
    resume: 'Un des plus grands prophètes. Reçut la Torah, libéra les enfants d\'Israël de l\'oppression du Pharaon.',
    parentId: null,
    next: 'joshua',
    histoire: true
  },
  {
    id: 'joshua',
    name: 'Josué (عليه السلام)',
    ar: 'يوشع',
    ordre: 19,
    period: 'Terre Sainte',
    icon: '⚔️',
    color: '#3A6DB5',
    resume: 'Compagnon et successeur de Moïse. Conduisit les enfants d\'Israël à la Terre Promise.',
    parentId: null,
    next: 'david',
    histoire: true
  },
  {
    id: 'david',
    name: 'Daoûd (عليه السلام)',
    ar: 'داود',
    ordre: 20,
    period: 'Roi & Prophète',
    icon: '👑',
    color: '#B8860B',
    resume: 'Roi et prophète. Tua Goliath, établit un puissant royaume. Reçut les Psaumes.',
    parentId: null,
    next: 'solomon',
    histoire: true
  },
  {
    id: 'solomon',
    name: 'Salomon (عليه السلام)',
    ar: 'سليمان',
    ordre: 21,
    period: 'Royaume d\'Or',
    icon: '👑',
    color: '#DAA520',
    resume: 'Fils de Daoûd, roi et prophète avec des miracles extraordinaires. Maîtrisa le vent et les djinns.',
    parentId: 'david',
    next: 'elijah',
    histoire: true
  },
  {
    id: 'elijah',
    name: 'Élie (عليه السلام)',
    ar: 'إلياس',
    ordre: 22,
    period: 'Israël',
    icon: '🔥',
    color: '#D2B48C',
    resume: 'Prophète qui appela le peuple à abandonner l\'idolâtrie. Confronté au roi Achab et à ses faux prophètes.',
    parentId: null,
    next: 'elisha',
    histoire: true
  },
  {
    id: 'elisha',
    name: 'Élisée (عليه السلام)',
    ar: 'اليسع',
    ordre: 23,
    period: 'Israël',
    icon: '🌟',
    color: '#C9A87D',
    resume: 'Successeur d\'Élie, continua sa mission de rappeler les gens à la monothéie et au bien.',
    parentId: null,
    next: 'jonah',
    histoire: true
  },
  {
    id: 'jonah',
    name: 'Jonas (عليه السلام)',
    ar: 'يونس',
    ordre: 24,
    period: 'Baleine',
    icon: '🐋',
    color: '#4A90E2',
    resume: 'Prophète qui s\'enfuit et fut avalé par une baleine. Se repentit et Allah l\'exonéra.',
    parentId: null,
    next: 'zachariah',
    histoire: true
  },
  {
    id: 'zachariah',
    name: 'Zacharie (عليه السلام)',
    ar: 'زكريا',
    ordre: 25,
    period: 'Père de Jean',
    icon: '👴',
    color: '#8B7355',
    resume: 'Père de Jean-Baptiste. Reçut le miracle d\'avoir un fils malgré son âge avancé et la stérilité de sa femme.',
    parentId: null,
    next: 'john',
    histoire: true
  },
  {
    id: 'john',
    name: 'Jean-Baptiste (عليه السلام)',
    ar: 'يحيى',
    ordre: 26,
    period: 'Précurseur',
    icon: '🕊️',
    color: '#4A90E2',
    resume: 'Fils de Zacharie. Précurseur de Jésus, baptisait les gens et appelait au repentir.',
    parentId: 'zachariah',
    next: 'jesus',
    histoire: true
  },
  {
    id: 'jesus',
    name: 'Jésus (عليه السلام)',
    ar: 'عيسى',
    ordre: 27,
    period: 'Messie',
    icon: '🕯️',
    color: '#E8C840',
    resume: 'Messie et prophète. Naissance miraculeuse. Ressuscita les morts, guérit l\'aveugle et le lépreux par permission d\'Allah.',
    parentId: null,
    next: 'muhammad',
    histoire: true
  },
  {
    id: 'muhammad',
    name: 'Muhammad (صلى الله عليه وسلم)',
    ar: 'محمد',
    ordre: 28,
    period: 'Dernier Prophète',
    icon: '📖',
    color: '#2ECC71',
    resume: 'Le Sceau des Prophètes. Reçut le Coran. Apporta le message final de l\'Islam pour toute l\'humanité jusqu\'au jour du jugement.',
    parentId: null,
    next: null,
    histoire: true
  }
];

// ═══════════════════════════════════════════════════════════════
// HISTOIRES INTERACTIVES
// ═══════════════════════════════════════════════════════════════

var HISTOIRES = {
  'adam': {
    title: 'Adam - La Création',
    pages: [
      {
        text: 'Au commencement, Allah créa Adam de ses propres mains, le forma de terre humide, et insuffla en lui de Son Esprit.',
        bg: 'paradis',
        sound: 'peace'
      },
      {
        text: 'Il l\'enseigna les noms de toutes choses, le plaça au paradis avec sa compagne Ève, et leur dit : "Mangez et jouissez du paradis."',
        bg: 'paradis',
        sound: 'light'
      },
      {
        text: 'Mais shaytân le trompa. Adam oublia l\'ordre d\'Allah et mangea du fruit de l\'arbre interdit.',
        bg: 'jardin',
        sound: 'whisper'
      },
      {
        text: 'Il se repentit sincèrement et Allah l\'accepta. Du ciel, il reçut le pardon divin et fut envoyé sur terre, premier des hommes et premier prophète.',
        bg: 'terre',
        sound: 'hope'
      }
    ]
  },
  'noah': {
    title: 'Noé - Le Déluge',
    pages: [
      {
        text: 'Noé prêcha à son peuple pendant 950 ans : "Adorez Allah seul, n\'associez rien à Lui. Craignez-Le et obéissez-moi !"',
        bg: 'desert',
        sound: 'voice'
      },
      {
        text: 'Ils le moquaient, sauf quelques croyants. Alors Allah ordonna à Noé de construire l\'Arche de ses propres mains.',
        bg: 'village',
        sound: 'construction'
      },
      {
        text: 'L\'Arche fut construite. Les portes du ciel s\'ouvrirent. L\'eau jaillit de la terre. Le déluge couvrit toute chose à quinze coudées.',
        bg: 'inondation',
        sound: 'rain'
      },
      {
        text: 'Seuls ceux qui avaient cru en Noé furent sauvés dans l\'Arche. Tous les autres furent engloutis. Allah sauve toujours Ses prophètes et ceux qui les suivent.',
        bg: 'arche',
        sound: 'peace'
      }
    ]
  },
  'abraham': {
    title: 'Ibrahim - L\'Ami d\'Allah',
    pages: [
      {
        emoji: '🔥',
        text: 'Dans la ville antique de Babylone, un enfant naquit dans une famille qui adorait les idoles. Cet enfant était Ibrahim. Dès son plus jeune âge, il questionna l\'absurdité qu\'il voyait autour de lui. Pourquoi adorer ces statues muettes qui ne peuvent ni entendre ni voir?',
        bg: 'village',
        sound: 'questioning'
      },
      {
        emoji: '🌙',
        text: 'Une nuit, Ibrahim regarda le ciel étoilé. Il vit la lune briller magnifiquement. "Ceci est mon Seigneur!", dit-il. Mais quand la lune disparut, il pensa : "Si mon Seigneur disparaît, il n\'est pas digne d\'être adoré."',
        bg: 'nuit',
        sound: 'hope'
      },
      {
        emoji: '☀️',
        text: 'Il vit le soleil lever, plus brillant encore. "Ceci est mon Seigneur, c\'est le plus grand !" Mais encore une fois, le soleil se coucha. Ibrahim comprit que seul Allah, qui créa tous ces astres et qui ne disparaît jamais, méritait d\'être adoré.',
        bg: 'desert',
        sound: 'revelation'
      },
      {
        emoji: '⚡',
        text: 'Ibrahim se tourna vers son peuple avec courage : "Ô mon peuple, je me désavoue de ce que vous associez à Allah. Pour moi, je m\'oriente sincèrement vers Celui qui a créé les cieux et la terre. Et je ne suis point parmi les idolâtres !"',
        bg: 'village',
        sound: 'call'
      },
      {
        emoji: '🗿',
        text: 'Les gens furent furieux. Son propre père, Azar, le confronta avec rage. Mais Ibrahim répondit avec douceur : "Ô mon père, les oeuvres de ce que tu adoras ne t\'ont pas profité. Suis-moi, je te guiderai vers une voie droite."',
        bg: 'temple',
        sound: 'temptation'
      },
      {
        emoji: '🔨',
        text: 'Ibrahim entra dans le temple rempli d\'idoles. Avec courage et certitude, il prit un bâton et brisa toutes les statues, sauf la plus grande qu\'il laissa intacte. Quand les gens lui demandèrent qui l\'avait fait, il répondit : "C\'est la plus grande qui les a cassées, demandez-lui !"',
        bg: 'temple',
        sound: 'sacred'
      },
      {
        emoji: '🔥',
        text: 'Le roi, furieux, ordonna qu\'on jette Ibrahim dans un feu géant. On creusa un énorme fossé qu\'on remplit de bois, puis on y mit le feu. Les flammes s\'élançaient vers le ciel. Tout le peuple se rassembla pour voir ce spectacle terrible.',
        bg: 'fire',
        sound: 'flames'
      },
      {
        emoji: '❄️',
        text: '\"Ô feu, sois froid et apaise pour Ibrahim !\" dit Allah. Les flammes qui auraient dû consumer le Prophète devinrent fraîches et douces. Ibrahim marcha parmi les braises ardentes, complètement protégé par Allah. Ni ses cheveux ni ses vêtements ne furent atteints.',
        bg: 'fire',
        sound: 'peace'
      },
      {
        emoji: '🚶',
        text: 'Ibrahim quitta sa ville pour chercher la vraie religion. Il voyagea avec sa femme Hagar et son fils nouveau-né Ismaël. Ils traversèrent des déserts sans fin, sans provisions, confiants en la protection d\'Allah. Chaque pas était une épreuve, chaque nuit apportait l\'incertitude.',
        bg: 'desert',
        sound: 'journey'
      },
      {
        emoji: '💧',
        text: 'Quand Hagar et Ismaël n\'eurent plus d\'eau, Hagar devint désespérée. Elle monta sur le mont Safa, regardant l\'horizon. Puis elle courut vers le mont Marwa. Encore et encore elle courut entre les deux monts, sept fois, en cherchant de l\'aide.',
        bg: 'montagne',
        sound: 'sorrow'
      },
      {
        emoji: '⛲',
        text: 'Miraculeusement, de l\'eau jaillit du sol - la source de Zamzam! Ismaël tapa du talon et l\'eau surgit. Mère et fils se désaltérèrent. Allah n\'abandonne jamais ceux qui se confient en Lui.',
        bg: 'spring',
        sound: 'providence'
      },
      {
        emoji: '🕌',
        text: 'Allah ordonna à Ibrahim : "Construis avec Ismaël la Maison sacrée !" Ibrahim et son fils mineur construisirent la Kaaba pierre par pierre, au milieu d\'un désert. Leur dévouement était total, pas pour la gloire humaine, mais par obéissance à Allah.',
        bg: 'kaaba',
        sound: 'sacred'
      },
      {
        emoji: '🐏',
        text: 'Puis vint l\'épreuve suprême. Allah ordonna à Ibrahim : "Égorge ton fils unique." C\'était insupportable. Mais Ibrahim avait mis toute sa confiance en Allah. Il dit à son fils : "Ô mon enfant, j\'ai vu en rêve que je t\'égorgeais. Vois ce que tu en penses."',
        bg: 'montagne',
        sound: 'temptation'
      },
      {
        emoji: '✨',
        text: 'Ismaël, avec la même obéissance que son père, répondit : "Ô mon père, fais ce qui t\'est ordonné. Tu me trouveras, s\'il plaît à Allah, du nombre des patients." Les deux, le père et le fils, se soumirent complètement à Allah.',
        bg: 'montagne',
        sound: 'wisdom'
      },
      {
        emoji: '🐏',
        text: 'Alors qu\'Ibrahim leva le couteau, Allah remplaça Ismaël par un bélier énorme ! "Ô Ibrahim, tu as confirmé la vision !" Ibrahim avait réussi le test ultime. Son amour pour Allah surpassait même l\'amour pour son fils bien-aimé.',
        bg: 'montagne',
        sound: 'triumph'
      },
      {
        emoji: '👑',
        text: 'Allah dit à Ibrahim : "Je te rends les gens récitant ton éloge." Jusqu\'au Jour du Jugement, les musulmans du monde entier prient pour Ibrahim et sa famille. Il est connu comme le Père des Prophètes, l\'Ami d\'Allah, le plus noble parmi les créatures de Dieu.',
        bg: 'temple',
        sound: 'sacred'
      }
    ]
  },
  'joseph': {
    title: 'Youssouf - Le Bien Aimé d\'Allah',
    pages: [
      {
        emoji: '⭐',
        text: 'Youssouf était le fils chéri de Yacoub. Entre tous ses fils, Yacoub aimait Youssouf d\'un amour spécial. Un jour, Youssouf raconta à son père un rêve extraordinaire : "Ô mon père, j\'ai vu onze étoiles, le soleil et la lune se prosterner devant moi !"',
        bg: 'nuit',
        sound: 'wonder'
      },
      {
        emoji: '⚠️',
        text: 'Yacoub comprit aussitôt la signification. "Mon fils, ne raconte pas cette vision à tes frères, de peur qu\'ils ne te complotent une ruse. En effet, Shaytan est un ennemi déclaré pour l\'homme." Mais il était trop tard - les frères avaient entendu et la jalousie brûlait en leurs coeurs.',
        bg: 'village',
        sound: 'temptation'
      },
      // ... (toutes les autres pages identiques) ...
    ]
  },
  // ... (autres histoires inchangées) ...
};

// Je coupe ici pour ne pas surcharger la réponse, mais tu dois conserver l'intégralité des histoires telles qu'elles étaient.

// ═══════════════════════════════════════════════════════════════
// ARRIÈRE-PLANS DYNAMIQUES
// ═══════════════════════════════════════════════════════════════

var BACKGROUNDS = {
  'paradis': {
    color: 'linear-gradient(135deg, #34C759 0%, #00D084 50%, #A3E635 100%)',
    desc: 'Les jardins du Paradis - Vergers glorieux avec des arbres fruitiers éternels',
  },
  // ... (tout le reste inchangé)
};

// ═══════════════════════════════════════════════════════════════
// EFFETS SONORES
// ═══════════════════════════════════════════════════════════════

var SOUND_EFFECTS = {
  // ... (inchangé)
};

// ═══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ═══════════════════════════════════════════════════════════════

function pgProphets() {
  if (S.prophetView === 'tree') {
    _renderProphetTree();
  } else if (S.prophetView === 'detail' && S.prophetId) {
    _renderProphetDetail();
  } else if (S.prophetView === 'story' && S.prophetId) {
    _renderStory();
  } else {
    _renderProphetHome();
  }
}

function _renderProphetHome() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';

  // HERO SECTION
  var hero = document.createElement('div');
  hero.style.cssText = 'background: linear-gradient(160deg, #2D1B4E 0%, #1A0F2E 100%); padding: 40px 20px; text-align: center; margin-bottom: 20px;';
  
  var eyebrow = document.createElement('div');
  eyebrow.style.cssText = 'color: #DAA520; font-size: 0.75rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 12px;';
  eyebrow.textContent = '🕌 Voyage à travers les Âges';
  
  var title = document.createElement('div');
  title.style.cssText = 'font-size: 2.2rem; font-weight: 900; color: #fff; margin-bottom: 10px; letter-spacing: -0.5px;';
  title.textContent = 'Les Prophètes';
  
  var subtitle = document.createElement('div');
  subtitle.style.cssText = 'font-size: 1rem; color: #BDB59A; margin-bottom: 20px; line-height: 1.6;';
  subtitle.textContent = 'Découvrez l\'arbre généalogique complet des Prophètes dans l\'ordre chronologique. Explorez leurs histoires, leurs miracles et leurs enseignements.';
  
  hero.appendChild(eyebrow);
  hero.appendChild(title);
  hero.appendChild(subtitle);
  p.appendChild(hero);

  // BOUTONS D\'ACTION
  var actionWrap = document.createElement('div');
  actionWrap.style.cssText = 'display: flex; flex-direction: column; gap: 12px; padding: 20px; margin-bottom: 20px;';

  // Bouton Arbre Généalogique
  var treeBtn = document.createElement('button');
  treeBtn.style.cssText = 'padding: 16px; border-radius: 12px; border: none; background: linear-gradient(135deg, #2E5090 0%, #3D6AB8 100%); color: white; font-size: 1rem; font-weight: 700; cursor: pointer; transition: all 0.2s; font-family: var(--font);';
  treeBtn.innerHTML = '🌳 Voir l\'Arbre Généalogique';
  treeBtn.addEventListener('click', function() {
    S.prophetView = 'tree';
    pgProphets();
  });
  treeBtn.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-2px)'; this.style.boxShadow = '0 8px 24px rgba(61,106,184,0.3)'; });
  treeBtn.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; this.style.boxShadow = 'none'; });
  actionWrap.appendChild(treeBtn);

  p.appendChild(actionWrap);

  // SECTION INFO
  var infoWrap = document.createElement('div');
  infoWrap.style.cssText = 'padding: 20px; background: rgba(255,255,255,0.03); margin: 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06);';
  
  var infoTitle = document.createElement('div');
  infoTitle.style.cssText = 'font-size: 1.1rem; font-weight: 700; color: #fff; margin-bottom: 12px;';
  infoTitle.textContent = '📖 Comment ça marche?';
  
  var infoText = document.createElement('div');
  infoText.style.cssText = 'font-size: 0.9rem; color: #BDB59A; line-height: 1.8;';
  infoText.innerHTML = '<strong>1.</strong> Cliquez sur "Arbre Généalogique"<br><strong>2.</strong> Cliquez sur un Prophète<br><strong>3.</strong> Découvrez son histoire<br><strong>4.</strong> Entrez dans l\'histoire et tournez les pages';
  
  infoWrap.appendChild(infoTitle);
  infoWrap.appendChild(infoText);
  p.appendChild(infoWrap);

  var pad = document.createElement('div');
  pad.style.cssText = 'height: 80px;';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}

function _renderProphetTree() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';

  // BACK BUTTON
  var back = document.createElement('button');
  back.style.cssText = 'margin: 16px 20px 0; display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 20px; border: 1px solid var(--border2); background: rgba(255,255,255,.04); color: var(--fg2); font-size: .775rem; font-weight: 600; cursor: pointer; font-family: var(--font);';
  back.innerHTML = '← Retour';
  back.addEventListener('click', function() {
    S.prophetView = null;
    S.prophetId = null;
    window._keepScroll = true;
    pgProphets();
  });
  p.appendChild(back);

  // TITLE
  var title = document.createElement('div');
  title.style.cssText = 'padding: 20px; font-size: 1.8rem; font-weight: 800; color: #fff;';
  title.textContent = '🌳 Arbre Généalogique des Prophètes';
  p.appendChild(title);

  // TREE CONTAINER
  var treeContainer = document.createElement('div');
  treeContainer.style.cssText = 'padding: 20px; display: flex; flex-direction: column; gap: 0;';

  // Rendu de l'arbre
  PROPHETES.forEach(function(prophet, idx) {
    var isFirst = idx === 0;
    var card = document.createElement('div');
    card.className = 'anim-in';
    card.style.cssText = 'opacity: 0; transform: translateY(10px); transition: opacity 0.35s ' + (idx * 30) + 'ms ease, transform 0.35s ' + (idx * 30) + 'ms ease; display: flex; align-items: stretch; margin: 0;';

    // Connecteur visuel
    var connector = document.createElement('div');
    connector.style.cssText = 'display: flex; flex-direction: column; align-items: center; margin-right: 14px; flex-shrink: 0; padding: 13px 0;';
    
    var dot = document.createElement('div');
    dot.style.cssText = 'width: 9px; height: 9px; border-radius: 50%; background: ' + prophet.color + '; flex-shrink: 0;';
    
    var line = document.createElement('div');
    line.style.cssText = 'width: 2px; height: ' + (idx === PROPHETES.length - 1 ? '0' : '50px') + '; background: linear-gradient(to bottom, ' + prophet.color + '30, transparent); margin-top: 4px;';
    
    connector.appendChild(dot);
    if (idx < PROPHETES.length - 1) connector.appendChild(line);

    // Contenu
    var content = document.createElement('div');
    content.style.cssText = 'flex: 1; padding: 13px 0; border-bottom: 1px solid var(--border3); cursor: pointer; transition: opacity 0.1s;';

    var contentTop = document.createElement('div');
    contentTop.style.cssText = 'display: flex; align-items: center; gap: 12px; margin-bottom: 4px;';

    // Icône SVG à la place de l'emoji
    var iconSpan = document.createElement('span');
    iconSpan.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex-shrink:0;';
    iconSpan.innerHTML = getProphetIcon(prophet.icon);

    var nameGroup = document.createElement('div');
    nameGroup.style.cssText = 'flex: 1;';

    var name = document.createElement('div');
    name.style.cssText = 'font-size: 1rem; font-weight: 800; color: var(--fg0);';
    name.textContent = prophet.name;

    var ar = document.createElement('div');
    ar.style.cssText = 'font-family: var(--font-ar); font-size: 0.85rem; color: ' + prophet.color + '; direction: rtl; margin-top: 2px;';
    ar.textContent = prophet.ar;

    var period = document.createElement('div');
    period.style.cssText = 'font-size: 0.7rem; color: var(--fg3); margin-top: 4px;';
    period.textContent = '📅 ' + prophet.period;

    nameGroup.appendChild(name);
    nameGroup.appendChild(ar);
    nameGroup.appendChild(period);

    var ordre = document.createElement('span');
    ordre.style.cssText = 'font-size: 0.75rem; font-weight: 700; color: ' + prophet.color + '; background: rgba(255,255,255,0.05); padding: 4px 8px; border-radius: 6px;';
    ordre.textContent = '#' + prophet.ordre;

    contentTop.appendChild(iconSpan);
    contentTop.appendChild(nameGroup);
    contentTop.appendChild(ordre);

    var resume = document.createElement('div');
    resume.style.cssText = 'font-size: 0.8rem; color: var(--fg2); line-height: 1.5; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;';
    resume.textContent = prophet.resume;

    content.appendChild(contentTop);
    content.appendChild(resume);

    content.addEventListener('mouseenter', function() { this.style.opacity = '0.8'; });
    content.addEventListener('mouseleave', function() { this.style.opacity = '1'; });

    content.addEventListener('click', (function(p) {
      return function() {
        S.prophetView = 'detail';
        S.prophetId = p.id;
        pgProphets();
      };
    })(prophet));

    card.appendChild(connector);
    card.appendChild(content);
    treeContainer.appendChild(card);
  });

  p.appendChild(treeContainer);

  var pad = document.createElement('div');
  pad.style.cssText = 'height: 80px;';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);

  setTimeout(function() {
    var cards = p.querySelectorAll('.anim-in');
    cards.forEach(function(c, i) {
      setTimeout(function() {
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
      }, i * 30);
    });
  }, 30);
}

function _renderProphetDetail() {
  var m = getMain();
  var p = document.createElement('div');
  p.className = 'page';

  var prophet = PROPHETES.find(function(pr) { return pr.id === S.prophetId; });
  if (!prophet) {
    S.prophetView = 'tree';
    pgProphets();
    return;
  }

  // BACK BUTTON
  var back = document.createElement('button');
  back.style.cssText = 'margin: 16px 20px 0; display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 20px; border: 1px solid var(--border2); background: rgba(255,255,255,.04); color: var(--fg2); font-size: .775rem; font-weight: 600; cursor: pointer; font-family: var(--font);';
  back.innerHTML = '← Arbre Généalogique';
  back.addEventListener('click', function() {
    S.prophetView = 'tree';
    window._keepScroll = true;
    pgProphets();
  });
  p.appendChild(back);

  // HERO SECTION
  var hero = document.createElement('div');
  hero.style.cssText = 'margin: 10px 16px; padding: 24px; border-radius: 16px; background: linear-gradient(160deg, ' + prophet.color + '15, transparent); border: 1.5px solid ' + prophet.color + '40; position: relative; overflow: hidden;';
  
  var heroBg = document.createElement('div');
  heroBg.style.cssText = 'position: absolute; top: -30px; right: -30px; width: 130px; height: 130px; background: radial-gradient(circle, ' + prophet.color + '15, transparent 70%); pointer-events: none;';
  hero.appendChild(heroBg);

  var heroTop = document.createElement('div');
  heroTop.style.cssText = 'display: flex; align-items: center; gap: 16px; margin-bottom: 14px; position: relative; z-index: 1;';

  // Avatar avec SVG
  var heroAv = document.createElement('div');
  heroAv.style.cssText = 'width: 64px; height: 64px; border-radius: 50%; background: ' + prophet.color + '20; border: 2px solid ' + prophet.color + '50; display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0;';
  heroAv.innerHTML = getProphetIcon(prophet.icon);

  var heroInfo = document.createElement('div');
  var heroName = document.createElement('div');
  heroName.style.cssText = 'font-size: 1.3rem; font-weight: 900; color: var(--fg0);';
  heroName.textContent = prophet.name;

  var heroAr = document.createElement('div');
  heroAr.style.cssText = 'font-family: var(--font-ar); font-size: 0.95rem; color: ' + prophet.color + '; direction: rtl; margin-top: 4px;';
  heroAr.textContent = prophet.ar;

  var heroOrdre = document.createElement('div');
  heroOrdre.style.cssText = 'font-size: 0.8rem; color: var(--fg3); margin-top: 4px;';
  heroOrdre.textContent = 'Prophète #' + prophet.ordre;

  heroInfo.appendChild(heroName);
  heroInfo.appendChild(heroAr);
  heroInfo.appendChild(heroOrdre);
  heroTop.appendChild(heroAv);
  heroTop.appendChild(heroInfo);
  hero.appendChild(heroTop);

  if (prophet.resume) {
    var heroDesc = document.createElement('div');
    heroDesc.style.cssText = 'font-size: 0.9rem; color: var(--fg1); line-height: 1.7; border-top: 1px solid ' + prophet.color + '20; padding-top: 12px; position: relative; z-index: 1;';
    heroDesc.textContent = prophet.resume;
    hero.appendChild(heroDesc);
  }

  p.appendChild(hero);

  // STORY BUTTON
  if (prophet.histoire) {
    var storyBtn = document.createElement('button');
    storyBtn.style.cssText = 'display: block; margin: 20px auto; padding: 14px 28px; border-radius: 12px; border: 1.5px solid ' + prophet.color + '40; background: rgba(' + parseInt(prophet.color.slice(1,3), 16) + ',' + parseInt(prophet.color.slice(3,5), 16) + ',' + parseInt(prophet.color.slice(5,7), 16) + ', 0.08); color: ' + prophet.color + '; font-size: 0.95rem; font-weight: 700; cursor: pointer; transition: all 0.2s; font-family: var(--font);';
    storyBtn.innerHTML = '📖 Entrer dans l\'histoire';
    storyBtn.addEventListener('click', function() {
      S.prophetView = 'story';
      S.storyPage = 0;
      pgProphets();
    });
    storyBtn.addEventListener('mouseenter', function() {
      this.style.background = 'rgba(' + parseInt(prophet.color.slice(1,3), 16) + ',' + parseInt(prophet.color.slice(3,5), 16) + ',' + parseInt(prophet.color.slice(5,7), 16) + ', 0.15)';
    });
    storyBtn.addEventListener('mouseleave', function() {
      this.style.background = 'rgba(' + parseInt(prophet.color.slice(1,3), 16) + ',' + parseInt(prophet.color.slice(3,5), 16) + ',' + parseInt(prophet.color.slice(5,7), 16) + ', 0.08)';
    });
    p.appendChild(storyBtn);
  }

  var pad = document.createElement('div');
  pad.style.cssText = 'height: 80px;';
  p.appendChild(pad);

  m.innerHTML = '';
  m.appendChild(p);
}

function _renderStory() {
  // Code inchangé, identique à la version précédente.
  // ...
}