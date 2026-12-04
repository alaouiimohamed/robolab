// Alarme de proximité
const int TRIG = 9;
const int ECHO = 10;
const int LED = 8;
const int BUZZER = 7;
const bool BUZZER_ACTIF = false;  // Wokwi : buzzer passif    // false si ton buzzer est passif
const float VITESSE_SON = 0.034;   // cm par microseconde (float, pas int !)

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
  pinMode(BUZZER, OUTPUT);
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

// Le même programme marche avec les deux sortes de buzzer
void sonOn() {
  if (BUZZER_ACTIF) digitalWrite(BUZZER, HIGH);   // Actif : il suffit de l'alimenter
  else tone(BUZZER, 1000);                         // Passif : on lui envoie 1000 Hz
}

void sonOff() {
  if (BUZZER_ACTIF) digitalWrite(BUZZER, LOW);
  else noTone(BUZZER);
}

void bip(int duree) {
  sonOn();
  delay(duree);
  sonOff();
}

void loop() {
  float d = mesurerDistance();
  Serial.print("Distance : ");
  Serial.println(d);

  if (d < 0 || d > 50) {           // Zone calme
    sonOff();
    digitalWrite(LED, LOW);
    delay(200);
  } else if (d > 20) {             // 20 à 50 cm : attention
    sonOff();
    digitalWrite(LED, HIGH);
    delay(300);
    digitalWrite(LED, LOW);
    delay(300);
  } else if (d > 10) {             // 10 à 20 cm : alerte
    digitalWrite(LED, HIGH);
    bip(100);
    digitalWrite(LED, LOW);
    delay(150);
  } else {                         // Moins de 10 cm : danger
    digitalWrite(LED, HIGH);
    sonOn();
    delay(100);
  }
}
