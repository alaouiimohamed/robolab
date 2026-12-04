// Radar de recul
const int TRIG = 9;
const int ECHO = 10;
const int BUZZER = 8;   // Buzzer actif

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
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
  Serial.print("Distance : ");
  Serial.print(distance);
  Serial.println(" cm");

  if (distance < 0 || distance > 100) {
    digitalWrite(BUZZER, LOW);      // Rien de proche : silence
    delay(100);
  } else if (distance < 10) {
    digitalWrite(BUZZER, HIGH);     // Danger : son continu
    delay(100);
  } else {
    digitalWrite(BUZZER, HIGH);     // Bip court
    delay(50);
    digitalWrite(BUZZER, LOW);
    delay(distance * 10);           // Pause proportionnelle à la distance
  }
}
