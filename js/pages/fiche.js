/* =====================================================================
   RoboLab — fiche imprimable d'un projet
   #/projet/<id>/fiche       → fiche élève (quiz sans les réponses)
   #/projet/<id>/fiche-prof  → fiche professeur (réponses + dépannage)
   Mise en page A4 : voir css/fiche.css (@media print).
   Appelée par RL.pages.projet quand l'adresse se termine par /fiche.
   ===================================================================== */
window.RL = window.RL || {};

RL.pages.fiche = function (racine, p, prof) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, tx = RL.tx;

  // Couleur des fils écrite en toutes lettres : la fiche reste lisible en noir et blanc
  var COULEURS = {
    "#e11d48": { fr: "rouge", ar: "أحمر" },
    "#334155": { fr: "noir", ar: "أسود" },
    "#16a34a": { fr: "vert", ar: "أخضر" },
    "#2563eb": { fr: "bleu", ar: "أزرق" },
    "#eab308": { fr: "jaune", ar: "أصفر" },
    "#9333ea": { fr: "violet", ar: "بنفسجي" },
    "#f97316": { fr: "orange", ar: "برتقالي" }
  };
  function nomCouleur(c) { return COULEURS[String(c).toLowerCase()] ? tx(COULEURS[String(c).toLowerCase()]) : c; }
  // Images chargées tout de suite (pas en différé) : sinon elles manquent à l'impression
  function image(sources, alt) { return ui.img(sources, alt).replace('loading="lazy"', 'loading="eager"'); }
  function titreSection(icone, texte) { return '<h2 class="fiche-h2"><span aria-hidden="true">' + icone + "</span> " + esc(texte) + "</h2>"; }
  function caseVide(cochee) { return '<span class="fiche-case' + (cochee ? " cochee" : "") + '" aria-hidden="true">' + (cochee ? "✔" : "") + "</span>"; }
  function lignes(n) { var h = ""; for (var i = 0; i < n; i++) h += '<div class="fiche-ligne"></div>'; return h; }

  var niv = ui.niveau(p.niveau);
  var autre = prof ? "fiche" : "fiche-prof";
  var simulation = p.simulable !== false && p.wokwiUrl && p.wokwiUrl.indexOf("/projects/new/") === -1;

  /* ---------- Barre d'outils (écran seulement) ---------- */
  var h = '<div class="fiche-outils">' +
    '<a class="btn btn-contour btn-petit" href="#/projet/' + esc(p.id) + '"><span class="fleche">←</span> ' + esc(t("ficheRetour")) + "</a>" +
    '<button type="button" class="btn btn-orange btn-petit" id="btn-imprimer">🖨️ ' + esc(t("ficheImprimer")) + "</button>" +
    '<a class="btn btn-contour btn-petit" href="#/projet/' + esc(p.id) + "/" + autre + '">' + (prof ? "📄 " + esc(t("ficheEleve")) : "📘 " + esc(t("ficheProf"))) + "</a>" +
    '<span class="fiche-astuce">💡 ' + esc(t("ficheAstuce")) + "</span></div>";

  h += '<article class="fiche' + (prof ? " fiche-prof" : "") + '">';

  /* ---------- En-tête : titre, niveau, durée, QR code ---------- */
  h += '<header class="fiche-entete"><div class="fiche-entete-texte">' +
    '<div class="fiche-surtitre"><span dir="ltr">RoboLab</span> · ' + esc(t(prof ? "ficheProf" : "ficheProjet")) + "</div>" +
    "<h1>" + esc(tx(p.titre)) + "</h1>" +
    (prof ? '<p class="fiche-mention-prof">📘 ' + esc(t("ficheProfMention")) + "</p>" : "") +
    '<ul class="fiche-metas">' +
    "<li><strong>" + esc(t("niveau")) + " :</strong> " + (niv ? esc(niv.emoji + " " + tx(niv.nom)) : p.niveau) + "</li>" +
    "<li><strong>" + esc(t("duree")) + " :</strong> " + p.duree + " " + esc(t("min")) + "</li>" +
    '<li><strong dir="ltr">' + esc(p.carte === "esp32" ? "ESP32" : "Arduino Uno") + "</strong></li></ul></div>";
  if (simulation) {
    h += '<figure class="fiche-qr">' + RL.qr.svg(p.wokwiUrl, t("simulation")) +
      "<figcaption>" + esc(t(p.simulationVariante ? "simulationVariante" : "simulation")) + "<br><small>" + esc(t("ficheQr")) + "</small></figcaption></figure>";
  }
  h += "</header>";

  /* ---------- Objectif ---------- */
  h += '<section class="fiche-section">' + titreSection("🎯", t("objectif")) + "<p>" + esc(tx(p.objectif)) + "</p></section>";

  /* ---------- Matériel ---------- */
  h += '<section class="fiche-section fiche-bloc">' + titreSection("🧰", t("materielNecessaire")) +
    '<table class="fiche-tableau fiche-materiel"><thead><tr><th class="col-case">' + esc(t("ficheFait")) + "</th><th></th><th>" + esc(t("composant")) + "</th><th>" + esc(t("quantite")) + "</th></tr></thead><tbody>" +
    (p.materiel || []).map(function (m) {
      var c = ui.materiel(m.id);
      if (!c) return "";
      return "<tr><td class=\"col-case\">" + caseVide(false) + '</td><td class="col-image">' + image([c.photo, c.image], tx(c.nom)) + "</td>" +
        "<td>" + esc(tx(c.nom)) + '</td><td class="col-quantite"><span dir="ltr">× ' + m.quantite + "</span></td></tr>";
    }).join("") + "</tbody></table></section>";

  /* ---------- Schéma de câblage + tableau des connexions ---------- */
  h += '<section class="fiche-section fiche-bloc">' + titreSection("🔌", t("cablage")) +
    '<div class="fiche-schema" dir="ltr">' + image(p.images.cablage, t("cablage")) + "</div></section>";
  h += '<section class="fiche-section fiche-bloc">' + titreSection("🔗", t("connexions")) +
    '<table class="fiche-tableau fiche-connexions"><thead><tr><th>' + esc(t("fil")) + "</th><th>" + esc(t("composant")) + "</th><th>" +
    esc(t("brocheComposant")) + "</th><th>" + esc(t("via")) + "</th><th>" + esc(t("brocheCarte")) + "</th></tr></thead><tbody>" +
    (p.connexions || []).map(function (c) {
      return '<tr><td class="col-fil"><span class="fiche-fil" style="background:' + esc(c.couleur) + '"></span> ' + esc(nomCouleur(c.couleur)) + "</td>" +
        '<td dir="auto">' + esc(c.nom ? tx(c.nom) : c.composant) + "</td>" +
        '<td dir="auto">' + esc(c.brocheNom ? tx(c.brocheNom) : c.brocheComposant) + "</td>" +
        '<td dir="auto">' + (c.via ? esc(tx(c.via)) : "— " + esc(t("direct"))) + "</td>" +
        '<td><span class="fiche-broche" dir="ltr">' + esc(c.brocheCarte) + "</span></td></tr>";
    }).join("") + "</tbody></table></section>";

  /* ---------- Étapes numérotées avec illustration ---------- */
  h += '<section class="fiche-section">' + titreSection("📋", t("etapes")) + '<ol class="fiche-etapes">' +
    (p.etapes || []).map(function (e, i) {
      return '<li class="fiche-etape"><div class="fiche-etape-image">' + image(e.illustration ? [e.image, e.illustration] : e.image, tx(e.titre)) + "</div>" +
        '<div class="fiche-etape-texte"><h3><span class="fiche-num" dir="ltr">' + (i + 1) + "</span> " + esc(tx(e.titre)) + "</h3>" +
        "<p>" + esc(tx(e.texte)) + '</p><div class="fiche-fait">' + caseVide(false) + " " + esc(t("ficheFait")) + "</div></div></li>";
    }).join("") + "</ol></section>";

  /* ---------- Code complet (découpé en blocs : jamais coupé au milieu d'une fonction) ---------- */
  h += '<section class="fiche-section fiche-section-code">' + titreSection("💻", t("code"));
  if (p.bibliotheques && p.bibliotheques.length) {
    h += '<p class="fiche-note">📦 ' + esc(t("bibliotheques")) + ' : <span dir="ltr">' + p.bibliotheques.map(esc).join(", ") + "</span></p>";
  }
  h += '<div class="fiche-code" dir="ltr"><div class="fiche-code-nom">' + esc(p.id) + ".ino</div>" +
    String(p.code || "").replace(/\s+$/, "").split(/\n\s*\n/).map(function (bloc) {
      return '<pre class="fiche-code-bloc">' + esc(bloc) + "</pre>";
    }).join("") + "</div></section>";

  /* ---------- Quiz (cases à cocher ; réponses seulement sur la fiche professeur) ---------- */
  if (p.quiz && p.quiz.length) {
    h += '<section class="fiche-section">' + titreSection("❓", t("quiz")) +
      (prof ? "" : '<p class="fiche-note">' + esc(t("ficheCoche")) + "</p>") +
      '<ol class="fiche-quiz">' + p.quiz.map(function (q) {
        return '<li class="fiche-question"><h3>' + esc(tx(q.question)) + '</h3><ul class="fiche-choix">' +
          q.choix.map(function (c, j) {
            var bonne = prof && j === q.bonne;
            return '<li class="' + (bonne ? "bonne" : "") + '">' + caseVide(bonne) +
              ' <span class="fiche-lettre" dir="ltr">' + String.fromCharCode(65 + j) + "</span> <bdi>" + esc(tx(c)) + "</bdi></li>";
          }).join("") + "</ul>" +
          (prof ? '<p class="fiche-reponse"><strong>' + esc(t("ficheReponse")) + ' : <span dir="ltr">' + String.fromCharCode(65 + q.bonne) + "</span></strong> — " + esc(tx(q.explication)) + "</p>" : "") +
          "</li>";
      }).join("") + "</ol></section>";
  }

  /* ---------- Défi ---------- */
  if (p.defi) {
    h += '<section class="fiche-section fiche-bloc fiche-defi">' + titreSection("🚀", t("defi")) + "<p>" + esc(tx(p.defi)) + "</p>" +
      (prof ? "" : '<p class="fiche-note">' + esc(t("ficheSolutionDefi")) + "</p>" + lignes(3)) + "</section>";
  }

  /* ---------- Dépannage (fiche professeur) ---------- */
  if (prof && p.depannage && p.depannage.length) {
    h += '<section class="fiche-section">' + titreSection("🛠️", t("depannage")) + '<ul class="fiche-depannage">' +
      p.depannage.map(function (d) {
        return "<li><p><strong>⚠️ " + esc(t("ficheProbleme")) + " :</strong> " + esc(tx(d.probleme)) + "</p>" +
          "<p><strong>✅ " + esc(t("ficheSolution")) + " :</strong> " + esc(tx(d.solution)) + "</p></li>";
      }).join("") + "</ul></section>";
  }

  /* ---------- Zone équipe ---------- */
  h += '<section class="fiche-section fiche-bloc fiche-equipe">' +
    '<div class="fiche-champ"><strong>' + esc(t("ficheEquipe")) + ' :</strong><span class="fiche-pointilles"></span></div>' +
    '<div class="fiche-champ"><strong>' + esc(t("ficheDate")) + ' :</strong><span class="fiche-pointilles"></span></div>' +
    '<div class="fiche-champ fiche-champ-large"><strong>' + esc(t("ficheRemarques")) + " :</strong>" + lignes(3) + "</div></section>";

  h += "</article>";
  racine.innerHTML = h;
  document.body.classList.add("vue-fiche");
  // Titre de l'onglet = nom proposé pour le fichier PDF
  setTimeout(function () { document.title = tx(p.titre) + " · " + t(prof ? "ficheProf" : "ficheProjet"); }, 0);

  /* ---------- Impression : on attend que toutes les images soient chargées ---------- */
  racine.querySelector("#btn-imprimer").addEventListener("click", function () {
    var imgs = [].slice.call(racine.querySelectorAll("img"));
    Promise.all(imgs.map(function (im) {
      return im.complete ? null : new Promise(function (ok) { im.addEventListener("load", ok); im.addEventListener("error", ok); });
    })).then(function () { window.print(); });
  });
};
