// Jeu de réflexes à 2 joueurs
const int BOUTON_J1 = 2;
const int BOUTON_J2 = 3;
const int LED_J1 = 9;
const int LED_J2 = 10;
const int LED_SIGNAL = 11;
const int BUZZER = 8;
const bool BUZZER_ACTIF = false;  // Wokwi : buzzer passif   // false si ton buzzer est passif

void setup() {
  pinMode(BOUTON_J1, INPUT_PULLUP);
  pinMode(BOUTON_J2, INPUT_PULLUP);
  pinMode(LED_J1, OUTPUT);
  pinMode(LED_J2, OUTPUT);
  pinMode(LED_SIGNAL, OUTPUT);
  pinMode(BUZZER, OUTPUT);
  Serial.begin(9600);
  randomSeed(analogRead(A0));      // A0 non branchée : un nombre différent à chaque démarrage
}

void bip(int duree) {
  if (BUZZER_ACTIF) {
    digitalWrite(BUZZER, HIGH);
    delay(duree);
    digitalWrite(BUZZER, LOW);
  } else {
    tone(BUZZER, 1000, duree);
    delay(duree);
  }
}

// Le gagnant : bip puis sa LED clignote
void victoire(int led) {
  bip(300);
  for (int i = 0; i < 5; i++) {
    digitalWrite(led, HIGH);
    delay(150);
    digitalWrite(led, LOW);
    delay(150);
  }
  delay(2000);                     // Pause avant la manche suivante
}

void loop() {
  // 1) Attente au hasard entre 2 et 5 secondes
  unsigned long attente = random(2000, 5000);
  unsigned long debut = millis();
  while (millis() - debut < attente) {
    // Faux départ : appuyer trop tôt donne la victoire à l'autre joueur
    if (digitalRead(BOUTON_J1) == LOW) {
      Serial.println("Faux depart du joueur 1");
      victoire(LED_J2);
      return;                      // On recommence une manche
    }
    if (digitalRead(BOUTON_J2) == LOW) {
      Serial.println("Faux depart du joueur 2");
      victoire(LED_J1);
      return;
    }
  }

  // 2) Signal : la LED du milieu s'allume
  digitalWrite(LED_SIGNAL, HIGH);
  unsigned long top = millis();

  // 3) Le premier qui appuie gagne
  int gagnant = 0;
  while (gagnant == 0) {
    if (digitalRead(BOUTON_J1) == LOW) gagnant = 1;
    else if (digitalRead(BOUTON_J2) == LOW) gagnant = 2;
  }
  unsigned long temps = millis() - top;
  digitalWrite(LED_SIGNAL, LOW);

  Serial.print("Joueur ");
  Serial.print(gagnant);
  Serial.print(" gagne en ");
  Serial.print(temps);
  Serial.println(" ms");
  victoire(gagnant == 1 ? LED_J1 : LED_J2);
}
