/* =====================================================================
   RoboLab — page Matériel (#/materiel et #/materiel/<id>)
   Catalogue groupé par catégorie ; chaque équipe coche son kit
   (« Mon kit », sauvegardé). Fiche détaillée de chaque composant.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.materiel = function (racine, id) {
  if (id) return ficheComposant(racine, id);

  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var tout = window.ROBOLAB_MATERIEL || [];
  var cats = window.ROBOLAB_CATEGORIES || {};

  var html = '<header class="entete-page"><h1>🧰 ' + esc(t("materielTitre")) + '</h1><p class="intro">' + esc(t("materielIntro")) + "</p></header>" +
    '<div class="carte carte-pad kit-barre">' +
    '<strong id="kit-compte"></strong>' +
    '<div class="kit-boutons">' +
    (window.ROBOLAB_KIT_FORMATION ? '<button type="button" class="btn btn-petit btn-orange" id="kit-formation" title="' + esc(t("kitFormationAide")) + '">🎒 ' + esc(t("kitFormation")) + "</button>" : "") +
    '<button type="button" class="btn btn-petit btn-contour" id="kit-tout">' + esc(t("toutCocher")) + "</button>" +
    '<button type="button" class="btn btn-petit btn-contour" id="kit-rien">' + esc(t("toutDecocher")) + "</button></div></div>";

  Object.keys(cats).forEach(function (cle) {
    var liste = tout.filter(function (m) { return m.categorie === cle; });
    if (!liste.length) return;
    html += '<section class="section"><h2 class="titre-categorie">' + esc(tx(cats[cle])) + "</h2>" +
      '<div class="grille grille-4">' + liste.map(function (m) {
        var dans = s.dansKit(m.id);
        return '<div class="carte carte-materiel' + (dans ? " dans-kit" : "") + '" data-id="' + esc(m.id) + '">' +
          '<a class="carte-materiel-lien" href="#/materiel/' + esc(m.id) + '">' +
          '<div class="materiel-image">' + ui.imgMateriel(m) + "</div>" +
          '<div class="carte-pad"><h3>' + esc(tx(m.nom)) + "</h3><p>" + esc(tx(m.role)) + "</p></div></a>" +
          '<div class="carte-materiel-bas"><label class="case' + (dans ? " cochee" : "") + '"><input type="checkbox"' + (dans ? " checked" : "") + "> " + esc(t("ajouterKit")) + "</label></div>" +
          "</div>";
      }).join("") + "</div></section>";
  });

  racine.innerHTML = html;

  function majCompte() {
    racine.querySelector("#kit-compte").textContent = "🧰 " + t("monKit") + " : " + t("kitCompte", { n: s.etat.kit.length });
  }

  racine.querySelectorAll(".carte-materiel").forEach(function (c) {
    var idm = c.getAttribute("data-id");
    var input = c.querySelector("input");
    input.addEventListener("change", function () {
      s.basculerKit(idm);
      var dans = s.dansKit(idm);
      input.checked = dans;
      c.classList.toggle("dans-kit", dans);
      input.parentNode.classList.toggle("cochee", dans);
      majCompte();
    });
  });
  racine.querySelector("#kit-tout").addEventListener("click", function () {
    s.definirKit(tout.map(function (m) { return m.id; }));
    RL.router.afficher(true);
  });
  // Coche exactement le matériel du kit de la formation (data/materiel.js)
  var btnFormation = racine.querySelector("#kit-formation");
  if (btnFormation) btnFormation.addEventListener("click", function () {
    s.definirKit(window.ROBOLAB_KIT_FORMATION.slice());
    RL.router.afficher(true);
    RL.ui.toast && RL.ui.toast(t("kitFormationOk"));
  });
  racine.querySelector("#kit-rien").addEventListener("click", function () {
    s.definirKit([]);
    RL.router.afficher(true);
  });
  majCompte();
};

/** Fiche détaillée d'un composant. */
function ficheComposant(racine, id) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var m = ui.materiel(id);
  if (!m) {
    racine.innerHTML = '<div class="vide"><h1>🔧 ' + esc(t("composantIntrouvable")) + '</h1><a class="btn btn-bleu" href="#/materiel">' + esc(t("retourMateriel")) + "</a></div>";
    return;
  }
  var cats = window.ROBOLAB_CATEGORIES || {};
  var projets = s.projets().filter(function (p) {
    return (p.materiel || []).some(function (x) { return x.id === m.id; });
  });

  var html = '<nav class="fil-ariane"><a href="#/materiel">' + esc(t("navMateriel")) + '</a> <span class="fleche">›</span> ' + esc(tx(m.nom)) + "</nav>" +
    '<article class="carte fiche">' +
    '<div class="fiche-image">' + ui.imgMateriel(m) + "</div>" +
    '<div class="carte-pad fiche-texte">' +
    '<span class="etiquette">' + esc(tx(cats[m.categorie])) + "</span>" +
    "<h1>" + esc(tx(m.nom)) + "</h1>" +
    '<label class="case' + (s.dansKit(m.id) ? " cochee" : "") + '" id="case-kit"><input type="checkbox"' + (s.dansKit(m.id) ? " checked" : "") + "> " + esc(t("dansMonKit")) + "</label>" +
    '<h2 class="sous-titre">🎯 ' + esc(t("role")) + "</h2><p>" + esc(tx(m.role)) + "</p>" +
    '<h2 class="sous-titre">📌 ' + esc(t("broches")) + "</h2>" +
    '<ul class="broches-liste" dir="ltr">' + (m.broches || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
    '<h2 class="sous-titre">⚠️ ' + esc(t("precautions")) + '</h2><div class="astuce">' + esc(tx(m.precautions)) + "</div>" +
    "</div></article>";

  if (projets.length) {
    html += '<section class="section"><div class="section-titre"><span class="icone">🤖</span><h2>' + esc(t("utiliseDans")) + "</h2></div>" +
      '<div class="grille grille-3">' + projets.map(RL.carteProjet).join("") + "</div></section>";
  }
  html += '<p><a class="btn btn-contour" href="#/materiel"><span class="fleche">←</span> ' + esc(t("retourMateriel")) + "</a></p>";
  racine.innerHTML = html;

  var lab = racine.querySelector("#case-kit");
  lab.querySelector("input").addEventListener("change", function (e) {
    s.basculerKit(m.id);
    e.target.checked = s.dansKit(m.id);
    lab.classList.toggle("cochee", s.dansKit(m.id));
  });
}
