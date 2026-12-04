/* =====================================================================
   RoboLab — page Mon parcours (#/parcours)
   Nom de l'équipe, points, statistiques, badges (obtenus en couleur,
   les autres grisés avec leur condition), progression par niveau,
   projets terminés et réinitialisation (confirmation dans la page).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.parcours = function (racine) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var badges = window.ROBOLAB_BADGES || [];
  var termines = s.disponibles().filter(function (p) { return s.estTermine(p.id); });

  var html = '<header class="entete-page"><h1>🏅 ' + esc(t("parcoursTitre")) + "</h1></header>";

  /* --- Équipe et points --- */
  html += '<section class="carte carte-pad equipe">' +
    '<div class="equipe-score"><span class="equipe-etoile">⭐</span><div><strong>' + s.points() + "</strong><span>" + esc(t("points")) + "</span></div></div>" +
    '<form class="equipe-form" id="form-equipe">' +
    '<label for="nom-equipe">' + esc(t("nomEquipe")) + "</label>" +
    '<div class="equipe-champ"><input id="nom-equipe" type="text" maxlength="60" autocomplete="off" placeholder="' + esc(t("nomEquipePlaceholder")) + '" value="' + esc(s.equipe()) + '">' +
    '<button type="submit" class="btn btn-bleu btn-petit">' + esc(t("enregistrer")) + "</button></div></form>" +
    "</section>";

  /* --- Statistiques --- */
  html += '<section class="grille grille-4 stats">' +
    stat("🏁", termines.length + " / " + s.disponibles().length, t("projetsTermines")) +
    stat("📋", s.totalEtapesFaites(), t("statEtapes")) +
    stat("🧠", s.nbQuizParfaits(), t("statQuiz")) +
    stat("🚀", s.etat.defis.length, t("statDefis")) +
    "</section>";

  /* --- Progression --- */
  var pg = s.progressionGlobale();
  html += '<section class="section carte carte-pad"><div class="section-titre"><span class="icone">📈</span><h2>' + esc(t("progressionNiveaux")) + "</h2></div>" +
    '<div class="barre-legende"><span>' + esc(t("progressionGlobale")) + "</span><span>" + pg + "%</span></div>" + ui.barre(pg) +
    '<div class="niveaux-barres">' + (window.ROBOLAB_NIVEAUX || []).map(function (n) {
      var pn = s.progressionNiveau(n.id);
      return '<div><div class="barre-legende"><span>' + esc(n.emoji) + " " + esc(tx(n.nom)) + "</span><span>" + pn + "%</span></div>" + ui.barre(pn, n.couleur, true) + "</div>";
    }).join("") + "</div></section>";

  /* --- Parcours Python --- */
  var lecons = s.lecons();
  if (lecons.length) {
    var pp = s.progressionPython();
    html += '<section class="section carte carte-pad"><div class="section-titre"><span class="icone">🐍</span><h2>' + esc(t("pyProgression")) + "</h2></div>" +
      '<div class="barre-legende"><span><bdi dir="ltr">' + lecons.filter(function (l) { return s.leconTerminee(l.id); }).length + " / " + lecons.length + "</bdi> " + esc(t("pyLeconsTerminees")) +
      " · <bdi dir=\"ltr\">" + s.etat.pyExos.length + "</bdi> " + esc(t("pyExosReussis")) + "</span><span>" + pp + "%</span></div>" + ui.barre(pp, "#16a34a") +
      '<div class="niveaux-barres">' + (window.ROBOLAB_PY_NIVEAUX || []).map(function (n) {
        var pn = s.progressionPyNiveau(n.id);
        return '<div><div class="barre-legende"><a href="#/python/' + n.id + '">' + esc(n.emoji) + " " + esc(tx(n.nom)) + "</a><span>" + pn + "%</span></div>" + ui.barre(pn, n.couleur, true) + "</div>";
      }).join("") + "</div></section>";
  }

  /* --- Badges --- */
  html += '<section class="section"><div class="section-titre"><span class="icone">🏆</span><h2>' + esc(t("badgesObtenus")) +
    ' <span class="texte-doux" dir="ltr">(' + s.etat.badges.length + "/" + badges.length + ")</span></h2></div>" +
    '<div class="grille grille-4 badges">' + badges.map(function (b) {
      var ok = s.badgeObtenu(b.id);
      return '<div class="carte badge' + (ok ? " obtenu" : "") + '">' +
        '<div class="badge-emoji">' + esc(b.emoji) + "</div>" +
        "<h3>" + esc(tx(b.nom)) + "</h3>" +
        "<p>" + esc(tx(b.condition)) + "</p>" +
        (ok ? '<span class="etiquette etiquette-vert">✔ ' + esc(t("badgeObtenu")) + "</span>" : '<span class="etiquette etiquette-gris">🔒</span>') +
        "</div>";
    }).join("") + "</div></section>";

  /* --- Projets terminés --- */
  html += '<section class="section"><div class="section-titre"><span class="icone">✅</span><h2>' + esc(t("mesProjetsTermines")) + "</h2></div>" +
    (termines.length ? '<div class="grille grille-3">' + termines.map(RL.carteProjet).join("") + "</div>"
      : '<div class="vide">' + esc(t("aucunProjetTermine")) + '<br><br><a class="btn btn-orange" href="#/projets">' + esc(t("voirProjets")) + "</a></div>") +
    "</section>";

  /* --- Réinitialisation --- */
  html += '<section class="section reset" id="zone-reset">' +
    '<button type="button" class="btn btn-danger" id="btn-reset">🗑️ ' + esc(t("reinitialiser")) + "</button>" +
    '<div class="confirmation" id="confirmation" hidden role="alertdialog" aria-labelledby="txt-confirm">' +
    '<p id="txt-confirm"><strong>⚠️ ' + esc(t("confirmerReset")) + "</strong></p>" +
    '<div class="confirmation-boutons"><button type="button" class="btn btn-danger plein" id="btn-oui">' + esc(t("ouiEffacer")) + "</button>" +
    '<button type="button" class="btn btn-contour" id="btn-non">' + esc(t("annuler")) + "</button></div></div></section>";

  racine.innerHTML = html;

  /* --- Événements --- */
  racine.querySelector("#form-equipe").addEventListener("submit", function (e) {
    e.preventDefault();
    s.definirEquipe(racine.querySelector("#nom-equipe").value);
    ui.toast(t("enregistre"));
  });

  var conf = racine.querySelector("#confirmation");
  var btnReset = racine.querySelector("#btn-reset");
  btnReset.addEventListener("click", function () {
    conf.hidden = false;
    btnReset.hidden = true;
    racine.querySelector("#btn-non").focus();
  });
  racine.querySelector("#btn-non").addEventListener("click", function () {
    conf.hidden = true;
    btnReset.hidden = false;
  });
  racine.querySelector("#btn-oui").addEventListener("click", function () {
    s.reinitialiser();
    RL.app.majEntete();
    ui.toast(t("resetFait"));
    RL.router.afficher(false);
  });

  function stat(emoji, valeur, label) {
    return '<div class="carte carte-pad stat"><span class="stat-emoji">' + emoji + '</span><strong dir="ltr">' + esc(valeur) + "</strong><span>" + esc(label) + "</span></div>";
  }
};
