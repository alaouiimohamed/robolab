/* =====================================================================
   RoboLab — router.js
   Navigation par hash : #/accueil, #/niveaux, #/bases, #/projets,
   #/projets/2 (filtre niveau), #/projet/<id>, #/projet/<id>/fiche
   (et /fiche-prof : fiches imprimables), #/materiel,
   #/materiel/<id>, #/parcours, #/credits, #/bases/<id>, #/programme.
   Chaque page est une fonction RL.pages.<nom>(racine, parametre).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.router = (function () {
  /* Correspondance route → page du menu à mettre en surbrillance */
  var MENU = {
    accueil: "accueil", niveaux: "niveaux", bases: "bases",
    projets: "projets", projet: "projets", materiel: "materiel",
    parcours: "parcours", credits: "credits", programme: "bases"
  };
  var routeCourante = "";

  /** Découpe le hash en { page, param }. */
  function lire() {
    var h = (window.location.hash || "").replace(/^#\/?/, "");
    var morceaux = h.split("/").filter(Boolean).map(function (m) {
      try { return decodeURIComponent(m); } catch (e) { return m; }
    });
    return { page: morceaux[0] || "accueil", param: morceaux[1] || null, sous: morceaux[2] || null };
  }

  /**
   * Affiche la page correspondant au hash.
   * garderDefilement = true quand on change seulement la langue.
   */
  function afficher(garderDefilement) {
    var r = lire();
    var racine = document.getElementById("app");
    var fn = RL.pages[r.page] || RL.pages.introuvable;
    var y = window.scrollY;
    racine.innerHTML = "";
    racine.classList.remove("apparition");
    document.body.classList.remove("vue-fiche");   // remis par la page « fiche imprimable »
    fn(racine, r.param, r.sous);
    // petite animation d'entrée de page
    void racine.offsetWidth;
    racine.classList.add("apparition");

    // menu actif
    var actif = MENU[r.page] || "";
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === actif;
      a.classList.toggle("actif", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    var cle = r.page + "/" + (r.param || "") + "/" + (r.sous || "");
    if (garderDefilement) window.scrollTo(0, y);
    else if (cle !== routeCourante) window.scrollTo(0, 0);
    routeCourante = cle;

    // titre de l'onglet
    var titre = racine.querySelector("h1");
    document.title = (titre ? titre.textContent.trim() + " · " : "") + RL.t("appNom");

    // coloration du code si Prism est chargé
    if (window.Prism) window.Prism.highlightAllUnder(racine);
  }

  function demarrer() {
    window.addEventListener("hashchange", function () { afficher(false); });
    afficher(false);
  }

  return { demarrer: demarrer, afficher: afficher, lire: lire };
})();
