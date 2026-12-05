/* =====================================================================
   RoboLab — page Bases (#/bases)
   Affiche les sections de ROBOLAB_BASES : paragraphes, étapes,
   schéma, formule et code selon ce que contient chaque section.
   Les fiches de montage (champ « montage ») affichent des étapes
   illustrées à cocher, comme les étapes des projets : photo .jpg si
   elle existe, sinon le dessin .svg.
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.bases = function (racine, param) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, tx = RL.tx, s = RL.store;
  var P = window.ROBOLAB_POINTS || {};
  var sections = window.ROBOLAB_BASES || [];
  var projets = window.ROBOLAB_PROJETS || [];
  var titreMontagesFait = false;

  var html = '<header class="entete-page"><h1>📚 ' + esc(t("basesTitre")) + '</h1><p class="intro">' + esc(t("basesIntro")) + "</p>" +
    '<p><a class="btn btn-petit btn-orange" href="#/programme">🗓️ ' + esc(t("voirProgramme")) + "</a></p></header>";

  // Sommaire (boutons qui font défiler, pour ne pas casser la navigation par hash)
  html += '<nav class="sommaire" aria-label="' + esc(t("sommaire")) + '">' +
    sections.map(function (sec) {
      return '<button type="button" class="filtre" data-cible="base-' + esc(sec.id) + '">' + esc(sec.emoji) + " " + esc(RL.tx(sec.titre)) + "</button>";
    }).join("") + "</nav>";

  sections.forEach(function (sec) {
    if (sec.montage && !titreMontagesFait) {
      titreMontagesFait = true;
      html += '<h2 class="titre-categorie">🔧 ' + esc(t("montagesTitre")) + "</h2>";
    }
    html += '<section class="carte carte-pad base-section" id="base-' + esc(sec.id) + '">' +
      '<div class="section-titre"><span class="icone">' + esc(sec.emoji) + "</span><h2>" + esc(RL.tx(sec.titre)) + "</h2></div>";

    if (sec.paragraphes) {
      html += (RL.tx(sec.paragraphes) || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    }
    if (sec.formule) {
      html += '<div class="formule ltr" dir="ltr">' + esc(sec.formule) + "</div>";
    }
    if (sec.schema) {
      // Le schéma suit le sens de lecture de la langue (les flèches sont déjà adaptées dans les données)
      html += '<div class="schema-bloc">' + esc(RL.tx(sec.schema)) + "</div>";
    }
    if (sec.etapes) {
      html += '<ol class="etapes-base">' + (RL.tx(sec.etapes) || []).map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ol>";
    }
    if (sec.code) {
      html += '<pre class="bloc-code" dir="ltr"><code class="language-cpp">' + esc(sec.code) + "</code></pre>";
    }
    if (sec.montage) html += blocMontage(sec);
    html += "</section>";
  });

  racine.innerHTML = html;

  // Étapes de montage à cocher (même enregistrement que les étapes des projets)
  racine.querySelectorAll(".etape[data-montage]").forEach(function (li) {
    var id = li.getAttribute("data-montage"), i = parseInt(li.getAttribute("data-etape"), 10);
    var input = li.querySelector("input");
    input.addEventListener("change", function () {
      var cochee = s.basculerEtape(id, i);
      input.checked = cochee;
      li.classList.toggle("faite", cochee);
      input.parentNode.classList.toggle("cochee", cochee);
      if (cochee) ui.flashPoints(input.parentNode, P.etape);
      var compteur = document.getElementById("compteur-" + id);
      if (compteur) compteur.textContent = s.etapesFaites(id).length;
      ui.verifierBadges();
    });
  });

  racine.querySelectorAll("[data-cible]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cible = document.getElementById(b.getAttribute("data-cible"));
      if (cible) cible.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  function blocMontage(sec) {
    var h = "";
    var pieces = (sec.materiel || []).map(function (id) {
      var m = ui.materiel(id);
      return m ? '<a class="etiquette" href="#/materiel/' + esc(id) + '">' + esc(tx(m.nom)) + "</a>" : "";
    }).join("");
    if (pieces) h += '<h3 class="sous-titre">🧰 ' + esc(t("montagePieces")) + '</h3><div class="seance-liens">' + pieces + "</div>";
    var lies = projets.filter(function (p) { return (p.montages || []).indexOf(sec.id) !== -1; });
    if (lies.length) {
      h += '<h3 class="sous-titre">🤖 ' + esc(t("montageProjets")) + '</h3><div class="seance-liens">' +
        lies.map(function (p) { return '<a class="etiquette etiquette-orange" href="#/projet/' + esc(p.id) + '">' + esc(tx(p.titre)) + "</a>"; }).join("") + "</div>";
    }
    h += '<h3 class="sous-titre">📋 ' + esc(t("etapes")) + ' <span class="etiquette"><bdi dir="ltr"><span id="compteur-' + esc(sec.id) + '">' + s.etapesFaites(sec.id).length +
      "</span> / " + sec.montage.length + "</bdi> " + esc(t("montageFaites")) + "</span></h3>";
    h += '<ol class="etapes etapes-montage">' + sec.montage.map(function (e, i) {
      var faite = s.etapeFaite(sec.id, i);
      return '<li class="carte etape' + (faite ? " faite" : "") + '" data-montage="' + esc(sec.id) + '" data-etape="' + i + '">' +
        '<div class="etape-image">' + ui.img([e.image, e.illustration], tx(e.titre)) + "</div>" +
        '<div class="carte-pad etape-texte">' +
        '<div class="etape-titre"><span class="etape-num">' + (i + 1) + "</span><h3>" + esc(tx(e.titre)) + "</h3></div>" +
        "<p>" + esc(tx(e.texte)) + "</p>" +
        '<label class="case' + (faite ? " cochee" : "") + '"><input type="checkbox"' + (faite ? " checked" : "") + "> " + esc(t("etapeTerminee")) + "</label>" +
        "</div></li>";
    }).join("") + "</ol>";
    return h;
  }

  // #/bases/<id> : aller directement à la section (liens de la page Programme)
  if (param) {
    var cible = document.getElementById("base-" + param);
    if (cible) setTimeout(function () { cible.scrollIntoView({ block: "start" }); }, 0);
  }
};
