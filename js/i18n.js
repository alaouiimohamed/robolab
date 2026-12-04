/* =====================================================================
   RoboLab — i18n.js
   Textes de l'INTERFACE (boutons, titres de sections...) en français et
   en arabe, et fonctions de gestion de la langue.
   Le CONTENU pédagogique (projets, matériel...) vient de data/*.js :
   on affiche uniquement son champ .fr ou .ar grâce à RL.tx().
   ===================================================================== */
window.RL = window.RL || {};

RL.TEXTES = {
  fr: {
    appNom: "RoboLab",
    navAccueil: "Accueil", navNiveaux: "Niveaux", navBases: "Bases", navProjets: "Projets",
    navMateriel: "Matériel", navParcours: "Mon parcours", navParcoursCourt: "Parcours", navCredits: "Crédits",
    changerLangue: "العربية",
    changerLangueTitre: "التبديل إلى العربية",
    menuPrincipal: "Menu principal",

    // Accueil
    accueilSurtitre: "Robotique · Arduino · ESP32",
    accueilTitre: "Construis tes propres robots !",
    accueilAccroche: "Allume ta première LED, fais réagir tes capteurs, puis pilote un robot depuis ton téléphone. Projet après projet, deviens un vrai ingénieur.",
    commencer: "Commencer",
    continuer: "Continuer",
    voirProjets: "Voir les projets",
    progressionGlobale: "Progression globale",
    projetsTermines: "projets terminés",
    lesNiveaux: "Les 4 niveaux",
    niveau: "Niveau",
    pointsAbrev: "pts",
    points: "points",
    badges: "badges",
    prochainProjet: "Ton prochain projet",
    toutTermine: "Bravo ! Tu as terminé tous les projets disponibles.",
    commentCaMarche: "Comment ça marche ?",
    etape1Titre: "Choisis un projet", etape1Texte: "Commence au niveau Débutant et avance à ton rythme.",
    etape2Titre: "Suis les étapes", etape2Texte: "Câblage, code expliqué, simulation : tout est guidé.",
    etape3Titre: "Gagne des points", etape3Texte: "Réussis les quiz et les défis pour débloquer des badges.",

    // Niveaux
    niveauxTitre: "Les niveaux",
    niveauxIntro: "Quatre niveaux pour passer de la première LED aux robots connectés.",
    notions: "Notions abordées",
    projetsDuNiveau: "Projets du niveau",
    voirProjetsNiveau: "Voir les projets de ce niveau",

    // Bases
    basesTitre: "Les bases",
    basesIntro: "Les notions essentielles avant de commencer ton premier projet.",
    sommaire: "Sommaire",

    // Projets
    projetsTitre: "Les projets",
    projetsIntro: "Choisis un projet et lance-toi !",
    tous: "Tous",
    filtreKit: "Réalisables avec mon kit",
    kitVide: "Ton kit est vide : coche ton matériel dans la page Matériel pour utiliser ce filtre.",
    aucunProjet: "Aucun projet ne correspond à ces filtres.",
    bientot: "Bientôt",
    termine: "Terminé",
    enCours: "En cours",
    min: "min",
    difficulte: "Difficulté",
    duree: "Durée",
    carte: "Carte",
    projetIntrouvable: "Ce projet n'existe pas.",
    retourProjets: "Retour aux projets",
    projetBientotTexte: "Ce projet arrive bientôt. En attendant, prépare le matériel nécessaire !",

    // Page projet
    objectif: "Objectif",
    resultatAttendu: "Résultat attendu",
    materielNecessaire: "Matériel nécessaire",
    quantite: "Quantité",
    manquant: "Manquant dans ton kit",
    dansKit: "Dans ton kit",
    kitAstuce: "Astuce : coche ton kit dans la page Matériel pour voir ce qui te manque.",
    materielManquantResume: "Il te manque {n} élément(s) pour ce projet.",
    materielCompletResume: "Ton kit contient tout le matériel nécessaire. 👍",
    cablage: "Schéma de câblage",
    connexions: "Tableau des connexions",
    composant: "Composant",
    brocheComposant: "Broche du composant",
    brocheCarte: "Broche de la carte",
    fil: "Fil",
    via: "Via",
    direct: "direct",
    etapes: "Étapes",
    etapeTerminee: "J'ai terminé cette étape ✅",
    code: "Le code",
    bibliotheques: "Bibliothèques nécessaires",
    copier: "Copier",
    copie: "Copié !",
    explications: "Explications du code",
    explicationsAide: "Clique sur une ligne pour voir son explication.",
    simulation: "Tester en simulation",
    simulationAide: "Ouvre le simulateur Wokwi dans un nouvel onglet, puis colle le code.",
    simulationAidePrete: "Le circuit est déjà câblé dans Wokwi, avec le code : clique sur ▶ pour lancer la simulation.",
    simulationVariante: "Tester en simulation (variante)",
    simulationIndispo: "Simulation non disponible",
    simulationIndispoAide: "Ce projet utilise des composants que le simulateur Wokwi ne sait pas reproduire : teste-le avec ton matériel.",
    depannage: "Dépannage",
    depannageIntro: "Ça ne marche pas ? Trouve ton problème ci-dessous.",
    quiz: "Quiz",
    quizScore: "Score : ⁦{s} / {n}⁩",
    quizParfait: "Parfait ! Aucune erreur. 🧠",
    quizFini: "Quiz terminé.",
    bonneReponse: "Bonne réponse !",
    mauvaiseReponse: "Pas tout à fait…",
    question: "Question",
    defi: "Défi bonus",
    defiReussi: "Défi réussi 🚀",
    defiValide: "Défi validé !",
    projetTermine: "Projet terminé 🎉",
    projetDejaTermine: "Projet terminé ✔",
    finirEtapes: "Étapes terminées : ⁦{f} / {n}⁩",
    finPourquoi: "Ce bouton se débloque quand tu as coché « J'ai terminé cette étape » pour toutes les étapes du projet.",
    finReste: "il en reste {r}",
    voirEtapes: "Aller à l'étape suivante",
    recommencerQuiz: "Recommencer le quiz",
    quizRegle: "Une seule réponse par question. Les points sont comptés à ta première tentative ; tu pourras ensuite recommencer pour t'entraîner.",
    quizNotePoints: "Nouvelle tentative pour t'entraîner : elle ne rapporte pas de points (ta première tentative : ⁦{s} / {n}⁩). Un quiz parfait compte quand même pour le badge « Cerveau ».",
    bravoProjet: "Bravo, projet terminé !",
    projetSuivant: "Projet suivant",
    progressionProjet: "Progression du projet",
    gagne: "+{p} pts",

    // Matériel
    materielTitre: "Le matériel",
    materielIntro: "Découvre chaque composant et coche ceux que ton équipe possède : c'est « Mon kit ».",
    monKit: "Mon kit",
    dansMonKit: "Dans mon kit",
    ajouterKit: "J'ai ce composant",
    kitCompte: "{n} composant(s) dans ton kit",
    toutCocher: "Tout cocher",
    toutDecocher: "Tout décocher",
    role: "Rôle",
    broches: "Broches",
    precautions: "Précautions",
    utiliseDans: "Utilisé dans les projets",
    composantIntrouvable: "Ce composant n'existe pas.",
    retourMateriel: "Retour au matériel",
    voirFiche: "Voir la fiche",

    // Parcours
    parcoursTitre: "Mon parcours",
    nomEquipe: "Nom de l'équipe",
    nomEquipePlaceholder: "Ex. : Les Robots de l'Atlas",
    enregistrer: "Enregistrer",
    enregistre: "Enregistré !",
    equipeSansNom: "Équipe sans nom",
    statEtapes: "étapes terminées",
    statQuiz: "quiz parfaits",
    statDefis: "défis réussis",
    badgesObtenus: "Badges",
    badgeObtenu: "Obtenu",
    progressionNiveaux: "Progression par niveau",
    mesProjetsTermines: "Projets terminés",
    aucunProjetTermine: "Aucun projet terminé pour l'instant. Lance-toi !",
    reinitialiser: "Réinitialiser ma progression",
    confirmerReset: "Es-tu sûr ? Points, badges, étapes et kit seront effacés. Cette action est définitive.",
    ouiEffacer: "Oui, tout effacer",
    annuler: "Annuler",
    resetFait: "Progression réinitialisée.",
    nouveauBadge: "Nouveau badge !",
    super: "Super !",

    // Crédits
    creditsTitre: "Crédits",
    creditsIntro: "Les photos du matériel proviennent de Wikimedia Commons et sont réutilisées selon leur licence libre. Merci à leurs auteurs !",
    creditsAucun: "Aucune photo externe n'est utilisée pour le moment.",
    auteur: "Auteur",
    licence: "Licence",
    source: "Source",
    voirSource: "Voir sur Wikimedia Commons",
    creditsIllustrations: "Illustrations, couvertures et schémas de câblage : RoboLab.",
    creditsOutils: "Coloration du code : Prism.js · Police : Cairo et Nunito (Google Fonts) · Simulation : Wokwi.",
    creditsInspiration: "Certains contenus sont inspirés de ressources de formation en robotique.",

    // Kit de la formation (page Matériel)
    kitFormation: "Kit de la formation",
    kitFormationAide: "Cocher exactement le matériel du kit utilisé pendant les séances",
    kitFormationOk: "Le matériel du kit de la formation est coché.",

    // Programme en séances
    programmeTitre: "Programme en 13 séances",
    programmeIntro: "Un parcours complet de 13 séances de 2 heures, des premières LED jusqu'au robot autonome. Chaque séance renvoie vers les fiches Bases et les projets RoboLab.",
    voirProgramme: "Voir le programme en séances",
    seance: "Séance",
    heures: "h",
    seanceMateriel: "Matériel",
    seanceBases: "À revoir dans les Bases",
    seanceActivites: "Déroulé de la séance",
    seanceProjets: "Projets RoboLab",

    // Divers
    pageIntrouvable: "Page introuvable",
    retourAccueil: "Retour à l'accueil",
    piedTexte: "RoboLab — apprendre la robotique en s'amusant",
    installerApp: "Installer l'application",
    appInstallee: "RoboLab est installée ! Retrouve-la sur ton écran d'accueil.",
    majDispo: "Une nouvelle version de RoboLab est disponible.",
    majBouton: "Mettre à jour",
    stockageIndispo: "Attention : la sauvegarde n'est pas disponible sur ce navigateur (mode privé ?).",
    imageAlt: "Illustration"
  },

  ar: {
    appNom: "روبولاب",
    navAccueil: "الرئيسية", navNiveaux: "المستويات", navBases: "الأساسيات", navProjets: "المشاريع",
    navMateriel: "المعدات", navParcours: "مساري", navParcoursCourt: "مساري", navCredits: "المصادر",
    changerLangue: "Français",
    changerLangueTitre: "Passer en français",
    menuPrincipal: "القائمة الرئيسية",

    accueilSurtitre: "الروبوتيك · أردوينو · ESP32",
    accueilTitre: "اصنع روبوتاتك بنفسك!",
    accueilAccroche: "أضئ أول مصباح لك، اجعل مستشعراتك تتفاعل، ثم تحكم في روبوت من هاتفك. مشروعا بعد مشروع، كن مهندسا حقيقيا.",
    commencer: "ابدأ الآن",
    continuer: "تابع",
    voirProjets: "عرض المشاريع",
    progressionGlobale: "التقدم العام",
    projetsTermines: "مشاريع منجزة",
    lesNiveaux: "المستويات الأربعة",
    niveau: "المستوى",
    pointsAbrev: "نقطة",
    points: "نقطة",
    badges: "أوسمة",
    prochainProjet: "مشروعك التالي",
    toutTermine: "أحسنت! لقد أنهيت جميع المشاريع المتاحة.",
    commentCaMarche: "كيف يعمل؟",
    etape1Titre: "اختر مشروعا", etape1Texte: "ابدأ من المستوى المبتدئ وتقدّم حسب وتيرتك.",
    etape2Titre: "اتبع الخطوات", etape2Texte: "التوصيل، الشفرة المشروحة، المحاكاة: كل شيء موجَّه.",
    etape3Titre: "اربح النقاط", etape3Texte: "انجح في الاختبارات والتحديات لتفتح الأوسمة.",

    niveauxTitre: "المستويات",
    niveauxIntro: "أربعة مستويات للانتقال من أول مصباح إلى الروبوتات المتصلة.",
    notions: "المفاهيم المدروسة",
    projetsDuNiveau: "مشاريع المستوى",
    voirProjetsNiveau: "عرض مشاريع هذا المستوى",

    basesTitre: "الأساسيات",
    basesIntro: "المفاهيم الضرورية قبل البدء في مشروعك الأول.",
    sommaire: "الفهرس",

    projetsTitre: "المشاريع",
    projetsIntro: "اختر مشروعا وانطلق!",
    tous: "الكل",
    filtreKit: "قابلة للإنجاز بمعداتي",
    kitVide: "عدّتك فارغة: حدّد معداتك في صفحة المعدات لاستعمال هذا المرشح.",
    aucunProjet: "لا يوجد أي مشروع يطابق هذه الاختيارات.",
    bientot: "قريبا",
    termine: "منجز",
    enCours: "قيد الإنجاز",
    min: "دقيقة",
    difficulte: "الصعوبة",
    duree: "المدة",
    carte: "البطاقة",
    projetIntrouvable: "هذا المشروع غير موجود.",
    retourProjets: "العودة إلى المشاريع",
    projetBientotTexte: "هذا المشروع قادم قريبا. في انتظار ذلك، جهّز المعدات اللازمة!",

    objectif: "الهدف",
    resultatAttendu: "النتيجة المنتظرة",
    materielNecessaire: "المعدات اللازمة",
    quantite: "الكمية",
    manquant: "غير موجود في عدّتك",
    dansKit: "موجود في عدّتك",
    kitAstuce: "نصيحة: حدّد عدّتك في صفحة المعدات لترى ما ينقصك.",
    materielManquantResume: "ينقصك {n} عنصر لهذا المشروع.",
    materielCompletResume: "عدّتك تحتوي على كل المعدات اللازمة. 👍",
    cablage: "مخطط التوصيل",
    connexions: "جدول التوصيلات",
    composant: "المكوّن",
    brocheComposant: "منفذ المكوّن",
    brocheCarte: "منفذ البطاقة",
    fil: "السلك",
    via: "عبر",
    direct: "مباشر",
    etapes: "الخطوات",
    etapeTerminee: "أنهيت هذه الخطوة ✅",
    code: "الشفرة",
    bibliotheques: "المكتبات اللازمة",
    copier: "نسخ",
    copie: "تم النسخ!",
    explications: "شرح الشفرة",
    explicationsAide: "اضغط على سطر لترى شرحه.",
    simulation: "جرّب في المحاكاة",
    simulationAide: "يفتح محاكي Wokwi في نافذة جديدة، ثم الصق الشفرة.",
    simulationAidePrete: "الدارة موصولة مسبقا في Wokwi مع الشفرة: اضغط على ▶ لبدء المحاكاة.",
    simulationVariante: "جرّب في المحاكاة (نسخة بديلة)",
    simulationIndispo: "المحاكاة غير متاحة",
    simulationIndispoAide: "يستعمل هذا المشروع مكونات لا يستطيع محاكي Wokwi تمثيلها: جرّبه بمعداتك.",
    depannage: "حل المشاكل",
    depannageIntro: "لا يشتغل؟ ابحث عن مشكلتك أسفله.",
    quiz: "اختبار",
    quizScore: "النتيجة: ⁦{s} / {n}⁩",
    quizParfait: "ممتاز! بدون أي خطأ. 🧠",
    quizFini: "انتهى الاختبار.",
    bonneReponse: "إجابة صحيحة!",
    mauvaiseReponse: "ليس تماما…",
    question: "السؤال",
    defi: "تحدٍّ إضافي",
    defiReussi: "نجحت في التحدي 🚀",
    defiValide: "تم إنجاز التحدي!",
    projetTermine: "أنهيت المشروع 🎉",
    projetDejaTermine: "المشروع منجز ✔",
    finirEtapes: "الخطوات المنجزة: ⁦{f} / {n}⁩",
    finPourquoi: "يُفتح هذا الزر عندما تحدّد « أنهيت هذه الخطوة » لجميع خطوات المشروع.",
    finReste: "بقيت {r}",
    voirEtapes: "انتقل إلى الخطوة التالية",
    recommencerQuiz: "أعد الاختبار",
    quizRegle: "إجابة واحدة لكل سؤال. تُحتسب النقاط في محاولتك الأولى فقط، ويمكنك بعدها إعادة الاختبار للتدرّب.",
    quizNotePoints: "محاولة جديدة للتدرّب: لا تمنح نقاطا (محاولتك الأولى: ⁦{s} / {n}⁩). لكن الاختبار بدون خطأ يُحتسب لوسام « العبقري ».",
    bravoProjet: "أحسنت، أنهيت المشروع!",
    projetSuivant: "المشروع التالي",
    progressionProjet: "تقدم المشروع",
    gagne: "+{p} نقطة",

    materielTitre: "المعدات",
    materielIntro: "اكتشف كل مكوّن وحدّد المكونات التي يملكها فريقك: إنها « عدّتي ».",
    monKit: "عدّتي",
    dansMonKit: "في عدّتي",
    ajouterKit: "أملك هذا المكوّن",
    kitCompte: "{n} مكوّن في عدّتك",
    toutCocher: "تحديد الكل",
    toutDecocher: "إلغاء تحديد الكل",
    role: "الدور",
    broches: "المنافذ",
    precautions: "احتياطات",
    utiliseDans: "يُستعمل في المشاريع",
    composantIntrouvable: "هذا المكوّن غير موجود.",
    retourMateriel: "العودة إلى المعدات",
    voirFiche: "عرض البطاقة",

    parcoursTitre: "مساري",
    nomEquipe: "اسم الفريق",
    nomEquipePlaceholder: "مثال: روبوتات الأطلس",
    enregistrer: "حفظ",
    enregistre: "تم الحفظ!",
    equipeSansNom: "فريق بدون اسم",
    statEtapes: "خطوات منجزة",
    statQuiz: "اختبارات بدون خطأ",
    statDefis: "تحديات منجزة",
    badgesObtenus: "الأوسمة",
    badgeObtenu: "تم الحصول عليه",
    progressionNiveaux: "التقدم حسب المستوى",
    mesProjetsTermines: "المشاريع المنجزة",
    aucunProjetTermine: "لم تنجز أي مشروع بعد. انطلق!",
    reinitialiser: "إعادة تعيين تقدمي",
    confirmerReset: "هل أنت متأكد؟ سيتم حذف النقاط والأوسمة والخطوات والعدّة. لا يمكن التراجع عن هذا.",
    ouiEffacer: "نعم، احذف كل شيء",
    annuler: "إلغاء",
    resetFait: "تمت إعادة التعيين.",
    nouveauBadge: "وسام جديد!",
    super: "رائع!",

    creditsTitre: "المصادر",
    creditsIntro: "صور المعدات مأخوذة من ويكيميديا كومنز ومستعملة حسب رخصتها الحرة. شكرا لأصحابها!",
    creditsAucun: "لا توجد أي صورة خارجية مستعملة حاليا.",
    auteur: "المؤلف",
    licence: "الرخصة",
    source: "المصدر",
    voirSource: "عرض في ويكيميديا كومنز",
    creditsIllustrations: "الرسوم والأغلفة ومخططات التوصيل: روبولاب.",
    creditsOutils: "تلوين الشفرة: Prism.js · الخط: Cairo و Nunito (Google Fonts) · المحاكاة: Wokwi.",
    creditsInspiration: "بعض المحتويات مستوحاة من موارد تكوينية في الروبوتيك.",

    kitFormation: "عُدّة التكوين",
    kitFormationAide: "تحديد معدات العُدّة المستعملة خلال الحصص بالضبط",
    kitFormationOk: "تم تحديد معدات عُدّة التكوين.",

    programmeTitre: "البرنامج في 13 حصة",
    programmeIntro: "مسار كامل من 13 حصة مدة كل منها ساعتان، من أول مصباح إلى الروبوت المستقل. كل حصة تحيل إلى بطاقات الأساسيات وإلى مشاريع روبولاب.",
    voirProgramme: "عرض البرنامج حسب الحصص",
    seance: "الحصة",
    heures: "س",
    seanceMateriel: "المعدات",
    seanceBases: "للمراجعة في الأساسيات",
    seanceActivites: "سير الحصة",
    seanceProjets: "مشاريع روبولاب",

    pageIntrouvable: "الصفحة غير موجودة",
    retourAccueil: "العودة إلى الرئيسية",
    piedTexte: "روبولاب — تعلّم الروبوتيك وأنت تستمتع",
    installerApp: "ثبّت التطبيق",
    appInstallee: "تم تثبيت روبولاب! ستجده في الشاشة الرئيسية.",
    majDispo: "نسخة جديدة من روبولاب متاحة.",
    majBouton: "تحديث",
    stockageIndispo: "تنبيه: الحفظ غير متاح في هذا المتصفح (الوضع الخاص؟).",
    imageAlt: "صورة توضيحية"
  }
};

/* Langue courante ("fr" ou "ar"). Initialisée par RL.store au démarrage. */
RL.lang = "fr";

/**
 * Texte d'interface traduit. Les variables {x} sont remplacées par vars.x.
 * Exemple : RL.t("quizScore", {s: 3, n: 4})
 */
RL.t = function (cle, vars) {
  var dico = RL.TEXTES[RL.lang] || RL.TEXTES.fr;
  var texte = dico[cle];
  if (texte === undefined) texte = RL.TEXTES.fr[cle] || cle;
  if (vars) {
    Object.keys(vars).forEach(function (k) {
      texte = texte.split("{" + k + "}").join(vars[k]);
    });
  }
  return texte;
};

/**
 * Contenu bilingue venant des données : renvoie UNIQUEMENT obj.ar ou obj.fr
 * (jamais les deux). Accepte aussi une simple chaîne (contenu technique).
 */
RL.tx = function (obj) {
  if (obj === null || obj === undefined) return "";
  if (typeof obj === "string" || Array.isArray(obj)) return obj;
  var v = obj[RL.lang];
  return v !== undefined ? v : (obj.fr !== undefined ? obj.fr : "");
};

/** Applique la langue au document : lang, dir (rtl/ltr) et titre. */
RL.appliquerLangue = function () {
  var html = document.documentElement;
  html.setAttribute("lang", RL.lang);
  html.setAttribute("dir", RL.lang === "ar" ? "rtl" : "ltr");
};
