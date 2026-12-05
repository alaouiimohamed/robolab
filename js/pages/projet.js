/* =====================================================================
   RoboLab — page Projet (#/projet/<id>)
   Objectif + photo du résultat, matériel (avec matériel manquant),
   câblage + tableau des connexions, étapes à cocher, code coloré
   avec Copier et explications, simulation Wokwi, dépannage, quiz,
   défi bonus et bouton « Projet terminé » avec confettis.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.projet = function (racine, id, sous) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, s = RL.store, tx = RL.tx;
  var P = window.ROBOLAB_POINTS || {};
  var p = s.projetParId(id);

  if (!p) {
    racine.innerHTML = '<div class="vide"><h1>🤖 ' + esc(t("projetIntrouvable")) + '</h1><a class="btn btn-bleu" href="#/projets">' + esc(t("retourProjets")) + "</a></div>";
    return;
  }

  var bientot = p.statut !== "disponible";
  // Fiche imprimable : #/projet/<id>/fiche (élève) ou /fiche-prof (avec les réponses)
  if (!bientot && (sous === "fiche" || sous === "fiche-prof")) {
    RL.pages.fiche(racine, p, sous === "fiche-prof");
    return;
  }
  var html = '<nav class="fil-ariane"><a href="#/projets">' + esc(t("navProjets")) + '</a> <span class="fleche">›</span> ' + esc(tx(p.titre)) + "</nav>";

  /* ================= En-tête du projet ================= */
  html += '<header class="projet-entete carte">' +
    '<div class="projet-entete-image">' + ui.img(p.images.couverture, tx(p.titre)) + "</div>" +
    '<div class="carte-pad projet-entete-texte">' +
    '<div class="carte-projet-haut">' + ui.pastilleNiveau(p.niveau) +
    '<span class="etiquette ltr">' + esc(p.carte === "esp32" ? "ESP32" : "Arduino Uno") + "</span>" +
    (bientot ? '<span class="etiquette etiquette-gris">⏳ ' + esc(t("bientot")) + "</span>" : "") + "</div>" +
    "<h1>" + esc(tx(p.titre)) + "</h1>" +
    '<p class="intro">' + esc(tx(p.resume)) + "</p>";
  if (!bientot) {
    html += '<div class="metas projet-metas">' +
      "<span>⏱️ " + esc(t("duree")) + " : " + p.duree + " " + esc(t("min")) + "</span>" +
      "<span>" + esc(t("difficulte")) + " : " + ui.etoiles(p.difficulte) + "</span>" +
      '<span class="points-projet">⭐ ' + p.points + " " + esc(t("pointsAbrev")) + "</span></div>" +
      '<div class="projet-progression"><div class="barre-legende"><span>' + esc(t("progressionProjet")) + '</span><span id="pct-projet">0%</span></div><div id="barre-projet"></div></div>' +
      '<div class="projet-fiches">' +
      '<a class="btn btn-petit btn-contour" href="#/projet/' + esc(p.id) + '/fiche">🖨️ ' + esc(t("imprimerFiche")) + "</a>" +
      '<a class="btn btn-petit btn-contour" href="#/projet/' + esc(p.id) + '/fiche-prof">📘 ' + esc(t("ficheProf")) + "</a></div>";
  }
  html += "</div></header>";

  /* ================= Projet « bientôt » : contenu réduit ================= */
  if (bientot) {
    html += '<div class="info">⏳ ' + esc(t("projetBientotTexte")) + "</div>";
    html += blocMateriel();
    html += '<p><a class="btn btn-contour" href="#/projets"><span class="fleche">←</span> ' + esc(t("retourProjets")) + "</a></p>";
    racine.innerHTML = html;
    return;
  }

  /* ---- Sommaire rapide ---- */
  var ancres = [["obj", "🎯", "objectif"], ["mat", "🧰", "materielNecessaire"], ["cab", "🔌", "cablage"], ["eta", "📋", "etapes"],
    ["cod", "💻", "code"], ["dep", "🛠️", "depannage"], ["qui", "❓", "quiz"], ["def", "🚀", "defi"]];
  html += '<nav class="sommaire sommaire-projet">' + ancres.map(function (a) {
    return '<button type="button" class="filtre" data-cible="sec-' + a[0] + '">' + a[1] + " " + esc(t(a[2])) + "</button>";
  }).join("") + "</nav>";

  /* ================= Objectif + photo du résultat ================= */
  // Sans photo resultat.jpg, on montre l'illustration de la dernière étape (montage terminé)
  function imagesResultat() {
    var et = p.etapes || [], der = et.length ? et[et.length - 1] : null;
    return der && der.illustration ? [p.images.resultat, der.illustration] : p.images.resultat;
  }
  // Noms bilingues des connexions ; repli sur le nom d'origine (utilisé aussi par les SVG)
  function nomComposant(c) { return c.nom ? tx(c.nom) : c.composant; }
  // Broche décrite par des mots (patte, curseur…) : police du texte plutôt que police du code
  function classeBroche(c) { return c.brocheNom && tx(c.brocheNom) !== c.brocheComposant ? " broche-texte" : ""; }
  function nomBroche(c) { return c.brocheNom ? tx(c.brocheNom) : c.brocheComposant; }
  html += '<section class="section" id="sec-obj"><div class="grille grille-2 objectif-grille">' +
    '<div class="carte carte-pad"><div class="section-titre"><span class="icone">🎯</span><h2>' + esc(t("objectif")) + "</h2></div>" +
    "<p>" + esc(tx(p.objectif)) + "</p></div>" +
    '<figure class="carte resultat"><figcaption>📸 ' + esc(t("resultatAttendu")) + "</figcaption>" +
    ui.img(imagesResultat(), t("resultatAttendu")) + "</figure>" +
    "</div></section>";

  /* ================= Matériel ================= */
  html += blocMateriel();

  /* ================= Câblage ================= */
  html += '<section class="section" id="sec-cab"><div class="section-titre"><span class="icone">🔌</span><h2>' + esc(t("cablage")) + "</h2></div>" +
    '<div class="carte cablage" dir="ltr">' + ui.img(p.images.cablage, t("cablage")) + "</div>" +
    "<h3 class=\"sous-titre\">" + esc(t("connexions")) + "</h3>" +
    '<div class="tableau-conteneur tableau-connexions"><table class="tableau"><thead><tr>' +
    "<th>" + esc(t("fil")) + "</th><th>" + esc(t("composant")) + "</th><th>" + esc(t("brocheComposant")) + "</th>" +
    "<th>" + esc(t("via")) + "</th><th>" + esc(t("brocheCarte")) + "</th></tr></thead><tbody>" +
    (p.connexions || []).map(function (c) {
      return "<tr>" +
        '<td><span class="fil-couleur" style="background:' + esc(c.couleur) + '"></span></td>' +
        "<td dir=\"auto\">" + esc(nomComposant(c)) + "</td>" +
        '<td><span class="broche' + classeBroche(c) + '" dir="auto">' + esc(nomBroche(c)) + "</span></td>" +
        "<td>" + (c.via ? '<span class="etiquette etiquette-orange" dir="auto">' + esc(tx(c.via)) + "</span>" : '<span class="texte-doux">— ' + esc(t("direct")) + "</span>") + "</td>" +
        '<td><span class="broche broche-carte" dir="ltr">' + esc(c.brocheCarte) + "</span></td></tr>";
    }).join("") + "</tbody></table></div>" +
    // Version téléphone : une carte par fil (le tableau est masqué en CSS sur petit écran)
    '<ul class="connexions-cartes">' + (p.connexions || []).map(function (c) {
      return '<li class="carte connexion-carte" style="--fil:' + esc(c.couleur) + '">' +
        '<span class="fil-couleur" style="background:' + esc(c.couleur) + '" aria-hidden="true"></span>' +
        '<div class="connexion-corps">' +
        '<strong class="connexion-composant">' + esc(nomComposant(c)) + "</strong>" +
        '<div class="connexion-liaison">' +
        '<span class="connexion-champ"><small>' + esc(t("brocheComposant")) + '</small><span class="broche' + classeBroche(c) + '" dir="auto">' + esc(nomBroche(c)) + "</span></span>" +
        '<span class="connexion-fleche" aria-hidden="true">' + (RL.lang === "ar" ? "←" : "→") + "</span>" +
        '<span class="connexion-champ"><small>' + esc(t("brocheCarte")) + '</small><span class="broche broche-carte" dir="ltr">' + esc(c.brocheCarte) + "</span></span>" +
        "</div>" +
        (c.via ? '<span class="etiquette etiquette-orange">' + esc(t("via")) + (RL.lang === "ar" ? " " : " : ") + esc(tx(c.via)) + "</span>" : "") +
        "</div></li>";
    }).join("") + "</ul></section>";

  /* ================= Étapes ================= */
  // Fiches de montage mécanique (page Bases) utiles avant les étapes
  var montages = (p.montages || []).map(function (id) {
    return (window.ROBOLAB_BASES || []).filter(function (b) { return b.id === id; })[0];
  }).filter(Boolean);
  html += '<section class="section" id="sec-eta"><div class="section-titre"><span class="icone">📋</span><h2>' + esc(t("etapes")) + "</h2></div>" +
    (montages.length ? '<div class="info montage-liens">🔧 ' + esc(t("montagesAvant")) + ' <span class="seance-liens">' +
      montages.map(function (b) { return '<a class="etiquette etiquette-orange" href="#/bases/' + esc(b.id) + '">' + esc(b.emoji) + " " + esc(tx(b.titre)) + "</a>"; }).join("") +
      "</span></div>" : "") +
    '<ol class="etapes">' + (p.etapes || []).map(function (e, i) {
      var faite = s.etapeFaite(p.id, i);
      return '<li class="carte etape' + (faite ? " faite" : "") + '" data-etape="' + i + '">' +
        // Photo .jpg si elle existe, sinon l'illustration SVG « montage progressif » de l'étape
        '<div class="etape-image">' + ui.img(e.illustration ? [e.image, e.illustration] : e.image, tx(e.titre)) + "</div>" +
        '<div class="carte-pad etape-texte">' +
        '<div class="etape-titre"><span class="etape-num">' + (i + 1) + "</span><h3>" + esc(tx(e.titre)) + "</h3></div>" +
        "<p>" + esc(tx(e.texte)) + "</p>" +
        '<label class="case' + (faite ? " cochee" : "") + '"><input type="checkbox"' + (faite ? " checked" : "") + "> " + esc(t("etapeTerminee")) + "</label>" +
        "</div></li>";
    }).join("") + "</ol></section>";

  /* ================= Code ================= */
  html += '<section class="section" id="sec-cod"><div class="section-titre"><span class="icone">💻</span><h2>' + esc(t("code")) + "</h2></div>";
  if (p.bibliotheques && p.bibliotheques.length) {
    html += '<div class="info">📦 ' + esc(t("bibliotheques")) + ' : <span class="ltr" dir="ltr">' + p.bibliotheques.map(esc).join(", ") + "</span></div>";
  }
  html += '<div class="code-boite" dir="ltr">' +
    '<div class="code-barre"><span class="code-nom">' + esc(p.id) + '.ino</span>' +
    '<button type="button" class="btn btn-petit btn-orange" id="btn-copier">📋 <span>' + esc(t("copier")) + "</span></button></div>" +
    '<pre class="bloc-code"><code class="language-cpp">' + esc(p.code) + "</code></pre></div>";
  if (p.explications && p.explications.length) {
    html += '<h3 class="sous-titre">🔍 ' + esc(t("explications")) + "</h3><p class=\"texte-doux\">" + esc(t("explicationsAide")) + "</p>" +
      p.explications.map(function (x) {
        return '<details class="accordeon explication"><summary><code class="language-cpp" dir="ltr">' + esc(x.ligne) + "</code></summary>" +
          '<div class="accordeon-corps"><p>' + esc(tx(x.texte)) + "</p></div></details>";
      }).join("");
  }
  if (p.simulable === false) {
    // Composants absents du simulateur (moteurs, L298N, TCRT5000, Bluetooth...) : message à la place du bouton
    html += '<div class="simulation carte carte-pad"><div><strong>🧪 ' + esc(t("simulationIndispo")) + "</strong><p>" +
      esc(p.simulationNote ? tx(p.simulationNote) : t("simulationIndispoAide")) + "</p></div></div>";
  } else if (p.wokwiUrl) {
    // Lien vers un circuit déjà câblé, ou (en attendant) vers un projet Wokwi vide
    var circuitPret = p.wokwiUrl.indexOf("/projects/new/") === -1;
    // Variante : certains composants absents de Wokwi sont remplacés (la phrase explique lesquels)
    var titreSim = t(p.simulationVariante ? "simulationVariante" : "simulation");
    html += '<div class="simulation carte carte-pad"><div><strong>🧪 ' + esc(titreSim) + "</strong>" +
      (p.simulationVariante ? "<p>" + esc(tx(p.simulationVariante)) + "</p>" : "") +
      "<p>" + esc(t(circuitPret ? "simulationAidePrete" : "simulationAide")) + "</p></div>" +
      '<a class="btn btn-bleu" href="' + esc(p.wokwiUrl) + '" target="_blank" rel="noopener noreferrer">▶ ' + esc(titreSim) + "</a></div>";
  }
  html += "</section>";

  /* ================= Dépannage ================= */
  if (p.depannage && p.depannage.length) {
    html += '<section class="section" id="sec-dep"><div class="section-titre"><span class="icone">🛠️</span><h2>' + esc(t("depannage")) + "</h2></div>" +
      '<p class="texte-doux">' + esc(t("depannageIntro")) + "</p>" +
      p.depannage.map(function (d) {
        return '<details class="accordeon"><summary>⚠️ ' + esc(tx(d.probleme)) + "</summary>" +
          '<div class="accordeon-corps"><p>✅ ' + esc(tx(d.solution)) + "</p></div></details>";
      }).join("") + "</section>";
  }

  /* ================= Quiz ================= */
  if (p.quiz && p.quiz.length) {
    html += '<section class="section" id="sec-qui"><div class="section-titre"><span class="icone">❓</span><h2>' + esc(t("quiz")) + "</h2></div>" +
      '<div id="quiz"></div></section>';
  }

  /* ================= Défi bonus ================= */
  if (p.defi) {
    html += '<section class="section" id="sec-def"><div class="carte carte-pad defi"><div class="section-titre"><span class="icone">🚀</span><h2>' + esc(t("defi")) + "</h2></div>" +
      "<p>" + esc(tx(p.defi)) + "</p><div id=\"defi-action\"></div></div></section>";
  }

  /* ================= Fin du projet ================= */
  html += '<section class="section fin-projet carte carte-pad" id="fin-projet"></section>';

  racine.innerHTML = html;

  /* ---------------- Interactions ---------------- */

  // Sommaire : défilement doux vers la section
  racine.querySelectorAll("[data-cible]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = document.getElementById(b.getAttribute("data-cible"));
      if (c) c.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Étapes à cocher
  racine.querySelectorAll(".etape").forEach(function (li) {
    var i = parseInt(li.getAttribute("data-etape"), 10);
    var input = li.querySelector("input");
    input.addEventListener("change", function () {
      var cochee = s.basculerEtape(p.id, i);
      input.checked = cochee;
      li.classList.toggle("faite", cochee);
      input.parentNode.classList.toggle("cochee", cochee);
      if (cochee) ui.flashPoints(input.parentNode, P.etape);
      majProgression();
      ui.verifierBadges();
    });
  });

  // Copier le code
  var btnCopier = racine.querySelector("#btn-copier");
  btnCopier.addEventListener("click", function () {
    copierTexte(p.code, function () {
      btnCopier.querySelector("span").textContent = t("copie");
      btnCopier.classList.add("btn-vert");
      setTimeout(function () {
        btnCopier.querySelector("span").textContent = t("copier");
        btnCopier.classList.remove("btn-vert");
      }, 1800);
    });
  });

  afficherQuiz();
  afficherDefi();
  majProgression();

  /* ---------------- Fonctions internes ---------------- */

  /** Bloc « Matériel nécessaire » avec le matériel manquant de l'équipe. */
  function blocMateriel() {
    var kitRempli = s.etat.kit.length > 0;
    var manque = s.manquants(p);
    var h = '<section class="section" id="sec-mat"><div class="section-titre"><span class="icone">🧰</span><h2>' + esc(t("materielNecessaire")) + "</h2></div>";
    if (!kitRempli) h += '<div class="astuce">💡 <a href="#/materiel">' + esc(t("kitAstuce")) + "</a></div>";
    else if (manque.length) h += '<div class="astuce">⚠️ ' + esc(t("materielManquantResume", { n: manque.length })) + "</div>";
    else h += '<div class="succes">' + esc(t("materielCompletResume")) + "</div>";

    h += '<div class="grille grille-4 liste-materiel">' + (p.materiel || []).map(function (m) {
      var comp = ui.materiel(m.id);
      if (!comp) return "";
      var manquant = kitRempli && manque.indexOf(m.id) !== -1;
      var etat = !kitRempli ? "" : manquant
        ? '<span class="etiquette etiquette-rouge">✖ ' + esc(t("manquant")) + "</span>"
        : '<span class="etiquette etiquette-vert">✔ ' + esc(t("dansKit")) + "</span>";
      return '<a class="carte carte-lien materiel-item' + (manquant ? " manquant" : "") + '" href="#/materiel/' + esc(m.id) + '">' +
        '<div class="materiel-image">' + ui.imgMateriel(comp) + '<span class="quantite" dir="ltr">×' + m.quantite + "</span></div>" +
        '<div class="materiel-texte"><strong>' + esc(tx(comp.nom)) + "</strong>" +
        '<span class="texte-doux">' + esc(t("quantite")) + " : " + m.quantite + "</span>" + etat + "</div></a>";
    }).join("") + "</div></section>";
    return h;
  }

  /** Met à jour la barre du projet et le bloc « Projet terminé ». */
  function majProgression() {
    var pct = s.progressionProjet(p);
    var b = racine.querySelector("#barre-projet");
    if (b) b.innerHTML = ui.barre(pct);
    var pc = racine.querySelector("#pct-projet");
    if (pc) pc.textContent = pct + "%";

    var fin = racine.querySelector("#fin-projet");
    var nE = (p.etapes || []).length, fE = s.etapesFaites(p.id).length;
    var suivant = projetSuivant();
    var lienSuivant = suivant ? '<a class="btn btn-bleu" href="#/projet/' + esc(suivant.id) + '">' + esc(t("projetSuivant")) + " : " + esc(tx(suivant.titre)) + ' <span class="fleche">→</span></a>' : "";

    if (s.estTermine(p.id)) {
      fin.innerHTML = '<div class="fin-emoji">🏆</div><h2>' + esc(t("bravoProjet")) + "</h2>" +
        '<button type="button" class="btn btn-vert btn-large" disabled>' + esc(t("projetDejaTermine")) + "</button>" +
        '<div class="fin-actions">' + lienSuivant + "</div>";
      return;
    }
    var pret = fE >= nE;
    // Bouton désactivé tant que toutes les étapes ne sont pas cochées :
    // un message explique pourquoi (relié au bouton par aria-describedby).
    fin.innerHTML = '<div class="fin-emoji">' + (pret ? "🏁" : "🔒") + "</div>" +
      '<button type="button" class="btn btn-orange btn-large" id="btn-terminer"' +
      (pret ? "" : ' disabled aria-describedby="fin-raison"') + ">" + esc(t("projetTermine")) + "</button>" +
      (pret ? "" :
        '<div class="fin-raison" id="fin-raison">' +
        "<p>🔒 " + esc(t("finPourquoi")) + "</p>" +
        '<p class="fin-compte"><strong>' + esc(t("finirEtapes", { f: fE, n: nE })) + "</strong> · " +
        esc(t("finReste", { r: nE - fE })) + "</p>" +
        '<button type="button" class="btn btn-petit btn-contour" id="btn-voir-etapes">📋 ' + esc(t("voirEtapes")) + "</button>" +
        "</div>");
    var voir = fin.querySelector("#btn-voir-etapes");
    if (voir) {
      voir.addEventListener("click", function () {
        // va directement à la première étape non cochée
        var cible = racine.querySelector(".etape:not(.faite)") || racine.querySelector("#sec-eta");
        if (cible) cible.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    var btn = fin.querySelector("#btn-terminer");
    btn.addEventListener("click", function () {
      if (btn.disabled) return;
      s.terminerProjet(p.id);
      ui.flashPoints(btn, P.projet_termine);
      ui.confettis();
      ui.toast(t("bravoProjet"));
      majProgression();
      ui.verifierBadges();
    });
  }

  /** Projet disponible suivant dans l'ordre de la liste. */
  function projetSuivant() {
    var liste = s.disponibles();
    var i = liste.indexOf(p);
    return i >= 0 && i < liste.length - 1 ? liste[i + 1] : null;
  }

  /** Quiz : une seule réponse par question, correction immédiate. */
  function afficherQuiz() {
    var zone = racine.querySelector("#quiz");
    if (!zone) return;
    var rep = s.reponsesActuelles(p.id);      // tentative affichée
    var essai = s.enNouvelEssai(p.id);          // true = ce n'est plus la 1re tentative
    var nbRep = Object.keys(rep).length, score = s.scoreActuel(p), n = p.quiz.length;

    var h = essai ? "" : '<p class="texte-doux">' + esc(t("quizRegle")) + "</p>";
    h += p.quiz.map(function (q, i) {
      var repondu = rep[i] !== undefined;
      var juste = repondu && rep[i] === q.bonne;
      return '<div class="carte carte-pad question' + (repondu ? (juste ? " juste" : " faux") : "") + '" data-q="' + i + '">' +
        '<div class="question-num">' + esc(t("question")) + ' <bdi dir="ltr">' + (i + 1) + " / " + n + "</bdi></div>" +
        "<h3>" + esc(tx(q.question)) + "</h3>" +
        '<div class="choix">' + q.choix.map(function (c, j) {
          var cls = "choix-btn";
          if (repondu) {
            if (j === q.bonne) cls += " bon";
            else if (j === rep[i]) cls += " mauvais";
          }
          return '<button type="button" class="' + cls + '" data-c="' + j + '"' + (repondu ? " disabled" : "") + ">" +
            '<span class="choix-lettre" dir="ltr">' + String.fromCharCode(65 + j) + "</span><bdi>" + esc(tx(c)) + "</bdi></button>";
        }).join("") + "</div>" +
        (repondu ? '<div class="correction ' + (juste ? "succes" : "astuce") + '"><strong>' + esc(juste ? "✅ " + t("bonneReponse") : "❌ " + t("mauvaiseReponse")) + "</strong> " + esc(tx(q.explication)) + "</div>" : "") +
        "</div>";
    }).join("");

    var fini = nbRep === n;
    h += '<div class="quiz-score carte carte-pad"><div class="quiz-score-texte"><strong>' + esc(t("quizScore", { s: score, n: n })) + "</strong>" +
      (fini ? (score === n ? '<span class="succes">' + esc(t("quizParfait")) + "</span>" : "<span>" + esc(t("quizFini")) + "</span>") : "") + "</div>" +
      // Bouton « Recommencer » : seulement quand la tentative en cours est terminée
      (fini ? '<button type="button" class="btn btn-petit btn-contour" id="btn-recommencer">🔄 ' + esc(t("recommencerQuiz")) + "</button>" : "") +
      "</div>";
    // Rappel : seule la 1re tentative rapporte des points
    if (essai) {
      h += '<p class="info quiz-note">ℹ️ ' + esc(t("quizNotePoints", { s: s.scoreQuiz(p), n: n })) + "</p>";
    }
    zone.innerHTML = h;

    var btnRe = zone.querySelector("#btn-recommencer");
    if (btnRe) {
      btnRe.addEventListener("click", function () {
        s.recommencerQuiz(p.id);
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
        var res = s.repondre(p, i, j);
        if (!res.ok) return;
        // points uniquement pour une bonne réponse à la 1re tentative
        if (res.premiereTentative && j === p.quiz[i].bonne) ui.flashPoints(b, P.quiz_bonne_reponse);
        afficherQuiz();
        majProgression();
        ui.verifierBadges();
      });
    });
  }

  /** Bouton « Défi réussi ». */
  function afficherDefi() {
    var zone = racine.querySelector("#defi-action");
    if (!zone) return;
    if (s.defiReussi(p.id)) {
      zone.innerHTML = '<div class="succes">🚀 ' + esc(t("defiValide")) + "</div>";
      return;
    }
    zone.innerHTML = '<button type="button" class="btn btn-orange">' + esc(t("defiReussi")) + "</button>";
    zone.querySelector("button").addEventListener("click", function (e) {
      s.validerDefi(p.id);
      ui.flashPoints(e.currentTarget, P.defi);
      ui.confettis();
      afficherDefi();
      ui.verifierBadges();
    });
  }

  /** Copie dans le presse-papiers (avec solution de secours). */
  function copierTexte(texte, ok) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texte).then(ok, function () { secours(); });
    } else secours();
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
  }
};
