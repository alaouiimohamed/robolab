/* =====================================================================
   RoboLab — page Bases (#/bases)
   Affiche les sections de ROBOLAB_BASES : paragraphes, étapes,
   schéma, formule et code selon ce que contient chaque section.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.bases = function (racine, param) {
  var esc = RL.ui.esc, t = RL.t;
  var sections = window.ROBOLAB_BASES || [];

  var html = '<header class="entete-page"><h1>📚 ' + esc(t("basesTitre")) + '</h1><p class="intro">' + esc(t("basesIntro")) + "</p>" +
    '<p><a class="btn btn-petit btn-orange" href="#/programme">🗓️ ' + esc(t("voirProgramme")) + "</a></p></header>";

  // Sommaire (boutons qui font défiler, pour ne pas casser la navigation par hash)
  html += '<nav class="sommaire" aria-label="' + esc(t("sommaire")) + '">' +
    sections.map(function (sec) {
      return '<button type="button" class="filtre" data-cible="base-' + esc(sec.id) + '">' + esc(sec.emoji) + " " + esc(RL.tx(sec.titre)) + "</button>";
    }).join("") + "</nav>";

  sections.forEach(function (sec) {
    html += '<section class="carte carte-pad base-section" id="base-' + esc(sec.id) + '">' +
      '<div class="section-titre"><span class="icone">' + esc(sec.emoji) + "</span><h2>" + esc(RL.tx(sec.titre)) + "</h2></div>";

    if (sec.paragraphes) {
      html += (RL.tx(sec.paragraphes) || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    }
    if (sec.formule) {
      html += '<div class="formule ltr" dir="ltr">' + esc(sec.formule) + "</div>";
    }
    if (sec.schema) {
      // Le schéma suit le sens de lecture de la langue (les flèches sont déjà adaptées dans les données)
      html += '<div class="schema-bloc">' + esc(RL.tx(sec.schema)) + "</div>";
    }
    if (sec.etapes) {
      html += '<ol class="etapes-base">' + (RL.tx(sec.etapes) || []).map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ol>";
    }
    if (sec.code) {
      html += '<pre class="bloc-code" dir="ltr"><code class="language-cpp">' + esc(sec.code) + "</code></pre>";
    }
    html += "</section>";
  });

  racine.innerHTML = html;

  racine.querySelectorAll("[data-cible]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cible = document.getElementById(b.getAttribute("data-cible"));
      if (cible) cible.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  // #/bases/<id> : aller directement à la section (liens de la page Programme)
  if (param) {
    var cible = document.getElementById("base-" + param);
    if (cible) setTimeout(function () { cible.scrollIntoView({ block: "start" }); }, 0);
  }
};
