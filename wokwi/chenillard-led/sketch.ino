// Chenillard à 5 LED
const int LEDS[] = {2, 3, 4, 5, 6};   // Les 5 broches dans un tableau
const int NB = 5;
const int PAUSE = 100;                // Temps d'allumage en ms

void setup() {
  for (int i = 0; i < NB; i++) {
    pinMode(LEDS[i], OUTPUT);
  }
}

void loop() {
  // Aller : de la première à la dernière LED
  for (int i = 0; i < NB; i++) {
    digitalWrite(LEDS[i], HIGH);
    delay(PAUSE);
    digitalWrite(LEDS[i], LOW);
  }
  // Retour : de l'avant-dernière à la deuxième
  for (int i = NB - 2; i > 0; i--) {
    digitalWrite(LEDS[i], HIGH);
    delay(PAUSE);
    digitalWrite(LEDS[i], LOW);
  }
}
