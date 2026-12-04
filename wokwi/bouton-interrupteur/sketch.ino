// Bouton marche / arrêt
const int BOUTON = 2;   // Bouton entre D2 et GND
const int LED = 8;

bool ledAllumee = false;
int etatPrecedent = HIGH;   // HIGH = relâché (INPUT_PULLUP)

void setup() {
  pinMode(BOUTON, INPUT_PULLUP);   // Résistance interne activée
  pinMode(LED, OUTPUT);
}

void loop() {
  int etat = digitalRead(BOUTON);
  // On réagit seulement au moment où le bouton s'enfonce
  if (etatPrecedent == HIGH && etat == LOW) {
    ledAllumee = !ledAllumee;                 // On inverse l'état
    digitalWrite(LED, ledAllumee ? HIGH : LOW);
    delay(50);                                // Anti-rebond
  }
  etatPrecedent = etat;
}
