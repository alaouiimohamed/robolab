/* =====================================================================
   RoboLab — app.js
   Démarrage de l'application : langue, en-tête, menu, pied de page.
   Chargé en DERNIER (après les données et les pages).
   ===================================================================== */
window.RL = window.RL || {};

RL.app = (function () {
  /** Remplit tous les éléments [data-t="cle"] avec le texte traduit. */
  function traduireCoquille() {
    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = RL.t(el.getAttribute("data-t"));
    });
    document.querySelectorAll("[data-t-title]").forEach(function (el) {
      el.setAttribute("title", RL.t(el.getAttribute("data-t-title")));
    });
    document.querySelectorAll("[data-t-aria]").forEach(function (el) {
      el.setAttribute("aria-label", RL.t(el.getAttribute("data-t-aria")));
    });
    var btn = document.getElementById("btn-langue");
    if (btn) {
      btn.textContent = RL.t("changerLangue");
      btn.setAttribute("title", RL.t("changerLangueTitre"));
      btn.setAttribute("lang", RL.lang === "ar" ? "fr" : "ar");
    }
  }

  /** Met à jour le compteur de points de l'en-tête. */
  function majEntete() {
    var el = document.getElementById("entete-points");
    if (el) el.textContent = RL.store.points() + " " + RL.t("pointsAbrev");
  }

  /** Bascule arabe / français, mémorise et réaffiche la page. */
  function changerLangue() {
    RL.lang = RL.lang === "ar" ? "fr" : "ar";
    RL.store.ecrireLangue(RL.lang);
    RL.appliquerLangue();
    traduireCoquille();
    majEntete();
    RL.router.afficher(true);
  }

  function demarrer() {
    RL.lang = RL.store.lireLangue();
    RL.appliquerLangue();
    traduireCoquille();
    majEntete();

    document.getElementById("btn-langue").addEventListener("click", changerLangue);
    if (RL.pwa) RL.pwa.demarrer();

    var annee = document.getElementById("annee");
    if (annee) annee.textContent = new Date().getFullYear();

    if (!RL.store.stockageOk()) {
      var a = document.getElementById("alerte-stockage");
      if (a) { a.hidden = false; a.textContent = RL.t("stockageIndispo"); }
    }

    // Badges éventuellement gagnés avec une ancienne version des données
    RL.store.verifierBadges();
    RL.router.demarrer();
  }

  return { demarrer: demarrer, majEntete: majEntete, changerLangue: changerLangue };
})();

document.addEventListener("DOMContentLoaded", RL.app.demarrer);
