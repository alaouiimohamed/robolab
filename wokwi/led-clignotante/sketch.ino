// LED clignotante
const int LED = 13;        // La LED est branchée sur la broche 13

void setup() {
  pinMode(LED, OUTPUT);    // La broche 13 est une sortie
}

void loop() {
  digitalWrite(LED, HIGH); // Allumer la LED
  delay(1000);             // Attendre 1 seconde (1000 ms)
  digitalWrite(LED, LOW);  // Éteindre la LED
  delay(1000);             // Attendre 1 seconde
}
