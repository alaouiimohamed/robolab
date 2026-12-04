/* =====================================================================
   RoboLab — python-runner.js
   Exécuteur Python de la page (côté interface) :
   - démarre le worker Pyodide (js/python-worker.js) ;
   - exécute un programme et affiche sa sortie dans une « console » ;
   - gère input() avec un champ de saisie ;
   - bouton « Arrêter » (boucle infinie) ;
   - vérification automatique d'un exercice (sortie attendue).
   Pyodide demande Internet au PREMIER chargement ; ensuite le service
   worker le garde en cache (voir service-worker.js).
   ===================================================================== */
window.RL = window.RL || {};

RL.python = (function () {
  var worker = null;
  var etat = "absent";          // absent | chargement | pret | echec
  var ecouteurs = [];           // fonctions appelées quand l'état change
  var enCours = null;           // exécution en cours { surMessage }
  var DELAI_TEST = 8000;        // ms : au-delà, un test est arrêté (boucle infinie ?)

  function changerEtat(e) {
    etat = e;
    ecouteurs.forEach(function (f) { try { f(e); } catch (x) { /* page quittée */ } });
  }
  /** Abonne une fonction aux changements d'état (une seule par zone d'affichage). */
  function surEtat(f) { ecouteurs.push(f); f(etat); }
  /** Les pages appellent ceci en s'affichant : on oublie les anciens abonnés. */
  function oublierEcouteurs() { ecouteurs = []; }

  /** Crée le worker : fichier en http(s), sinon (file://) à partir du texte de la fonction. */
  function creerWorker() {
    var w = null;
    if (/^https?:$/.test(location.protocol)) {
      try { w = new Worker("js/python-worker.js"); } catch (e) { w = null; }
    }
    if (!w && RL.codeWorker) {
      var blob = new Blob(["(" + RL.codeWorker.toString() + ")();"], { type: "text/javascript" });
      w = new Worker(URL.createObjectURL(blob));
    }
    w.onmessage = function (ev) {
      var m = ev.data || {};
      if (m.type === "pret") { changerEtat("pret"); return; }
      if (m.type === "echec-chargement") {
        changerEtat("echec");
        if (enCours) { var c = enCours; enCours = null; c.surMessage({ type: "echec-chargement" }); }
        // nouveau worker propre pour pouvoir réessayer plus tard
        detruire();
        return;
      }
      if (enCours) enCours.surMessage(m);
    };
    w.onerror = function () {
      changerEtat("echec");
      if (enCours) { var c = enCours; enCours = null; c.surMessage({ type: "echec-chargement" }); }
      detruire();
    };
    return w;
  }

  function detruire() {
    if (worker) { try { worker.terminate(); } catch (e) { /* déjà arrêté */ } }
    worker = null;
  }

  /** Lance le chargement de Pyodide (sans rien exécuter). */
  function precharger() {
    if (worker && etat !== "echec") return;
    if (typeof Worker === "undefined") { changerEtat("echec"); return; }
    try { worker = creerWorker(); } catch (e) { changerEtat("echec"); return; }
    changerEtat("chargement");
    worker.postMessage({ type: "charger" });
  }

  /**
   * Exécute un programme.
   * opts : code, entrees (liste ou null), graine, surSortie(type, texte),
   *        surSaisie(), surFin(erreur, arrete), surEchec()
   * Renvoie { arreter(), repondre(texte) }.
   */
  function executer(opts) {
    if (enCours) arreter();
    if (!worker || etat === "echec") precharger();
    if (!worker) {   // navigateur sans Web Worker : impossible d'exécuter
      setTimeout(function () { if (opts.surEchec) opts.surEchec(); }, 0);
      return { arreter: function () {}, repondre: function () {} };
    }
    var fini = false;
    var exec = {
      surMessage: function (m) {
        if (fini) return;
        if (m.type === "sortie" || m.type === "erreur" || m.type === "echo") {
          if (opts.surSortie) opts.surSortie(m.type, m.texte);
        } else if (m.type === "saisie") {
          if (opts.surSaisie) opts.surSaisie();
        } else if (m.type === "fin") {
          fini = true; enCours = null;
          if (opts.surFin) opts.surFin(m.erreur || "", false);
        } else if (m.type === "echec-chargement") {
          fini = true; enCours = null;
          if (opts.surEchec) opts.surEchec();
        }
      },
      arreter: function () {
        if (fini) return;
        fini = true;
        enCours = null;
        // seul moyen sûr d'arrêter une boucle infinie : détruire le worker et en recréer un
        detruire();
        precharger();
        if (opts.surFin) opts.surFin("", true);
      }
    };
    enCours = exec;
    worker.postMessage({ type: "executer", code: opts.code, entrees: opts.entrees || null, graine: opts.graine });
    return {
      arreter: exec.arreter,
      repondre: function (texte) { if (!fini && worker) worker.postMessage({ type: "reponse", texte: texte }); }
    };
  }

  function arreter() { if (enCours) enCours.arreter(); }

  /** Met la sortie au propre pour la comparaison (fins de ligne, espaces en fin de ligne). */
  function normaliser(s) {
    return String(s || "").replace(/\r\n?/g, "\n").split("\n")
      .map(function (l) { return l.replace(/\s+$/, ""); }).join("\n").replace(/\n+$/, "");
  }

  /**
   * Vérifie un exercice : chaque test = { entrees, attendu, contient, graine }.
   * - attendu  : sortie exacte (après normalisation) ;
   * - contient : morceaux de texte qui doivent apparaître (majuscules ignorées).
   * cb({ ok, resultats: [{ ok, obtenu, attendu, erreur, delai, echec }] })
   * Renvoie { annuler() } : arrête la vérification (cb n'est alors pas appelée).
   */
  function verifier(code, tests, cb) {
    var resultats = [];
    var i = 0, annule = false, ctrl = null;
    (function suivant() {
      if (annule) return;
      if (i >= tests.length) {
        cb({ ok: resultats.every(function (r) { return r.ok; }), resultats: resultats });
        return;
      }
      var test = tests[i++];
      var sortie = "", minuterie = null;
      ctrl = executer({
        code: code, entrees: test.entrees || [], graine: test.graine,
        surSortie: function (type, texte) { if (type === "sortie") sortie += texte; },
        surFin: function (erreur, arrete) {
          clearTimeout(minuterie);
          var r = { test: test, obtenu: normaliser(sortie), attendu: test.attendu !== undefined ? normaliser(test.attendu) : null, erreur: erreur, delai: arrete };
          r.ok = !erreur && !arrete && comparer(r.obtenu, test);
          resultats.push(r);
          suivant();
        },
        surEchec: function () {
          clearTimeout(minuterie);
          cb({ ok: false, echec: true, resultats: resultats });
        }
      });
      minuterie = setTimeout(function () { ctrl.arreter(); }, DELAI_TEST + (etat === "pret" ? 0 : 60000));
    })();
    return { annuler: function () { annule = true; if (ctrl) ctrl.arreter(); } };
  }

  function comparer(obtenu, test) {
    if (test.attendu !== undefined && obtenu !== normaliser(test.attendu)) return false;
    if (test.contient) {
      var bas = obtenu.toLowerCase();
      for (var k = 0; k < test.contient.length; k++) {
        if (bas.indexOf(String(test.contient[k]).toLowerCase()) === -1) return false;
      }
    }
    return true;
  }

  /* =================================================================
     Console : zone d'affichage de la sortie + champ pour input()
     ================================================================= */
  /**
   * Crée une console dans l'élément « boite ».
   * Renvoie { vider, lancer(code), arreter, element }.
   * options.surFin(erreur, arrete) : appelée à la fin d'une exécution.
   */
  function console_(boite, options) {
    options = options || {};
    var esc = RL.ui.esc, t = RL.t;
    boite.classList.add("console-py");
    boite.innerHTML =
      '<div class="console-etat" aria-live="polite"></div>' +
      '<pre class="console-sortie" dir="ltr" tabindex="0" aria-label="' + esc(t("pyConsole")) + '"></pre>' +
      '<form class="console-saisie" dir="ltr" hidden>' +
      '<label class="console-invite" for="">⌨️</label>' +
      '<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" dir="auto">' +
      '<button type="submit" class="btn btn-petit btn-bleu">' + esc(t("pyEnvoyer")) + "</button></form>";
    var sortie = boite.querySelector(".console-sortie");
    var form = boite.querySelector(".console-saisie");
    var champ = form.querySelector("input");
    var zoneEtat = boite.querySelector(".console-etat");
    var id = "saisie-" + Math.random().toString(36).slice(2, 8);
    champ.id = id;
    form.querySelector("label").setAttribute("for", id);
    champ.setAttribute("aria-label", t("pyTaReponse"));
    var ctrl = null;

    function ecrire(type, texte) {
      var span = document.createElement("span");
      span.className = "ligne-" + type;   // ligne-sortie, ligne-erreur, ligne-echo, ligne-aide, ligne-info
      span.textContent = texte;
      sortie.appendChild(span);
      sortie.scrollTop = sortie.scrollHeight;
    }
    function message(texte, classe) {
      zoneEtat.className = "console-etat" + (classe ? " " + classe : "");
      zoneEtat.textContent = texte;
    }
    function vider() { sortie.innerHTML = ""; message(""); form.hidden = true; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!ctrl) return;
      var v = champ.value;
      champ.value = "";
      form.hidden = true;
      ctrl.repondre(v);
    });

    function lancer(code) {
      vider();
      boite.hidden = false;
      message(etat === "pret" ? "▶ " + t("pyEnCours") : "⏳ " + t("pyChargement"), "en-cours");
      if (options.surDebut) options.surDebut();
      ctrl = executer({
        code: code,
        surSortie: function (type, texte) {
          if (zoneEtat.classList.contains("en-cours") && etat === "pret") message("▶ " + t("pyEnCours"), "en-cours");
          ecrire(type, texte);
        },
        surSaisie: function () {
          form.hidden = false;
          message("⌨️ " + t("pyAttenteSaisie"), "en-cours attente");
          champ.focus({ preventScroll: true });
        },
        surFin: function (erreur, arrete) {
          ctrl = null;
          form.hidden = true;
          if (erreur) { ecrire("erreur", erreur); message("❌ " + t("pyErreur"), "erreur"); afficherAideErreur(erreur); }
          else if (arrete) message("⏹ " + t("pyArrete"), "arrete");
          else {
            if (!sortie.textContent) ecrire("info", t("pyRienAffiche"));
            message("✅ " + t("pyTermine"), "ok");
          }
          if (options.surFin) options.surFin(erreur, arrete);
        },
        surEchec: function () {
          ctrl = null;
          form.hidden = true;
          message("", "");
          sortie.innerHTML = "";
          ecrire("info", t("pyHorsLigne"));
          if (options.surFin) options.surFin("echec", false);
        }
      });
    }

    /** Explication en français ou en arabe des erreurs les plus fréquentes. */
    function afficherAideErreur(erreur) {
      var type = (String(erreur).match(/(\w+Error)\b/) || [])[1];
      var cle = type ? "pyAide" + type : null;
      if (cle && RL.TEXTES.fr[cle]) ecrire("aide", "\n💡 " + t(cle));
    }

    return {
      element: boite, vider: vider, lancer: lancer,
      arreter: function () { if (ctrl) ctrl.arreter(); },
      occupe: function () { return !!ctrl; }
    };
  }

  /* =================================================================
     Éditeur : zone de texte avec Tab (4 espaces) et indentation auto
     ================================================================= */
  function editeur(zone) {
    zone.setAttribute("dir", "ltr");
    zone.setAttribute("spellcheck", "false");
    zone.setAttribute("autocapitalize", "off");
    zone.setAttribute("autocomplete", "off");
    zone.setAttribute("wrap", "off");
    zone.addEventListener("keydown", function (e) {
      var v = zone.value, d = zone.selectionStart, f = zone.selectionEnd;
      if (e.key === "Tab" && !e.ctrlKey && !e.altKey) {
        // Tab dans l'éditeur ; Échap puis Tab permet de sortir (accessibilité)
        if (zone.getAttribute("data-sortie-tab") === "1") { zone.removeAttribute("data-sortie-tab"); return; }
        e.preventDefault();
        if (e.shiftKey) {
          var debutLigne = v.lastIndexOf("\n", d - 1) + 1;
          var n = (v.slice(debutLigne).match(/^ {1,4}/) || [""])[0].length;
          if (n) {
            zone.value = v.slice(0, debutLigne) + v.slice(debutLigne + n);
            zone.selectionStart = zone.selectionEnd = Math.max(debutLigne, d - n);
          }
        } else {
          zone.value = v.slice(0, d) + "    " + v.slice(f);
          zone.selectionStart = zone.selectionEnd = d + 4;
        }
        zone.dispatchEvent(new Event("input"));
      } else if (e.key === "Escape") {
        zone.setAttribute("data-sortie-tab", "1");
      } else if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.isComposing) {
        // garde l'indentation de la ligne, et l'augmente après « : »
        var debut = v.lastIndexOf("\n", d - 1) + 1;
        var ligne = v.slice(debut, d);
        var indent = (ligne.match(/^ */) || [""])[0];
        if (/:\s*$/.test(ligne)) indent += "    ";
        e.preventDefault();
        zone.value = v.slice(0, d) + "\n" + indent + v.slice(f);
        zone.selectionStart = zone.selectionEnd = d + 1 + indent.length;
        zone.dispatchEvent(new Event("input"));
      } else {
        zone.removeAttribute("data-sortie-tab");
      }
    });
  }

  return {
    get etat() { return etat; },
    precharger: precharger, executer: executer, arreter: arreter, verifier: verifier,
    normaliser: normaliser, surEtat: surEtat, oublierEcouteurs: oublierEcouteurs,
    console: console_, editeur: editeur
  };
})();
