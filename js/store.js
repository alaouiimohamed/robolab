/* =====================================================================
   RoboLab — store.js
   Sauvegarde de la progression dans localStorage (avec try/catch),
   calcul des points, des progressions et des badges.
   ===================================================================== */
window.RL = window.RL || {};

RL.store = (function () {
  var CLE = "robolab_progression_v1";
  var CLE_LANGUE = "robolab_langue";
  var stockageOk = true;

  /** État vide (nouvelle équipe). */
  function etatInitial() {
    return {
      equipe: "",     // nom de l'équipe
      kit: [],        // ids du matériel possédé
      etapes: {},     // { idProjet: [index des étapes terminées] }
      quiz: {},       // PREMIÈRE tentative (seule comptée pour les points) : { idProjet: { indexQuestion: indexChoix } }
      quizEssai: {},  // tentative en cours après « Recommencer » : même format (absent = 1re tentative)
      quizParfaits: [], // ids des projets dont un quiz a été parfait, à n'importe quelle tentative
      defis: [],      // ids des projets dont le défi est réussi
      termines: [],   // ids des projets terminés
      badges: [],     // ids des badges déjà obtenus (pour l'animation)
      // Parcours Python (les parties lues et le quiz d'une leçon utilisent etapes / quiz ci-dessus,
      // avec l'id de la leçon : « py-print », « py-boucle-for »...)
      pyExos: [],     // ids des leçons dont l'exercice est réussi
      pyTermines: []  // ids des leçons terminées
    };
  }
  var CLE_CODE = "robolab_python_code_v1";   // code écrit par l'élève dans chaque exercice (à part : plus volumineux)

  var etat = etatInitial();

  /** Lecture sécurisée (localStorage peut être bloqué en mode privé). */
  function charger() {
    try {
      var brut = window.localStorage.getItem(CLE);
      if (brut) {
        var lu = JSON.parse(brut);
        var base = etatInitial();
        Object.keys(base).forEach(function (k) {
          if (lu[k] !== undefined && typeof lu[k] === typeof base[k]) base[k] = lu[k];
        });
        etat = base;
      }
    } catch (e) {
      stockageOk = false;
      etat = etatInitial();
    }
  }

  function sauver() {
    try {
      window.localStorage.setItem(CLE, JSON.stringify(etat));
    } catch (e) {
      stockageOk = false;
    }
  }

  /* ---------- Langue ---------- */
  function lireLangue() {
    try {
      var l = window.localStorage.getItem(CLE_LANGUE);
      if (l === "ar" || l === "fr") return l;
    } catch (e) { stockageOk = false; }
    return "fr";
  }
  function ecrireLangue(l) {
    try { window.localStorage.setItem(CLE_LANGUE, l); } catch (e) { stockageOk = false; }
  }

  /* ---------- Raccourcis vers les données ---------- */
  function projets() { return window.ROBOLAB_PROJETS || []; }
  function disponibles() {
    return projets().filter(function (p) { return p.statut === "disponible"; });
  }
  function projetParId(id) {
    return projets().filter(function (p) { return p.id === id; })[0] || null;
  }
  function pts() {
    var b = window.ROBOLAB_POINTS || { etape: 5, quiz_bonne_reponse: 10, projet_termine: 50, defi: 30 };
    if (b.exercice_reussi === undefined) b.exercice_reussi = 30;
    if (b.lecon_terminee === undefined) b.lecon_terminee = 20;
    return b;
  }

  /* ---------- Parcours Python ---------- */
  function lecons() { return window.ROBOLAB_LECONS || []; }
  function leconParId(id) {
    return lecons().filter(function (l) { return l.id === id; })[0] || null;
  }
  function exoReussi(id) { return etat.pyExos.indexOf(id) !== -1; }
  function validerExo(id) {
    if (!exoReussi(id)) { etat.pyExos.push(id); sauver(); return true; }
    return false;
  }
  function leconTerminee(id) { return etat.pyTermines.indexOf(id) !== -1; }
  function terminerLecon(id) {
    if (!leconTerminee(id)) { etat.pyTermines.push(id); sauver(); }
  }
  /** Une leçon peut être terminée quand toutes ses parties sont lues et son exercice réussi. */
  function leconPrete(l) {
    return etapesFaites(l.id).length >= (l.parties || []).length && (!l.exercice || exoReussi(l.id));
  }
  /** Progression d'une leçon : parties lues + exercice + quiz répondu + validation. */
  function progressionLecon(l) {
    if (leconTerminee(l.id)) return 100;
    var nP = (l.parties || []).length, nQ = (l.quiz || []).length, nE = l.exercice ? 1 : 0;
    var total = nP + nQ + nE + 1;
    var fait = etapesFaites(l.id).length + Object.keys(reponsesQuiz(l.id)).length + (exoReussi(l.id) ? 1 : 0);
    return Math.min(99, Math.round((fait / total) * 100));
  }
  function leconCommencee(l) {
    return etapesFaites(l.id).length > 0 || Object.keys(reponsesQuiz(l.id)).length > 0 || exoReussi(l.id);
  }
  function progressionPyNiveau(n) {
    var liste = lecons().filter(function (l) { return l.niveau === n; });
    if (!liste.length) return 0;
    return Math.round(liste.filter(function (l) { return leconTerminee(l.id); }).length / liste.length * 100);
  }
  function progressionPython() {
    var liste = lecons();
    if (!liste.length) return 0;
    return Math.round(liste.filter(function (l) { return leconTerminee(l.id); }).length / liste.length * 100);
  }
  /** Exercices réussis grâce à la vérification automatique (badge « Codeur autonome »). */
  function nbExosAuto() {
    return lecons().filter(function (l) {
      return l.exercice && l.exercice.tests && l.exercice.tests.length && exoReussi(l.id);
    }).length;
  }

  /* Code de l'élève, gardé pour chaque exercice */
  function lireCode(id) {
    try {
      var tout = JSON.parse(window.localStorage.getItem(CLE_CODE) || "{}");
      return typeof tout[id] === "string" ? tout[id] : null;
    } catch (e) { return null; }
  }
  function ecrireCode(id, code) {
    try {
      var tout = JSON.parse(window.localStorage.getItem(CLE_CODE) || "{}");
      if (code === null) delete tout[id]; else tout[id] = code;
      window.localStorage.setItem(CLE_CODE, JSON.stringify(tout));
    } catch (e) { stockageOk = false; }
  }

  /* ---------- Étapes ---------- */
  function etapesFaites(idProjet) { return etat.etapes[idProjet] || []; }
  function etapeFaite(idProjet, i) { return etapesFaites(idProjet).indexOf(i) !== -1; }
  function basculerEtape(idProjet, i) {
    var liste = etapesFaites(idProjet).slice();
    var pos = liste.indexOf(i);
    if (pos === -1) liste.push(i); else liste.splice(pos, 1);
    etat.etapes[idProjet] = liste;
    sauver();
    return pos === -1; // true = vient d'être cochée
  }
  function totalEtapesFaites() {
    var n = 0;
    Object.keys(etat.etapes).forEach(function (k) { n += etat.etapes[k].length; });
    return n;
  }

  /* ---------- Quiz ----------
     - etat.quiz      : réponses de la 1re tentative → points (jamais effacées par « Recommencer »)
     - etat.quizEssai : réponses de la tentative en cours, après « Recommencer »
     - etat.quizParfaits : projets dont au moins une tentative est parfaite → badge « Cerveau » */
  /** Réponses de la PREMIÈRE tentative (utilisées pour les points). */
  function reponsesQuiz(idProjet) { return etat.quiz[idProjet] || {}; }
  /** Vrai si l'élève est en train de refaire le quiz. */
  function enNouvelEssai(idProjet) { return etat.quizEssai[idProjet] !== undefined; }
  /** Réponses de la tentative affichée (en cours). */
  function reponsesActuelles(idProjet) {
    return enNouvelEssai(idProjet) ? etat.quizEssai[idProjet] : reponsesQuiz(idProjet);
  }
  /** Compte les bonnes réponses d'un jeu de réponses. */
  function compter(p, r) {
    var s = 0;
    (p.quiz || []).forEach(function (q, i) { if (r[i] === q.bonne) s++; });
    return s;
  }
  /**
   * Enregistre une réponse dans la tentative en cours (une seule réponse par question).
   * Renvoie { ok, premiereTentative } : les points ne comptent qu'à la 1re tentative.
   */
  function repondre(p, iQuestion, iChoix) {
    var essai = enNouvelEssai(p.id);
    var r = essai ? etat.quizEssai[p.id] : (etat.quiz[p.id] || {});
    if (r[iQuestion] !== undefined) return { ok: false, premiereTentative: !essai };
    r[iQuestion] = iChoix;
    if (essai) etat.quizEssai[p.id] = r; else etat.quiz[p.id] = r;
    // tentative complète et parfaite → mémorisée pour le badge « Cerveau »
    var n = (p.quiz || []).length;
    if (n && Object.keys(r).length === n && compter(p, r) === n && etat.quizParfaits.indexOf(p.id) === -1) {
      etat.quizParfaits.push(p.id);
    }
    sauver();
    return { ok: true, premiereTentative: !essai };
  }
  /** Démarre une nouvelle tentative (la 1re tentative reste enregistrée pour les points). */
  function recommencerQuiz(idProjet) {
    etat.quizEssai[idProjet] = {};
    sauver();
  }
  /** Bonnes réponses de la 1re tentative (points). */
  function scoreQuiz(p) { return compter(p, reponsesQuiz(p.id)); }
  /** Bonnes réponses de la tentative en cours (affichage). */
  function scoreActuel(p) { return compter(p, reponsesActuelles(p.id)); }
  /** Vrai si le quiz a été réussi sans faute à au moins une tentative. */
  function quizParfait(p) {
    var n = (p.quiz || []).length;
    if (!n) return false;
    return etat.quizParfaits.indexOf(p.id) !== -1 || compter(p, reponsesQuiz(p.id)) === n;
  }
  /** Quiz parfaits : projets ET leçons Python (badge « Cerveau »). */
  function nbQuizParfaits() {
    return disponibles().filter(quizParfait).length + lecons().filter(quizParfait).length;
  }

  /* ---------- Défis et projets ---------- */
  function defiReussi(id) { return etat.defis.indexOf(id) !== -1; }
  function validerDefi(id) {
    if (!defiReussi(id)) { etat.defis.push(id); sauver(); }
  }
  function estTermine(id) { return etat.termines.indexOf(id) !== -1; }
  function terminerProjet(id) {
    if (!estTermine(id)) { etat.termines.push(id); sauver(); }
  }

  /* ---------- Points ---------- */
  function points() {
    var b = pts(), total = 0;
    total += totalEtapesFaites() * b.etape;
    disponibles().forEach(function (p) { total += scoreQuiz(p) * b.quiz_bonne_reponse; });
    total += etat.termines.length * b.projet_termine;
    total += etat.defis.length * b.defi;
    // Parcours Python (les parties lues sont déjà comptées avec les étapes)
    lecons().forEach(function (l) { total += scoreQuiz(l) * b.quiz_bonne_reponse; });
    total += etat.pyExos.length * b.exercice_reussi;
    total += etat.pyTermines.length * b.lecon_terminee;
    return total;
  }

  /* ---------- Progressions (0 à 100) ---------- */
  /** Progression d'un projet : étapes + quiz répondus + validation finale. */
  function progressionProjet(p) {
    if (estTermine(p.id)) return 100;
    var nE = (p.etapes || []).length, nQ = (p.quiz || []).length;
    var total = nE + nQ + 1;
    var fait = etapesFaites(p.id).length + Object.keys(reponsesQuiz(p.id)).length;
    return Math.min(99, Math.round((fait / total) * 100));
  }
  function projetCommence(p) {
    return etapesFaites(p.id).length > 0 || Object.keys(reponsesQuiz(p.id)).length > 0;
  }
  /** Progression d'un niveau = part de ses projets disponibles terminés. */
  function progressionNiveau(idNiveau) {
    var liste = disponibles().filter(function (p) { return p.niveau === idNiveau; });
    if (!liste.length) return 0;
    var faits = liste.filter(function (p) { return estTermine(p.id); }).length;
    return Math.round((faits / liste.length) * 100);
  }
  function progressionGlobale() {
    var liste = disponibles();
    if (!liste.length) return 0;
    var faits = liste.filter(function (p) { return estTermine(p.id); }).length;
    return Math.round((faits / liste.length) * 100);
  }

  /* ---------- Kit ---------- */
  function dansKit(id) { return etat.kit.indexOf(id) !== -1; }
  function basculerKit(id) {
    var pos = etat.kit.indexOf(id);
    if (pos === -1) etat.kit.push(id); else etat.kit.splice(pos, 1);
    sauver();
  }
  function definirKit(liste) { etat.kit = liste.slice(); sauver(); }
  /** Liste des ids de matériel du projet absents du kit. */
  function manquants(p) {
    return (p.materiel || []).filter(function (m) { return !dansKit(m.id); }).map(function (m) { return m.id; });
  }
  function realisable(p) { return manquants(p).length === 0; }

  /* ---------- Badges ---------- */
  /** Vérifie si la règle d'un badge est remplie avec l'état actuel. */
  function regleRemplie(badge) {
    var r = badge.regle || {};
    switch (r.type) {
      case "etapes": return totalEtapesFaites() >= r.valeur;
      case "niveau":
        var l = disponibles().filter(function (p) { return p.niveau === r.valeur; });
        return l.length > 0 && l.every(function (p) { return estTermine(p.id); });
      case "niveau_un":
        return disponibles().some(function (p) { return p.niveau === r.valeur && estTermine(p.id); });
      case "quiz_parfaits": return nbQuizParfaits() >= r.valeur;
      case "defis": return etat.defis.length >= r.valeur;
      case "projets": // tous les projets listés (ids) sont terminés
        return (r.valeur || []).length > 0 && r.valeur.every(function (id) { return estTermine(id); });
      /* Parcours Python */
      case "py_lecons": return etat.pyTermines.length >= r.valeur;
      case "py_niveau":
        var ln = lecons().filter(function (l) { return l.niveau === r.valeur; });
        return ln.length > 0 && ln.every(function (l) { return leconTerminee(l.id); });
      case "py_niveau_un":
        return lecons().some(function (l) { return l.niveau === r.valeur && leconTerminee(l.id); });
      case "py_liste": // toutes les leçons listées (ids) sont terminées
        return (r.valeur || []).length > 0 && r.valeur.every(function (id) { return leconTerminee(id); });
      case "py_exos_auto": return nbExosAuto() >= r.valeur;
      case "tous":
        var d = disponibles();
        return d.length > 0 && d.every(function (p) { return estTermine(p.id); });
      default: return false;
    }
  }
  function badgeObtenu(id) { return etat.badges.indexOf(id) !== -1; }
  /**
   * Compare les règles à l'état : enregistre et renvoie les NOUVEAUX badges.
   * Un badge obtenu reste acquis.
   */
  function verifierBadges() {
    var nouveaux = [];
    (window.ROBOLAB_BADGES || []).forEach(function (b) {
      if (!badgeObtenu(b.id) && regleRemplie(b)) {
        etat.badges.push(b.id);
        nouveaux.push(b);
      }
    });
    if (nouveaux.length) sauver();
    return nouveaux;
  }

  /* ---------- Équipe et remise à zéro ---------- */
  function equipe() { return etat.equipe; }
  function definirEquipe(nom) { etat.equipe = String(nom || "").trim().slice(0, 60); sauver(); }
  function reinitialiser() {
    etat = etatInitial();
    sauver();
    try { window.localStorage.removeItem(CLE_CODE); } catch (e) { /* stockage bloqué */ }
  }

  charger();

  return {
    get etat() { return etat; },
    stockageOk: function () { return stockageOk; },
    lireLangue: lireLangue, ecrireLangue: ecrireLangue,
    projets: projets, disponibles: disponibles, projetParId: projetParId,
    etapesFaites: etapesFaites, etapeFaite: etapeFaite, basculerEtape: basculerEtape,
    totalEtapesFaites: totalEtapesFaites,
    reponsesQuiz: reponsesQuiz, reponsesActuelles: reponsesActuelles, enNouvelEssai: enNouvelEssai,
    repondre: repondre, recommencerQuiz: recommencerQuiz, scoreQuiz: scoreQuiz, scoreActuel: scoreActuel,
    quizParfait: quizParfait, nbQuizParfaits: nbQuizParfaits,
    defiReussi: defiReussi, validerDefi: validerDefi,
    estTermine: estTermine, terminerProjet: terminerProjet,
    points: points, progressionProjet: progressionProjet, projetCommence: projetCommence,
    progressionNiveau: progressionNiveau, progressionGlobale: progressionGlobale,
    dansKit: dansKit, basculerKit: basculerKit, definirKit: definirKit,
    manquants: manquants, realisable: realisable,
    regleRemplie: regleRemplie, badgeObtenu: badgeObtenu, verifierBadges: verifierBadges,
    equipe: equipe, definirEquipe: definirEquipe, reinitialiser: reinitialiser,
    lecons: lecons, leconParId: leconParId, exoReussi: exoReussi, validerExo: validerExo,
    leconTerminee: leconTerminee, terminerLecon: terminerLecon, leconPrete: leconPrete,
    progressionLecon: progressionLecon, leconCommencee: leconCommencee,
    progressionPyNiveau: progressionPyNiveau, progressionPython: progressionPython,
    nbExosAuto: nbExosAuto, lireCode: lireCode, ecrireCode: ecrireCode
  };
})();
