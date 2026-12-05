# Circuits Wokwi de RoboLab

Ce dossier contient, pour chaque projet, un circuit **déjà câblé** pour le simulateur [Wokwi](https://wokwi.com).
Le bouton « Tester en simulation » de l'application ouvre ce circuit, au lieu d'un projet vide.

Chaque dossier `wokwi/<id-projet>/` contient :

- `diagram.json` : le circuit (composants Wokwi officiels, mêmes broches que les connexions de `data/projets.js`) ;
- `sketch.ino` : le code du projet ;
- `libraries.txt` : seulement si le projet utilise une bibliothèque (Servo, LiquidCrystal I2C).

Ces fichiers sont produits à partir de `data/projets.js`. Si les connexions ou le code d'un projet changent, il faut les régénérer, puis mettre à jour le projet Wokwi correspondant.

## 1. Projets simulables tels quels (16)

| Projet | Composants Wokwi | Bibliothèque | Remarque |
|---|---|---|---|
| `led-clignotante` | LED, résistance | — | |
| `feu-circulation` | 3 LED, 3 résistances | — | |
| `chenillard-led` | 5 LED, 5 résistances | — | |
| `bouton-interrupteur` | bouton poussoir, LED, résistance | — | |
| `variateur-potentiometre` | potentiomètre, LED, résistance | — | |
| `piano-boutons` | 4 boutons, buzzer | — | |
| `melodie-buzzer` | buzzer | — | |
| `jeu-reflexes` | 2 boutons, 3 LED, buzzer | — | `BUZZER_ACTIF = false` (voir plus bas) |
| `lampe-auto-ldr` | module photorésistance, LED | — | une ligne adaptée (voir plus bas) |
| `alarme-proximite` | HC-SR04, LED, buzzer | — | `BUZZER_ACTIF = false` |
| `alarme-recul` | HC-SR04, buzzer | — | bip peu audible (voir plus bas) |
| `telemetre-lcd` | HC-SR04, écran LCD 1602 en I2C | LiquidCrystal I2C | |
| `barriere-servo` | servo, HC-SR04 | Servo | |
| `theremine` | HC-SR04, buzzer | — | |
| `radar-ultrason` | servo, HC-SR04, 3 LED | Servo | |
| `bras-robotise` | servo, potentiomètre, 2 boutons | Servo | |

Remarques :

- **Buzzer.** Le buzzer de Wokwi se comporte comme un buzzer **passif** : il faut lui envoyer une fréquence avec `tone()`. Les projets qui prévoient le réglage `BUZZER_ACTIF` sont donc réglés sur `false` dans `sketch.ino`. `alarme-recul` n'utilise que `digitalWrite()` (buzzer actif) : la simulation fonctionne, mais le son sera presque inaudible. La distance reste visible dans le moniteur série.
- **LDR.** Wokwi ne propose pas de photorésistance seule, mais un module (LDR + résistance 10 kΩ intégrée, broches VCC, GND et AO). Dans ce module, la valeur baisse quand la lumière augmente, alors que dans le montage du projet elle monte. Le `sketch.ino` de `lampe-auto-ldr` lit donc `1023 - analogRead(CAPTEUR)`, pour garder le même comportement que le vrai montage. On règle la lumière en cliquant sur le module pendant la simulation.
- **HC-SR04.** Pendant la simulation, on clique sur le capteur pour choisir la distance.

## 2. Projets simulables avec une variante (5)

Ces projets utilisent des composants qui n'existent pas dans Wokwi. Le dossier contient une **variante** : le code du projet est **inchangé**, seuls les composants absents sont remplacés.

Dans l'application, ces projets ont `simulable: true` et un champ `simulationVariante` : le bouton s'appelle « Tester en simulation (variante) », avec une phrase courte qui explique ce qui est remplacé.

| Projet | Composant absent | Remplacé par |
|---|---|---|
| `detecteur-noir-blanc` | capteur TCRT5000 | un potentiomètre sur A0 (= lumière renvoyée) et un interrupteur à glissière sur D2 (= sortie DO) |
| `compteur-passages` | capteur TCRT5000 | un potentiomètre sur A0 (tourner vers 0 = un objet passe) |
| `robot-figures` | L298N et moteurs | 6 LED : ENA (D5) et ENB (D6) en jaune (luminosité = vitesse), IN1 et IN3 en vert, IN2 et IN4 en rouge (sens de rotation) |
| `robot-evite-obstacles` | L298N et moteurs | les mêmes 6 LED, et un vrai HC-SR04 |
| `robot-suiveur-ligne` | L298N, moteurs et capteurs de ligne | les mêmes 6 LED, et 2 interrupteurs à glissière sur D2 (gauche) et D3 (droite) à la place des capteurs |

Pendant la simulation :

- **LED du L298N** : vert = moteur en marche avant, rouge = marche arrière, jaune = vitesse (plus la LED brille, plus le moteur irait vite). Les LED de gauche correspondent au moteur gauche (ENA, IN1, IN2), les autres au moteur droit (ENB, IN3, IN4).
- **Interrupteurs du suiveur de ligne** : poussez l'interrupteur vers le côté 5V pour dire « ce capteur voit la ligne noire » (`NOIR_DETECTE = HIGH`).
- **Potentiomètre à la place du TCRT5000** : tournez-le pour changer la valeur lue sur A0 (valeur haute = surface noire, valeur basse = surface blanche ou objet proche).

## 3. Projet non simulable, sans variante

- `robot-bluetooth-esp32` : Wokwi ne simule pas le Bluetooth, et le robot est entièrement piloté par le téléphone. Aucun dossier n'est créé.

## 4. Marche à suivre pour créer les liens

Il faut un compte Wokwi (gratuit) pour enregistrer les projets.

Pour chaque dossier des parties 1 et 2 (21 projets) :

1. Allez sur <https://wokwi.com> et connectez-vous.
2. Créez un nouveau projet **Arduino Uno** : <https://wokwi.com/projects/new/arduino-uno>.
3. Cliquez sur l'onglet **diagram.json**, sélectionnez tout (Ctrl+A) et remplacez le contenu par celui du fichier `diagram.json` du dossier.
4. Cliquez sur l'onglet **sketch.ino** et remplacez de la même façon son contenu par `sketch.ino`.
5. Si le dossier contient `libraries.txt` : ouvrez l'onglet **Library Manager**, cliquez sur **+** et ajoutez chaque bibliothèque de la liste (`Servo`, `LiquidCrystal I2C`). Wokwi crée alors lui-même le fichier `libraries.txt`.
6. Cliquez sur **▶** pour vérifier que la simulation démarre et que le circuit réagit.
7. Cliquez sur **Save** (ou Ctrl+S). Donnez au projet le nom du projet RoboLab (par exemple « RoboLab — LED clignotante »).
8. Copiez l'adresse affichée dans le navigateur : elle a la forme `https://wokwi.com/projects/123456789012345678`.

À la fin, envoyez-moi la liste sous cette forme :

```
led-clignotante : https://wokwi.com/projects/...
feu-circulation : https://wokwi.com/projects/...
...
```

Je mettrai chaque lien dans le champ `wokwiUrl` du projet. Tant qu'un projet garde le lien `https://wokwi.com/projects/new/...`, le bouton ouvre un projet vide, comme avant.

> Les projets Wokwi enregistrés sont visibles par toute personne qui a le lien. N'y mettez aucune information personnelle (nom, établissement...).

## 5. Correspondance des broches Wokwi

| Composant du projet | Composant Wokwi | Broches |
|---|---|---|
| LED | `wokwi-led` | A = anode (+), C = cathode (-) |
| Résistance 220 Ω | `wokwi-resistor` | 1 côté carte, 2 côté LED |
| Bouton | `wokwi-pushbutton` | 1.l = patte 1, 2.l = patte 2 |
| Potentiomètre | `wokwi-potentiometer` | VCC = patte gauche, SIG = curseur, GND = patte droite |
| Buzzer | `wokwi-buzzer` | 2 = +, 1 = - |
| LDR + résistance 10 kΩ | `wokwi-photoresistor-sensor` | VCC, GND, AO |
| HC-SR04 | `wokwi-hc-sr04` | VCC, TRIG, ECHO, GND |
| Servo SG90 | `wokwi-servo` | V+ = rouge, GND = marron, PWM = orange |
| Écran LCD I2C | `wokwi-lcd1602` (attribut `pins: i2c`) | VCC, GND, SDA, SCL (adresse 0x27) |
| Interrupteur (variantes) | `wokwi-slide-switch` | 2 = commun, 1 = GND, 3 = 5V |

Sur la carte Arduino Uno, `GND` correspond à la broche `GND.2` de Wokwi, et `D9` à la broche `9`.

## 6. Leçons MicroPython (parcours Python, niveau 4)

Les dossiers `wokwi/py-mp-led`, `py-mp-bouton`, `py-mp-ultrason` et `py-mp-alarme` contiennent
`diagram.json` (carte ESP32 DevKit C v4 avec MicroPython) et `main.py` (le programme de la leçon).

| Leçon | Composants Wokwi | Broches |
|---|---|---|
| `py-mp-led` | LED, résistance 220 Ω | GPIO 23 |
| `py-mp-bouton` | bouton poussoir, LED, résistance | bouton GPIO 4 (PULL_UP), LED GPIO 23 |
| `py-mp-ultrason` | HC-SR04 | Trig GPIO 5, Echo GPIO 18 |
| `py-mp-alarme` | HC-SR04, LED, résistance, buzzer | Trig 5, Echo 18, LED 23, buzzer 19 |

Même marche à suivre que dans la partie 4, mais en créant un projet **MicroPython ESP32** :
<https://wokwi.com/projects/new/micropython-esp32>, puis en remplaçant `diagram.json` et `main.py`.

- Dans le simulateur, le pont diviseur de la broche Echo n'est pas nécessaire : Echo est relié
  directement à GPIO 18. Sur la vraie carte, le pont diviseur reste **obligatoire** (voir la leçon).
- Les 4 projets sont enregistrés et leurs liens sont dans le champ `wokwiUrl` des leçons : le bouton
  de simulation et le QR code de leur fiche ouvrent directement le circuit.

| Leçon | Projet Wokwi |
|---|---|
| `py-mp-led` | <https://wokwi.com/projects/482525739384292353> |
| `py-mp-bouton` | <https://wokwi.com/projects/482525827100826625> |
| `py-mp-ultrason` | <https://wokwi.com/projects/482525899233423361> |
| `py-mp-alarme` | <https://wokwi.com/projects/482526006522676225> |

Si vous modifiez un de ces dossiers, recopiez `diagram.json` et `main.py` dans le projet Wokwi
correspondant puis enregistrez-le : le lien reste le même.
