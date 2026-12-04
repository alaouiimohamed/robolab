/* =====================================================================
   RoboLab — ui.js
   Petites fonctions d'affichage réutilisées par toutes les pages :
   échappement HTML, images avec repli, étoiles, barres de progression,
   notifications, confettis et animation des badges.
   ===================================================================== */
window.RL = window.RL || {};

RL.ui = (function () {
  var PLACEHOLDER = "assets/images/placeholder.svg";

  /** Échappe le texte avant de l'insérer dans du HTML. */
  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /**
   * Balise <img> avec une chaîne de repli :
   * sources = ["photo.jpg", "dessin.svg"] → si la 1re échoue on essaie la
   * suivante, puis placeholder.svg en dernier recours (gestion onerror).
   */
  function img(sources, alt, classe) {
    var liste = (Array.isArray(sources) ? sources : [sources]).filter(Boolean);
    if (liste[liste.length - 1] !== PLACEHOLDER) liste.push(PLACEHOLDER);
    var premiere = liste.shift();
    return '<img src="' + esc(premiere) + '" alt="' + esc(alt || RL.t("imageAlt")) + '"' +
      (classe ? ' class="' + esc(classe) + '"' : "") +
      ' loading="lazy" data-repli="' + esc(liste.join("|")) + '" onerror="RL.ui.imgErreur(this)">';
  }

  /** Appelée par onerror : passe à l'image suivante de la liste. */
  function imgErreur(el) {
    var reste = (el.getAttribute("data-repli") || "").split("|").filter(Boolean);
    if (!reste.length) { el.onerror = null; return; }
    var suivante = reste.shift();
    el.setAttribute("data-repli", reste.join("|"));
    el.src = suivante;
  }

  /** Image d'un composant : photo .jpg, sinon SVG, sinon placeholder. */
  function imgMateriel(m, classe) {
    return img([m.photo, m.image], RL.tx(m.nom), classe);
  }

  /** Difficulté en étoiles (sur 5). */
  function etoiles(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += '<span class="' + (i <= n ? "on" : "off") + '">' + (i <= n ? "★" : "☆") + "</span>";
    return '<span class="etoiles" role="img" aria-label="' + esc(RL.t("difficulte") + " " + n + "/5") + '">' + s + "</span>";
  }

  /** Barre de progression horizontale (pourcentage 0-100). */
  function barre(pct, couleur, petite) {
    return '<div class="barre' + (petite ? " barre-petite" : "") + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
      '<div class="barre-remplie" style="width:' + pct + "%;" + (couleur ? "background:" + esc(couleur) : "") + '"></div></div>';
  }

  /* ---------- Accès aux données ---------- */
  function niveau(id) {
    return (window.ROBOLAB_NIVEAUX || []).filter(function (n) { return n.id === id; })[0] || null;
  }
  function materiel(id) {
    return (window.ROBOLAB_MATERIEL || []).filter(function (m) { return m.id === id; })[0] || null;
  }
  /** Couleur d'un niveau : variable CSS --color-level-N (définie dans css/tokens.css). */
  function couleurNiveau(n) { return n ? "var(--color-level-" + n.id + ")" : ""; }
  /** Pastille colorée « niveau ». */
  function pastilleNiveau(idNiveau) {
    var n = niveau(idNiveau);
    if (!n) return "";
    return '<span class="pastille-niveau" style="--c:' + couleurNiveau(n) + '">' + esc(n.emoji) + " " + esc(RL.tx(n.nom)) + "</span>";
  }

  /* ---------- Notification courte (toast) ---------- */
  var minuterieToast = null;
  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(minuterieToast);
    minuterieToast = setTimeout(function () { el.classList.remove("visible"); }, 2200);
  }

  /** Petit « +5 pts » qui s'envole depuis un élément. */
  function flashPoints(el, nb) {
    if (!el || !nb) return;
    var r = el.getBoundingClientRect();
    var f = document.createElement("div");
    f.className = "flash-points";
    f.textContent = RL.t("gagne", { p: nb });
    f.style.left = (r.left + r.width / 2) + "px";
    f.style.top = (r.top + window.scrollY) + "px";
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 1200);
  }

  /* ---------- Confettis (canvas léger, sans bibliothèque) ---------- */
  function confettis() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.createElement("canvas");
    c.className = "confettis";
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    var W = c.width = window.innerWidth, H = c.height = window.innerHeight;
    // Couleurs de la charte, lues dans les variables CSS (css/tokens.css)
    var styles = getComputedStyle(document.documentElement);
    var couleurs = ["--color-primary", "--color-accent", "--color-success", "--color-level-2", "--color-level-3", "--color-dark"].map(function (v) {
      return styles.getPropertyValue(v).trim();
    });
    var parts = [];
    for (var i = 0; i < 160; i++) {
      parts.push({
        x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35,
        vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
        t: Math.random() * 6 + 4, r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3, c: couleurs[i % couleurs.length]
      });
    }
    var debut = performance.now();
    (function anime(now) {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2);
        ctx.restore();
      });
      if (now - debut < 3200) requestAnimationFrame(anime); else c.remove();
    })(debut);
  }

  /* ---------- Animation d'obtention de badge ---------- */
  var fileBadges = [];
  function annoncerBadges(liste) {
    if (!liste || !liste.length) return;
    fileBadges = fileBadges.concat(liste);
    if (!document.querySelector(".modale-badge")) afficherBadgeSuivant();
  }
  function afficherBadgeSuivant() {
    var b = fileBadges.shift();
    if (!b) return;
    var fond = document.createElement("div");
    fond.className = "modale-badge";
    fond.setAttribute("role", "dialog");
    fond.setAttribute("aria-modal", "true");
    fond.innerHTML =
      '<div class="modale-badge-boite">' +
      '<div class="modale-badge-titre">' + esc(RL.t("nouveauBadge")) + "</div>" +
      '<div class="modale-badge-emoji">' + esc(b.emoji) + "</div>" +
      '<div class="modale-badge-nom">' + esc(RL.tx(b.nom)) + "</div>" +
      '<p class="modale-badge-cond">' + esc(RL.tx(b.condition)) + "</p>" +
      '<button class="btn btn-orange" type="button">' + esc(RL.t("super")) + "</button></div>";
    function fermer() {
      fond.remove();
      afficherBadgeSuivant();
    }
    fond.addEventListener("click", function (e) {
      if (e.target === fond || e.target.tagName === "BUTTON") fermer();
    });
    document.body.appendChild(fond);
    fond.querySelector("button").focus();
    confettis();
  }

  /** Vérifie les badges après une action et lance l'animation si besoin. */
  function verifierBadges() {
    annoncerBadges(RL.store.verifierBadges());
    if (RL.app) RL.app.majEntete();
  }

  return {
    esc: esc, img: img, imgErreur: imgErreur, imgMateriel: imgMateriel,
    etoiles: etoiles, barre: barre, niveau: niveau, materiel: materiel,
    pastilleNiveau: pastilleNiveau, couleurNiveau: couleurNiveau, toast: toast, flashPoints: flashPoints,
    confettis: confettis, annoncerBadges: annoncerBadges, verifierBadges: verifierBadges,
    PLACEHOLDER: PLACEHOLDER
  };
})();
