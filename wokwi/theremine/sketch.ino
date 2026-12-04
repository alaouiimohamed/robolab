// Thérémine à ultrason (buzzer PASSIF obligatoire)
const int TRIG = 9;
const int ECHO = 10;
const int BUZZER = 8;
const float VITESSE_SON = 0.034;   // cm par microseconde
const int D_MIN = 5;               // Plage de jeu en cm
const int D_MAX = 50;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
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

void loop() {
  float d = mesurerDistance();

  if (d < D_MIN || d > D_MAX) {      // Pas de main (ou -1) : silence
    noTone(BUZZER);
  } else {
    // Main proche = son aigu, main loin = son grave
    int frequence = map((int)d, D_MIN, D_MAX, 1000, 200);
    tone(BUZZER, frequence);
  }
  delay(30);
}
