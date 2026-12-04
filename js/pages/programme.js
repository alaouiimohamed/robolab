/* =====================================================================
   RoboLab — page Programme (#/programme)
   Les séances de ROBOLAB_PROGRAMME, regroupées par module : module 0
   (parcours Python, séances P1 à P5), puis les 13 séances de robotique.
   Chaque séance renvoie vers les leçons Python, le matériel, les fiches
   Bases et les projets RoboLab (les projets pas encore prêts : « bientôt »).
   #/programme/<n> fait défiler jusqu'à la séance n (ex. #/programme/P2).
   ===================================================================== */
window.RL = window.RL || {};
RL.pages = RL.pages || {};

RL.pages.programme = function (racine, param) {
  var ui = RL.ui, esc = ui.esc, t = RL.t, tx = RL.tx;
  var prog = window.ROBOLAB_PROGRAMME || { modules: {}, seances: [] };
  var projets = window.ROBOLAB_PROJETS || [];
  var bases = window.ROBOLAB_BASES || [];

  function projet(id) { for (var i = 0; i < projets.length; i++) if (projets[i].id === id) return projets[i]; return null; }
  function base(id) { for (var i = 0; i < bases.length; i++) if (bases[i].id === id) return bases[i]; return null; }

  var html = '<header class="entete-page"><h1>🗓️ ' + esc(t("programmeTitre")) + '</h1><p class="intro">' + esc(t("programmeIntro")) + "</p></header>";

  // Sommaire : un bouton par séance
  html += '<nav class="sommaire" aria-label="' + esc(t("sommaire")) + '">' +
    prog.seances.map(function (s) {
      return '<button type="button" class="filtre" data-cible="seance-' + s.num + '"><bdi dir="ltr">' + s.num + "</bdi>. " + esc(tx(s.titre)) + "</button>";
    }).join("") + "</nav>";

  var moduleCourant = null;
  prog.seances.forEach(function (s) {
    if (s.module !== moduleCourant) {
      moduleCourant = s.module;
      html += '<h2 class="titre-categorie">' + esc(tx(prog.modules[s.module])) + "</h2>";
    }
    html += '<section class="carte carte-pad base-section seance" id="seance-' + s.num + '">' +
      '<div class="section-titre"><span class="icone seance-num">' + s.num + "</span><h2>" + esc(tx(s.titre)) + "</h2></div>" +
      '<p class="seance-objectif"><strong>🎯</strong> ' + esc(tx(s.objectif)) +
      ' <span class="etiquette">⏱️ ' + esc(t("seance")) + " " + s.num + " · " + (s.duree / 60) + " " + esc(t("heures")) + "</span></p>";

    // Déroulé
    html += '<h3 class="sous-titre">' + esc(t("seanceActivites")) + "</h3>" +
      '<ol class="etapes-base">' + (tx(s.activites) || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ol>";

    // Leçons Python (module 0)
    var lecons = (s.lecons || []).map(function (id) { return RL.store.leconParId(id); }).filter(Boolean);
    if (lecons.length) {
      html += '<h3 class="sous-titre">🐍 ' + esc(t("seanceLecons")) + "</h3>" +
        '<div class="grille grille-3">' + lecons.map(RL.carteLecon).join("") + "</div>";
    }

    // Matériel
    if (s.materiel.length) {
      html += '<h3 class="sous-titre">🧰 ' + esc(t("seanceMateriel")) + '</h3><div class="seance-liens">' +
        s.materiel.map(function (id) {
          var m = ui.materiel(id);
          return m ? '<a class="etiquette" href="#/materiel/' + esc(id) + '">' + esc(tx(m.nom)) + "</a>" : "";
        }).join("") + "</div>";
    }

    // Fiches Bases
    if (s.bases.length) {
      html += '<h3 class="sous-titre">📚 ' + esc(t("seanceBases")) + '</h3><div class="seance-liens">' +
        s.bases.map(function (id) {
          var b = base(id);
          return b ? '<a class="etiquette etiquette-orange" href="#/bases/' + esc(id) + '">' + esc(b.emoji) + " " + esc(tx(b.titre)) + "</a>" : "";
        }).join("") + "</div>";
    }

    // Projets (disponibles ou « bientôt »)
    var liste = s.projets.map(projet).filter(Boolean);
    if (liste.length) {
      html += '<h3 class="sous-titre">🤖 ' + esc(t("seanceProjets")) + "</h3>" +
        '<div class="grille grille-3">' + liste.map(RL.carteProjet).join("") + "</div>";
    }
    html += "</section>";
  });

  racine.innerHTML = html;

  racine.querySelectorAll("[data-cible]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cible = document.getElementById(b.getAttribute("data-cible"));
      if (cible) cible.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  if (param) {
    var cible = document.getElementById("seance-" + param);
    if (cible) setTimeout(function () { cible.scrollIntoView({ block: "start" }); }, 0);
  }
};
