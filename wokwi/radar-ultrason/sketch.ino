// Radar à ultrason
#include <Servo.h>

const int PIN_SERVO = 6;
const int TRIG = 9;
const int ECHO = 10;
const int LED_VERTE = 3;
const int LED_JAUNE = 4;
const int LED_ROUGE = 5;
const float VITESSE_SON = 0.034;   // cm par microseconde
const int PAS = 5;                  // Degrés entre deux mesures

Servo tourelle;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED_VERTE, OUTPUT);
  pinMode(LED_JAUNE, OUTPUT);
  pinMode(LED_ROUGE, OUTPUT);
  tourelle.attach(PIN_SERVO);
  Serial.begin(9600);
}

// Distance en cm, ou -1 si aucun écho (rien devant, ou plus de 5 m)
float mesurerDistance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);                  // Impulsion de 10 µs
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duree = pulseIn(ECHO, HIGH, 30000);   // Attente maximale : 30 ms
  if (duree == 0) return -1;
  return duree * VITESSE_SON / 2;            // Aller-retour : on divise par 2
}

// Une seule LED allumée selon la distance
void afficherZone(float d) {
  bool loin = (d < 0 || d > 40);
  digitalWrite(LED_VERTE, loin ? HIGH : LOW);
  digitalWrite(LED_JAUNE, (!loin && d > 15) ? HIGH : LOW);
  digitalWrite(LED_ROUGE, (!loin && d <= 15) ? HIGH : LOW);
}

// Tourne, mesure, affiche
void mesurerA(int angle) {
  tourelle.write(angle);
  delay(60);                        // Laisser le servo arriver
  float d = mesurerDistance();
  afficherZone(d);
  // Format Nom:valeur pour le traceur série
  Serial.print("Angle:");
  Serial.print(angle);
  Serial.print(",Distance:");
  Serial.println(d < 0 ? 0 : d);
}

void loop() {
  for (int angle = 0; angle <= 180; angle += PAS) {
    mesurerA(angle);
  }
  for (int angle = 180; angle >= 0; angle -= PAS) {
    mesurerA(angle);
  }
}
