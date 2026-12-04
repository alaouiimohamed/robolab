/* =====================================================================
   RoboLab — service-worker.js
   Rend l'application utilisable HORS LIGNE après la première visite.

   ⚠️ À CHAQUE MISE À JOUR de l'application (nouveau projet, photo, texte,
   correction...), augmenter le numéro de VERSION ci-dessous : les élèves
   verront alors le message « Nouvelle version disponible ».

   Ce qui est mis en cache à l'installation :
   1. les fichiers de l'application (liste FICHIERS ci-dessous) ;
   2. toutes les images citées dans data/*.js (couvertures, schémas,
      photos du matériel, et vos photos de résultats/étapes si elles
      existent) : pas besoin de les ajouter à la main ;
   3. Prism.js (CDN) et les polices Poppins, Inter et Noto Sans Arabic (Google Fonts).
   ===================================================================== */

var VERSION = "robolab-v7";

/* Fichiers de l'application (chemins relatifs au dossier du site) */
var FICHIERS = [
  "./",
  "index.html",
  "qrcode.html",
  "manifest.json",
  "css/tokens.css",
  "css/base.css",
  "css/composants.css",
  "css/pages.css",
  "js/i18n.js",
  "js/store.js",
  "js/ui.js",
  "js/router.js",
  "js/pwa.js",
  "js/app.js",
  "js/pages/accueil.js",
  "js/pages/niveaux.js",
  "js/pages/bases.js",
  "js/pages/projets.js",
  "js/pages/projet.js",
  "js/pages/materiel.js",
  "js/pages/parcours.js",
  "js/pages/credits.js",
  "js/pages/programme.js",
  "data/niveaux.js",
  "data/materiel.js",
  "data/projets.js",
  "data/bases.js",
  "data/credits.js",
  "data/programme.js",
  "assets/images/favicon.svg",
  "assets/images/placeholder.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-192.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png"
];

/* Bibliothèques externes (mêmes adresses que dans index.html) */
var EXTERNES = [
  "https://cdnjs.cloudflare.com/ajax/libs/prism-themes/1.9.0/prism-vs.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-clike.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-c.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-cpp.min.js"
];
var POLICES = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap";

/* Domaines externes mis en cache pendant l'utilisation */
var DOMAINES_CACHES = ["fonts.googleapis.com", "fonts.gstatic.com", "cdnjs.cloudflare.com"];

/* ---------- Liste des images citées dans les données ---------- */
function imagesDesDonnees() {
  var liste = [];
  try {
    // Les fichiers de données remplissent window.ROBOLAB_... : on fait pointer window vers le worker
    self.window = self;
    importScripts("data/materiel.js", "data/projets.js");
    (self.ROBOLAB_MATERIEL || []).forEach(function (m) {
      if (m.image) liste.push(m.image);
      if (m.photo) liste.push(m.photo);
    });
    (self.ROBOLAB_PROJETS || []).forEach(function (p) {
      var im = p.images || {};
      ["couverture", "cablage", "resultat"].forEach(function (k) { if (im[k]) liste.push(im[k]); });
      (p.etapes || []).forEach(function (e) {
        if (e.image) liste.push(e.image);
        if (e.illustration) liste.push(e.illustration);
      });
    });
  } catch (e) { /* données illisibles : on garde seulement les fichiers de base */ }
  return liste.filter(function (v, i, a) { return a.indexOf(v) === i; });
}

/* Calculée au démarrage du worker : importScripts n'est autorisé qu'à ce moment-là.
   Effet utile : si data/*.js change, le navigateur détecte aussi une mise à jour. */
var IMAGES = imagesDesDonnees();

/* Ajoute une adresse au cache sans faire échouer l'installation si elle manque
   (ex. une photo .jpg pas encore prise). */
function ajouterSiPossible(cache, url) {
  return fetch(url).then(function (rep) {
    if (rep.ok) return cache.put(url, rep);
  }).catch(function () { /* absente ou hors ligne : ignorée */ });
}

/* Met en cache la feuille Google Fonts ET les fichiers de police qu'elle cite */
function cacherPolices(cache) {
  return fetch(POLICES).then(function (rep) {
    if (!rep.ok) return;
    var copie = rep.clone();
    return rep.text().then(function (css) {
      var urls = (css.match(/url\((https:[^)]+)\)/g) || []).map(function (u) { return u.slice(4, -1); });
      return cache.put(POLICES, copie).then(function () {
        return Promise.all(urls.map(function (u) { return ajouterSiPossible(cache, u); }));
      });
    });
  }).catch(function () {});
}

/* ---------- Installation : remplissage du cache ---------- */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      // Les fichiers de base sont obligatoires (addAll échoue si l'un manque)
      return cache.addAll(FICHIERS.map(function (f) { return new Request(f, { cache: "reload" }); }))
        .then(function () {
          return Promise.all(
            IMAGES.concat(EXTERNES).map(function (u) { return ajouterSiPossible(cache, u); })
              .concat([cacherPolices(cache)])
          );
        });
    })
  );
  // Pas de skipWaiting ici : la page propose « Mettre à jour » (voir js/pwa.js)
});

/* ---------- Activation : suppression des anciennes versions du cache ---------- */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(noms.filter(function (n) {
        return n.indexOf("robolab-") === 0 && n !== VERSION;
      }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* La page demande d'activer tout de suite la nouvelle version */
self.addEventListener("message", function (event) {
  if (event.data === "ACTIVER_MAJ") self.skipWaiting();
});

/* ---------- Réponses aux requêtes ---------- */
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // 1. Pages HTML : réseau d'abord (contenu à jour), sinon la copie en cache
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (rep) {
        if (rep.ok) {
          var copie = rep.clone();
          caches.open(VERSION).then(function (c) { c.put("index.html", copie); });
        }
        return rep;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (r) {
          return r || caches.match("index.html");
        });
      })
    );
    return;
  }

  // 2. Polices et Prism (adresses versionnées) : cache d'abord
  if (DOMAINES_CACHES.indexOf(url.hostname) !== -1) {
    event.respondWith(
      caches.match(req).then(function (r) {
        return r || fetch(req).then(function (rep) {
          if (rep.ok || rep.type === "opaque") {
            var copie = rep.clone();
            caches.open(VERSION).then(function (c) { c.put(req, copie); });
          }
          return rep;
        });
      })
    );
    return;
  }

  // 3. Fichiers du site : réponse immédiate depuis le cache, puis mise à jour
  //    discrète en arrière-plan (« stale-while-revalidate »).
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(VERSION).then(function (cache) {
        return cache.match(req).then(function (enCache) {
          var reseau = fetch(req).then(function (rep) {
            if (rep.ok) cache.put(req, rep.clone());
            return rep;
          }).catch(function () {
            // Hors ligne et absent du cache (ex. photo pas encore prise) :
            // réponse 404 → l'image de remplacement s'affiche (onerror).
            return enCache || new Response("", { status: 404, statusText: "Hors ligne" });
          });
          return enCache || reseau;
        });
      })
    );
  }
  // 4. Autres sites (Wokwi, Wikimedia...) : comportement normal du navigateur
});
