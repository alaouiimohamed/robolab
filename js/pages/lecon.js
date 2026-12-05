/* =====================================================================
   RoboLab — page Leçon Python (#/lecon/<id>)
   Explication en parties (texte + exemple exécutable + « J'ai compris »),
   exercice avec éditeur, exécution, vérification automatique, indice et
   correction, erreurs fréquentes (repliables), mini-quiz, puis bouton
   « Leçon terminée ».
   Leçons MicroPython (type « carte ») : matériel, câblage, connexions et
   code à copier dans Thonny (il ne s'exécute pas dans le navigateur).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

/**
 * Texte enrichi des leçons : on échappe tout, puis `code` → <code> (toujours
 * de gauche à droite, même en arabe) et **gras** → <strong>.
 */
RL.riche = function (texte) {
  return RL.ui.esc(texte)
    .replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    // [texte](#/bases/pull-up) : lien vers une autre page de RoboLab (seulement les adresses internes)
    .replace(/\[([^\]]+)\]\((#\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
};

/** Copie dans le presse-papiers (avec solution de secours). */
RL.copier = function (texte, ok) {
  function secours() {
    var zone = document.createElement("textarea");
    zone.value = texte;
    zone.setAttribute("readonly", "");
    zone.style.position = "fixed"; zone.style.opacity = "0";
    document.body.appendChild(zone);
    zone.select();
    try { document.execCommand("copy"); ok(); } catch (e) { /* rien */ }
    zone.remove();
  }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texte).then(ok, secours);
  else secours();
};

RL.pages.lecon = function (racine, id, sous) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx, riche = RL.riche;
  var P = window.ROBOLAB_POINTS || {};
  var l = s.leconParId(id);

  if (!l) {
    racine.innerHTML = '<div class="vide"><h1>🐍 ' + esc(t("pyLeconIntrouvable")) + '</h1><a class="btn btn-bleu" href="#/python">' + esc(t("pyRetour")) + "</a></div>";
    return;
  }

  var niv = RL.pyNiveau(l.niveau) || { couleur: "#2563eb", emoji: "🐍", nom: "" };
  var surCarte = l.type === "carte";             // MicroPython : code pour l'ESP32
  var exo = l.exercice || null;
  var exoEditeur = exo && exo.depart !== undefined;   // éditeur + bouton Exécuter
  var exoAuto = exoEditeur && exo.tests && exo.tests.length;   // sinon : bouton « J'ai réussi »
  // Un exemple s'exécute dans la page, sauf code pour la carte ESP32 (ou executable: false)
  function exempleExecutable(p) { return !!p.code && (p.executable === true || (!surCarte && p.executable !== false)); }
  var executable = exoEditeur || (l.parties || []).some(exempleExecutable);

  /* ================= En-tête ================= */
  var type = l.type === "pratique" ? t("pyTypePratique") : l.type === "projet" ? t("pyTypeProjet") : surCarte ? t("pyTypeCarte") : "";
  var html = '<nav class="fil-ariane"><a href="#/python">' + esc(t("pyTitre")) + '</a> <span class="fleche">›</span> ' +
    '<a href="#/python/' + l.niveau + '">' + esc(tx(niv.nom)) + '</a> <span class="fleche">›</span> ' + esc(tx(l.titre)) + "</nav>";

  html += '<header class="carte lecon-entete" style="--c:' + esc(niv.couleur) + '">' +
    '<div class="lecon-entete-emoji" aria-hidden="true">' + esc(l.emoji || "🐍") + "</div>" +
    '<div class="carte-pad lecon-entete-texte">' +
    '<div class="carte-projet-haut"><span class="pastille-niveau" style="--c:' + esc(niv.couleur) + '">' + esc(niv.emoji) + " " + esc(tx(niv.nom)) + "</span>" +
    '<span class="etiquette">' + esc(t("pyLecon")) + ' <bdi dir="ltr">' + l.niveau + "." + l.ordre + "</bdi></span>" +
    (type ? '<span class="etiquette etiquette-orange">' + esc(type) + "</span>" : "") + "</div>" +
    "<h1>" + esc(tx(l.titre)) + "</h1>" +
    '<p class="intro">' + riche(tx(l.resume)) + "</p>" +
    '<div class="metas projet-metas"><span>⏱️ ' + esc(t("duree")) + " : " + l.duree + " " + esc(t("min")) + "</span>" +
    '<span class="points-projet">⭐ ' + RL.pointsLecon(l) + " " + esc(t("pointsAbrev")) + "</span></div>" +
    '<div class="projet-progression"><div class="barre-legende"><span>' + esc(t("pyProgressionLecon")) + '</span><span id="pct-lecon">0%</span></div><div id="barre-lecon"></div></div>' +
    "</div></header>";

  /* ---- Sommaire ---- */
  var ancres = [["exp", "📖", "pyIntroduction"]];
  if (l.materiel) ancres.push(["mat", "🧰", "materielNecessaire"], ["cab", "🔌", "cablage"]);
  if (exo) ancres.push(["exo", "✍️", "pyExercice"]);
  if (l.erreurs && l.erreurs.length) ancres.push(["err", "🛠️", "pyErreursFrequentes"]);
  if (l.quiz && l.quiz.length) ancres.push(["qui", "❓", "quiz"]);
  html += '<nav class="sommaire sommaire-projet">' + ancres.map(function (a) {
    return '<button type="button" class="filtre" data-cible="sec-' + a[0] + '">' + a[1] + " " + esc(t(a[2])) + "</button>";
  }).join("") + "</nav>";

  /* État de l'exécuteur Python (chargement / prêt / indisponible) */
  if (executable) html += '<div class="py-etat" id="py-etat" aria-live="polite"></div>';

  /* ================= Matériel et câblage (MicroPython) ================= */
  if (l.materiel) html += blocMateriel() + blocCablage();

  /* ================= Explication : les parties ================= */
  html += '<section class="section" id="sec-exp"><div class="section-titre"><span class="icone">📖</span><h2>' + esc(t("pyIntroduction")) + "</h2></div>" +
    '<ol class="lecon-parties">' + (l.parties || []).map(function (p, i) {
      var faite = s.etapeFaite(l.id, i);
      var h = '<li class="carte carte-pad lecon-partie' + (faite ? " faite" : "") + '" data-partie="' + i + '">' +
        '<div class="etape-titre"><span class="etape-num">' + (i + 1) + "</span><h3>" + esc(tx(p.titre)) + "</h3></div>" +
        (tx(p.texte) || []).map(function (para) { return "<p>" + riche(para) + "</p>"; }).join("");
      if (p.liste) h += '<ol class="etapes-base">' + (tx(p.liste) || []).map(function (x) { return "<li>" + riche(x) + "</li>"; }).join("") + "</ol>";
      if (p.code) {
        var run = exempleExecutable(p);
        h += '<div class="code-boite" dir="ltr"><div class="code-barre"><span class="code-nom">' + esc(p.fichier || (surCarte && !run ? "main.py" : "exemple.py")) + "</span>" +
          '<span class="code-actions">' +
          (run ? '<button type="button" class="btn btn-petit btn-vert" data-executer="' + i + '">▶ <span>' + esc(t("pyExecuterExemple")) + "</span></button>" : "") +
          '<button type="button" class="btn btn-petit btn-orange" data-copier="' + i + '">📋 <span>' + esc(t("copier")) + "</span></button></span></div>" +
          '<pre class="bloc-code"><code class="language-' + (p.langage || "python") + '">' + esc(p.code) + "</code></pre></div>";
        if (p.sortie !== undefined) {
          h += '<div class="sortie-exemple"><span class="sortie-titre">🖥️ ' + esc(t("pyCeQuiSaffiche")) + '</span><pre dir="ltr">' + esc(p.sortie) + "</pre></div>";
        }
        if (run) h += '<div class="console-exemple" data-console="' + i + '" hidden></div>';
      }
      if (p.astuce) h += '<div class="astuce">💡 ' + riche(tx(p.astuce)) + "</div>";
      h += '<label class="case' + (faite ? " cochee" : "") + '"><input type="checkbox"' + (faite ? " checked" : "") + "> " + esc(t("pyCompris")) + "</label></li>";
      return h;
    }).join("") + "</ol></section>";

  /* ================= Exercice ================= */
  if (exo) {
    html += '<section class="section" id="sec-exo"><div class="carte carte-pad exercice">' +
      '<div class="section-titre"><span class="icone">✍️</span><h2>' + esc(t("pyExercice")) + "</h2></div>" +
      (tx(exo.consigne) || []).map(function (para) { return "<p>" + riche(para) + "</p>"; }).join("");
    if (exo.taches) {
      html += '<h3 class="sous-titre">✅ ' + esc(t("pyAFaire")) + '</h3><ol class="etapes-base">' +
        (tx(exo.taches) || []).map(function (x) { return "<li>" + riche(x) + "</li>"; }).join("") + "</ol>";
    }
    html += blocSortieAttendue();
    if (exoEditeur) {
      html += '<div class="editeur-boite" dir="ltr">' +
        '<div class="code-barre"><span class="code-nom">' + esc(t("pyEditeur")) + " · " + esc(l.id.replace(/^py-/, "")) + ".py</span></div>" +
        '<textarea class="editeur" id="editeur" rows="' + Math.max(8, Math.min(18, (exo.depart || "").split("\n").length + 4)) + '" aria-label="' + esc(t("pyEditeur")) + '"></textarea></div>' +
        '<div class="editeur-actions">' +
        '<button type="button" class="btn btn-vert" id="btn-executer">▶ ' + esc(t("pyExecuter")) + "</button>" +
        (exoAuto ? '<button type="button" class="btn btn-orange" id="btn-verifier">✔ ' + esc(t("pyVerifier")) + "</button>" : "") +
        '<button type="button" class="btn btn-danger" id="btn-arreter" hidden>⏹ ' + esc(t("pyArreter")) + "</button>" +
        '<button type="button" class="btn btn-petit btn-contour" id="btn-depart">↺ ' + esc(t("pyReinitialiser")) + "</button></div>" +
        '<div class="confirmation" id="confirmer-depart" hidden><p>' + esc(t("pyReinitialiserConfirmer")) + '</p><div class="confirmation-boutons">' +
        '<button type="button" class="btn btn-danger plein btn-petit" id="btn-depart-oui">' + esc(t("pyReinitialiserOui")) + "</button>" +
        '<button type="button" class="btn btn-contour btn-petit" id="btn-depart-non">' + esc(t("annuler")) + "</button></div></div>" +
        (exoAuto ? '<p class="texte-doux petit">' + esc(t("pyVerifAide")) + "</p>" : "") +
        '<div id="console-exo" hidden></div>' +
        '<div id="resultat-verif" aria-live="polite"></div>';
    }
    html += '<div id="exo-validation"></div>';
    if (exo.indice) {
      html += '<details class="accordeon"><summary>💡 ' + esc(t("pyIndice")) + '</summary><div class="accordeon-corps">' +
        (tx(exo.indice) || []).map(function (x) { return "<p>" + riche(x) + "</p>"; }).join("") + "</div></details>";
    }
    if (exo.correction) {
      html += '<details class="accordeon correction-exo"><summary>🔑 ' + esc(t("pyCorrection")) + '</summary><div class="accordeon-corps">' +
        '<p class="texte-doux">⚠️ ' + esc(t("pyCorrectionAvertissement")) + "</p>" +
        '<div class="code-boite" dir="ltr"><div class="code-barre"><span class="code-nom">' + esc(t("pyCorrection")) + '</span><button type="button" class="btn btn-petit btn-orange" id="btn-copier-correction">📋 <span>' + esc(t("copier")) + "</span></button></div>" +
        '<pre class="bloc-code"><code class="language-python">' + esc(exo.correction) + "</code></pre></div>" +
        (exo.explication ? (tx(exo.explication) || []).map(function (x) { return "<p>" + riche(x) + "</p>"; }).join("") : "") +
        "</div></details>";
    }
    html += "</div></section>";
  }

  /* ================= Erreurs fréquentes (comme le dépannage des projets) ================= */
  if (l.erreurs && l.erreurs.length) {
    html += '<section class="section" id="sec-err"><div class="section-titre"><span class="icone">🛠️</span><h2>' + esc(t("pyErreursFrequentes")) + "</h2></div>" +
      '<p class="texte-doux">' + esc(t("pyErreursIntro")) + "</p>" +
      l.erreurs.map(function (e) {
        return '<details class="accordeon"><summary>⚠️ ' + riche(tx(e.probleme)) + "</summary>" +
          '<div class="accordeon-corps"><p>✅ ' + riche(tx(e.solution)) + "</p></div></details>";
      }).join("") + "</section>";
  }

  /* ================= Simulation (MicroPython) et lien vers le projet Arduino ================= */
  if (surCarte && (l.wokwiUrl || l.projetLie)) {
    html += '<section class="section">';
    if (l.wokwiUrl) {
      var circuitPret = l.wokwiUrl.indexOf("/projects/new/") === -1;
      html += '<div class="simulation carte carte-pad"><div><strong>🧪 ' + esc(t("pySimulationMicro")) + "</strong>" +
        "<p>" + esc(t(circuitPret ? "simulationAidePrete" : "simulationAide")) + "</p></div>" +
        '<a class="btn btn-bleu" href="' + esc(l.wokwiUrl) + '" target="_blank" rel="noopener noreferrer">▶ ' + esc(t("pySimulationMicro")) + "</a></div>";
    }
    var pl = l.projetLie ? s.projetParId(l.projetLie) : null;
    if (pl) {
      html += '<h3 class="sous-titre">🤖 ' + esc(t("pyProjetLie")) + '</h3><div class="grille grille-3">' + RL.carteProjet(pl) + "</div>";
    }
    html += "</section>";
  }

  /* ================= Quiz ================= */
  if (l.quiz && l.quiz.length) {
    html += '<section class="section" id="sec-qui"><div class="section-titre"><span class="icone">❓</span><h2>' + esc(t("quiz")) + "</h2></div>" +
      '<div id="quiz"></div></section>';
  }

  /* ================= Fin de la leçon ================= */
  html += '<section class="section fin-projet carte carte-pad" id="fin-lecon"></section>';

  racine.innerHTML = html;

  /* ---------------- Interactions ---------------- */
  racine.querySelectorAll("[data-cible]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = document.getElementById(b.getAttribute("data-cible"));
      if (c) c.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // « J'ai compris » de chaque partie
  racine.querySelectorAll(".lecon-partie").forEach(function (li) {
    var i = parseInt(li.getAttribute("data-partie"), 10);
    var input = li.querySelector(".case input");
    input.addEventListener("change", function () {
      var cochee = s.basculerEtape(l.id, i);
      input.checked = cochee;
      li.classList.toggle("faite", cochee);
      input.parentNode.classList.toggle("cochee", cochee);
      if (cochee) ui.flashPoints(input.parentNode, P.etape);
      majProgression();
      ui.verifierBadges();
    });
  });

  // Boutons « Copier » des exemples
  racine.querySelectorAll("[data-copier]").forEach(function (b) {
    var p = l.parties[parseInt(b.getAttribute("data-copier"), 10)];
    b.addEventListener("click", function () { copierAvecRetour(b, p.code); });
  });
  var bc = racine.querySelector("#btn-copier-correction");
  if (bc) bc.addEventListener("click", function () { copierAvecRetour(bc, exo.correction); });

  // État de l'exécuteur + chargement en arrière-plan
  if (executable) {
    var zoneEtat = racine.querySelector("#py-etat");
    RL.python.surEtat(function (e) {
      if (!zoneEtat.isConnected) return;
      zoneEtat.className = "py-etat py-etat-" + e;
      if (e === "chargement") zoneEtat.innerHTML = '<span class="py-point"></span> ' + esc(t("pyEtatChargement"));
      else if (e === "pret") zoneEtat.innerHTML = '<span class="py-point"></span> ' + esc(t("pyEtatPret"));
      else if (e === "echec") {
        zoneEtat.innerHTML = '<span class="py-point"></span> ' + esc(t("pyEtatEchec")) +
          ' <button type="button" class="btn btn-petit btn-contour">' + esc(t("pyReessayer")) + "</button>";
        zoneEtat.querySelector("button").addEventListener("click", function () { RL.python.precharger(); });
      } else zoneEtat.innerHTML = "";
    });
    RL.python.precharger();
  }

  // Exemples exécutables : une console sous chaque exemple
  var consolesExemples = {};
  racine.querySelectorAll("[data-executer]").forEach(function (b) {
    var i = b.getAttribute("data-executer");
    var boite = racine.querySelector('[data-console="' + i + '"]');
    b.addEventListener("click", function () {
      if (!consolesExemples[i]) consolesExemples[i] = RL.python.console(boite);
      consolesExemples[i].lancer(l.parties[parseInt(i, 10)].code);
    });
  });

  // Exercice : éditeur, exécution, vérification
  if (exoEditeur) brancherExercice();
  afficherValidationExo();
  afficherQuiz();
  majProgression();

  /* ---------------- Fonctions internes ---------------- */

  function copierAvecRetour(btn, texte) {
    RL.copier(texte, function () {
      var span = btn.querySelector("span");
      span.textContent = t("copie");
      btn.classList.add("btn-vert");
      setTimeout(function () { span.textContent = t("copier"); btn.classList.remove("btn-vert"); }, 1800);
    });
  }

  /** « Sortie attendue » : celle de l'exercice, sinon celle du premier test. */
  function blocSortieAttendue() {
    var ex = exo.exemple || (exo.tests && exo.tests[0] && exo.tests[0].attendu !== undefined ? exo.tests[0] : null);
    if (!ex) return "";
    var sortie = ex.sortie !== undefined ? ex.sortie : ex.attendu;
    return '<div class="sortie-exemple sortie-attendue">' +
      (ex.entrees && ex.entrees.length ? '<p class="sortie-entrees">⌨️ ' + esc(t("pySiTape")) + " " + ex.entrees.map(function (e) { return '<code dir="ltr">' + esc(e) + "</code>"; }).join(" ") + "</p>" : "") +
      '<span class="sortie-titre">🎯 ' + esc(t("pySortieAttendue")) + '</span><pre dir="ltr">' + esc(sortie) + "</pre></div>";
  }

  function brancherExercice() {
    var zone = racine.querySelector("#editeur");
    var depart = exo.depart || "";
    var sauve = s.lireCode(l.id);
    zone.value = sauve !== null ? sauve : depart;
    RL.python.editeur(zone);
    var minuterie = null;
    zone.addEventListener("input", function () {
      clearTimeout(minuterie);
      minuterie = setTimeout(function () { s.ecrireCode(l.id, zone.value); }, 400);
    });

    var btnExec = racine.querySelector("#btn-executer");
    var btnVerif = racine.querySelector("#btn-verifier");
    var btnStop = racine.querySelector("#btn-arreter");
    var resultat = racine.querySelector("#resultat-verif");
    var verification = null;   // vérification en cours (pour « Arrêter »)
    var consoleExo = RL.python.console(racine.querySelector("#console-exo"), {
      surFin: function () { occupe(false); }
    });

    function occupe(oui) {
      btnStop.hidden = !oui;
      btnExec.disabled = oui;
      if (btnVerif) btnVerif.disabled = oui;
    }

    btnExec.addEventListener("click", function () {
      s.ecrireCode(l.id, zone.value);
      resultat.innerHTML = "";
      occupe(true);
      consoleExo.lancer(zone.value);
    });
    btnStop.addEventListener("click", function () {
      if (verification) { verification.annuler(); verification = null; resultat.innerHTML = ""; }
      consoleExo.arreter();
      occupe(false);
    });
    if (btnVerif) {
      btnVerif.addEventListener("click", function () {
        s.ecrireCode(l.id, zone.value);
        consoleExo.vider();
        consoleExo.element.hidden = true;
        occupe(true);
        resultat.innerHTML = '<div class="info">⏳ ' + esc(RL.python.etat === "pret" ? t("pyVerifEnCours") : t("pyChargement")) + "</div>";
        verification = RL.python.verifier(zone.value, exo.tests, function (r) {
          verification = null;
          occupe(false);
          afficherVerification(r, resultat);
        });
      });
    }

    // Remettre le code de départ (avec confirmation dans la page)
    var conf = racine.querySelector("#confirmer-depart");
    racine.querySelector("#btn-depart").addEventListener("click", function () { conf.hidden = false; });
    racine.querySelector("#btn-depart-non").addEventListener("click", function () { conf.hidden = true; });
    racine.querySelector("#btn-depart-oui").addEventListener("click", function () {
      zone.value = depart;
      s.ecrireCode(l.id, null);
      conf.hidden = true;
      zone.focus();
    });
  }

  /** Affiche le résultat de la vérification automatique. */
  function afficherVerification(r, zone) {
    if (r.echec) {
      zone.innerHTML = '<div class="astuce">📡 ' + esc(t("pyHorsLigne")) + "</div>";
      return;
    }
    var h = '<div class="verif ' + (r.ok ? "verif-ok" : "verif-ko") + '">' +
      '<p class="verif-titre"><strong>' + (r.ok ? "✅ " + esc(t("pyVerifOk")) : "❌ " + esc(t("pyVerifKo"))) + "</strong></p>";
    if (!r.ok) {
      // On montre seulement le premier test raté : plus simple à corriger
      var rate = r.resultats.filter(function (x) { return !x.ok; })[0];
      var n = r.resultats.indexOf(rate) + 1;
      h += '<div class="verif-test"><p><strong>' + esc(t("pyVerifTest", { n: n })) + "</strong>" +
        (rate.test.entrees && rate.test.entrees.length ? " · " + esc(t("pyVerifEntrees")) + " : " + rate.test.entrees.map(function (e) { return '<code dir="ltr">' + esc(e) + "</code>"; }).join(" ") : "") + "</p>";
      if (rate.erreur) {
        h += "<p>" + esc(t("pyVerifErreur")) + '</p><pre class="verif-pre" dir="ltr">' + esc(rate.erreur) + "</pre>";
      } else if (rate.delai) {
        h += "<p>⏱️ " + esc(t("pyVerifDelai")) + "</p>";
      } else {
        h += '<div class="verif-comparaison">' +
          '<div><span class="sortie-titre">' + esc(t("pyVerifObtenu")) + '</span><pre class="verif-pre" dir="ltr">' + (comparaisonLignes(rate.obtenu, rate.attendu) || esc(t("pyVerifRien"))) + "</pre></div>" +
          (rate.attendu !== null
            ? '<div><span class="sortie-titre">' + esc(t("pyVerifAttendu")) + '</span><pre class="verif-pre" dir="ltr">' + esc(rate.attendu) + "</pre></div>"
            : '<div><span class="sortie-titre">' + esc(t("pyVerifContient")) + '</span><pre class="verif-pre" dir="ltr">' + esc((rate.test.contient || []).join("\n")) + "</pre></div>") +
          "</div>";
      }
      h += "</div>";
    }
    h += "</div>";
    zone.innerHTML = h;
    if (r.ok && s.validerExo(l.id)) {
      ui.flashPoints(zone, P.exercice_reussi || 30);
      ui.confettis();
      afficherValidationExo();
      majProgression();
      ui.verifierBadges();
    }
  }

  /** Sortie de l'élève, avec les lignes différentes de la sortie attendue surlignées. */
  function comparaisonLignes(obtenu, attendu) {
    if (!obtenu) return "";
    if (attendu === null) return esc(obtenu);
    var a = attendu.split("\n");
    return obtenu.split("\n").map(function (ligne, i) {
      return ligne === a[i] ? esc(ligne) : '<mark class="verif-diff">' + (esc(ligne) || " ") + "</mark>";
    }).join("\n");
  }

  /** Exercice réussi : message, ou bouton « J'ai réussi » pour les exercices sans vérification automatique. */
  function afficherValidationExo() {
    var zone = racine.querySelector("#exo-validation");
    if (!zone || !exo) return;
    if (s.exoReussi(l.id)) {
      zone.innerHTML = '<div class="succes">🎉 ' + esc(t("pyExoReussi")) + "</div>";
      return;
    }
    if (exoAuto) { zone.innerHTML = ""; return; }
    zone.innerHTML = '<button type="button" class="btn btn-orange">✅ ' + esc(t("pyExoManuel")) + "</button>";
    zone.querySelector("button").addEventListener("click", function (e) {
      s.validerExo(l.id);
      ui.flashPoints(e.currentTarget, P.exercice_reussi || 30);
      ui.confettis();
      afficherValidationExo();
      majProgression();
      ui.verifierBadges();
    });
  }

  function blocMateriel() {
    return '<section class="section" id="sec-mat"><div class="section-titre"><span class="icone">🧰</span><h2>' + esc(t("materielNecessaire")) + "</h2></div>" +
      '<div class="grille grille-4 liste-materiel">' + l.materiel.map(function (m) {
        var comp = ui.materiel(m.id);
        if (!comp) return "";
        return '<a class="carte carte-lien materiel-item" href="#/materiel/' + esc(m.id) + '">' +
          '<div class="materiel-image">' + ui.imgMateriel(comp) + '<span class="quantite" dir="ltr">×' + m.quantite + "</span></div>" +
          '<div class="materiel-texte"><strong>' + esc(tx(comp.nom)) + "</strong>" +
          '<span class="texte-doux">' + esc(t("quantite")) + " : " + m.quantite + "</span></div></a>";
      }).join("") + "</div></section>";
  }

  function blocCablage() {
    var h = '<section class="section" id="sec-cab"><div class="section-titre"><span class="icone">🔌</span><h2>' + esc(t("cablage")) + "</h2></div>";
    if (l.images && l.images.cablage) h += '<div class="carte cablage" dir="ltr">' + ui.img(l.images.cablage, t("cablage")) + "</div>";
    if (l.connexions && l.connexions.length) {
      h += '<h3 class="sous-titre">' + esc(t("connexions")) + "</h3>" +
        '<div class="tableau-conteneur"><table class="tableau"><thead><tr>' +
        "<th>" + esc(t("fil")) + "</th><th>" + esc(t("composant")) + "</th><th>" + esc(t("brocheComposant")) + "</th>" +
        "<th>" + esc(t("via")) + "</th><th>" + esc(t("brocheCarte")) + "</th></tr></thead><tbody>" +
        l.connexions.map(function (c) {
          return '<tr><td><span class="fil-couleur" style="background:' + esc(c.couleur) + '"></span></td>' +
            '<td dir="auto">' + esc(c.nom ? tx(c.nom) : c.composant) + "</td>" +
            '<td><span class="broche" dir="auto">' + esc(c.brocheNom ? tx(c.brocheNom) : c.brocheComposant) + "</span></td>" +
            "<td>" + (c.via ? '<span class="etiquette etiquette-orange" dir="auto">' + esc(tx(c.via)) + "</span>" : '<span class="texte-doux">— ' + esc(t("direct")) + "</span>") + "</td>" +
            '<td><span class="broche broche-carte" dir="ltr">' + esc(c.brocheCarte) + "</span></td></tr>";
        }).join("") + "</tbody></table></div>";
    }
    if (l.precaution) h += '<div class="astuce">⚠️ ' + riche(tx(l.precaution)) + "</div>";
    return h + "</section>";
  }

  /** Quiz : une seule réponse par question, correction immédiate (même logique que les projets). */
  function afficherQuiz() {
    var zone = racine.querySelector("#quiz");
    if (!zone) return;
    var rep = s.reponsesActuelles(l.id);
    var essai = s.enNouvelEssai(l.id);
    var nbRep = Object.keys(rep).length, score = s.scoreActuel(l), n = l.quiz.length;

    var h = essai ? "" : '<p class="texte-doux">' + esc(t("quizRegle")) + "</p>";
    h += l.quiz.map(function (q, i) {
      var repondu = rep[i] !== undefined;
      var juste = repondu && rep[i] === q.bonne;
      return '<div class="carte carte-pad question' + (repondu ? (juste ? " juste" : " faux") : "") + '" data-q="' + i + '">' +
        '<div class="question-num">' + esc(t("question")) + ' <bdi dir="ltr">' + (i + 1) + " / " + n + "</bdi></div>" +
        "<h3>" + riche(tx(q.question)) + "</h3>" +
        (q.code ? '<pre class="bloc-code quiz-code" dir="ltr"><code class="language-python">' + esc(q.code) + "</code></pre>" : "") +
        '<div class="choix">' + q.choix.map(function (c, j) {
          var cls = "choix-btn";
          if (repondu) {
            if (j === q.bonne) cls += " bon";
            else if (j === rep[i]) cls += " mauvais";
          }
          return '<button type="button" class="' + cls + '" data-c="' + j + '"' + (repondu ? " disabled" : "") + ">" +
            '<span class="choix-lettre" dir="ltr">' + String.fromCharCode(65 + j) + "</span><bdi>" + riche(tx(c)) + "</bdi></button>";
        }).join("") + "</div>" +
        (repondu ? '<div class="correction ' + (juste ? "succes" : "astuce") + '"><strong>' + esc(juste ? "✅ " + t("bonneReponse") : "❌ " + t("mauvaiseReponse")) + "</strong> " + riche(tx(q.explication)) + "</div>" : "") +
        "</div>";
    }).join("");

    var fini = nbRep === n;
    h += '<div class="quiz-score carte carte-pad"><div class="quiz-score-texte"><strong>' + esc(t("quizScore", { s: score, n: n })) + "</strong>" +
      (fini ? (score === n ? '<span class="succes">' + esc(t("quizParfait")) + "</span>" : "<span>" + esc(t("quizFini")) + "</span>") : "") + "</div>" +
      (fini ? '<button type="button" class="btn btn-petit btn-contour" id="btn-recommencer">🔄 ' + esc(t("recommencerQuiz")) + "</button>" : "") +
      "</div>";
    if (essai) h += '<p class="info quiz-note">ℹ️ ' + esc(t("quizNotePoints", { s: s.scoreQuiz(l), n: n })) + "</p>";
    zone.innerHTML = h;
    if (window.Prism) window.Prism.highlightAllUnder(zone);

    var btnRe = zone.querySelector("#btn-recommencer");
    if (btnRe) {
      btnRe.addEventListener("click", function () {
        s.recommencerQuiz(l.id);
        afficherQuiz();
        var premiere = zone.querySelector(".question");
        if (premiere) premiere.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    zone.querySelectorAll(".choix-btn:not([disabled])").forEach(function (b) {
      b.addEventListener("click", function () {
        var bloc = b.closest(".question");
        var i = parseInt(bloc.getAttribute("data-q"), 10);
        var j = parseInt(b.getAttribute("data-c"), 10);
        var res = s.repondre(l, i, j);
        if (!res.ok) return;
        if (res.premiereTentative && j === l.quiz[i].bonne) ui.flashPoints(b, P.quiz_bonne_reponse);
        afficherQuiz();
        majProgression();
        ui.verifierBadges();
      });
    });
  }

  /** Leçon suivante dans l'ordre du parcours. */
  function leconSuivante() {
    var liste = s.lecons();
    var i = liste.indexOf(l);
    return i >= 0 && i < liste.length - 1 ? liste[i + 1] : null;
  }

  /** Barre de progression et bloc « Leçon terminée ». */
  function majProgression() {
    var pct = s.progressionLecon(l);
    var b = racine.querySelector("#barre-lecon");
    if (b) b.innerHTML = ui.barre(pct, niv.couleur);
    var pc = racine.querySelector("#pct-lecon");
    if (pc) pc.textContent = pct + "%";

    var fin = racine.querySelector("#fin-lecon");
    var suivante = leconSuivante();
    var lienSuivant = suivante
      ? '<a class="btn btn-bleu" href="#/lecon/' + esc(suivante.id) + '">' + esc(t("pyLeconSuivante")) + " : " + esc(tx(suivante.titre)) + ' <span class="fleche">→</span></a>'
      : '<a class="btn btn-bleu" href="#/projets">🤖 ' + esc(t("pyVersRobotique")) + ' <span class="fleche">→</span></a>';

    if (s.leconTerminee(l.id)) {
      fin.innerHTML = '<div class="fin-emoji">🏆</div><h2>' + esc(t("pyBravoLecon")) + "</h2>" +
        '<button type="button" class="btn btn-vert btn-large" disabled>' + esc(t("pyDejaTerminee")) + "</button>" +
        '<div class="fin-actions">' + lienSuivant + "</div>";
      return;
    }
    var nP = (l.parties || []).length, fP = s.etapesFaites(l.id).length;
    var pret = s.leconPrete(l);
    fin.innerHTML = '<div class="fin-emoji">' + (pret ? "🏁" : "🔒") + "</div>" +
      '<button type="button" class="btn btn-orange btn-large" id="btn-terminer"' + (pret ? "" : ' disabled aria-describedby="fin-raison"') + ">" + esc(t("pyTerminer")) + "</button>" +
      (pret ? "" : '<div class="fin-raison" id="fin-raison"><p>🔒 ' + esc(t("pyFinPourquoi")) + "</p>" +
        '<p class="fin-compte"><strong>' + esc(t("pyFinParties", { f: Math.min(fP, nP), n: nP })) + "</strong>" +
        (exo ? " · <strong>" + esc(t("pyFinExo", { r: s.exoReussi(l.id) ? t("pyOui") : t("pyNon") })) + "</strong>" : "") + "</p></div>");
    var btn = fin.querySelector("#btn-terminer");
    btn.addEventListener("click", function () {
      if (btn.disabled) return;
      s.terminerLecon(l.id);
      ui.flashPoints(btn, P.lecon_terminee || 20);
      ui.confettis();
      ui.toast(t("pyBravoLecon"));
      majProgression();
      ui.verifierBadges();
    });
  }
};
