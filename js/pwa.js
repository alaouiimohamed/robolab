/* =====================================================================
   RoboLab — pwa.js
   1. Bouton « Installer l'application » : visible SEULEMENT quand le
      navigateur le permet (événement beforeinstallprompt).
   2. Bandeau « Nouvelle version disponible » quand le service worker
      a téléchargé une mise à jour (VERSION changée dans service-worker.js).
   L'enregistrement du service worker est fait dans index.html
   (promesse window.RL_SW).
   ===================================================================== */
window.RL = window.RL || {};

RL.pwa = (function () {
  var invite = null; // événement beforeinstallprompt mis de côté

  function bouton() { return document.getElementById("btn-installer"); }

  /** Vrai si l'application tourne déjà en mode installé. */
  function dejaInstallee() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }

  /* ---------- Installation ---------- */
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();          // on garde l'invitation pour notre propre bouton
    invite = e;
    var b = bouton();
    if (b && !dejaInstallee()) b.hidden = false;
  });

  function installer() {
    if (!invite) return;
    invite.prompt();
    invite.userChoice.then(function () {
      invite = null;             // une invitation ne sert qu'une fois
      var b = bouton();
      if (b) b.hidden = true;
    });
  }

  window.addEventListener("appinstalled", function () {
    invite = null;
    var b = bouton();
    if (b) b.hidden = true;
    if (RL.ui) RL.ui.toast(RL.t("appInstallee"));
  });

  /* ---------- Mise à jour ---------- */
  var majDemandee = false;

  function montrerMaj(worker) {
    var bandeau = document.getElementById("bandeau-maj");
    if (!bandeau) return;
    bandeau.hidden = false;
    bandeau.querySelector("button").onclick = function () {
      majDemandee = true;
      worker.postMessage("ACTIVER_MAJ");
    };
  }

  function suivreMisesAJour() {
    if (!window.RL_SW || !("serviceWorker" in navigator)) return;
    window.RL_SW.then(function (reg) {
      if (!reg) return;
      // Une version attendait déjà (onglet resté ouvert)
      if (reg.waiting && navigator.serviceWorker.controller) montrerMaj(reg.waiting);
      reg.addEventListener("updatefound", function () {
        var nouveau = reg.installing;
        if (!nouveau) return;
        nouveau.addEventListener("statechange", function () {
          // « installed » + page déjà contrôlée = c'est une MISE À JOUR (pas la 1re visite)
          if (nouveau.state === "installed" && navigator.serviceWorker.controller) montrerMaj(nouveau);
        });
      });
    });
    // La nouvelle version a pris le relais : on recharge une seule fois
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (majDemandee) { majDemandee = false; window.location.reload(); }
    });
  }

  function demarrer() {
    var b = bouton();
    if (b) b.addEventListener("click", installer);
    suivreMisesAJour();
  }

  return { demarrer: demarrer, installer: installer };
})();
