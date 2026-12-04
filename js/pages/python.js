/* =====================================================================
   RoboLab — page Parcours Python (#/python, #/python/<niveau>)
   Les 4 niveaux du parcours Python (ROBOLAB_PY_NIVEAUX) et leurs leçons
   (ROBOLAB_LECONS), avec la progression de chaque niveau.
   À faire AVANT la robotique : c'est le module préalable du programme.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

/** Points que rapporte une leçon (parties lues + quiz + exercice + leçon terminée). */
RL.pointsLecon = function (l) {
  var P = window.ROBOLAB_POINTS || {};
  return (l.parties || []).length * (P.etape || 5) + (l.quiz || []).length * (P.quiz_bonne_reponse || 10) +
    (l.exercice ? (P.exercice_reussi || 30) : 0) + (P.lecon_terminee || 20);
};

/** Niveau du parcours Python (id 1 à 4). */
RL.pyNiveau = function (id) {
  return (window.ROBOLAB_PY_NIVEAUX || []).filter(function (n) { return n.id === id; })[0] || null;
};

/** Carte d'une leçon (réutilisée par la page Programme). */
RL.carteLecon = function (l) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var n = RL.pyNiveau(l.niveau) || { couleur: "#2563eb" };
  var fini = s.leconTerminee(l.id);
  var pct = s.progressionLecon(l);
  var type = l.type === "pratique" ? t("pyTypePratique") : l.type === "projet" ? t("pyTypeProjet") : l.type === "carte" ? t("pyTypeCarte") : "";
  return '<a class="carte carte-lien carte-lecon' + (fini ? " finie" : "") + '" href="#/lecon/' + esc(l.id) + '" style="--c:' + esc(n.couleur) + '">' +
    '<div class="carte-lecon-haut"><span class="carte-lecon-emoji" aria-hidden="true">' + esc(l.emoji || "🐍") + "</span>" +
    '<span class="carte-lecon-num">' + esc(t("pyLecon")) + ' <bdi dir="ltr">' + l.niveau + "." + l.ordre + "</bdi></span>" +
    (fini ? '<span class="etiquette etiquette-vert">✔ ' + esc(t("termine")) + "</span>" : "") + "</div>" +
    '<div class="carte-pad carte-lecon-corps">' +
    (type ? '<span class="etiquette etiquette-orange">' + esc(type) + "</span>" : "") +
    "<h3>" + esc(tx(l.titre)) + "</h3><p>" + esc(tx(l.resume)) + "</p>" +
    '<div class="metas"><span>⏱️ ' + l.duree + " " + esc(t("min")) + "</span>" +
    '<span class="points-projet">⭐ ' + RL.pointsLecon(l) + " " + esc(t("pointsAbrev")) + "</span></div>" +
    (pct > 0 && !fini ? '<div class="carte-lecon-barre">' + ui.barre(pct, n.couleur, true) + "</div>" : "") +
    "</div></a>";
};

RL.pages.python = function (racine, param) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var niveaux = window.ROBOLAB_PY_NIVEAUX || [];
  var lecons = s.lecons();
  var filtre = parseInt(param, 10) || 0;
  var pct = s.progressionPython();
  var nbFinies = lecons.filter(function (l) { return s.leconTerminee(l.id); }).length;
  var prochaine = lecons.filter(function (l) { return !s.leconTerminee(l.id); })[0] || null;

  var html = '<header class="entete-page py-entete">' +
    '<span class="etiquette etiquette-orange">1️⃣ ' + esc(t("pyAvantRobotique")) + "</span>" +
    "<h1>🐍 " + esc(t("pyTitre")) + '</h1><p class="intro">' + esc(t("pyIntro")) + "</p></header>";

  /* --- Progression et bouton « Commencer / Continuer » --- */
  html += '<section class="carte carte-pad py-progression">' +
    '<div class="progression-chiffres">' +
    "<div><strong>" + pct + "%</strong><span>" + esc(t("pyProgression")) + "</span></div>" +
    '<div><strong dir="ltr">' + nbFinies + " / " + lecons.length + "</strong><span>" + esc(t("pyLeconsTerminees")) + "</span></div>" +
    '<div><strong dir="ltr">' + s.etat.pyExos.length + "</strong><span>" + esc(t("pyExosReussis")) + "</span></div></div>" +
    ui.barre(pct) +
    '<div class="py-actions">' +
    (prochaine
      ? '<a class="btn btn-orange" href="#/lecon/' + esc(prochaine.id) + '">' + esc(nbFinies ? t("continuer") : t("pyCommencerParcours")) + " : " + esc(tx(prochaine.titre)) + ' <span class="fleche">→</span></a>'
      : '<span class="succes">🏆 ' + esc(t("pyParcoursFini")) + '</span> <a class="btn btn-bleu" href="#/projets">🤖 ' + esc(t("pyVersRobotique")) + ' <span class="fleche">→</span></a>') +
    "</div></section>";

  /* --- Comment ça marche : exécuteur et PyCharm --- */
  html += '<div class="info py-info">▶️ ' + esc(t("pyInfoExecuteur")) + " " + esc(t("pyInfoPycharm")) +
    ' <a href="#/lecon/py-installer">💻 ' + esc(t("pyVoirInstallation")) + "</a></div>";

  /* --- Filtres par niveau --- */
  html += '<div class="filtres" role="group">' +
    '<button type="button" class="filtre" data-niv="0" aria-pressed="' + (filtre === 0) + '">' + esc(t("tous")) + "</button>" +
    niveaux.map(function (n) {
      return '<button type="button" class="filtre" data-niv="' + n.id + '" aria-pressed="' + (filtre === n.id) + '">' + esc(n.emoji) + " " + esc(tx(n.nom)) + "</button>";
    }).join("") + "</div>";

  /* --- Les niveaux et leurs leçons --- */
  niveaux.forEach(function (n) {
    if (filtre && filtre !== n.id) return;
    var liste = lecons.filter(function (l) { return l.niveau === n.id; }).sort(function (a, b) { return a.ordre - b.ordre; });
    var pn = s.progressionPyNiveau(n.id);
    html += '<section class="section py-niveau" style="--c:' + esc(n.couleur) + '">' +
      '<div class="py-niveau-entete carte carte-pad">' +
      '<div class="section-titre"><span class="icone">' + esc(n.emoji) + "</span><div><span class=\"carte-niveau-num\">" + esc(t("niveau")) + " " + n.id + "</span><h2>" + esc(tx(n.nom)) + "</h2></div></div>" +
      "<p>" + esc(tx(n.description)) + "</p>" +
      (n.notions ? '<div class="seance-liens">' + (tx(n.notions) || []).map(function (x) { return '<span class="etiquette" dir="auto">' + esc(x) + "</span>"; }).join("") + "</div>" : "") +
      '<div class="barre-legende"><span>' + liste.length + " " + esc(t("pyLecons")) + "</span><span>" + pn + "%</span></div>" + ui.barre(pn, n.couleur, true) +
      "</div>" +
      '<div class="grille grille-3">' + liste.map(RL.carteLecon).join("") + "</div></section>";
  });

  racine.innerHTML = html;

  racine.querySelectorAll("[data-niv]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-niv");
      location.hash = v === "0" ? "#/python" : "#/python/" + v;
    });
  });
};
