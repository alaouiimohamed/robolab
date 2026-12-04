# RoboLab

Application web pour apprendre la programmation (Python) puis la robotique (Arduino, ESP32),
en arabe et en français.
Elle fonctionne sans serveur et sans installation : il suffit d'ouvrir `index.html`.

- Sur PC : double-cliquer sur `index.html` (Chrome, Edge ou Firefox).
- Sur téléphone : utiliser la version publiée sur GitHub Pages (voir plus bas).
- La progression de chaque équipe (étapes, quiz, défis, kit, badges, nom) est enregistrée
  dans le navigateur (localStorage). Chaque appareil a donc sa propre progression.
- Internet sert seulement pour les polices, la coloration du code (Prism.js), le simulateur Wokwi
  et, la première fois, l'exécuteur Python (Pyodide, environ 10 Mo, chargé depuis cdn.jsdelivr.net).
  Une fois installée depuis GitHub Pages (voir « Application installable »), elle fonctionne
  entièrement hors ligne, polices, coloration et exécuteur Python compris (après une première
  ouverture d'une leçon Python avec Internet). Sans Internet, les leçons restent lisibles et
  un message explique que l'exécuteur a besoin d'Internet la première fois.

## Parcours « Coding Python »

Module préalable à la robotique (onglet **Python**, `#/python`), en 4 niveaux et 22 leçons :
Bases, Logique, Fonctions et projets, MicroPython sur ESP32. Chaque leçon contient une explication
en parties (avec des exemples exécutables), un exercice, une correction et un mini-quiz, ainsi
qu'une fiche imprimable élève et professeur (`#/lecon/<id>/fiche`, `#/lecon/<id>/fiche-prof`).

- Le code s'exécute dans le navigateur avec Pyodide, dans un « Web Worker » : bouton **Arrêter**
  en cas de boucle infinie, champ de saisie pour `input()`.
- **Vérifier** lance le programme de l'élève avec des valeurs de test et compare ce qu'il affiche
  à la sortie attendue (seuls les `print()` comptent, pas le texte des questions `input()`).
- Les exercices sans vérification automatique (installation, MicroPython, quiz personnel)
  se valident avec le bouton « J'ai réussi l'exercice ».
- Les mêmes leçons se font sur PC avec PyCharm (leçon 1.0), et le niveau 4 avec Thonny sur une
  vraie carte ESP32.

## Organisation des fichiers

```
index.html              page unique (en-tête, menu, pied de page, chargement des scripts)
qrcode.html             grand QR code vers l'application (à projeter ou imprimer)
manifest.json           description de l'application installable (nom, couleurs, icônes)
service-worker.js       mise en cache pour le mode hors ligne (contient le numéro de VERSION)
css/
  base.css              couleurs, polices, en-tête, menu (haut sur PC, bas sur téléphone)
  composants.css        boutons, cartes, barres, accordéons, tableaux, badges, confettis
  pages.css             styles propres à chaque page
js/
  i18n.js               textes de l'interface en français et en arabe
  store.js              sauvegarde, points, progressions, badges
  ui.js                 images avec repli, étoiles, barres, confettis, animation des badges
  router.js             navigation par hash (#/accueil, #/projet/led-clignotante, ...)
  app.js                démarrage, bouton de langue
  pwa.js                bouton « Installer l'application », bandeau « nouvelle version »
  python-worker.js      Python dans le navigateur (Pyodide), dans un Web Worker
  python-runner.js      exécuteur côté page : console, input(), Arrêter, vérification, éditeur
  pages/                une page par fichier (accueil, niveaux, bases, projets, projet,
                        materiel, parcours, credits, programme, python, lecon, fiche-lecon)
data/                   tout le contenu (bilingue) : niveaux, matériel, projets, bases,
                        programme en séances, crédits photos, leçons Python (python.js)
assets/images/          illustrations, couvertures, schémas de câblage, photos,
                        python/<id-lecon>/cablage.svg (schémas ESP32 des leçons MicroPython),
                        apercu-og.png (image d'aperçu des liens WhatsApp / Facebook)
assets/icons/           icônes de l'application (PNG 192/512, « maskable », apple-touch-icon)
                        icon.svg et icon-maskable.svg sont les sources de ces PNG
```

Adresses des pages : `#/accueil`, `#/niveaux`, `#/bases`, `#/projets` (ou `#/projets/2` pour
filtrer le niveau 2), `#/projet/<id>`, `#/materiel`, `#/materiel/<id>`, `#/parcours`, `#/credits`,
`#/bases/<id>` (section des Bases), `#/programme` (programme des séances, `#/programme/P1`...),
`#/python` (ou `#/python/2` pour le niveau 2 du parcours Python), `#/lecon/<id>`.

Sur téléphone, la barre du bas garde 5 onglets (Accueil, Python, Projets, Parcours, Plus) ;
« Plus » ouvre Niveaux, Bases, Matériel, Programme et Crédits. Sur PC, le menu complet est en haut.

## Ajouter une leçon Python

1. Ouvrir `data/python.js` et copier une leçon du même niveau (tout le bloc `{ ... }`) dans
   `window.ROBOLAB_LECONS`, à sa place dans l'ordre du parcours.
2. Changer `id` (commence par `py-`), `niveau` (1 à 4), `ordre`, puis les textes, toujours dans les
   deux langues. Le détail des champs est dans `data/README-DONNEES.md`.
3. Pour un exercice vérifié automatiquement : écrire la `correction`, la lancer, et copier
   exactement ce qu'elle affiche dans `attendu` (une ligne = `\n`) pour chaque test.
4. Vérifier la leçon en français **et** en arabe, puis augmenter `VERSION` dans `service-worker.js`.

## Ajouter un projet

1. Ouvrir `data/projets.js` et copier un projet existant de même niveau (tout le bloc `{ ... }`),
   puis le coller dans la liste `window.ROBOLAB_PROJETS` (séparé des autres par une virgule).
2. Modifier les champs (voir `data/README-DONNEES.md` pour le détail) :
   - `id` : identifiant unique en minuscules avec des tirets, par exemple `"detecteur-pluie"`.
     Il sert dans l'adresse `#/projet/detecteur-pluie` et dans le nom du dossier d'images.
   - `niveau` (1 à 4) et `ordre` (position dans le niveau).
   - `statut` : `"disponible"`, ou `"bientot"` pour l'annoncer seulement (titre, résumé, matériel
     et couverture suffisent alors).
   - Chaque texte doit avoir ses deux langues : `{ "fr": "...", "ar": "..." }`.
   - `materiel` : utiliser uniquement des `id` de `data/materiel.js`.
   - `connexions` : `couleur` du fil en code couleur (`"#e11d48"`), `via` = `null` ou un texte bilingue.
   - `code` : le programme complet ; dans une chaîne JS, un retour à la ligne s'écrit `\n`
     et un guillemet `\"`.
   - `quiz` : `bonne` est le numéro de la bonne réponse **en comptant à partir de 0**.
   - `points` : en général `nombre d'étapes × 5 + nombre de questions × 10 + 50`.
3. Créer le dossier `assets/images/projets/<id>/` avec `couverture.svg` (et `cablage.svg`).
   Si une image manque, l'application affiche automatiquement `placeholder.svg`.
4. Ouvrir `index.html` et vérifier le projet en français **et** en arabe.
   Si la page reste blanche, il y a une erreur de syntaxe (virgule ou guillemet oublié) :
   appuyer sur F12 → onglet « Console » pour voir la ligne en cause.

Les badges « niveau » et « tous » se recalculent tout seuls avec les nouveaux projets.

## Ajouter vos propres photos

Les photos sont facultatives : tant qu'une photo n'existe pas, l'application affiche l'illustration
SVG (matériel) ou `assets/images/placeholder.svg` (projets). Il suffit de déposer le fichier
**avec exactement le bon nom**, sans rien modifier dans le code :

| Photo | Emplacement |
|---|---|
| Résultat d'un projet | `assets/images/projets/<id-projet>/resultat.jpg` |
| Étape n° N d'un projet | `assets/images/projets/<id-projet>/etape-N.jpg` (N commence à 1) |
| Composant du matériel | `assets/images/materiel/<id-composant>.jpg` |

La liste complète des photos attendues est dans `assets/images/LISEZ-MOI.md`.

Conseils : format `.jpg` en minuscules, paysage, fond clair, environ 1200 px de large au maximum
(moins de 300 Ko pour que la page reste rapide sur téléphone).

Remplacer une photo du matériel venant de Wikimedia par la vôtre : écraser
`assets/images/materiel/<id>.jpg`, puis supprimer l'entrée correspondante dans `data/credits.js`
(la page Crédits ne doit lister que les photos d'autres auteurs).

## Publier sur GitHub Pages (gratuit)

1. Créer un compte sur <https://github.com> puis un nouveau dépôt public (« New repository »),
   par exemple `robolab`.
2. Dans le dépôt : « Add file » → « Upload files », puis glisser **le contenu** du dossier de
   l'application (index.html, css, js, data, assets, README.md) et valider (« Commit changes »).
3. Aller dans « Settings » → « Pages ». Dans « Build and deployment », choisir
   « Deploy from a branch », branche `main`, dossier `/ (root)`, puis « Save ».
4. Après une ou deux minutes, l'adresse apparaît en haut de la page « Pages » :
   `https://<votre-nom>.github.io/robolab/`. Partagez-la aux élèves (un QR code au tableau marche bien).
5. Pour une mise à jour, déposer à nouveau les fichiers modifiés : le site se met à jour tout seul.

Attention : sur GitHub Pages, les noms de fichiers respectent les majuscules
(`Resultat.JPG` ≠ `resultat.jpg`).

## Application installable et hors ligne (PWA)

RoboLab peut s'installer comme une vraie application (icône sur l'écran d'accueil ou le bureau)
et fonctionner **sans Internet** après une première visite.
Cela marche uniquement depuis une adresse `https://` (GitHub Pages) ou `http://localhost`,
**pas** en double-cliquant sur `index.html`.

**Après chaque modification publiée** (projet, photo, texte...), ouvrir `service-worker.js`
et augmenter le numéro : `var VERSION = "robolab-v1";` → `"robolab-v2"`, puis `"robolab-v3"`...
Les élèves verront le bandeau « Une nouvelle version de RoboLab est disponible » → « Mettre à jour ».

- Les images citées dans `data/*.js` (y compris vos futures photos de résultats et d'étapes)
  sont mises en cache automatiquement : rien à ajouter à la main.
- Si vous créez un **nouveau fichier** CSS ou JS, ajoutez-le à la liste `FICHIERS`
  de `service-worker.js`.
- Pyodide (Python dans le navigateur) n'est pas téléchargé à l'installation : il est mis en cache
  la première fois qu'un élève ouvre une leçon Python, dans un cache à part qui reste valable
  après les mises à jour de l'application. Conseil : en classe, ouvrir une leçon Python sur chaque
  poste quand Internet est disponible, pour que l'exécuteur marche ensuite hors ligne.

Tester sur PC avant de publier : dans le dossier de l'application, lancer
`python -m http.server 8000`, puis ouvrir <http://localhost:8000> dans Chrome ou Edge.
(Sur certains PC Windows, Python envoie les fichiers .js avec un mauvais type et le mode hors ligne
ne s'active pas en local : ce n'est pas grave, testez alors directement sur GitHub Pages.)

## Crédits

Les photos du matériel viennent de Wikimedia Commons ; auteurs et licences sont listés dans
`data/credits.js` et sur la page « Crédits » de l'application (lien en pied de page).
