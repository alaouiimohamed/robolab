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

## data/niveaux.js
- `ROBOLAB_NIVEAUX` : `id` (1 à 4), `cle`, `emoji`, `couleur`, `nom`, `description`, `notions` ({fr: [...], ar: [...]})
- `ROBOLAB_POINTS` : `etape`, `quiz_bonne_reponse`, `projet_termine`, `defi`
- `ROBOLAB_BADGES` : `id`, `emoji`, `nom`, `condition`, `regle` ({type, valeur})
  - types : `etapes` (nb d'étapes terminées), `niveau` (tous les projets disponibles du niveau),
    `niveau_un` (au moins un projet du niveau), `quiz_parfaits`, `defis`, `tous`

## data/projets.js
- `ROBOLAB_PROJETS` : triés par niveau puis `ordre`
  - `statut` : `"disponible"` ou `"bientot"` (les projets « bientôt » n'ont que titre, résumé, matériel, couverture)
  - `id`, `niveau`, `ordre`, `carte` (`arduino-uno` ou `esp32`), `duree` (minutes), `difficulte` (1 à 5), `points`
  - `titre`, `resume`, `objectif`, `defi` (bilingues)
  - `materiel` : `[{id, quantite}]` (ids du catalogue)
  - `connexions` : `[{composant, brocheComposant, brocheCarte, couleur, via}]` → tableau des connexions (`via` bilingue ou null)
  - `etapes` : `[{titre, texte, image}]` (`image` = photo .jpg optionnelle)
  - `code` : code Arduino complet ; `bibliotheques` : liste
  - `explications` : `[{ligne, texte}]` → explication du code
  - `wokwiUrl` : lien du simulateur
  - `depannage` : `[{probleme, solution}]`
  - `quiz` : `[{question, choix: [{fr, ar}], bonne: index, explication}]`
  - `images` : `couverture` (.svg fourni), `cablage` (.svg fourni), `resultat` (.jpg optionnel)

## data/bases.js
- `ROBOLAB_BASES` : sections de la page « Bases » : `id`, `emoji`, `titre`,
  puis selon la section : `paragraphes` ({fr: [...], ar: [...]}), `etapes` ({fr: [...], ar: [...]}),
  `schema`, `formule`, `code`

## Images
- `assets/images/materiel/<id>.svg` : illustrations des composants (fournies)
- `assets/images/projets/<id>/couverture.svg` et `cablage.svg` (fournies)
- `assets/images/placeholder.svg` : à afficher quand une photo .jpg manque (`onerror`)
- `assets/images/LISEZ-MOI.md` : liste des photos réelles à prendre (optionnelles)
