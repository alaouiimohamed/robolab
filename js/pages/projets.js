/* =====================================================================
   RoboLab — page Projets (#/projets ou #/projets/<niveau>)
   Grille de cartes avec filtres par niveau et « Réalisables avec mon kit ».
   Les projets « bientot » sont grisés avec le badge « Bientôt ».
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

/* Filtre « mon kit » mémorisé pendant la session */
RL.filtreKitActif = false;

/** Carte d'un projet (réutilisée par d'autres pages). */
RL.carteProjet = function (p) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store;
  var bientot = p.statut !== "disponible";
  var etat = "";
  if (bientot) etat = '<span class="etiquette etiquette-gris">⏳ ' + esc(t("bientot")) + "</span>";
  else if (s.estTermine(p.id)) etat = '<span class="etiquette etiquette-vert">✔ ' + esc(t("termine")) + "</span>";
  else if (s.projetCommence(p)) etat = '<span class="etiquette etiquette-orange">' + esc(t("enCours")) + "</span>";

  var metas = "";
  if (!bientot) {
    metas = '<div class="metas">' +
      "<span>⏱️ " + p.duree + " " + esc(t("min")) + "</span>" +
      ui.etoiles(p.difficulte) +
      '<span class="points-projet">⭐ ' + p.points + " " + esc(t("pointsAbrev")) + "</span></div>";
  }
  var progression = "";
  if (!bientot && s.projetCommence(p)) progression = ui.barre(s.progressionProjet(p), null, true);

  return '<a class="carte carte-lien carte-projet' + (bientot ? " grise" : "") + '" href="#/projet/' + esc(p.id) + '">' +
    '<div class="carte-projet-image">' + ui.img(p.images && p.images.couverture, RL.tx(p.titre)) +
    '<div class="carte-projet-etat">' + etat + "</div></div>" +
    '<div class="carte-pad">' +
    '<div class="carte-projet-haut">' + ui.pastilleNiveau(p.niveau) + '<span class="etiquette ltr">' + esc(p.carte === "esp32" ? "ESP32" : "Arduino") + "</span></div>" +
    "<h3>" + esc(RL.tx(p.titre)) + "</h3>" +
    "<p>" + esc(RL.tx(p.resume)) + "</p>" + metas + progression +
    "</div></a>";
};

RL.pages.projets = function (racine, param) {
  var esc = RL.ui.esc, t = RL.t, s = RL.store;
  var niveauFiltre = parseInt(param, 10) || 0; // 0 = tous

  var html = '<header class="entete-page"><h1>🤖 ' + esc(t("projetsTitre")) + '</h1><p class="intro">' + esc(t("projetsIntro")) + "</p></header>" +
    '<div class="filtres" role="group">' +
    '<button type="button" class="filtre" data-niveau="0">' + esc(t("tous")) + "</button>" +
    (window.ROBOLAB_NIVEAUX || []).map(function (n) {
      return '<button type="button" class="filtre" data-niveau="' + n.id + '">' + esc(n.emoji) + " " + esc(RL.tx(n.nom)) + "</button>";
    }).join("") +
    '<button type="button" class="filtre filtre-kit" id="filtre-kit">🧰 ' + esc(t("filtreKit")) + "</button>" +
    "</div>" +
    '<div id="kit-info"></div>' +
    '<div class="grille grille-3" id="grille-projets"></div>';
  racine.innerHTML = html;

  /** Recalcule la grille selon les filtres. */
  function rafraichir() {
    racine.querySelectorAll("[data-niveau]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(parseInt(b.getAttribute("data-niveau"), 10) === niveauFiltre));
    });
    racine.querySelector("#filtre-kit").setAttribute("aria-pressed", String(RL.filtreKitActif));

    var info = racine.querySelector("#kit-info");
    info.innerHTML = (RL.filtreKitActif && s.etat.kit.length === 0)
      ? '<div class="astuce">' + esc(t("kitVide")) + ' <a href="#/materiel">' + esc(t("navMateriel")) + "</a></div>" : "";

    var liste = s.projets().filter(function (p) {
      if (niveauFiltre && p.niveau !== niveauFiltre) return false;
      if (RL.filtreKitActif && !s.realisable(p)) return false;
      return true;
    });
    racine.querySelector("#grille-projets").innerHTML = liste.length
      ? liste.map(RL.carteProjet).join("")
      : '<div class="vide">' + esc(t("aucunProjet")) + "</div>";
  }

  racine.querySelectorAll("[data-niveau]").forEach(function (b) {
    b.addEventListener("click", function () {
      niveauFiltre = parseInt(b.getAttribute("data-niveau"), 10);
      // met à jour l'adresse sans recharger la page (lien partageable)
      try { history.replaceState(null, "", niveauFiltre ? "#/projets/" + niveauFiltre : "#/projets"); } catch (e) { /* file:// très ancien */ }
      rafraichir();
    });
  });
  racine.querySelector("#filtre-kit").addEventListener("click", function () {
    RL.filtreKitActif = !RL.filtreKitActif;
    rafraichir();
  });

  rafraichir();
};
