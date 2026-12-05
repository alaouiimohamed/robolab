# Photos à prendre en classe

Toutes les images nécessaires existent déjà en dessin (.svg). Les photos réelles (.jpg) sont **optionnelles** :
quand une photo existe, l'application l'affiche à la place du dessin ; sinon le dessin reste affiché.

| Où | Dessin fourni (.svg) | Photo optionnelle (.jpg) qui le remplace |
|---|---|---|
| Fiche d'un composant | `materiel/<id>.svg` | `materiel/<id>.jpg` |
| Étape d'un projet | `projets/<id>/etape-<n>.svg` (montage progressif) | `projets/<id>/etape-<n>.jpg` |
| Étape d'une fiche de montage | `montages/<fiche>/etape-<n>.svg` | `montages/<fiche>/etape-<n>.jpg` |
| Résultat attendu | — (cadre « Photo à venir ») | `projets/<id>/resultat.jpg` |

Il suffit de déposer la photo avec **exactement** le nom indiqué : aucun fichier de code à modifier.
Les illustrations d'étapes sont générées à partir du tableau des connexions de chaque projet
(`data/projets.js`, champ `illustration` de chaque étape).
Les dessins des fiches de montage (`montages/`) sont décrits dans `data/bases.js` (champ `montage` des fiches).

Conseils : fond uni clair, bonne lumière, photo prise de haut, format paysage, 1200 px de large maximum,
pas de visage d'élève sur les photos.

Une case cochée [x] signifie que la photo est déjà présente.

## Matériel (remplacent les dessins si présentes)

- [x] `materiel/arduino-uno.jpg` : Arduino Uno
- [x] `materiel/arduino-nano.jpg` : Arduino Nano
- [x] `materiel/esp32.jpg` : ESP32 DevKit
- [x] `materiel/breadboard.jpg` : Breadboard (plaque d'essai)
- [x] `materiel/fils-dupont.jpg` : Fils Dupont
- [x] `materiel/led.jpg` : LED
- [x] `materiel/resistances.jpg` : Résistances
- [x] `materiel/bouton.jpg` : Bouton poussoir
- [x] `materiel/potentiometre.jpg` : Potentiomètre
- [ ] `materiel/interrupteur.jpg` : Interrupteur
- [ ] `materiel/buzzer.jpg` : Buzzer
- [x] `materiel/ldr.jpg` : Photorésistance (LDR)
- [x] `materiel/hc-sr04.jpg` : Capteur ultrason HC-SR04
- [ ] `materiel/capteur-ir.jpg` : Capteur infrarouge TCRT5000 (suiveur de ligne)
- [x] `materiel/dht11.jpg` : Capteur DHT11
- [x] `materiel/servo-sg90.jpg` : Servomoteur SG90
- [ ] `materiel/moteur-dc.jpg` : Moteur DC avec réducteur (TT)
- [ ] `materiel/l298n.jpg` : Driver moteur L298N
- [ ] `materiel/chassis-robot.jpg` : Châssis robot 2 roues
- [x] `materiel/batterie.jpg` : Batterie / support d'accus
- [ ] `materiel/pince-robot.jpg` : Pince robotique
- [ ] `materiel/hc-05.jpg` : Module Bluetooth HC-05
- [ ] `materiel/lcd-i2c.jpg` : Écran LCD 16x2 I2C
- [x] `materiel/relais.jpg` : Module relais

## Projets

### LED clignotante (`projets/led-clignotante/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Placer la LED (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Ajouter la résistance (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Câbler vers l'Arduino (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Écrire le programme (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Téléverser et observer (sinon `etape-5.svg`)

### Feu de circulation (`projets/feu-circulation/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Placer les 3 LED (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Ajouter les résistances (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Relier les masses (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Relier les broches (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Programmer et tester (sinon `etape-5.svg`)

### Chenillard à 5 LED (`projets/chenillard-led/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Aligner les 5 LED (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Ajouter les résistances (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Relier les masses (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Téléverser le code (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Changer la vitesse (sinon `etape-5.svg`)

### Bouton marche / arrêt (`projets/bouton-interrupteur/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Placer le bouton (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Câbler le bouton (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Câbler la LED (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Téléverser et tester (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Tester sans anti-rebond (sinon `etape-5.svg`)

### Variateur de lumière (`projets/variateur-potentiometre/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher le potentiomètre (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher la LED sur une broche ~ (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Téléverser le code (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Observer les valeurs (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Essayer une broche sans ~ (sinon `etape-5.svg`)

### Mini piano (`projets/piano-boutons/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Vérifier le buzzer (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Placer les 4 boutons (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Câbler les boutons (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Câbler le buzzer (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Jouer (sinon `etape-5.svg`)

### Mélodie au buzzer (`projets/melodie-buzzer/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Vérifier le buzzer (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le buzzer (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Écouter la mélodie (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Changer le tempo (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Composer (sinon `etape-5.svg`)

### Jeu de réflexes (`projets/jeu-reflexes/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Placer les boutons (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher les 3 LED (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le buzzer (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Téléverser et ouvrir le moniteur (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Jouer (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Organiser un tournoi (sinon `etape-6.svg`)

### Lampe automatique (`projets/lampe-auto-ldr/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Monter le pont diviseur (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher la LED (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Lire les valeurs (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Régler le seuil (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Tester (sinon `etape-5.svg`)

### Détecteur noir ou blanc (`projets/detecteur-noir-blanc/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher le capteur (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher les 2 LED (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Mesurer le blanc et le noir (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Régler le seuil (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Comparer avec DO (sinon `etape-5.svg`)

### Alarme de proximité (`projets/alarme-proximite/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher le capteur ultrason (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher la LED et le buzzer (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Choisir le type de buzzer (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Vérifier la mesure (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Traverser les zones (sinon `etape-5.svg`)

### Radar de recul (`projets/alarme-recul/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher le capteur ultrason (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le buzzer (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Tester la mesure (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Tester l'alarme (sinon `etape-4.svg`)

### Télémètre à écran LCD (`projets/telemetre-lcd/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Installer la bibliothèque (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher l'écran (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le capteur ultrason (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Téléverser (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Régler l'affichage (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Mesurer des objets (sinon `etape-6.svg`)

### Barrière automatique (`projets/barriere-servo/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Préparer la barrière (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le servo (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le capteur (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Programmer (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Simuler une voiture (sinon `etape-5.svg`)

### Compteur de passages (`projets/compteur-passages/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher l'écran LCD (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le capteur (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le bouton (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Calibrer (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Compter (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Remettre à zéro (sinon `etape-6.svg`)

### Thérémine à ultrason (`projets/theremine/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Brancher le capteur ultrason (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le buzzer passif (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Téléverser (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Jouer (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Régler l'instrument (sinon `etape-5.svg`)

### Radar à ultrason (`projets/radar-ultrason/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Fixer le capteur sur le servo (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le servo (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le capteur ultrason (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Brancher les 3 LED (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Lancer le balayage (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Voir le radar en courbe (sinon `etape-6.svg`)

### Robot qui trace des figures (`projets/robot-figures/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Monter le châssis (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Câbler le L298N (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Relier à l'Arduino (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Calibrer la ligne droite (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Calibrer la distance et l'angle (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Tracer les figures (sinon `etape-6.svg`)

### Robot évite-obstacles (`projets/robot-evite-obstacles/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Monter le châssis (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le L298N (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Relier le L298N à l'Arduino (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Installer le capteur (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Tester roues levées (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Lâcher le robot (sinon `etape-6.svg`)

### Robot suiveur de ligne (`projets/robot-suiveur-ligne/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Monter le châssis (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le L298N (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Relier le L298N à l'Arduino (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Installer les capteurs IR (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Tracer la piste (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Régler les capteurs (sinon `etape-6.svg`)
- [ ] `etape-7.jpg` : Tester sur la piste (sinon `etape-7.svg`)

### Bras robotisé à pince (`projets/bras-robotise/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Monter la pince (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Brancher le servo (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le potentiomètre (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Brancher les 2 boutons (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Régler les limites (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Enregistrer et rejouer (sinon `etape-6.svg`)

### Robot piloté par téléphone (`projets/robot-bluetooth-esp32/`)
- [ ] `resultat.jpg` : le montage terminé qui fonctionne
- [ ] `etape-1.jpg` : Installer l'ESP32 dans l'IDE (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Monter le châssis (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Brancher le L298N (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Relier à l'ESP32 (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Installer l'application (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Se connecter et piloter (sinon `etape-6.svg`)

## Fiches de montage (page Bases)

Photos à prendre pendant le montage, de préférence sous le même angle que le dessin (vue de 3/4, de l'avant droit).

### Monter le robot mobile (`montages/robot/`)
- [ ] `etape-1.jpg` : Préparer les pièces (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Fixer la roue folle (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Fixer les supports moteurs (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Fixer les deux moteurs (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Monter les roues (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Fixer le L298N (sinon `etape-6.svg`)
- [ ] `etape-7.jpg` : Fixer l'Arduino (sinon `etape-7.svg`)
- [ ] `etape-8.jpg` : Fixer le porte-piles (sinon `etape-8.svg`)
- [ ] `etape-9.jpg` : Câbler les moteurs au L298N (sinon `etape-9.svg`)
- [ ] `etape-10.jpg` : Câbler l'alimentation (sinon `etape-10.svg`)
- [ ] `etape-11.jpg` : Vérifier (sinon `etape-11.svg`)
- [ ] `etape-12.jpg` : Robot terminé (sinon `etape-12.svg`)

### Monter le capteur ultrason à l'avant du robot (`montages/ultrason/`)
- [ ] `etape-1.jpg` : Préparer les pièces (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Fixer le support à l'avant (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Installer le capteur (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Vérifier l'orientation (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Brancher les 4 fils (sinon `etape-5.svg`)

### Fixer les capteurs de ligne sous le robot (`montages/ligne/`)
- [ ] `etape-1.jpg` : Préparer les pièces (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Fixer les capteurs sous l'avant (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Régler l'écartement (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Régler la hauteur : 5 à 10 mm (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Brancher les capteurs (sinon `etape-5.svg`)

### Construire la tourelle radar (`montages/radar/`)
- [ ] `etape-1.jpg` : Préparer les pièces (sinon `etape-1.svg`)
- [ ] `etape-2.jpg` : Mettre le servo à 90° (sinon `etape-2.svg`)
- [ ] `etape-3.jpg` : Fixer le servo sur le socle (sinon `etape-3.svg`)
- [ ] `etape-4.jpg` : Fixer le palonnier (sinon `etape-4.svg`)
- [ ] `etape-5.jpg` : Coller le capteur (sinon `etape-5.svg`)
- [ ] `etape-6.jpg` : Tester le balayage (sinon `etape-6.svg`)
