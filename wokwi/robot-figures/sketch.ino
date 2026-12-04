// Robot qui trace des figures
// Broches du driver L298N
const int ENA = 5;   // Vitesse moteur gauche (PWM)
const int IN1 = 7;
const int IN2 = 8;
const int ENB = 6;   // Vitesse moteur droit (PWM)
const int IN3 = 9;
const int IN4 = 10;

// ---- Réglages à calibrer ----
const int VITESSE_G = 160;     // Moteur gauche (0 à 255)
const int VITESSE_D = 160;     // Moteur droit : à corriger si le robot dévie
const int TEMPS_10CM = 300;    // ms pour avancer de 10 cm
const int TEMPS_90 = 350;      // ms pour pivoter de 90°
const int FIGURE = 1;          // 1 = carré, 2 = cercle, 3 = huit

// sens : 1 avant, -1 arrière, 0 arrêt
void moteurs(int sensG, int vG, int sensD, int vD) {
  digitalWrite(IN1, sensG == 1 ? HIGH : LOW);
  digitalWrite(IN2, sensG == -1 ? HIGH : LOW);
  analogWrite(ENA, sensG == 0 ? 0 : vG);
  digitalWrite(IN3, sensD == 1 ? HIGH : LOW);
  digitalWrite(IN4, sensD == -1 ? HIGH : LOW);
  analogWrite(ENB, sensD == 0 ? 0 : vD);
}

void arreter() {
  moteurs(0, 0, 0, 0);
  delay(300);                  // Laisser le robot s'immobiliser
}

void avancer(int cm) {
  moteurs(1, VITESSE_G, 1, VITESSE_D);
  delay((long)TEMPS_10CM * cm / 10);
  arreter();
}

void pivoterDroite() {         // Quart de tour sur place
  moteurs(1, VITESSE_G, -1, VITESSE_D);
  delay(TEMPS_90);
  arreter();
}

// Cercle : une roue tourne plus vite que l'autre
void cercle(bool versDroite, int duree) {
  if (versDroite) moteurs(1, VITESSE_G, 1, VITESSE_D / 2);
  else            moteurs(1, VITESSE_G / 2, 1, VITESSE_D);
  delay(duree);
  arreter();
}

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  delay(3000);                 // 3 secondes pour poser le robot

  if (FIGURE == 1) {           // Carré de 30 cm de côté
    for (int i = 0; i < 4; i++) {
      avancer(30);
      pivoterDroite();
    }
  } else if (FIGURE == 2) {    // Un cercle
    cercle(true, 4000);
  } else {                     // Un 8 : un cercle de chaque côté
    cercle(true, 4000);
    cercle(false, 4000);
  }
}

void loop() {
  // Rien : la figure est tracée une seule fois, dans setup()
}
