/* =====================================================================
   RoboLab — page Niveaux (#/niveaux)
   Pour chaque niveau : description, notions, barre de progression
   et liste de ses projets (disponibles ou « bientôt »).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.niveaux = function (racine) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store;

  var html = '<header class="entete-page"><h1>🗺️ ' + esc(t("niveauxTitre")) + '</h1><p class="intro">' + esc(t("niveauxIntro")) + "</p></header>";

  (window.ROBOLAB_NIVEAUX || []).forEach(function (n) {
    var projets = s.projets().filter(function (p) { return p.niveau === n.id; })
      .sort(function (a, b) { return a.ordre - b.ordre; });
    var pct = s.progressionNiveau(n.id);
    var notions = RL.tx(n.notions) || [];

    html +=
      '<section class="carte niveau-bloc" style="--c:' + ui.couleurNiveau(n) + '">' +
      '<div class="niveau-bloc-entete">' +
      '<span class="niveau-bloc-emoji">' + esc(n.emoji) + "</span>" +
      "<div><span class=\"niveau-bloc-num\">" + esc(t("niveau")) + " " + n.id + "</span>" +
      "<h2>" + esc(RL.tx(n.nom)) + "</h2></div></div>" +
      '<div class="carte-pad">' +
      "<p>" + esc(RL.tx(n.description)) + "</p>" +
      '<div class="barre-legende"><span>' + esc(t("progressionGlobale")) + "</span><span>" + pct + "%</span></div>" +
      ui.barre(pct, ui.couleurNiveau(n)) +
      "<h3 class=\"sous-titre\">" + esc(t("notions")) + "</h3>" +
      '<ul class="notions">' + notions.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      "<h3 class=\"sous-titre\">" + esc(t("projetsDuNiveau")) + "</h3>" +
      '<ul class="liste-projets-niveau">';

    projets.forEach(function (p) {
      var bientot = p.statut !== "disponible";
      var etat = bientot ? '<span class="etiquette etiquette-gris">' + esc(t("bientot")) + "</span>"
        : s.estTermine(p.id) ? '<span class="etiquette etiquette-vert">✔ ' + esc(t("termine")) + "</span>"
        : s.projetCommence(p) ? '<span class="etiquette etiquette-orange">' + esc(t("enCours")) + "</span>" : "";
      html += '<li class="' + (bientot ? "grise" : "") + '"><a href="#/projet/' + esc(p.id) + '">' +
        ui.img(p.images.couverture, "", "mini") +
        '<span class="nom">' + esc(RL.tx(p.titre)) + "</span>" + etat + "</a></li>";
    });

    html += "</ul>" +
      '<a class="btn btn-contour btn-petit" href="#/projets/' + n.id + '">' + esc(t("voirProjetsNiveau")) + ' <span class="fleche">→</span></a>' +
      "</div></section>";
  });

  racine.innerHTML = html;
};
