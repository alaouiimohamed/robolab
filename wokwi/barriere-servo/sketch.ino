// Barrière automatique
#include <Servo.h>

const int TRIG = 9;
const int ECHO = 10;
const int PIN_SERVO = 6;
const int FERMEE = 0;     // Angle barrière baissée
const int OUVERTE = 90;   // Angle barrière levée

Servo barriere;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  barriere.attach(PIN_SERVO);
  barriere.write(FERMEE);
  Serial.begin(9600);
}

// Mesure la distance en cm (renvoie -1 si aucun écho)
long mesurerDistance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs
  if (duree == 0) return -1;
  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs
}

void loop() {
  long distance = mesurerDistance();
  Serial.println(distance);

  if (distance > 0 && distance < 15) {   // Une voiture arrive
    barriere.write(OUVERTE);
    delay(3000);                         // Laisser passer
    barriere.write(FERMEE);
    delay(1000);
  }
  delay(100);
}
