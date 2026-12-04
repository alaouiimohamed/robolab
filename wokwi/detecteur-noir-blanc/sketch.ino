// Détecteur noir ou blanc (capteur TCRT5000)
const int CAPTEUR_AO = A0;   // Valeur analogique : 0 à 1023
const int CAPTEUR_DO = 2;    // Valeur numérique : 0 ou 1
const int LED_VERTE = 9;
const int LED_ROUGE = 10;
const int SEUIL = 500;       // À remplacer par (blanc + noir) / 2

void setup() {
  pinMode(CAPTEUR_DO, INPUT);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int valeur = analogRead(CAPTEUR_AO);
  int numerique = digitalRead(CAPTEUR_DO);
  Serial.print("AO = ");
  Serial.print(valeur);
  Serial.print("   DO = ");
  Serial.println(numerique);

  if (valeur > SEUIL) {           // Peu de lumière renvoyée : surface noire
    digitalWrite(LED_ROUGE, HIGH);
    digitalWrite(LED_VERTE, LOW);
  } else {                        // Beaucoup de lumière renvoyée : surface blanche
    digitalWrite(LED_ROUGE, LOW);
    digitalWrite(LED_VERTE, HIGH);
  }
  delay(100);
}
