/* =====================================================================
   RoboLab — page Crédits (#/credits), accessible depuis le pied de page.
   Liste chaque photo de data/credits.js (ROBOLAB_CREDITS) avec son
   auteur, sa licence et un lien vers sa page Wikimedia Commons.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.credits = function (racine) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, tx = RL.tx;
  var credits = window.ROBOLAB_CREDITS || [];

  var html = '<header class="entete-page"><h1>📜 ' + esc(t("creditsTitre")) + '</h1><p class="intro">' + esc(t("creditsIntro")) + "</p></header>";

  if (!credits.length) {
    html += '<div class="vide">' + esc(t("creditsAucun")) + "</div>";
  } else {
    html += '<div class="grille grille-3 credits">' + credits.map(function (c) {
      var m = ui.materiel(c.id);
      var nom = m ? tx(m.nom) : c.id;
      var src = m && m.photo ? m.photo : "assets/images/materiel/" + c.id + ".jpg";
      return '<article class="carte credit">' +
        '<div class="materiel-image">' + ui.img([src, m && m.image], nom) + "</div>" +
        '<div class="carte-pad"><h3>' + esc(nom) + "</h3>" +
        '<dl class="ltr-valeurs">' +
        "<dt>" + esc(t("source")) + '</dt><dd dir="ltr">' + esc(c.titre) + "</dd>" +
        "<dt>" + esc(t("auteur")) + '</dt><dd dir="ltr">' + esc(c.auteur) + "</dd>" +
        "<dt>" + esc(t("licence")) + '</dt><dd dir="ltr">' + (c.licenceUrl ? '<a href="' + esc(c.licenceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(c.licence) + "</a>" : esc(c.licence)) + "</dd>" +
        "</dl>" +
        '<a class="btn btn-petit btn-contour" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">🔗 ' + esc(t("voirSource")) + "</a>" +
        "</div></article>";
    }).join("") + "</div>";
  }

  html += '<section class="section carte carte-pad"><p>🎨 ' + esc(t("creditsIllustrations")) + "</p><p>🛠️ " + esc(t("creditsOutils")) + "</p><p>📘 " + esc(t("creditsInspiration")) + "</p></section>";
  racine.innerHTML = html;
};
