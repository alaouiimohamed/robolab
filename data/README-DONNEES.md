# Données RoboLab : structure

Tous les fichiers de `data/` sont des scripts JS classiques qui remplissent des variables globales
(`window.ROBOLAB_...`). Ils se chargent avec une simple balise `<script src="data/projets.js"></script>`,
donc l'application fonctionne même en ouvrant `index.html` directement (sans serveur).

Chaque texte affiché existe en deux langues : `{ "fr": "...", "ar": "..." }`.
Le code Arduino, les noms de broches et les schémas restent en LTR.

## data/materiel.js
- `ROBOLAB_CATEGORIES` : `{ idCategorie: {fr, ar} }`
- `ROBOLAB_MATERIEL` : liste de composants
  - `id`, `categorie`, `nom`, `role`, `precautions` (bilingues)
  - `broches` : liste de chaînes (technique, LTR)
  - `image` : illustration SVG fournie
  - `photo` : photo réelle optionnelle (.jpg). Si elle existe, l'afficher à la place de `image`.
- `ROBOLAB_KIT_FORMATION` : liste d'ids du catalogue. Le bouton « Kit de la formation » de la page
  Matériel coche exactement ces composants dans « Mon kit ».

## data/niveaux.js
- `ROBOLAB_NIVEAUX` : `id` (1 à 4), `cle`, `emoji`, `couleur`, `nom`, `description`, `notions` ({fr: [...], ar: [...]})
- `ROBOLAB_POINTS` : `etape`, `quiz_bonne_reponse`, `projet_termine`, `defi`
  (leçons Python : `exercice_reussi` = 30 et `lecon_terminee` = 20 par défaut ; une partie
  comprise compte comme une étape, une bonne réponse au quiz comme pour les projets)
- `ROBOLAB_BADGES` : `id`, `emoji`, `nom`, `condition`, `regle` ({type, valeur})
  - types : `etapes` (nb d'étapes terminées), `niveau` (tous les projets disponibles du niveau),
    `niveau_un` (au moins un projet du niveau), `quiz_parfaits`, `defis`, `tous`,
    `projets` (`valeur` = liste d'ids de projets qui doivent tous être terminés,
    ex. `{"type": "projets", "valeur": ["piano-boutons"]}`)
  - types du parcours Python : `py_lecons` (nb de leçons terminées), `py_niveau` (toutes les leçons
    du niveau Python), `py_niveau_un` (au moins une leçon du niveau), `py_liste` (`valeur` = liste
    d'ids de leçons), `py_exos_auto` (nb d'exercices réussis avec la vérification automatique)
  - `quiz_parfaits` compte aussi les quiz parfaits des leçons Python

## data/projets.js
- `ROBOLAB_PROJETS` : triés par niveau puis `ordre`
  - `statut` : `"disponible"` ou `"bientot"` (les projets « bientôt » n'ont que titre, résumé, matériel, couverture)
  - `id`, `niveau`, `ordre`, `carte` (`arduino-uno` ou `esp32`), `duree` (minutes), `difficulte` (1 à 5), `points`
  - `titre`, `resume`, `objectif`, `defi` (bilingues)
  - `materiel` : `[{id, quantite}]` (ids du catalogue)
  - `connexions` : `[{composant, nom, brocheComposant, brocheNom, brocheCarte, couleur, via}]` → tableau des connexions (PC) et cartes (téléphone)
    - `nom` et `brocheNom` : textes bilingues `{fr, ar}` affichés à l'écran ; les vrais noms de broches (VCC, GND, Trig, Echo, SDA…) restent en caractères latins dans les deux langues
    - `composant` et `brocheComposant` : noms français d'origine, utilisés par les générateurs d'illustrations SVG (ne pas les traduire)
    - `via` : bilingue ou null
  - `montages` (facultatif) : ids des fiches de montage de `data/bases.js`, affichées en lien au début des étapes
  - `etapes` : `[{titre, texte, image, illustration}]` : `image` = photo .jpg optionnelle ;
    `illustration` = dessin .svg « montage progressif » affiché tant que la photo n'existe pas
  - `code` : code Arduino complet ; `bibliotheques` : liste
  - `explications` : `[{ligne, texte}]` → explication du code
  - `wokwiUrl` : lien du circuit Wokwi déjà câblé (fichiers sources dans `wokwi/<id>/`, voir `wokwi/LISEZ-MOI.md`) ; `null` si le projet n'est pas simulable
  - `simulable` : `true` si le projet peut être testé dans Wokwi ; `false` sinon (le bouton est remplacé par un message)
  - `simulationVariante` : (facultatif) phrase bilingue `{fr, ar}` qui explique ce qui est remplacé dans le circuit Wokwi ; le bouton devient « Tester en simulation (variante) »
  - `simulationNote` : (seulement si `simulable` vaut `false`) raison bilingue `{fr, ar}` affichée à la place du bouton
  - `depannage` : `[{probleme, solution}]`
  - `quiz` : `[{question, choix: [{fr, ar}], bonne: index, explication}]`
  - `images` : `couverture` (.svg fourni), `cablage` (.svg fourni), `resultat` (.jpg optionnel)

## data/bases.js
- `ROBOLAB_BASES` : sections de la page « Bases » : `id`, `emoji`, `titre`,
  puis selon la section : `paragraphes` ({fr: [...], ar: [...]}), `etapes` ({fr: [...], ar: [...]}),
  `schema`, `formule`, `code`
- Fiches de montage (ids `montage-...`) : champs en plus `materiel` (ids de `data/materiel.js`) et
  `montage` : `[{titre, texte, image, illustration}]` → étapes illustrées à cocher (photo .jpg optionnelle,
  sinon dessin .svg dans `assets/images/montages/<fiche>/`). Les cases cochées sont enregistrées comme
  les étapes des projets (clé = id de la fiche) et rapportent les mêmes points.
- L'adresse `#/bases/<id>` ouvre la page et fait défiler jusqu'à la section `<id>`.

## data/programme.js
- `ROBOLAB_PROGRAMME` : page « Programme des séances » (`#/programme`, ou `#/programme/<num>`)
  - `modules` : `{ "0": {fr, ar}, "1": {fr, ar}, ... }` (titres des modules ; 0 = Coding Python)
  - `seances` : `[{num, module, titre, objectif, duree, materiel, bases, projets, lecons, activites}]`
    - `num` : 1 à 13 pour la robotique, `"P1"` à `"P5"` pour le module Python
    - `lecons` (facultatif) : ids de leçons de `data/python.js` ; `materiel` peut être vide
    - `titre`, `objectif` (bilingues) ; `duree` en minutes ; `module` = clé de `modules`
    - `materiel` : ids de `data/materiel.js` ; `bases` : ids de `data/bases.js` ;
      `projets` : ids de `data/projets.js` (un projet « bientôt » s'affiche grisé)
    - `activites` : `{fr: [...], ar: [...]}` (même nombre d'éléments dans les deux langues)

## data/python.js (parcours « Coding Python »)
- `ROBOLAB_PY_NIVEAUX` : `id` (1 à 4), `emoji`, `couleur`, `nom`, `description`, `notions`
- `ROBOLAB_LECONS` : dans l'ordre du parcours. Champs :
  - `id` (commence par `py-`), `niveau`, `ordre`, `emoji`, `duree` (minutes), `titre`, `resume`
  - `type` (facultatif) : `"pratique"` (installation), `"projet"`, `"carte"` (MicroPython : le code
    ne s'exécute pas dans le navigateur)
  - `parties` : `[{titre, texte: {fr: [...], ar: [...]}, liste?, code?, sortie?, astuce?, fichier?,
    langage?, executable?}]`
    - `sortie` : ce qu'affiche l'exemple (montré sous le code) ; `executable: false` = pas de bouton
      « Exécuter l'exemple » ; `executable: true` force ce bouton dans une leçon « carte » ;
      `langage: "cpp"` pour un code Arduino de comparaison
  - `exercice` : `{consigne, taches?, depart?, tests?, exemple?, indice?, correction, explication?}`
    - `depart` : code de départ dans l'éditeur (sans `depart`, pas d'éditeur)
    - `tests` : `[{entrees: ["12", "15"], attendu: "Average: 13.5", graine?}]` ; `graine` fixe le
      hasard (`random.seed`) ; on peut utiliser `contient: [...]` au lieu de `attendu`
    - sans `tests`, l'élève valide avec « J'ai réussi l'exercice »
    - `exemple` : `{entrees?, sortie}` à montrer comme « sortie attendue » (sinon le 1er test)
  - `quiz` : comme les projets, avec `code` facultatif affiché sous la question
  - `erreurs` : `[{probleme, solution}]` → section repliable « Erreurs fréquentes » après l'exercice
  - leçons `"carte"` : `materiel`, `images.cablage`, `connexions` (comme les projets),
    `precaution`, `wokwi` (dossier `wokwi/<id>`), `wokwiUrl`, `projetLie` (id d'un projet)
- Dans les textes : `` `code` `` (toujours de gauche à droite), `**gras**`, et les liens internes
  `[texte](#/bases/pull-up)`.

## Images
- `assets/images/materiel/<id>.svg` : illustrations des composants (fournies)
- `assets/images/projets/<id>/couverture.svg`, `cablage.svg` et `etape-<n>.svg` (fournies)
- `assets/images/placeholder.svg` : à afficher quand une photo .jpg manque (`onerror`)
- `assets/images/LISEZ-MOI.md` : liste des photos réelles à prendre (optionnelles)
