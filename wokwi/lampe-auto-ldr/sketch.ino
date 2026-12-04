// Lampe automatique avec LDR
const int CAPTEUR = A0;   // Point milieu LDR / résistance 10 kΩ
const int LED = 9;
const int SEUIL = 400;    // À ajuster selon la lumière de la salle

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);     // Pour afficher les valeurs
}

void loop() {
  int lumiere = 1023 - analogRead(CAPTEUR);  // Wokwi : le module est inversé, on remet le sens du montage réel
  Serial.print("Lumiere : ");
  Serial.println(lumiere);

  if (lumiere < SEUIL) {
    digitalWrite(LED, HIGH);  // Il fait sombre : on allume
  } else {
    digitalWrite(LED, LOW);   // Il fait clair : on éteint
  }
  delay(200);
}
