/* =====================================================================
   RoboLab — fiche imprimable d'une leçon Python
   #/lecon/<id>/fiche       → fiche élève (lignes pour écrire, quiz sans réponses)
   #/lecon/<id>/fiche-prof  → fiche professeur (correction, réponses, erreurs fréquentes)
   Même mise en page A4 que les fiches projets (css/fiche.css).
   Le QR code ouvre la leçon dans la version en ligne de RoboLab
   (ou la simulation Wokwi pour une leçon MicroPython déjà enregistrée).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.ficheLecon = function (racine, l, prof) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, tx = RL.tx, riche = RL.riche;

  function image(sources, alt) { return ui.img(sources, alt).replace('loading="lazy"', 'loading="eager"'); }
  function titreSection(icone, texte) { return '<h2 class="fiche-h2"><span aria-hidden="true">' + icone + "</span> " + esc(texte) + "</h2>"; }
  function caseVide(cochee) { return '<span class="fiche-case' + (cochee ? " cochee" : "") + '" aria-hidden="true">' + (cochee ? "✔" : "") + "</span>"; }
  function lignes(n) { var h = ""; for (var i = 0; i < n; i++) h += '<div class="fiche-ligne"></div>'; return h; }
  function paragraphes(v) { return (tx(v) || []).map(function (x) { return "<p>" + riche(x) + "</p>"; }).join(""); }
  function code(texte, nom) {
    return '<div class="fiche-code" dir="ltr">' + (nom ? '<div class="fiche-code-nom">' + esc(nom) + "</div>" : "") +
      String(texte || "").replace(/\s+$/, "").split(/\n\s*\n/).map(function (bloc) {
        return '<pre class="fiche-code-bloc">' + esc(bloc) + "</pre>";
      }).join("") + "</div>";
  }

  var niv = RL.pyNiveau(l.niveau) || { emoji: "🐍", nom: "" };
  var autre = prof ? "fiche" : "fiche-prof";
  var exo = l.exercice || null;

  // Adresse du QR code : simulation Wokwi enregistrée, sinon la leçon en ligne
  var canon = document.querySelector('link[rel="canonical"]');
  var base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : (canon ? canon.href : "");
  var simu = l.wokwiUrl && l.wokwiUrl.indexOf("/projects/new/") === -1;
  var urlQr = simu ? l.wokwiUrl : base + "#/lecon/" + l.id;

  /* ---------- Barre d'outils (écran seulement) ---------- */
  var h = '<div class="fiche-outils">' +
    '<a class="btn btn-contour btn-petit" href="#/lecon/' + esc(l.id) + '"><span class="fleche">←</span> ' + esc(t("ficheRetour")) + "</a>" +
    '<button type="button" class="btn btn-orange btn-petit" id="btn-imprimer">🖨️ ' + esc(t("ficheImprimer")) + "</button>" +
    '<a class="btn btn-contour btn-petit" href="#/lecon/' + esc(l.id) + "/" + autre + '">' + (prof ? "📄 " + esc(t("ficheEleve")) : "📘 " + esc(t("ficheProf"))) + "</a>" +
    '<span class="fiche-astuce">💡 ' + esc(t("ficheAstuce")) + "</span></div>";

  h += '<article class="fiche' + (prof ? " fiche-prof" : "") + '">';

  /* ---------- En-tête ---------- */
  h += '<header class="fiche-entete"><div class="fiche-entete-texte">' +
    '<div class="fiche-surtitre"><span dir="ltr">RoboLab</span> · ' + esc(t("pyTitre")) + " · " + esc(t(prof ? "ficheProf" : "ficheLecon")) + "</div>" +
    "<h1>" + esc(l.emoji || "🐍") + " " + esc(tx(l.titre)) + "</h1>" +
    (prof ? '<p class="fiche-mention-prof">📘 ' + esc(t("ficheProfMention")) + "</p>" : "") +
    '<ul class="fiche-metas">' +
    "<li><strong>" + esc(t("niveau")) + " :</strong> " + esc(niv.emoji + " " + tx(niv.nom)) + "</li>" +
    "<li><strong>" + esc(t("pyLecon")) + ' :</strong> <span dir="ltr">' + l.niveau + "." + l.ordre + "</span></li>" +
    "<li><strong>" + esc(t("duree")) + " :</strong> " + l.duree + " " + esc(t("min")) + "</li></ul>" +
    "<p>" + riche(tx(l.resume)) + "</p></div>";
  if (urlQr) {
    h += '<figure class="fiche-qr">' + RL.qr.svg(urlQr, tx(l.titre)) +
      "<figcaption><small>" + esc(simu ? t("ficheQr") : t("ficheLeconQr")) + "</small></figcaption></figure>";
  }
  h += "</header>";

  /* ---------- Matériel et câblage (MicroPython) ---------- */
  if (l.materiel) {
    h += '<section class="fiche-section fiche-bloc">' + titreSection("🧰", t("materielNecessaire")) +
      '<table class="fiche-tableau fiche-materiel"><thead><tr><th class="col-case">' + esc(t("ficheFait")) + "</th><th></th><th>" + esc(t("composant")) + "</th><th>" + esc(t("quantite")) + "</th></tr></thead><tbody>" +
      l.materiel.map(function (m) {
        var c = ui.materiel(m.id);
        if (!c) return "";
        return '<tr><td class="col-case">' + caseVide(false) + '</td><td class="col-image">' + image([c.photo, c.image], tx(c.nom)) + "</td>" +
          "<td>" + esc(tx(c.nom)) + '</td><td class="col-quantite"><span dir="ltr">× ' + m.quantite + "</span></td></tr>";
      }).join("") + "</tbody></table></section>";
    if (l.images && l.images.cablage) {
      h += '<section class="fiche-section fiche-bloc">' + titreSection("🔌", t("cablage")) +
        '<div class="fiche-schema" dir="ltr">' + image(l.images.cablage, t("cablage")) + "</div>" +
        (l.precaution ? '<p class="fiche-note">⚠️ ' + riche(tx(l.precaution)) + "</p>" : "") + "</section>";
    }
    if (l.connexions && l.connexions.length) {
      h += '<section class="fiche-section fiche-bloc">' + titreSection("🔗", t("connexions")) +
        '<table class="fiche-tableau fiche-connexions"><thead><tr><th>' + esc(t("composant")) + "</th><th>" +
        esc(t("brocheComposant")) + "</th><th>" + esc(t("via")) + "</th><th>" + esc(t("brocheCarte")) + "</th></tr></thead><tbody>" +
        l.connexions.map(function (c) {
          return '<tr><td dir="auto">' + esc(c.nom ? tx(c.nom) : c.composant) + "</td>" +
            '<td dir="auto">' + esc(c.brocheNom ? tx(c.brocheNom) : c.brocheComposant) + "</td>" +
            '<td dir="auto">' + (c.via ? esc(tx(c.via)) : "— " + esc(t("direct"))) + "</td>" +
            '<td><span class="fiche-broche" dir="ltr">' + esc(c.brocheCarte) + "</span></td></tr>";
        }).join("") + "</tbody></table></section>";
    }
  }

  /* ---------- Explication : les parties ---------- */
  h += '<section class="fiche-section">' + titreSection("📖", t("pyIntroduction")) + '<ol class="fiche-etapes fiche-parties">' +
    (l.parties || []).map(function (p, i) {
      return '<li class="fiche-partie"><h3><span class="fiche-num" dir="ltr">' + (i + 1) + "</span> " + esc(tx(p.titre)) + "</h3>" +
        paragraphes(p.texte) +
        (p.liste ? "<ol>" + (tx(p.liste) || []).map(function (x) { return "<li>" + riche(x) + "</li>"; }).join("") + "</ol>" : "") +
        (p.code ? code(p.code, p.fichier || (l.type === "carte" ? "main.py" : "")) : "") +
        (p.sortie !== undefined ? '<p class="fiche-note">🖥️ ' + esc(t("pyCeQuiSaffiche")) + ' :</p><div class="fiche-code fiche-sortie" dir="ltr"><pre class="fiche-code-bloc">' + esc(p.sortie) + "</pre></div>" : "") +
        "</li>";
    }).join("") + "</ol></section>";

  /* ---------- Exercice ---------- */
  if (exo) {
    h += '<section class="fiche-section fiche-bloc fiche-defi">' + titreSection("✍️", t("pyExercice")) + paragraphes(exo.consigne);
    if (exo.taches) h += "<ol>" + (tx(exo.taches) || []).map(function (x) { return "<li>" + caseVide(false) + " " + riche(x) + "</li>"; }).join("") + "</ol>";
    var ex = exo.exemple || (exo.tests && exo.tests[0] && exo.tests[0].attendu !== undefined ? exo.tests[0] : null);
    if (ex) {
      h += (ex.entrees && ex.entrees.length ? '<p class="fiche-note">⌨️ ' + esc(t("pySiTape")) + ' <span dir="ltr">' + ex.entrees.map(esc).join(" · ") + "</span></p>" : "") +
        '<p class="fiche-note">🎯 ' + esc(t("pySortieAttendue")) + ' :</p><div class="fiche-code fiche-sortie" dir="ltr"><pre class="fiche-code-bloc">' +
        esc(ex.sortie !== undefined ? ex.sortie : ex.attendu) + "</pre></div>";
    }
    if (prof && exo.correction) {
      h += '<p class="fiche-note"><strong>🔑 ' + esc(t("pyCorrection")) + " :</strong></p>" + code(exo.correction) + paragraphes(exo.explication);
    } else if (!exo.manuel) {
      h += '<p class="fiche-note">' + esc(t("ficheTonProgramme")) + " :</p>" + lignes(Math.max(6, Math.min(12, String(exo.correction || "").split("\n").length + 2)));
    }
    h += "</section>";
  }

  /* ---------- Quiz ---------- */
  if (l.quiz && l.quiz.length) {
    h += '<section class="fiche-section">' + titreSection("❓", t("quiz")) +
      (prof ? "" : '<p class="fiche-note">' + esc(t("ficheCoche")) + "</p>") +
      '<ol class="fiche-quiz">' + l.quiz.map(function (q) {
        return '<li class="fiche-question"><h3>' + riche(tx(q.question)) + "</h3>" +
          (q.code ? code(q.code) : "") +
          '<ul class="fiche-choix">' + q.choix.map(function (c, j) {
            var bonne = prof && j === q.bonne;
            return '<li class="' + (bonne ? "bonne" : "") + '">' + caseVide(bonne) +
              ' <span class="fiche-lettre" dir="ltr">' + String.fromCharCode(65 + j) + "</span> <bdi>" + riche(tx(c)) + "</bdi></li>";
          }).join("") + "</ul>" +
          (prof ? '<p class="fiche-reponse"><strong>' + esc(t("ficheReponse")) + ' : <span dir="ltr">' + String.fromCharCode(65 + q.bonne) + "</span></strong> — " + riche(tx(q.explication)) + "</p>" : "") +
          "</li>";
      }).join("") + "</ol></section>";
  }

  /* ---------- Erreurs fréquentes (fiche professeur) ---------- */
  if (prof && l.erreurs && l.erreurs.length) {
    h += '<section class="fiche-section">' + titreSection("🛠️", t("ficheErreursFrequentes")) + '<ul class="fiche-depannage">' +
      l.erreurs.map(function (d) {
        return "<li><p><strong>⚠️ " + esc(t("ficheProbleme")) + " :</strong> " + riche(tx(d.probleme)) + "</p>" +
          "<p><strong>✅ " + esc(t("ficheSolution")) + " :</strong> " + riche(tx(d.solution)) + "</p></li>";
      }).join("") + "</ul></section>";
  }

  /* ---------- Zone élève ---------- */
  h += '<section class="fiche-section fiche-bloc fiche-equipe">' +
    '<div class="fiche-champ"><strong>' + esc(t("ficheEquipe")) + ' :</strong><span class="fiche-pointilles"></span></div>' +
    '<div class="fiche-champ"><strong>' + esc(t("ficheDate")) + ' :</strong><span class="fiche-pointilles"></span></div>' +
    '<div class="fiche-champ fiche-champ-large"><strong>' + esc(t("ficheRemarques")) + " :</strong>" + lignes(3) + "</div></section>";

  h += "</article>";
  racine.innerHTML = h;
  document.body.classList.add("vue-fiche");
  setTimeout(function () { document.title = tx(l.titre) + " · " + t(prof ? "ficheProf" : "ficheLecon"); }, 0);

  racine.querySelector("#btn-imprimer").addEventListener("click", function () {
    var imgs = [].slice.call(racine.querySelectorAll("img"));
    Promise.all(imgs.map(function (im) {
      return im.complete ? null : new Promise(function (ok) { im.addEventListener("load", ok); im.addEventListener("error", ok); });
    })).then(function () { window.print(); });
  });
};
