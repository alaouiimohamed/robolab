// Bras robotisé à pince
#include <Servo.h>

const int PIN_SERVO = 6;
const int POT = A0;
const int BOUTON_MEMO = 2;      // Enregistrer la position
const int BOUTON_REJOUER = 3;   // Rejouer les positions
const int ANGLE_MIN = 10;       // Pince fermée : à régler sans forcer
const int ANGLE_MAX = 100;      // Pince ouverte
const int MAX_POSITIONS = 10;

Servo pince;
int positions[MAX_POSITIONS];   // La mémoire du bras
int nb = 0;                     // Nombre de positions enregistrées

void setup() {
  pinMode(BOUTON_MEMO, INPUT_PULLUP);
  pinMode(BOUTON_REJOUER, INPUT_PULLUP);
  pince.attach(PIN_SERVO);
  Serial.begin(9600);
}

void loop() {
  // 1) Le potentiomètre commande la pince, entre les deux limites
  int angle = map(analogRead(POT), 0, 1023, ANGLE_MIN, ANGLE_MAX);
  pince.write(angle);

  bool memo = (digitalRead(BOUTON_MEMO) == LOW);
  bool rejouer = (digitalRead(BOUTON_REJOUER) == LOW);

  if (memo && rejouer) {                  // 2) Les deux ensemble : tout effacer
    nb = 0;
    Serial.println("Memoire effacee");
    delay(500);
  } else if (memo && nb < MAX_POSITIONS) { // 3) Mémoriser la position
    positions[nb] = angle;
    nb++;
    Serial.print("Position ");
    Serial.print(nb);
    Serial.print(" : ");
    Serial.println(angle);
    delay(300);                           // Un seul enregistrement par appui
  } else if (rejouer && nb > 0) {         // 4) Rejouer toutes les positions
    for (int i = 0; i < nb; i++) {
      pince.write(positions[i]);
      delay(800);
    }
  }
  delay(20);
}
