/* =====================================================================
   RoboLab — qrcode.js
   Petit générateur de QR code (sans bibliothèque, fonctionne hors ligne).
   Utilisé par les fiches imprimables pour le lien vers la simulation Wokwi.
   Mode « octets », correction d'erreur M (15 %), versions 1 à 10
   (jusqu'à 213 caractères : largement assez pour une adresse).
   RL.qr.matrice(texte) → tableau de lignes de booléens (true = noir)
   RL.qr.svg(texte, titre) → balise <svg> prête à insérer
   ===================================================================== */
window.RL = window.RL || {};

RL.qr = (function () {
  // Correction M, versions 1 à 10 : octets de correction par bloc, nombre de blocs
  var ECC_PAR_BLOC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var NB_BLOCS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

  /* ---------- Calculs dans le corps de Galois GF(256) ---------- */
  function mul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z & 0xff;
  }
  function diviseur(degre) {
    var r = [], racine = 1, i, j;
    for (i = 0; i < degre - 1; i++) r.push(0);
    r.push(1);
    for (i = 0; i < degre; i++) {
      for (j = 0; j < r.length; j++) {
        r[j] = mul(r[j], racine);
        if (j + 1 < r.length) r[j] ^= r[j + 1];
      }
      racine = mul(racine, 0x02);
    }
    return r;
  }
  function reste(donnees, div) {
    var r = div.map(function () { return 0; });
    donnees.forEach(function (b) {
      var f = b ^ r.shift();
      r.push(0);
      div.forEach(function (c, i) { r[i] ^= mul(c, f); });
    });
    return r;
  }

  /* ---------- Tailles ---------- */
  function modulesBruts(v) {
    var n = (16 * v + 128) * v + 64;
    if (v >= 2) {
      var na = Math.floor(v / 7) + 2;
      n -= (25 * na - 10) * na - 55;
      if (v >= 7) n -= 36;
    }
    return n;
  }
  function octetsDonnees(v) { return Math.floor(modulesBruts(v) / 8) - ECC_PAR_BLOC[v] * NB_BLOCS[v]; }
  function positionsAlignement(v, taille) {
    if (v === 1) return [];
    var na = Math.floor(v / 7) + 2;
    var pas = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2;
    var r = [6];
    for (var pos = taille - 7; r.length < na; pos -= pas) r.splice(1, 0, pos);
    return r;
  }

  /* ---------- Texte → octets UTF-8 ---------- */
  function utf8(texte) {
    var s = unescape(encodeURIComponent(texte)), r = [];
    for (var i = 0; i < s.length; i++) r.push(s.charCodeAt(i));
    return r;
  }

  /** Construit la matrice du QR code (masque choisi automatiquement, ou imposé). */
  function matrice(texte, masqueImpose) {
    var octets = utf8(texte), v, i, j;
    for (v = 1; v <= 10; v++) {
      if (4 + (v < 10 ? 8 : 16) + octets.length * 8 <= octetsDonnees(v) * 8) break;
    }
    if (v > 10) throw new Error("Texte trop long pour le QR code");

    // 1) Suite de bits : mode octets, longueur, données, fin, remplissage
    var bits = [];
    function ajouter(val, n) { for (var k = n - 1; k >= 0; k--) bits.push((val >>> k) & 1); }
    ajouter(4, 4);
    ajouter(octets.length, v < 10 ? 8 : 16);
    octets.forEach(function (b) { ajouter(b, 8); });
    var capacite = octetsDonnees(v) * 8;
    ajouter(0, Math.min(4, capacite - bits.length));
    ajouter(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xec; bits.length < capacite; pad ^= 0xec ^ 0x11) ajouter(pad, 8);
    var donnees = [];
    for (i = 0; i < bits.length; i += 8) {
      var o = 0;
      for (j = 0; j < 8; j++) o = (o << 1) | bits[i + j];
      donnees.push(o);
    }

    // 2) Correction d'erreur par blocs, puis entrelacement
    var nb = NB_BLOCS[v], ecc = ECC_PAR_BLOC[v], brut = Math.floor(modulesBruts(v) / 8);
    var nbCourts = nb - brut % nb, longCourt = Math.floor(brut / nb);
    var div = diviseur(ecc), blocs = [], k = 0;
    for (i = 0; i < nb; i++) {
      var d = donnees.slice(k, k + longCourt - ecc + (i < nbCourts ? 0 : 1));
      k += d.length;
      var e = reste(d, div);
      if (i < nbCourts) d.push(0);
      blocs.push(d.concat(e));
    }
    var final = [];
    for (i = 0; i < blocs[0].length; i++) {
      for (j = 0; j < blocs.length; j++) {
        if (i !== longCourt - ecc || j >= nbCourts) final.push(blocs[j][i]);
      }
    }

    // 3) Motifs fixes (repères, alignement, synchronisation)
    var taille = v * 4 + 17, m = [], fixe = [];
    for (i = 0; i < taille; i++) { m.push([]); fixe.push([]); for (j = 0; j < taille; j++) { m[i].push(false); fixe[i].push(false); } }
    function poser(x, y, noir) { m[y][x] = noir; fixe[y][x] = true; }
    for (i = 0; i < taille; i++) { poser(6, i, i % 2 === 0); poser(i, 6, i % 2 === 0); }
    [[3, 3], [taille - 4, 3], [3, taille - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var dist = Math.max(Math.abs(dx), Math.abs(dy)), x = c[0] + dx, y = c[1] + dy;
        if (x >= 0 && x < taille && y >= 0 && y < taille) poser(x, y, dist !== 2 && dist !== 4);
      }
    });
    var al = positionsAlignement(v, taille), dernier = al.length - 1;
    al.forEach(function (ay, a) {
      al.forEach(function (ax, b) {
        if ((a === 0 && b === 0) || (a === 0 && b === dernier) || (a === dernier && b === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) poser(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    function format(masque) {
      var d = masque, r = d;          // correction M = 00
      for (var n = 0; n < 10; n++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412;
      function bit(n) { return ((b >>> n) & 1) !== 0; }
      for (n = 0; n <= 5; n++) poser(8, n, bit(n));
      poser(8, 7, bit(6)); poser(8, 8, bit(7)); poser(7, 8, bit(8));
      for (n = 9; n < 15; n++) poser(14 - n, 8, bit(n));
      for (n = 0; n < 8; n++) poser(taille - 1 - n, 8, bit(n));
      for (n = 8; n < 15; n++) poser(8, taille - 15 + n, bit(n));
      poser(8, taille - 8, true);
    }
    format(0);
    if (v >= 7) {
      var r = v;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
      var vb = (v << 12) | r;
      for (i = 0; i < 18; i++) {
        var bt = ((vb >>> i) & 1) !== 0, a2 = taille - 11 + i % 3, b2 = Math.floor(i / 3);
        poser(a2, b2, bt); poser(b2, a2, bt);
      }
    }

    // 4) Placement des données en zigzag
    var n2 = 0;
    for (var droite = taille - 1; droite >= 1; droite -= 2) {
      if (droite === 6) droite = 5;
      for (var vert = 0; vert < taille; vert++) {
        for (j = 0; j < 2; j++) {
          var x = droite - j, monte = ((droite + 1) & 2) === 0, y = monte ? taille - 1 - vert : vert;
          if (!fixe[y][x] && n2 < final.length * 8) {
            m[y][x] = ((final[n2 >>> 3] >>> (7 - (n2 & 7))) & 1) !== 0;
            n2++;
          }
        }
      }
    }

    // 5) Masque : on garde celui qui donne la meilleure lisibilité
    function appliquer(masque) {
      for (var y = 0; y < taille; y++) for (var x = 0; x < taille; x++) {
        if (fixe[y][x]) continue;
        var inv;
        switch (masque) {
          case 0: inv = (x + y) % 2 === 0; break;
          case 1: inv = y % 2 === 0; break;
          case 2: inv = x % 3 === 0; break;
          case 3: inv = (x + y) % 3 === 0; break;
          case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: inv = x * y % 2 + x * y % 3 === 0; break;
          case 6: inv = (x * y % 2 + x * y % 3) % 2 === 0; break;
          default: inv = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (inv) m[y][x] = !m[y][x];
      }
    }
    function penalite() {
      var p = 0, noirs = 0, x, y;
      function ligne(get) {
        var run = 1, s = 0, seq = [];
        for (var i = 0; i < taille; i++) seq.push(get(i));
        for (i = 1; i <= taille; i++) {
          if (i < taille && seq[i] === seq[i - 1]) run++;
          else { if (run >= 5) s += 3 + run - 5; run = 1; }
        }
        var motif = [1, 0, 1, 1, 1, 0, 1];
        for (i = 0; i + 7 <= taille; i++) {
          var ok = true;
          for (var q = 0; q < 7; q++) if (seq[i + q] !== !!motif[q]) { ok = false; break; }
          if (!ok) continue;
          var avant = true, apres = true;
          for (q = 1; q <= 4; q++) {
            if (i - q >= 0 && seq[i - q]) avant = false;
            if (i + 6 + q < taille && seq[i + 6 + q]) apres = false;
          }
          if (avant || apres) s += 40;
        }
        return s;
      }
      for (y = 0; y < taille; y++) p += ligne(function (i) { return m[y][i]; });
      for (x = 0; x < taille; x++) p += ligne(function (i) { return m[i][x]; });
      for (y = 0; y < taille - 1; y++) for (x = 0; x < taille - 1; x++) {
        var c = m[y][x];
        if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
      }
      for (y = 0; y < taille; y++) for (x = 0; x < taille; x++) if (m[y][x]) noirs++;
      p += Math.floor(Math.abs(noirs * 20 - taille * taille * 10) / (taille * taille)) * 10;
      return p;
    }
    var choisi = masqueImpose;
    if (choisi === undefined) {
      var mini = Infinity;
      for (var mk = 0; mk < 8; mk++) {
        appliquer(mk); format(mk);
        var pe = penalite();
        if (pe < mini) { mini = pe; choisi = mk; }
        appliquer(mk);              // le masque s'annule en l'appliquant deux fois
      }
    }
    appliquer(choisi); format(choisi);
    return m;
  }

  /** QR code en SVG (marge blanche de 4 modules, noir sur blanc). */
  function svg(texte, titre) {
    var m = matrice(texte), n = m.length, bord = 4, t = n + 2 * bord, d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if (m[y][x]) d += "M" + (x + bord) + " " + (y + bord) + "h1v1h-1z";
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + " " + t + '" class="qr" role="img" aria-label="' +
      RL.ui.esc(titre || texte) + '" shape-rendering="crispEdges"><rect width="' + t + '" height="' + t + '" fill="#fff"/>' +
      '<path d="' + d + '" fill="#000"/></svg>';
  }

  return { matrice: matrice, svg: svg };
})();
