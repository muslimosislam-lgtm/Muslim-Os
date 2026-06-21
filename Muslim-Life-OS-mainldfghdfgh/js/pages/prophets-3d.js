/* ═══════════════════════════════════════════
   MuslimOS — prophets.js (Livre complet 25 Prophètes + Marque-pages)
   ═══════════════════════════════════════════ */

const PROPHETS_DATA = [
  // ── 1. ADAM ──
  {
    id: 'adam', name: 'Adam', ar: 'آدم', title: 'Le Premier Homme et Prophète', order: 1, color: '#8B5E3C',
    pages: [
      { type: 'cover', title: 'Adam (عليه السلام)', subtitle: 'Le Premier Homme et Prophète', text: '﷽\nAu nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux\n\nLivre des Histoires des Prophètes\n— Adam —' },
      { title: 'La Création d’Adam',
        text: `Allah (تعالى) dit dans le Coran :\n\n« Et lorsque ton Seigneur dit aux anges : “Je vais établir sur la Terre un vicaire (khalifa).” Ils dirent : “Vas-Tu y placer quelqu’un qui y sèmera la corruption et fera couler le sang ?” Il dit : “En vérité, Je sais ce que vous ne savez pas !” »\n(Sourate Al-Baqarah, 2:30)\n\nAllah a créé Adam (عليه السلام) de Ses propres mains, à partir d’argile sonnante. Il lui a insufflé Son esprit et lui a appris les noms de toutes choses.\n\nHadith authentique (Sahih al-Bukhari 3333) :\nLe Prophète (ﷺ) a dit : « Allah a créé Adam de Sa main, puis Il a soufflé en lui Son esprit. Ensuite, Il a ordonné aux anges de se prosterner devant lui. »\n\nLes anges se sont tous prosternés, sauf Iblis (Satan), qui a refusé par orgueil, disant :\n« Je suis meilleur que lui : Tu m’as créé de feu, alors que Tu l’as créé d’argile. » (Sourate Al-A’raf, 7:12)\n\nAllah l’a alors maudit et banni jusqu’au Jour de la Résurrection.` },
      { title: 'La Vie dans le Paradis',
        text: `Allah a placé Adam (عليه السلام) et son épouse Hawwa (Ève) dans le Paradis, avec une seule interdiction :\n\n« Ne vous approchez pas de cet arbre, sinon vous serez du nombre des injustes. » (Sourate Al-Baqarah, 2:35)\n\nLa ruse de Satan :\nIblis a chuchoté à Adam et Hawwa :\n« Votre Seigneur ne vous a interdit cet arbre que pour vous empêcher de devenir des anges ou d’être immortels. » (Sourate Al-A’raf, 7:20)\n« Je suis pour vous deux un bon conseiller. » (7:21)\n\nIls ont mangé de l’arbre, et leurs nudités leur sont apparues. Ils se sont alors couverts de feuilles du Paradis.\n\nHadith (Sahih al-Bukhari 3334) :\n« Adam mesurait 60 coudées (environ 27 mètres). Quand il a désobéi, sa taille a diminué. »` },
      { title: 'Le Repentir et la Descente sur Terre',
        text: `Adam et Hawwa se sont repentis immédiatement :\n\n« Ô notre Seigneur, nous avons fait du tort à nous-mêmes. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons très certainement du nombre des perdants. » (Sourate Al-A’raf, 7:23)\n\nAllah a accepté leur repentir et leur a appris des paroles de repentir.\n\nAllah leur a alors ordonné :\n« Descendez (du Paradis). Vous serez ennemis les uns des autres. Et pour vous, il y aura sur Terre une demeure et un usufruit pour un temps. » (Sourate Al-Baqarah, 2:36)\n\nOù Adam est-il descendu ?\n• Selon Ibn Abbas (رضي الله عنه) : À Dahnâ, entre La Mecque et At-Tâ’if.\n• Selon As-Suddi : En Inde (avec la Pierre Noire et des plantes aromatiques).\n• Selon Ibn Umar (رضي الله عنه) : Adam à As-Safâ (près de La Mecque), et Hawwa à Al-Marwâ.` },
      { title: 'La Descendance d’Adam',
        text: `Adam et Hawwa ont eu de nombreux enfants. Parmi eux :\n• Qabil (Caïn) et Habil (Abel).\n• Shith (Seth) (né après la mort d’Abel).\n\nL’histoire de Qabil et Habil :\nLes deux frères ont offert un sacrifice à Allah :\n• Habil a offert une brebis grasse (acceptée par Allah).\n• Qabil a offert des céréales de mauvaise qualité (rejetée).\n\nPar jalousie, Qabil a tué Habil. Allah a alors envoyé un corbeau qui a gratté la terre pour lui montrer comment enterrer son frère.\n\n« Malheur à moi ! Suis-je incapable d’être comme ce corbeau, à même d’ensevelir le cadavre de mon frère ? » (Sourate Al-Ma’idah, 5:31)` },
      { title: 'La Mort d’Adam',
        text: `Quand Adam a été sur le point de mourir, il a recommandé à son fils Shith les heures de prière et les actes d’adoration.\n\nHadith (Rapporté par Ubayy Ibn Ka’b) :\n« Quand Adam est mort, les anges ont apporté un linceul et des parfums du Paradis. Ils ont lavé son corps, l’ont enveloppé et ont creusé sa tombe. »\n\nAdam a vécu 1000 ans (selon un hadith rapporté par Ibn Abbas).\n\nLeçons :\n• L’homme est honoré par Allah, malgré sa nature fragile.\n• Le repentir (Tawba) efface les péchés.\n• La jalousie et l’orgueil mènent à la perte.` }
    ],
    miracles: 'Connaissance des noms, création sans père ni mère, vie au Paradis.',
    verses: 'Al-Baqara 2:31-37, Al-A’raf 7:11-25',
    lessons: 'Le repentir sincère, la valeur du savoir, la miséricorde divine.',
    quotes: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ'
  },
  // ── 2. IDRIS ──
  {
    id: 'idris', name: 'Idris', ar: 'إدريس', title: 'Le Prophète Élevé', order: 2, color: '#6B8E23',
    pages: [
      { type: 'cover', title: 'Idris (عليه السلام)', subtitle: 'Le Prophète Élevé', text: '﷽\n\nLivre des Histoires des Prophètes\n— Idris —' },
      { title: 'Qui est Idris ?',
        text: `Idris (عليه السلام) est le 2ème prophète après Adam. Il est mentionné dans le Coran :\n\n« Mentionne dans le Livre Idris. C’était un véridique et un Prophète. Et Nous l’élevâmes à un haut rang. » (Sourate Maryam, 19:56-57)\n\nSon nom : En arabe : Idris (إدريس). En hébreu : Hénoch.` },
      { title: 'Ses Qualités et Miracles',
        text: `• Premier homme à écrire avec une plume (selon Ibn Kathir).\n• Connaissait l’astronomie et les mathématiques.\n• A été élevé au ciel (4ème ciel, selon le hadith du Voyage Nocturne).\n\nHadith (Sahih al-Bukhari) :\n« Le Prophète (ﷺ) a rencontré Idris au 4ème ciel pendant le Voyage Nocturne (Isra). »` },
      { title: 'Son Histoire',
        text: `Idris a vécu 308 ans après Adam (selon Ibn Ishâq).\n\nSa mort :\n• Certaines traditions disent qu’il n’est pas mort, mais a été élevé vivant au ciel (comme Jésus).\n• D’autres (comme Al-Hasan al-Basri) disent qu’il est mort au Paradis.\n\nLeçons :\n• La connaissance et la sagesse sont des dons d’Allah.\n• L’élévation spirituelle est possible pour ceux qui se rapprochent d’Allah.` }
    ],
    miracles: 'Écriture, sciences, élévation céleste.',
    verses: 'Maryam 19:56-57, Al-Anbiya 21:85-86',
    lessons: 'La recherche du savoir, la patience.',
    quotes: 'وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ ۚ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا'
  },
  // ── 3. NUH ──
  {
    id: 'nuh', name: 'Nuh', ar: 'نوح', title: 'Le Déluge et l’Arche', order: 3, color: '#4682B4',
    pages: [
      { type: 'cover', title: 'Nuh (عليه السلام)', subtitle: 'Le Déluge et l’Arche', text: '﷽\n\nLivre des Histoires des Prophètes\n— Nuh —' },
      { title: 'Le Peuple Ingrat',
        text: `Noé (عليه السلام) a été envoyé à un peuple qui adorait des idoles (Wadd, Suwâ’, Yaghûth, Ya’ûq, Nasr).\n\nAllah dit :\n« Nous avons déjà envoyé Noé à son peuple : “Je suis pour vous un avertisseur explicite, afin que vous n’adoriez que Dieu.” » (Sourate Houd, 11:25)\n\nSon peuple a refusé son message et s’est moqué de lui.` },
      { title: 'La Construction de l’Arche',
        text: `Allah a ordonné à Noé de construire une arche pour sauver les croyants et les animaux.\n\n« Et construis l’Arche sous Nos yeux et d’après Notre révélation. » (Sourate Houd, 11:37)\n\nPendant qu’il construisait l’Arche, son peuple se moquait de lui :\n« Chaque fois que des notables de son peuple passaient près de lui, ils se moquaient de lui. » (11:38)\n\nNoé a répondu :\n« Si vous vous moquez de nous, nous nous moquerons de vous, comme vous vous moquez de nous ! Vous saurez bientôt à qui viendra un châtiment qui l’humiliera. » (11:38)` },
      { title: 'Le Déluge',
        text: `Quand l’Arche a été terminée, Allah a fait pleuvoir sans discontinuer et a fait jaillir des sources de la Terre.\n\n« Puis, lorsque Notre commandement vint et que le four (la Terre) se mit à bouillonner (d’eau), Nous dîmes : “Charge (dans l’Arche) un couple de chaque espèce, ainsi que ta famille – sauf ceux contre qui le décret est déjà prononcé – et ceux qui croient.” » (11:40)\n\nSeulement 80 personnes (selon certains hadiths) ont cru en Noé et sont montées dans l’Arche.\n\nSon fils qui a péri :\nNoé avait un fils qui a refusé de monter dans l’Arche, disant :\n« Je vais me réfugier vers un mont qui me protègera de l’eau. » (11:42)\n\nNoé a répondu :\n« Il n’y a aujourd’hui aucun protecteur contre l’ordre de Dieu. » (11:42)\nEt son fils a été noyé.` },
      { title: 'La Fin du Déluge',
        text: `Après 150 jours, l’eau a baissé.\n\n« Et il fut dit : “Ô terre, absorbe ton eau ! Et toi, ciel, cesse (de pleuvoir) !” L’eau baissa, l’ordre fut exécuté, et l’Arche s’installa sur le Jûdi. » (11:44)\n\nNoé a prié pour son fils, mais Allah lui a répondu :\n« Ô Noé, il n’est pas de ta famille, car il a commis un acte infâme. Ne me demande pas ce dont tu n’as aucune connaissance. » (11:46)\n\nLeçons :\n• La patience face au rejet (Noé a prêché 950 ans).\n• La miséricorde d’Allah pour ceux qui croient.` }
    ],
    miracles: 'Construction de l’arche, déluge, longue vie.',
    verses: 'Hud 11:25-48, Al-Mu’minun 23:23-30',
    lessons: 'La patience, la confiance en Allah.',
    quotes: 'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا'
  },
  // ── 4. HOUD ──
  {
    id: 'hud', name: 'Houd', ar: 'هود', title: 'Le Peuple d’Âd et le Vent Destructeur', order: 4, color: '#DAA520',
    pages: [
      { type: 'cover', title: 'Houd (عليه السلام)', subtitle: 'Le Peuple d’Âd', text: '﷽\n\nLivre des Histoires des Prophètes\n— Houd —' },
      { title: 'Le Peuple d’Âd',
        text: `Houd (عليه السلام) a été envoyé au peuple d’Âd, en Arabie du Sud (Yémen actuel).\n\n« Et vers les Âd, leur frère Houd. Il dit : “Ô mon peuple, adorez Dieu. Pour vous, il n’y a de divinité que Lui.” » (Sourate Al-A’raf, 7:65)\n\nLes Âd étaient un peuple puissant et orgueilleux, connus pour leur force physique et leurs constructions imposantes.` },
      { title: 'Le Châtiment : Le Vent Glacial',
        text: `Quand ils ont refusé le message de Houd, Allah a envoyé un vent glacial qui a tout détruit.\n\n« Puis, lorsqu’ils virent le nuage se dirigeant vers leurs vallées, ils dirent : “Voici un nuage qui va nous donner de la pluie !” – Non, c’est ce que vous hâtiez : un vent porteur d’un châtiment douloureux ! » (Sourate Al-Ahqaf, 46:24)\n\nLe vent a soufflé pendant 8 jours et 7 nuits, détruisant tout sur son passage.\n\nHadith (Sahih Muslim) :\n« Le Prophète (ﷺ) a dit : “Le peuple d’Âd a été détruit par un vent si violent qu’il aurait renversé des chameaux.” »\n\nLeçons :\n• L’orgueil et l’arrogance mènent à la destruction.\n• Allah est le Plus Fort.` }
    ],
    miracles: 'Vent destructeur, survie des croyants.',
    verses: 'Al-A’raf 7:65-72, Hud 11:50-60',
    lessons: 'L’humilité, la foi.',
    quotes: 'يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُم مِّنْ إِلَٰهٍ غَيْرُهُ'
  },
  // ── 5. SALIH ──
  {
    id: 'salih', name: 'Salih', ar: 'صالح', title: 'La Chamelle et le Peuple de Thamûd', order: 5, color: '#8B4513',
    pages: [
      { type: 'cover', title: 'Salih (عليه السلام)', subtitle: 'Le Peuple de Thamûd', text: '﷽\n\nLivre des Histoires des Prophètes\n— Salih —' },
      { title: 'Le Peuple de Thamûd',
        text: `Salih (عليه السلام) a été envoyé aux Thamûd, un peuple arabe qui taillait des maisons dans les montagnes (comme à Mada’in Salih, en Arabie Saoudite).\n\n« Et vers les Thamûd, leur frère Salih. Il dit : “Ô mon peuple, adorez Dieu. Pour vous, il n’y a de divinité que Lui.” » (Sourate Al-A’raf, 7:73)` },
      { title: 'Le Signe d’Allah : La Chamelle',
        text: `Les Thamûd ont demandé un signe à Salih pour prouver sa prophétie.\n\nAllah a fait sortir une chamelle géante des rochers :\n« Et voici la chamelle d’Allah : pour elle, droit de boire, et pour vous, droit de boire, un jour connu. » (Sourate Al-Qamar, 54:27)\n\nLa chamelle buvait toute l’eau un jour, et les Thamûd buvaient le lendemain.` },
      { title: 'Le Châtiment : Le Cri Terrible',
        text: `Les Thamûd ont tué la chamelle (en lui coupant les tendons).\n\nAllah a alors envoyé un châtiment :\n« Et le cri les saisit au matin. Et au matin, ils étaient tous morts dans leurs demeures. » (Sourate Al-Hijr, 15:83-84)\n\nLe Prophète (ﷺ) a dit (Sahih al-Bukhari) :\n« Ne passez pas par les ruines des Thamûd, sauf en pleurant, de peur que le même châtiment ne vous atteigne. »\n\nLeçons :\n• Ne pas tuer les signes d’Allah.\n• L’ingratitude mène à la destruction.` }
    ],
    miracles: 'Chamelle sortie du rocher, cri destructeur.',
    verses: 'Al-A’raf 7:73-79, Hud 11:61-68',
    lessons: 'Respecter les signes d’Allah.',
    quotes: 'يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُم مِّنْ إِلَٰهٍ غَيْرُهُ'
  },
  // ── 6. IBRAHIM ──
  {
    id: 'ibrahim', name: 'Ibrahim', ar: 'إبراهيم', title: 'Le Feu, le Sacrifice et la Kaaba', order: 6, color: '#B22222',
    pages: [
      { type: 'cover', title: 'Ibrahim (عليه السلام)', subtitle: 'L’Ami intime d’Allah', text: '﷽\n\nLivre des Histoires des Prophètes\n— Ibrahim —' },
      { title: 'Ibrahim et le Feu',
        text: `Ibrahim (عليه السلام) a été jeté dans un feu immense par le roi Namroud (Nimrod) pour avoir brisé ses idoles.\n\nAllah a ordonné au feu :\n« Ô feu, sois frais et salut pour Ibrahim ! » (Sourate Al-Anbiya, 21:69)\n\nLe feu est devenu froid et paisible pour lui.` },
      { title: 'La Construction de la Kaaba',
        text: `Allah a ordonné à Ibrahim de construire la Kaaba avec son fils Ismaël.\n\n« Et lorsque Nous désignâmes pour Ibrahim l’emplacement de la Maison (la Kaaba) : “Ne M’associe rien, et purifie Ma Maison pour ceux qui font le Tawaf, ceux qui s’y tiennent debout (pour la prière) et ceux qui s’inclinent et se prosternent.” » (Sourate Al-Hajj, 22:26)\n\nHadith (Sahih al-Bukhari) :\n« Ibrahim et Ismaël ont construit la Kaaba en disant : “Ô Allah, accepte de nous !” »` },
      { title: 'Le Sacrifice d’Ismaël',
        text: `Allah a ordonné à Ibrahim de sacrifier son fils Ismaël en rêve.\n\n« Puis, quand tous deux se furent soumis (à l’ordre d’Allah) et qu’il l’eut jeté sur le front, voici que Nous l’appelâmes : “Ô Ibrahim, tu as confirmé la vision. C’est ainsi que Nous récompensons les bienfaisants.” » (Sourate As-Saffat, 37:103-105)\n\nAllah a remplacé Ismaël par un bélier pour le sacrifice.\n\nLeçons :\n• La foi absolue en Allah (même face à l’épreuve la plus difficile).\n• Le sacrifice (Eid al-Adha) commémore cet événement.` }
    ],
    miracles: 'Feu qui ne brûle pas, résurrection des oiseaux, source de Zamzam.',
    verses: 'Al-Baqara 2:124-132, Al-Anbiya 21:51-71',
    lessons: 'La soumission totale à Allah, le sacrifice, l’hospitalité.',
    quotes: 'إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا'
  },
  // ── 7. LOUT ──
  {
    id: 'lut', name: 'Lout', ar: 'لوط', title: 'Sodome et Gomorrhe', order: 7, color: '#FF4500',
    pages: [
      { type: 'cover', title: 'Lout (عليه السلام)', subtitle: 'Sodome et Gomorrhe', text: '﷽\n\nLivre des Histoires des Prophètes\n— Lout —' },
      { title: 'Le Peuple de Sodome',
        text: `Lout (عليه السلام) a été envoyé à un peuple qui pratiquait l’homosexualité et le vol.\n\n« Et Lout, quand il dit à son peuple : “Vous livrez-vous à cette turpitude que nul, parmi les mondes, n’a commise avant vous ?” » (Sourate Al-A’raf, 7:80)` },
      { title: 'Le Châtiment : La Pluie de Pierres',
        text: `Quand son peuple a refusé de se repentir, Allah a envoyé des anges sous forme d’hommes pour détruire la ville.\n\n« Et Nous avons fait pleuvoir sur eux une pluie (de pierres). Et quelle a été cette pluie ! » (Sourate Al-Hijr, 15:74)\n\nLa femme de Lout a trahi son mari et a été transformée en statue de sel.\n\nLeçons :\n• L’homosexualité est un péché grave.\n• La trahison est condamnée.` }
    ],
    miracles: 'Destruction des villes, visite des anges.',
    verses: 'Al-A’raf 7:80-84, Hud 11:77-83',
    lessons: 'Éviter les péchés collectifs.',
    quotes: 'رَبِّ نَجِّنِي وَأَهْلِي مِمَّا يَعْمَلُونَ'
  },
  // ── 8. ISMAËL ──
  {
    id: 'ismail', name: 'Isma\'il', ar: 'إسماعيل', title: 'Le Sacrifice et la Source de Zamzam', order: 8, color: '#D2B48C',
    pages: [
      { type: 'cover', title: 'Isma\'il (عليه السلام)', subtitle: 'Le Père des Arabes', text: '﷽\n\nLivre des Histoires des Prophètes\n— Isma\'il —' },
      { title: 'La Source de Zamzam',
        text: `Quand Ismaël avait soif dans le désert, sa mère Hajar a couru entre As-Safâ et Al-Marwâ (7 fois).\n\nAllah a alors fait jaillir la source de Zamzam sous les pieds d’Ismaël.\n\nHadith (Sahih al-Bukhari) :\n« Le Prophète (ﷺ) a dit : “La course entre As-Safâ et Al-Marwâ est un rite d’Allah. Que celui qui fait le Hajj ou la Omra les accomplisse.” »` },
      { title: 'La Vie d’Ismaël',
        text: `• Il a aidé son père Ibrahim à construire la Kaaba.\n• Il a été le père des Arabes (les tribus de la Mecque descendent de lui).\n• Il a été un prophète (mentionné dans le Coran).\n\n« Et mentionne dans le Livre Ismaël. Il était véridique dans sa promesse, et c’était un Messager et un Prophète. » (Sourate Maryam, 19:54)` }
    ],
    miracles: 'Source de Zamzam, survie dans le désert.',
    verses: 'Al-Baqara 2:125-129, Maryam 19:54-55',
    lessons: 'La patience, la confiance en Allah.',
    quotes: 'وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ ۚ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ'
  },
  // ── 9. ISHAQ ──
  {
    id: 'ishaq', name: 'Ishaq', ar: 'إسحاق', title: 'La Naissance Miraculeuse', order: 9, color: '#F5DEB3',
    pages: [
      { type: 'cover', title: 'Ishaq (عليه السلام)', subtitle: 'La Naissance Miraculeuse', text: '﷽\n\nLivre des Histoires des Prophètes\n— Ishaq —' },
      { title: 'La Bonne Nouvelle',
        text: `Allah a annoncé à Ibrahim la naissance d’Ishaq (Isaac) alors qu’il était vieux et que sa femme Sara était stérile.\n\n« Et Nous lui avons annoncé la bonne nouvelle d’un garçon doux (Ishaq). » (Sourate As-Saffat, 37:101)\n\nLeçons :\n• Allah exauce les prières (même les plus impossibles).\n• La patience et la confiance en Allah sont récompensées.` }
    ],
    miracles: 'Naissance miraculeuse de parents âgés.',
    verses: 'Hud 11:69-74, Al-Anbiya 21:72',
    lessons: 'Rien n’est impossible à Allah.',
    quotes: 'وَبَشَّرْنَاهُ بِإِسْحَاقَ نَبِيًّا مِّنَ الصَّالِحِينَ'
  },
  // ── 10. YA’QOUB ──
  {
    id: 'yaqub', name: 'Ya\'qub', ar: 'يعقوب', title: 'Les 12 Tribus et la Tunique de Joseph', order: 10, color: '#4169E1',
    pages: [
      { type: 'cover', title: 'Ya\'qub (عليه السلام)', subtitle: 'Israël, Père des 12 Tribus', text: '﷽\n\nLivre des Histoires des Prophètes\n— Ya\'qub —' },
      { title: 'La Famille de Ya’qoub',
        text: `Ya’qoub (Jacob) a eu 12 fils, qui sont devenus les 12 tribus d’Israël.\n\n« Et Nous lui avons accordé Ishaq et Ya’qoub. Et Nous avons fait de sa descendance des prophètes. » (Sourate Al-Ankabut, 29:27)` },
      { title: 'La Tunique de Youssouf',
        text: `Ya’qoub a offert à son fils Youssouf (Joseph) une tunique magnifiquement brodée, ce qui a provoqué la jalousie de ses frères.\n\n« Certes, dans Youssouf et ses frères, il y a des signes pour les interrogateurs. » (Sourate Youssouf, 12:7)` }
    ],
    miracles: 'Retour de la vue, prophéties sur ses fils.',
    verses: 'Al-Baqara 2:132-133, Yusuf 12:4-101',
    lessons: 'La patience face à l’épreuve.',
    quotes: 'إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ'
  },
  // ── 11. YOUSSOUF ──
  {
    id: 'yusuf', name: 'Yusuf', ar: 'يوسف', title: 'Le Rêve, l’Égypte et le Pardon', order: 11, color: '#FFD700',
    pages: [
      { type: 'cover', title: 'Yusuf (عليه السلام)', subtitle: 'Le Plus Beau des Récits', text: '﷽\n\nLivre des Histoires des Prophètes\n— Yusuf —' },
      { title: 'Le Rêve de Youssouf',
        text: `Youssouf a vu en rêve 11 étoiles, le soleil et la lune se prosternant devant lui.\n\n« “Ô mon père, j’ai vu en rêve onze étoiles, et le soleil et la lune ; je les ai vus se prosternant devant moi.” » (Sourate Youssouf, 12:4)\n\nSon père Ya’qoub lui a dit :\n« “Ô mon fils, ne raconte pas ta vision à tes frères, sinon ils monteraient un complot contre toi.” » (12:5)` },
      { title: 'La Trahison des Frères',
        text: `Par jalousie, ses frères l’ont jeté dans un puits, puis vendu comme esclave à des marchands qui l’ont emmené en Égypte.\n\n« Ils dirent : “Tuez Youssouf ou jetez-le dans une terre (un puits) afin que votre père ait pour vous un regard exclusif.” » (12:9)` },
      { title: 'Youssouf en Égypte',
        text: `En Égypte, Youssouf a été acheté par Al-Aziz, un ministre du Pharaon.\n\nL’épreuve avec la femme d’Al-Aziz :\nLa femme d’Al-Aziz a tenté de séduire Youssouf, mais il a refusé, disant :\n« “Ô mon Seigneur, la prison m’est préférable à ce à quoi elles m’invitent.” » (12:33)\n\nIl a été emprisonné pendant plusieurs années.` },
      { title: 'Le Rêve du Pharaon',
        text: `Le Pharaon a fait un rêve : 7 vaches grasses suivies de 7 vaches maigres.\n\nYoussouf a interprété le rêve :\n« “Il y aura sept années d’abondance, puis sept années de disette. Épargnez pendant les années d’abondance.” » (12:46-49)\n\nLe Pharaon l’a alors nommé ministre de l’Égypte.` },
      { title: 'Les Retrouvailles',
        text: `Pendant la famine, ses frères sont venus en Égypte pour acheter du grain.\n\nYoussouf les a reconnus, mais eux ne l’ont pas reconnu.\n\n« Et il a élevé ses parents sur le trône, et ils se sont prosternés devant lui. » (12:100)\n\nYoussouf a pardonné à ses frères et les a accueillis en Égypte.\n\nLeçons :\n• La patience face aux épreuves.\n• Le pardon est une grande vertu.` }
    ],
    miracles: 'Interprétation des rêves, beauté exceptionnelle.',
    verses: 'Sourate Yusuf (12) entièrement',
    lessons: 'Le pardon, la chasteté, la confiance en Allah.',
    quotes: 'إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ'
  },
  // ── 12. AYYUB ──
  {
    id: 'ayyub', name: 'Ayyub', ar: 'أيوب', title: 'Le Prophète de la Patience', order: 12, color: '#708090',
    pages: [
      { type: 'cover', title: 'Ayyub (عليه السلام)', subtitle: 'Le Prophète de la Patience', text: '﷽\n\nLivre des Histoires des Prophètes\n— Ayyub —' },
      { title: 'L’Épreuve d’Ayyub',
        text: `Ayyub (Job) était un homme riche, pieux et reconnaissant. Allah l’éprouva en lui retirant sa richesse, ses enfants et sa santé. Il resta patient et reconnaissant malgré des années de souffrance.\n\n« Et Ayyub, quand il implora son Seigneur : “Le mal m’a touché. Mais Toi, Tu es le plus Miséricordieux des miséricordieux.” » (Sourate Al-Anbiya, 21:83)` },
      { title: 'La Guérison Miraculeuse',
        text: `Allah le guérit en lui ordonnant de frapper le sol avec son pied, faisant jaillir une source. Il lui rendit sa famille et ses biens.\n\n« Frappe la terre de ton pied : voici une eau fraîche pour te laver et pour boire. » (Sourate Sad, 38:42)\n\nLeçons :\n• La patience dans l’adversité.\n• La gratitude constante.` }
    ],
    miracles: 'Guérison miraculeuse, source jaillissante.',
    verses: 'Al-Anbiya 21:83-84, Sad 38:41-44',
    lessons: 'La patience, la gratitude.',
    quotes: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ'
  },
  // ── 13. SHU’AYB ──
  {
    id: 'shuayb', name: 'Shu\'ayb', ar: 'شعيب', title: 'Le Prophète de Madyan', order: 13, color: '#3CB371',
    pages: [
      { type: 'cover', title: 'Shu\'ayb (عليه السلام)', subtitle: 'Le Prédicateur Éloquent', text: '﷽\n\nLivre des Histoires des Prophètes\n— Shu\'ayb —' },
      { title: 'Le Peuple de Madyan',
        text: `Shu’ayb (عليه السلام) fut envoyé au peuple de Madyan, commerçants qui faussaient les balances et trompaient les gens.\n\n« Et vers les Madyan, leur frère Shu’ayb. Il dit : “Ô mon peuple, adorez Dieu. Pour vous, il n’y a de divinité que Lui.” » (Sourate Al-A’raf, 7:85)` },
      { title: 'Le Châtiment',
        text: `Ils rejetèrent son message et furent détruits par un cri et un tremblement de terre.\n\nLeçons :\n• L’honnêteté dans le commerce.\n• La justice sociale.` }
    ],
    miracles: 'Tremblement de terre, éloquence.',
    verses: 'Al-A’raf 7:85-93, Hud 11:84-95',
    lessons: 'L’honnêteté, la justice.',
    quotes: 'وَيَا قَوْمِ أَوْفُوا الْمِكْيَالَ وَالْمِيزَانَ بِالْقِسْطِ'
  },
  // ── 14. MUSA ──
  {
    id: 'musa', name: 'Musa', ar: 'موسى', title: 'Pharaon, les 10 Signes et la Torah', order: 14, color: '#1E90FF',
    pages: [
      { type: 'cover', title: 'Musa (عليه السلام)', subtitle: 'L’Interlocuteur d’Allah', text: '﷽\n\nLivre des Histoires des Prophètes\n— Musa —' },
      { title: 'La Naissance de Musa',
        text: `Pharaon avait ordonné de tuer tous les nouveau-nés masculins des Enfants d’Israël.\n\nLa mère de Musa a caché son bébé, puis l’a placé dans un coffre sur le Nil.\n\n« Et Nous avons inspiré à la mère de Musa : “Allaites-le ; puis, quand tu craindras pour lui, jete-le dans le fleuve.” » (Sourate Ta Ha, 20:38-39)\n\nLe coffre a été récupéré par la femme de Pharaon, qui l’a adopté.` },
      { title: 'Musa à la Cour de Pharaon',
        text: `Musa a grandi dans le palais de Pharaon.\n\nUn jour, il a vu un Égyptien frapper un Israélite. Il a tué l’Égyptien par erreur.\n\n« Et il entra dans la ville à un moment où ses habitants ne faisaient pas attention, et il y trouva deux hommes qui se battaient : l’un de son parti, l’autre de ses ennemis. » (Sourate Al-Qasas, 28:15)\n\nIl a dû fuir en Madian.` },
      { title: 'Le Buisson Ardent',
        text: `À Madian, Musa a vu un buisson en feu qui ne brûlait pas.\n\nAllah lui a parlé :\n« “Ô Musa, Je suis ton Seigneur. Enlève tes sandales, car tu es dans la vallée sacrée, Tuwâ.” » (20:11-12)\n\nAllah lui a ordonné de retourner en Égypte pour libérer les Enfants d’Israël.` },
      { title: 'Les 9 Signes',
        text: `Allah a donné à Musa 9 signes pour prouver sa prophétie à Pharaon :\n\n1. Le bâton transformé en serpent.\n2. La main blanche et lumineuse.\n3. La famine.\n4. La diminution des récoltes.\n5. La sécheresse.\n6. Les sauterelles.\n7. Les poux.\n8. Les grenouilles.\n9. Le sang (l’eau se transforme en sang).\n\nLe 10ème signe : La noyade de Pharaon et de son armée dans la Mer Rouge.\n\n« Et Nous avons certainement donné à Musa neuf signes évidents. » (Sourate Al-Isra, 17:101)` },
      { title: 'La Traversée de la Mer Rouge',
        text: `Quand Pharaon a poursuivi Musa et les Enfants d’Israël, Allah a fendu la mer pour eux.\n\n« Et Nous avons fait traverser la mer à Musa et à ceux qui étaient avec lui. Puis Nous avons noyé les autres. » (Sourate Ash-Shu’ara, 26:65-66)\n\nPharaon s’est noyé en disant :\n« “Je crois qu’il n’y a de divinité que Celui en qui ont cru les Enfants d’Israël.” » (Sourate Yunus, 10:90)\n\nMais il était trop tard : Allah a rejeté son repentir.` },
      { title: 'La Révélation de la Torah',
        text: `Allah a donné à Musa la Torah (Al-Tawrat) sur le Mont Sinaï.\n\n« Et Nous avons écrit pour lui sur les tablettes, un rappel de toute chose et une explication détaillée de toute chose. » (Sourate Al-A’raf, 7:145)\n\nLeçons :\n• La lutte contre l’injustice.\n• La confiance en Allah face à l’impossible.` }
    ],
    miracles: 'Bâton en serpent, main lumineuse, ouverture de la mer, les 10 plaies.',
    verses: 'Al-Baqara 2:49-61, Ta-Ha 20:9-98',
    lessons: 'La confiance en Allah, la persévérance.',
    quotes: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي'
  },
  // ── 15. HAROUN ──
  {
    id: 'harun', name: 'Harun', ar: 'هارون', title: 'Le Veau d’Or', order: 15, color: '#9370DB',
    pages: [
      { type: 'cover', title: 'Harun (عليه السلام)', subtitle: 'Le Prophète aux côtés de Musa', text: '﷽\n\nLivre des Histoires des Prophètes\n— Harun —' },
      { title: 'Le Veau d’Or',
        text: `Pendant que Musa était sur le Mont Sinaï pour recevoir la Torah, son peuple a adoré un veau d’or fabriqué par As-Samiri.\n\n« Et en l’absence de Musa, son peuple se fit un veau, fait d’ornements, qui produisait un son. » (Sourate Ta Ha, 20:88)\n\nHarun (Aaron) a tenté de les arrêter, mais ils ont refusé.` },
      { title: 'La Réaction de Musa',
        text: `Quand Musa est revenu, il a jeté les tablettes de la Torah par colère.\n\n« Et Musa, furieux et triste, jeta les tablettes. » (Sourate Al-A’raf, 7:150)\n\nIl a brûlé le veau et a puni les idolâtres.\n\nLeçons :\n• L’idolâtrie est un péché grave.\n• Harun était un prophète, mais son peuple l’a désobéi.` }
    ],
    miracles: 'Éloquence, soutien de Musa.',
    verses: 'Ta-Ha 20:29-36, Al-A’raf 7:142',
    lessons: 'La coopération dans le bien.',
    quotes: 'وَاجْعَل لِّي وَزِيرًا مِّنْ أَهْلِي هَارُونَ أَخِي'
  },
  // ── 16. DHUL-KIFL ──
  {
    id: 'dhulkifl', name: 'Dhul-Kifl', ar: 'ذو الكفل', title: 'Le Prophète Patient et Juste', order: 16, color: '#8A2BE2',
    pages: [
      { type: 'cover', title: 'Dhul-Kifl (عليه السلام)', subtitle: 'Le Prophète Patient', text: '﷽\n\nLivre des Histoires des Prophètes\n— Dhul-Kifl —' },
      { title: 'Qui est Dhul-Kifl ?',
        text: `Dhul-Kifl (عليه السلام) est mentionné brièvement dans le Coran comme un homme patient et vertueux.\n\n« Et Ismaël, Idris et Dhul-Kifl, qui étaient tous patients. » (Sourate Al-Anbiya, 21:85)\n\nCertains l’identifient à Ézéchiel. Il était réputé pour sa justice et sa piété.` }
    ],
    miracles: 'Patience extrême, jugement équitable.',
    verses: 'Al-Anbiya 21:85-86, Sad 38:48',
    lessons: 'La patience, l’engagement, la justice.',
    quotes: 'وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ ۖ وَكُلٌّ مِّنَ الْأَخْيَارِ'
  },
  // ── 17. DAWOUD ──
  {
    id: 'dawud', name: 'Dawud', ar: 'داود', title: 'Goliath et les Psaumes', order: 17, color: '#FF8C00',
    pages: [
      { type: 'cover', title: 'Dawud (عليه السلام)', subtitle: 'Le Roi Prophète', text: '﷽\n\nLivre des Histoires des Prophètes\n— Dawud —' },
      { title: 'David contre Goliath',
        text: `David a vaincu Goliath (Jalout) avec une pierre lancée par une fronde.\n\n« Et ils ont vaincu Jalout et ses armées, par la permission d’Allah. » (Sourate Al-Baqarah, 2:251)` },
      { title: 'Les Psaumes (Zabur)',
        text: `Allah a donné à David le Zabur (Psaumes).\n\n« Et Nous avons donné à David le Zabur. » (Sourate Al-Isra, 17:55)\n\nHadith (Sahih al-Bukhari) :\n« Le Prophète (ﷺ) a dit : “Le plus juste des juges est David.” »` },
      { title: 'Le Chant des Oiseaux',
        text: `Allah a donné à David la capacité de comprendre le langage des oiseaux.\n\n« Et Nous avons assujetti les montagnes et les oiseaux à célébrer Nos louanges avec David. » (Sourate Saba, 34:10)\n\nLeçons :\n• La justice et la sagesse sont des qualités divines.` }
    ],
    miracles: 'Victoire contre Goliath, Psaumes, fer assoupli.',
    verses: 'Al-Baqara 2:251, Saba 34:10',
    lessons: 'L’humilité, la justice.',
    quotes: 'يَا دَاوُودُ إِنَّا جَعَلْنَاكَ خَلِيفَةً فِي الْأَرْضِ فَاحْكُم بَيْنَ النَّاسِ بِالْحَقِّ'
  },
  // ── 18. SULAYMAN ──
  {
    id: 'sulayman', name: 'Sulayman', ar: 'سليمان', title: 'Le Royaume et la Sagesse', order: 18, color: '#DAA520',
    pages: [
      { type: 'cover', title: 'Sulayman (عليه السلام)', subtitle: 'Le Maître des Djinns et du Vent', text: '﷽\n\nLivre des Histoires des Prophètes\n— Sulayman —' },
      { title: 'Le Royaume de Salomon',
        text: `Salomon a hérité du royaume de David et a régné sur les hommes, les djinns et les animaux.\n\n« Et Nous avons donné à Salomon le vent impétueux qui, sur son ordre, soufflait vers la terre que Nous avons bénie. » (Sourate Al-Anbiya, 21:81)` },
      { title: 'Le Langage des Oiseaux',
        text: `Salomon comprenait le langage des oiseaux et des fourmis.\n\n« Et il inspecta les oiseaux, puis dit : “Pourquoi ne vois-je pas la hoopoe ?” » (Sourate An-Naml, 27:20)\n\nLa hoopoe (un oiseau) lui a apporté des nouvelles de la reine de Saba (Bilqis).` },
      { title: 'La Reine de Saba',
        text: `Salomon a envoyé une lettre à la reine de Saba lui demandant de se soumettre à Allah.\n\n« “Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Ne vous élevez pas contre moi et venez à moi en musulmans.” » (Sourate An-Naml, 27:30-31)\n\nElle est venue avec des cadeaux, mais Salomon les a refusés et lui a montré la puissance d’Allah.\n\nLa scène du trône :\nSalomon a demandé à ses djinns de ramener le trône de la reine en un clin d’œil.\n\n« Celui qui avait auprès de lui une science du Livre dit : “Je te le ramènerai avant que ton regard ne se pose (sur moi).” » (27:40)\n\nQuand elle a vu son trône, elle a cru en Allah.` }
    ],
    miracles: 'Contrôle du vent, langage des animaux, djinns soumis.',
    verses: 'An-Naml 27:15-44, Saba 34:12-14',
    lessons: 'La gratitude, l’utilisation du pouvoir pour la foi.',
    quotes: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ'
  },
  // ── 19. ILYAS ──
  {
    id: 'ilyas', name: 'Ilyas', ar: 'إلياس', title: 'Le Défenseur du Monothéisme', order: 19, color: '#BDB76B',
    pages: [
      { type: 'cover', title: 'Ilyas (عليه السلام)', subtitle: 'Le Prophète de Baalbek', text: '﷽\n\nLivre des Histoires des Prophètes\n— Ilyas —' },
      { title: 'Le Peuple de Baalbek',
        text: `Ilyas (Élie) fut envoyé au peuple de Baalbek qui adorait l’idole Baal.\n\n« Et Ilyas était certes du nombre des Messagers. Quand il dit à son peuple : “Ne craignez-vous donc pas ? Invoquerez-vous Baal et délaisserez-vous le Meilleur des créateurs ?” » (Sourate As-Saffat, 37:123-125)` },
      { title: 'Le Feu du Ciel',
        text: `Il les mit au défi : un sacrifice fut préparé, et le feu du ciel consuma son offrande tandis que celle des idolâtres resta intacte.\n\nLeçons :\n• Défendre le monothéisme avec courage.` }
    ],
    miracles: 'Feu du ciel, sécheresse puis pluie.',
    verses: 'Al-An’am 6:85, As-Saffat 37:123-132',
    lessons: 'Défendre le monothéisme.',
    quotes: 'أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ'
  },
  // ── 20. AL-YASSA’ ──
  {
    id: 'alyassa', name: 'Al-Yassa\'', ar: 'اليسع', title: 'Le Successeur d’Ilyas', order: 20, color: '#6A5ACD',
    pages: [
      { type: 'cover', title: 'Al-Yassa\' (عليه السلام)', subtitle: 'Le Prophète Successeur', text: '﷽\n\nLivre des Histoires des Prophètes\n— Al-Yassa\' —' },
      { title: 'Qui est Al-Yassa\' ?',
        text: `Al-Yassa' (Élisée) fut le disciple et successeur d’Ilyas. Il continua la mission de rappeler les Banu Israël à l’adoration d’Allah.\n\n« Et Ismaël, Al-Yassa', Yunus et Lot ; à chacun Nous avons donné préférence sur les mondes. » (Sourate Al-An’am, 6:86)` }
    ],
    miracles: 'Guérison, multiplication de nourriture.',
    verses: 'Al-An’am 6:86, Sad 38:48',
    lessons: 'La persévérance dans la prophétie.',
    quotes: 'وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ'
  },
  // ── 21. YUNUS ──
  {
    id: 'yunus', name: 'Yunus', ar: 'يونس', title: 'Le Poisson et Ninive', order: 21, color: '#00CED1',
    pages: [
      { type: 'cover', title: 'Yunus (عليه السلام)', subtitle: 'L’Homme au Poisson', text: '﷽\n\nLivre des Histoires des Prophètes\n— Yunus —' },
      { title: 'La Fuite de Yunus',
        text: `Yunus (Jonas) a fui son peuple par colère, car ils ne croyaient pas en lui.\n\n« Et le poisson l’avala alors qu’il était blâmable. » (Sourate As-Saffat, 37:142)\n\nIl est resté dans le ventre du poisson pendant 3 jours et 3 nuits.` },
      { title: 'Le Repentir dans les Ténèbres',
        text: `Dans le ventre du poisson, Yunus a invoqué Allah :\n\n« “Il n’y a de divinité que Toi ! Gloire à Toi ! J’ai été du nombre des injustes.” » (Sourate Al-Anbiya, 21:87)\n\nAllah l’a entendu et l’a sauvé.` },
      { title: 'Le Retour à Ninive',
        text: `Allah a ordonné au poisson de recracher Yunus sur une terre stérile.\n\nIl est retourné à Ninive, et son peuple a cru en lui.\n\n« Et Nous l’avons envoyé à cent mille (personnes) ou plus. Et ils ont cru. » (Sourate As-Saffat, 37:147-148)\n\nLeçons :\n• Le repentir sincère est toujours accepté.\n• Allah donne une seconde chance.` }
    ],
    miracles: 'Survie dans la baleine, repentir collectif de Ninive.',
    verses: 'Al-Anbiya 21:87-88, As-Saffat 37:139-148',
    lessons: 'La patience, le pouvoir du repentir.',
    quotes: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ'
  },
  // ── 22. ZAKARIYYA ──
  {
    id: 'zakariyya', name: 'Zakariyya', ar: 'زكريا', title: 'La Naissance de Yahya', order: 22, color: '#B8860B',
    pages: [
      { type: 'cover', title: 'Zakariyya (عليه السلام)', subtitle: 'Le Gardien de Maryam', text: '﷽\n\nLivre des Histoires des Prophètes\n— Zakariyya —' },
      { title: 'La Prière de Zakariyya',
        text: `Zakariyya (Zacharie) était un prophète et un prêtre au Temple de Jérusalem.\n\nIl a prié Allah pour avoir un enfant, bien qu’il soit vieillard et sa femme stérile.\n\n« “Ô mon Seigneur, donne-moi, de Ta part, une bonne descendance. Tu es, Certes, Celui qui entend bien la prière.” » (Sourate Al-Imran, 3:38)` },
      { title: 'La Bonne Nouvelle de Yahya',
        text: `Allah a exaucé sa prière et lui a annoncé la naissance de Yahya (Jean).\n\nLes anges ont dit :\n« “Ô Zakariya, Nous t’annonçons la bonne nouvelle d’un fils dont le nom sera Yahya. Nous ne lui avons pas donné auparavant d’homonyme.” » (Sourate Maryam, 19:7)\n\nLeçons :\n• Ne jamais désespérer de la miséricorde d’Allah.` }
    ],
    miracles: 'Naissance de Yahya malgré la vieillesse, mutisme temporaire.',
    verses: 'Al-Imran 3:37-41, Maryam 19:2-15',
    lessons: 'Ne jamais désespérer de la miséricorde d’Allah.',
    quotes: 'رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً'
  },
  // ── 23. YAHYA ──
  {
    id: 'yahya', name: 'Yahya', ar: 'يحيى', title: 'Le Prophète Ascète', order: 23, color: '#5F9EA0',
    pages: [
      { type: 'cover', title: 'Yahya (عليه السلام)', subtitle: 'Le Précurseur de Jésus', text: '﷽\n\nLivre des Histoires des Prophètes\n— Yahya —' },
      { title: 'La Vie de Yahya',
        text: `Yahya (Jean-Baptiste) était le fils de Zakariyya. Il fut un prophète sage, pur et ascète dès l’enfance.\n\n« Ô Yahya, prends le Livre avec force. » (Sourate Maryam, 19:12)\n\nIl confirma la venue de Jésus et baptisait les gens pour le repentir.` },
      { title: 'Sa Mort',
        text: `Il a été tué par le roi Hérode (selon les récits bibliques et islamiques).\n\nLeçons :\n• La pureté, l’ascétisme, la préparation à la venue du Messie.` }
    ],
    miracles: 'Naissance miraculeuse, sagesse précoce.',
    verses: 'Maryam 19:12-15, Al-Imran 3:39',
    lessons: 'La pureté, l’ascétisme.',
    quotes: 'يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ'
  },
  // ── 24. ‘ISA ──
  {
    id: 'isa', name: '\'Isa', ar: 'عيسى', title: 'Les Miracles et l’Ascension', order: 24, color: '#FF69B4',
    pages: [
      { type: 'cover', title: '\'Isa (عليه السلام)', subtitle: 'Le Messie, Parole d’Allah', text: '﷽\n\nLivre des Histoires des Prophètes\n— \'Isa —' },
      { title: 'La Naissance Miraculeuse',
        text: `‘Isa (Jésus) est né sans père, de Maryam (Marie).\n\n« Et mentionne, dans le Livre, Marie, quand elle se retira de sa famille en un lieu vers l’Orient. » (Sourate Maryam, 19:16)\n\nL’ange Jibril (Gabriel) lui a annoncé :\n« “Ô Marie, voici qu’Allah t’annonce une parole de Sa part : son nom sera le Messie, Jésus, fils de Marie.” » (Sourate Al-Imran, 3:45)` },
      { title: 'Les Miracles de ‘Isa',
        text: `Allah a donné à ‘Isa plusieurs miracles :\n• Parler dans le berceau.\n• Guérir les aveugles et les lépreux.\n• Ressusciter les morts.\n• Créer un oiseau d’argile.\n• La Table Servie (Mâ’idah) descendue du ciel.\n\n« Ô ‘Isa, fils de Marie, peux-tu nous faire descendre du ciel une table servie ? » (Sourate Al-Ma’idah, 5:112)` },
      { title: 'L’Ascension de ‘Isa',
        text: `Les Juifs ont comploté contre ‘Isa pour le crucifier, mais Allah l’a élevé au ciel.\n\n« Mais ils ne l’ont ni tué ni crucifié ; mais ce n’était qu’un faux semblant ! » (Sourate An-Nisa, 4:157)\n\nHadith (Sahih al-Bukhari) :\n« Le Prophète (ﷺ) a dit : “Par Celui en Qui je crois, ‘Isa descendra bientôt parmi vous comme un juge équitable.” »\n\nIl reviendra à la fin des temps pour tuer l’Antéchrist (Dajjal) et établir la justice.\n\nLeçons :\n• ‘Isa est un prophète, pas Dieu.\n• Les miracles sont des signes d’Allah, pas une preuve de divinité.` }
    ],
    miracles: 'Naissance virginale, parole au berceau, guérisons, résurrection des morts, table céleste.',
    verses: 'Al-Imran 3:45-55, Maryam 19:16-36',
    lessons: 'La miséricorde, la foi en la puissance divine.',
    quotes: 'إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا'
  },
  // ── 25. MUHAMMAD ﷺ ──
  {
    id: 'muhammad', name: 'Muhammad ﷺ', ar: 'محمد', title: 'Le Sceau des Prophètes', order: 25, color: '#C49A0A',
    pages: [
      { type: 'cover', title: 'Muhammad (ﷺ)', subtitle: 'Le Sceau des Prophètes', text: '﷽\n\nLivre des Histoires des Prophètes\n— Muhammad ﷺ —' },
      { title: 'La Naissance du Prophète (ﷺ)',
        text: `Muhammad (ﷺ) est né en 570 ap. J.-C. à La Mecque, dans la tribu de Quraysh.\n\nSon père : Abdullah ibn Abd al-Muttalib (mort avant sa naissance).\nSa mère : Amina bint Wahb.\n\nHadith (Sahih Muslim) :\n« Le Prophète (ﷺ) a dit : “Je suis issu de la lignée la plus noble, génération après génération.” »` },
      { title: 'La Révélation du Coran',
        text: `À 40 ans, l’ange Jibril (Gabriel) lui est apparu dans la grotte de Hira et lui a dit :\n« Lis ! Au nom de ton Seigneur qui a créé. » (Sourate Al-Alaq, 96:1-2)\n\nLe Prophète (ﷺ) a répondu : « Je ne sais pas lire. »\nJibril l’a serré fortement et a répété l’ordre. Enfin, le Prophète (ﷺ) a récité les premiers versets du Coran.` },
      { title: 'Les Débuts de l’Islam',
        text: `• Premiers musulmans : Khadija (son épouse), Ali, Abu Bakr, etc.\n• Persécutions : Les Quraysh ont torturé les musulmans (Bilal, Khabbab, etc.).\n• La Hijra (622 ap. J.-C.) : Le Prophète (ﷺ) a émigré à Médine avec Abu Bakr.` },
      { title: 'Les Batailles et les Victoires',
        text: `• Badr (624) : Première grande victoire contre les Quraysh.\n• Uhud (625) : Défaite due à la désobéissance de certains musulmans.\n• Ahzab (627) : Siège de Médine par les coalisés.\n• Fath Makkah (630) : Conquête pacifique de La Mecque.\n• Hunayn (630) : Victoire contre les Hawazin.\n• Tabouk (630) : Expédition contre les Byzantins.` },
      { title: 'Le Voyage Nocturne (Isra) et l’Ascension (Mi’raj)',
        text: `Une nuit, le Prophète (ﷺ) a été transporté de La Mecque à Al-Aqsa (Jérusalem) sur Al-Buraq.\n\n« Gloire à Celui qui a fait voyager Son serviteur, de nuit, de la Mosquée Sacrée à la Mosquée la plus éloignée. » (Sourate Al-Isra, 17:1)\n\nEnsuite, il a été élevé au ciel (Mi’raj) et a vu :\n• Les 7 cieux.\n• Les prophètes (Adam, Idris, Musa, ‘Isa, etc.).\n• Le Paradis et l’Enfer.\n\nHadith (Sahih al-Bukhari) :\n« On m’a imposé 50 prières par jour. J’ai demandé à Allah de les réduire, et Il a accepté 5 prières, mais elles vaudront 50. »` },
      { title: 'La Maladie et la Mort du Prophète (ﷺ)',
        text: `Le Prophète (ﷺ) est tombé malade en 632 ap. J.-C. et est mort à 63 ans.\n\nSes derniers mots :\n« Vers le Très Haut Compagnon ! Vers le Très Haut Compagnon ! »\n\nIl a été enterré dans sa chambre à Médine (dans la Mosquée du Prophète).\n\nLeçons :\n• La patience face aux épreuves.\n• La miséricorde envers tous.\n• L’amour pour Allah et Son Messager.` }
    ],
    miracles: 'Le Coran, le voyage nocturne, la division de la lune, l’eau jaillissant de ses doigts.',
    verses: 'Al-Ahzab 33:40, Al-Fath 48:29',
    lessons: 'La miséricorde, le pardon, la justice, l’humilité.',
    quotes: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ'
  }
];

/* ═══════════════ GESTION MARQUE-PAGE ═══════════════ */
function getBookmarkKey(prophetId) {
  return 'muslimos_prophet_bookmark_' + prophetId;
}
function saveBookmark(prophetId, pageIndex) {
  try { localStorage.setItem(getBookmarkKey(prophetId), pageIndex); } catch (e) {}
}
function loadBookmark(prophetId) {
  try { const v = localStorage.getItem(getBookmarkKey(prophetId)); return v !== null ? parseInt(v, 10) : 0; } catch (e) { return 0; }
}

/* ═══════════════ PAGE PRINCIPALE ═══════════════ */
function pgProphets() {
  if (!hasAccess('prophets')) { showPaywall('Premium', []); return; }
  const m = getMain();
  const p = document.createElement('div');
  p.className = 'page';
  p.style.animation = 'pageIn .3s ease-out';

  if (S.selectedProphet !== undefined && S.selectedProphet !== null) {
    _renderProphetBook(p, S.selectedProphet);
    m.innerHTML = ''; m.appendChild(p); return;
  }
  if (S.currentProphetBook) {
    _renderProphetBook(p, S.currentProphetBook);
    m.innerHTML = ''; m.appendChild(p); return;
  }

  // ── HERO ──
  const hero = document.createElement('div');
  hero.style.cssText = 'padding:32px 20px 24px;text-align:center;border-bottom:1px solid var(--border);background:linear-gradient(170deg, var(--bg2), var(--bg0))';
  hero.innerHTML = '<div style="font-family:var(--font-ar);font-size:2.4rem;color:var(--gold2);margin-bottom:8px">الأنبياء</div>' +
    '<h1 style="font-size:1.4rem;font-weight:900;color:var(--fg0);letter-spacing:-.3px;margin:0 0 4px">Les Prophètes de l\'Islam</h1>' +
    '<p style="font-size:13px;color:var(--fg2);margin:0">Livre sacré • 25 Prophètes • Histoires authentiques</p>';
  p.appendChild(hero);

  // ── SECTION MARQUE-PAGES ──
  const bookmarksSection = document.createElement('div');
  bookmarksSection.style.cssText = 'margin:16px 16px 8px;';
  const bmTitle = document.createElement('div');
  bmTitle.style.cssText = 'font-size:.7rem;font-weight:800;color:var(--fg3);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;display:flex;align-items:center;gap:6px;';
  bmTitle.innerHTML = '🔖 Vos marque-pages';
  bookmarksSection.appendChild(bmTitle);

  const bmList = document.createElement('div');
  let hasBookmarks = false;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith('muslimos_prophet_bookmark_')) {
      const prophetId = key.replace('muslimos_prophet_bookmark_', '');
      const pageNum = parseInt(localStorage.getItem(key), 10);
      const prophet = PROPHETS_DATA.find(p => p.id === prophetId);
      if (prophet && pageNum < prophet.pages.length) {
        hasBookmarks = true;
        const bmItem = document.createElement('div');
        bmItem.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;margin-bottom:6px;background:var(--bg2);border:1px solid var(--border3);border-radius:10px;font-size:.8rem;';
        
        const nameSpan = document.createElement('span');
        nameSpan.style.cssText = 'flex:1;font-weight:700;color:var(--fg0);';
        nameSpan.textContent = prophet.name + ' (page ' + (pageNum + 1) + ')';
        
        const openBtn = document.createElement('button');
        openBtn.style.cssText = 'padding:4px 10px;border-radius:12px;border:1px solid var(--gold);background:var(--gold2);color:#fff;font-size:.7rem;font-weight:600;cursor:pointer;';
        openBtn.textContent = 'Lire';
        openBtn.addEventListener('click', () => {
          const idx = PROPHETS_DATA.indexOf(prophet);
          S.selectedProphet = idx;
          pgProphets();
        });
        
        const delBtn = document.createElement('button');
        delBtn.style.cssText = 'padding:4px 10px;border-radius:12px;border:1px solid var(--border2);background:var(--bg1);color:var(--fg3);font-size:.7rem;cursor:pointer;';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          localStorage.removeItem(key);
          bmItem.remove();
          if (bmList.children.length === 0) {
            bmList.innerHTML = '<div style="font-size:.75rem;color:var(--fg3);padding:8px;">Aucun marque-page pour le moment.</div>';
          }
        });
        
        bmItem.appendChild(nameSpan);
        bmItem.appendChild(openBtn);
        bmItem.appendChild(delBtn);
        bmList.appendChild(bmItem);
      }
    }
  }

  if (!hasBookmarks) {
    bmList.innerHTML = '<div style="font-size:.75rem;color:var(--fg3);padding:8px;">Aucun marque-page pour le moment.</div>';
  }
  bookmarksSection.appendChild(bmList);
  p.appendChild(bookmarksSection);

  // ── LISTE DES PROPHÈTES ──
  const listZone = document.createElement('div');
  p.appendChild(listZone);

  function _renderList(zone) {
    zone.innerHTML = '';
    PROPHETS_DATA.forEach((prophet, idx) => {
      const delay = idx * 40;
      const card = document.createElement('div');
      card.style.cssText = 'opacity:0;transform:translateY(12px);transition:opacity .35s ' + delay + 'ms ease,transform .35s ' + delay + 'ms ease;display:flex;align-items:stretch;padding:0 20px;';
      const connector = document.createElement('div');
      connector.style.cssText = 'display:flex;flex-direction:column;align-items:center;margin-right:14px;flex-shrink:0;padding-top:16px;';
      const dot = document.createElement('div');
      dot.style.cssText = 'width:7px;height:7px;border-radius:50%;background:' + prophet.color + ';border:1.5px solid ' + prophet.color + ';flex-shrink:0;';
      const line = document.createElement('div');
      line.style.cssText = 'width:1px;flex:1;background:linear-gradient(to bottom, ' + prophet.color + '40, transparent);margin-top:4px;';
      connector.appendChild(dot); connector.appendChild(line);
      const row = document.createElement('div');
      row.style.cssText = 'flex:1;padding:12px 0;border-bottom:1px solid var(--border3);cursor:pointer;transition:opacity .15s;';
      row.addEventListener('mouseenter', () => { row.style.opacity = '.75'; });
      row.addEventListener('mouseleave', () => { row.style.opacity = '1'; });
      const rTop = document.createElement('div');
      rTop.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:3px;';
      const rIco = document.createElement('span');
      rIco.style.cssText = 'display:inline-block;width:12px;height:12px;border-radius:2px;background:' + prophet.color + ';margin-right:8px;';
      const rName = document.createElement('span');
      rName.style.cssText = 'font-size:1rem;font-weight:800;color:var(--fg0);flex:1;';
      rName.textContent = prophet.name;
      const rAr = document.createElement('span');
      rAr.style.cssText = 'font-family:var(--font-ar);font-size:.85rem;color:' + prophet.color + ';margin-left:8px;direction:rtl;';
      rAr.textContent = prophet.ar || '';
      const rOrder = document.createElement('span');
      rOrder.style.cssText = 'font-size:.55rem;font-weight:800;padding:2px 7px;border-radius:8px;color:' + prophet.color + ';background:' + prophet.color + '15;border:1px solid ' + prophet.color + '30;flex-shrink:0;';
      rOrder.textContent = '#' + prophet.order;
      rTop.appendChild(rIco); rTop.appendChild(rName); if (prophet.ar) rTop.appendChild(rAr); rTop.appendChild(rOrder);
      const rSub = document.createElement('div');
      rSub.style.cssText = 'font-size:.7rem;color:var(--fg3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      rSub.textContent = prophet.title;
      row.appendChild(rTop); row.appendChild(rSub);
      row.addEventListener('click', () => {
        const mainEl = document.getElementById('main');
        if (mainEl) S.prophetScrollPos = mainEl.scrollTop;
        S.selectedProphet = idx; pgProphets();
      });
      card.appendChild(connector); card.appendChild(row);
      zone.appendChild(card);
      requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; });
    });
    const pad = document.createElement('div'); pad.style.cssText = 'height:80px'; zone.appendChild(pad);
    if (S.prophetScrollPos) { setTimeout(() => { const mainEl = document.getElementById('main'); if (mainEl) { mainEl.scrollTop = S.prophetScrollPos; S.prophetScrollPos = 0; } }, 100); }
  }
  _renderList(listZone);
  m.innerHTML = ''; m.appendChild(p);
}

/* ═══════════════ LIVRE NARRATIF ═══════════════ */
function _renderProphetBook(p, idx) {
  const prophet = PROPHETS_DATA[idx];
  if (!prophet) { S.selectedProphet = null; pgProphets(); return; }
  S.currentProphetBook = idx;
  const bookmarkKey = prophet.id;
  let currentPage = loadBookmark(bookmarkKey);
  if (currentPage >= prophet.pages.length) currentPage = 0;

  const backBtn = document.createElement('button');
  backBtn.style.cssText = 'margin:16px 0 8px 16px;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.8rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  backBtn.innerHTML = '← Bibliothèque';
  backBtn.addEventListener('mouseenter', () => { backBtn.style.borderColor = 'var(--gold)'; backBtn.style.color = 'var(--gold2)'; });
  backBtn.addEventListener('mouseleave', () => { backBtn.style.borderColor = 'var(--border2)'; backBtn.style.color = 'var(--fg1)'; });
  backBtn.addEventListener('click', () => { S.currentProphetBook = null; S.selectedProphet = null; pgProphets(); });
  p.appendChild(backBtn);

  const pageIndicator = document.createElement('div');
  pageIndicator.style.cssText = 'text-align:center;margin:8px 0;font-size:.7rem;font-weight:700;color:var(--fg3);';
  p.appendChild(pageIndicator);

  const bookZone = document.createElement('div');
  bookZone.style.cssText = 'margin:0 16px;min-height:400px;';
  p.appendChild(bookZone);

  const navZone = document.createElement('div');
  navZone.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:16px;margin:20px 16px;';
  const prevBtn = document.createElement('button');
  prevBtn.style.cssText = 'padding:8px 18px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.8rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  prevBtn.textContent = '← Page précédente';
  prevBtn.addEventListener('click', () => { if (currentPage > 0) { currentPage--; updateBook(); saveBookmark(bookmarkKey, currentPage); } });
  const nextBtn = document.createElement('button');
  nextBtn.style.cssText = 'padding:8px 18px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.8rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  nextBtn.textContent = 'Page suivante →';
  nextBtn.addEventListener('click', () => { if (currentPage < prophet.pages.length - 1) { currentPage++; updateBook(); saveBookmark(bookmarkKey, currentPage); } });
  navZone.appendChild(prevBtn); navZone.appendChild(nextBtn);
  p.appendChild(navZone);

  const bookmarkBtn = document.createElement('button');
  bookmarkBtn.style.cssText = 'display:block;margin:0 auto 16px;padding:6px 14px;border-radius:20px;border:1px solid var(--border2);background:var(--bg2);color:var(--fg1);font-size:.75rem;font-weight:600;cursor:pointer;font-family:var(--font);transition:all .15s;';
  bookmarkBtn.textContent = '🔖 Marque-page enregistré';
  bookmarkBtn.addEventListener('click', () => { saveBookmark(bookmarkKey, currentPage); bookmarkBtn.textContent = '✅ Marque-page sauvegardé !'; setTimeout(() => { bookmarkBtn.textContent = '🔖 Marque-page enregistré'; }, 1500); });
  p.appendChild(bookmarkBtn);

  function updateBook() {
    const page = prophet.pages[currentPage];
    pageIndicator.textContent = 'Page ' + (currentPage + 1) + ' / ' + prophet.pages.length;
    bookZone.innerHTML = '';
    if (page.type === 'cover') {
      const cover = document.createElement('div');
      cover.style.cssText = 'text-align:center;padding:40px 20px;background:linear-gradient(160deg, ' + prophet.color + '10, transparent);border:2px solid ' + prophet.color + '30;border-radius:20px;';
      cover.innerHTML = '<div style="font-size:2rem;font-family:var(--font-ar);color:' + prophet.color + ';margin-bottom:8px;">﷽</div>' +
        '<div style="font-size:1.4rem;font-weight:900;color:var(--fg0);">' + page.title + '</div>' +
        '<div style="font-size:1rem;color:' + prophet.color + ';margin:8px 0;">' + page.subtitle + '</div>' +
        '<div style="font-size:.8rem;color:var(--fg2);white-space:pre-line;margin-top:16px;">' + page.text + '</div>';
      bookZone.appendChild(cover);
    } else {
      const pageTitle = document.createElement('div');
      pageTitle.style.cssText = 'font-size:.75rem;font-weight:800;color:' + prophet.color + ';text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;padding:6px 12px;background:' + prophet.color + '10;border-left:3px solid ' + prophet.color + ';border-radius:4px;';
      pageTitle.textContent = page.title;
      bookZone.appendChild(pageTitle);
      const book = document.createElement('div');
      book.style.cssText = 'padding:20px 18px;background:var(--bg1);border:1px solid var(--border3);border-radius:14px;font-size:.88rem;line-height:2;color:var(--fg1);position:relative;';
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;background:repeating-linear-gradient(transparent, transparent 39px, var(--border3) 40px);opacity:.15;pointer-events:none;border-radius:14px;';
      book.appendChild(overlay);
      const storyDiv = document.createElement('div');
      storyDiv.style.cssText = 'position:relative;z-index:1;white-space:pre-line;';
      storyDiv.textContent = page.text;
      book.appendChild(storyDiv);
      bookZone.appendChild(book);
    }
    prevBtn.style.opacity = currentPage === 0 ? '0.4' : '1';
    prevBtn.style.pointerEvents = currentPage === 0 ? 'none' : 'auto';
    nextBtn.style.opacity = currentPage === prophet.pages.length - 1 ? '0.4' : '1';
    nextBtn.style.pointerEvents = currentPage === prophet.pages.length - 1 ? 'none' : 'auto';
  }
  updateBook();
  const pad = document.createElement('div'); pad.style.cssText = 'height:80px'; p.appendChild(pad);
}