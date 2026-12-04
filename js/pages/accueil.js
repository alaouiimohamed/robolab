/* =====================================================================
   RoboLab — page Accueil (#/accueil)
   Titre, accroche, bouton « Commencer », progression globale,
   les 4 niveaux en cartes et le prochain projet conseillé.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.accueil = function (racine) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store;
  var dispo = s.disponibles();
  var nbFaits = dispo.filter(function (p) { return s.estTermine(p.id); }).length;
  var pct = s.progressionGlobale();

  // Prochain projet conseillé : le premier disponible non terminé
  var prochain = dispo.filter(function (p) { return !s.estTermine(p.id); })[0] || null;
  var dejaCommence = s.totalEtapesFaites() > 0 || nbFaits > 0;
  var cible = prochain ? "#/projet/" + prochain.id : "#/projets";

  var html = "";

  /* --- Bandeau principal --- */
  html +=
    '<section class="heros">' +
    '<div class="heros-texte">' +
    '<span class="heros-surtitre">' + esc(t("accueilSurtitre")) + "</span>" +
    "<h1>" + esc(t("accueilTitre")) + "</h1>" +
    '<p class="heros-accroche">' + esc(t("accueilAccroche")) + "</p>" +
    '<div class="heros-boutons">' +
    '<a class="btn btn-orange btn-large" href="' + cible + '">' + esc(dejaCommence ? t("continuer") : t("commencer")) + ' <span class="fleche">→</span></a>' +
    '<a class="btn btn-contour btn-large" href="#/projets">' + esc(t("voirProjets")) + "</a>" +
    "</div></div>" +
    '<div class="heros-image" aria-hidden="true">' +
    '<img src="assets/images/projets/robot-evite-obstacles/couverture.svg" alt="">' +
    "</div></section>";

  /* --- Parcours Python : à faire avant la robotique --- */
  var lecons = s.lecons();
  if (lecons.length) {
    var pyFinies = lecons.filter(function (l) { return s.leconTerminee(l.id); }).length;
    var pyPct = s.progressionPython();
    var pyProchaine = lecons.filter(function (l) { return !s.leconTerminee(l.id); })[0];
    html += '<section class="carte carte-pad accueil-python">' +
      "<div><h2>" + esc(t("accueilPyTitre")) + "</h2><p>" + esc(t("accueilPyTexte")) + "</p>" +
      (pyFinies ? '<div class="barre-legende" style="margin-top:10px"><span>' + esc(t("pyProgression")) + '</span><span dir="ltr">' + pyFinies + " / " + lecons.length + "</span></div>" + ui.barre(pyPct, "#16a34a", true) : "") +
      "</div>" +
      '<a class="btn btn-vert btn-large" href="' + (pyProchaine ? "#/lecon/" + esc(pyProchaine.id) : "#/python") + '">🐍 ' +
      esc(pyFinies ? t("continuer") : t("pyCommencerParcours")) + ' <span class="fleche">→</span></a></section>';
  }

  /* --- Progression globale --- */
  html +=
    '<section class="carte carte-pad progression-accueil">' +
    '<div class="progression-chiffres">' +
    '<div><strong>' + pct + '%</strong><span>' + esc(t("progressionGlobale")) + "</span></div>" +
    '<div><strong dir="ltr">' + nbFaits + " / " + dispo.length + "</strong><span>" + esc(t("projetsTermines")) + "</span></div>" +
    '<div><strong>' + s.points() + "</strong><span>" + esc(t("points")) + "</span></div>" +
    '<div><strong dir="ltr">' + s.etat.badges.length + " / " + (window.ROBOLAB_BADGES || []).length + "</strong><span>" + esc(t("badges")) + "</span></div>" +
    "</div>" + ui.barre(pct) + "</section>";

  /* --- Les 4 niveaux --- */
  html += '<section class="section"><div class="section-titre"><span class="icone">🗺️</span><h2>' + esc(t("lesNiveaux")) + "</h2></div>" +
    '<div class="grille grille-4">';
  (window.ROBOLAB_NIVEAUX || []).forEach(function (n) {
    var nbProj = dispo.filter(function (p) { return p.niveau === n.id; }).length;
    var pn = s.progressionNiveau(n.id);
    html +=
      '<a class="carte carte-lien carte-niveau" href="#/projets/' + n.id + '" style="--c:' + esc(n.couleur) + '">' +
      '<div class="carte-niveau-haut"><span class="carte-niveau-emoji">' + esc(n.emoji) + "</span>" +
      '<span class="carte-niveau-num">' + esc(t("niveau")) + " " + n.id + "</span></div>" +
      "<h3>" + esc(RL.tx(n.nom)) + "</h3>" +
      "<p>" + esc(RL.tx(n.description)) + "</p>" +
      '<div class="carte-niveau-bas"><div class="barre-legende"><span>' + nbProj + " " + esc(t("navProjets").toLowerCase()) + "</span><span>" + pn + "%</span></div>" +
      ui.barre(pn, n.couleur, true) + "</div></a>";
  });
  html += "</div></section>";

  /* --- Prochain projet --- */
  html += '<section class="section"><div class="section-titre"><span class="icone">🎯</span><h2>' + esc(t("prochainProjet")) + "</h2></div>";
  if (prochain) {
    html +=
      '<a class="carte carte-lien prochain" href="#/projet/' + prochain.id + '">' +
      ui.img(prochain.images.couverture, RL.tx(prochain.titre), "prochain-image") +
      '<div class="carte-pad">' + ui.pastilleNiveau(prochain.niveau) +
      "<h3>" + esc(RL.tx(prochain.titre)) + "</h3><p>" + esc(RL.tx(prochain.resume)) + "</p>" +
      '<span class="btn btn-bleu">' + esc(s.projetCommence(prochain) ? t("continuer") : t("commencer")) + ' <span class="fleche">→</span></span>' +
      "</div></a>";
  } else {
    html += '<div class="succes">🏆 ' + esc(t("toutTermine")) + "</div>";
  }
  html += "</section>";

  /* --- Comment ça marche --- */
  html += '<section class="section"><div class="section-titre"><span class="icone">💡</span><h2>' + esc(t("commentCaMarche")) + "</h2></div>" +
    '<div class="grille grille-3">' +
    [["1", "🧩", "etape1Titre", "etape1Texte"], ["2", "🔌", "etape2Titre", "etape2Texte"], ["3", "🏅", "etape3Titre", "etape3Texte"]].map(function (e) {
      return '<div class="carte carte-pad etape-accueil"><span class="etape-accueil-num">' + e[0] + "</span>" +
        '<span class="etape-accueil-emoji">' + e[1] + "</span><h3>" + esc(t(e[2])) + "</h3><p>" + esc(t(e[3])) + "</p></div>";
    }).join("") + "</div>" +
    '<p class="centre"><a class="btn btn-contour" href="#/programme">🗓️ ' + esc(t("voirProgramme")) + "</a></p></section>";

  racine.innerHTML = html;
};

/* Page affichée pour une adresse inconnue */
RL.pages.introuvable = function (racine) {
  racine.innerHTML = '<div class="vide"><h1>🤖 ' + RL.ui.esc(RL.t("pageIntrouvable")) + "</h1>" +
    '<a class="btn btn-bleu" href="#/accueil">' + RL.ui.esc(RL.t("retourAccueil")) + "</a></div>";
};
