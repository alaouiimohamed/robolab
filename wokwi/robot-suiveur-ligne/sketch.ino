// Robot suiveur de ligne
// Broches du driver L298N
const int ENA = 5;   // Vitesse moteur gauche (PWM)
const int IN1 = 7;
const int IN2 = 8;
const int ENB = 6;   // Vitesse moteur droit (PWM)
const int IN3 = 9;
const int IN4 = 10;
const int IR_GAUCHE = 2;
const int IR_DROIT  = 3;
const int NOIR_DETECTE = HIGH;  // Mettre LOW si vos capteurs fonctionnent à l'inverse

const int VITESSE = 130;        // Lent = plus précis

// Moteur A = gauche, moteur B = droit
void moteurGauche(int sens, int vitesse) {   // sens : 1 avant, -1 arrière, 0 stop
  digitalWrite(IN1, sens == 1 ? HIGH : LOW);
  digitalWrite(IN2, sens == -1 ? HIGH : LOW);
  analogWrite(ENA, sens == 0 ? 0 : vitesse);
}

void moteurDroit(int sens, int vitesse) {
  digitalWrite(IN3, sens == 1 ? HIGH : LOW);
  digitalWrite(IN4, sens == -1 ? HIGH : LOW);
  analogWrite(ENB, sens == 0 ? 0 : vitesse);
}

void avancer(int v)        { moteurGauche(1, v);  moteurDroit(1, v);  }
void reculer(int v)        { moteurGauche(-1, v); moteurDroit(-1, v); }
void tournerDroite(int v)  { moteurGauche(1, v);  moteurDroit(-1, v); }
void tournerGauche(int v)  { moteurGauche(-1, v); moteurDroit(1, v);  }
void arreter()             { moteurGauche(0, 0);  moteurDroit(0, 0);  }

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(IR_GAUCHE, INPUT);
  pinMode(IR_DROIT, INPUT);
  delay(2000);
}

void loop() {
  bool gaucheNoir = digitalRead(IR_GAUCHE) == NOIR_DETECTE;
  bool droitNoir  = digitalRead(IR_DROIT)  == NOIR_DETECTE;

  if (!gaucheNoir && !droitNoir) {
    avancer(VITESSE);              // Ligne entre les capteurs : tout droit
  } else if (gaucheNoir && !droitNoir) {
    moteurGauche(0, 0);            // Ligne à gauche : on tourne à gauche
    moteurDroit(1, VITESSE);
  } else if (!gaucheNoir && droitNoir) {
    moteurGauche(1, VITESSE);      // Ligne à droite : on tourne à droite
    moteurDroit(0, 0);
  } else {
    arreter();                     // Les deux sur le noir : fin de piste
  }
}
