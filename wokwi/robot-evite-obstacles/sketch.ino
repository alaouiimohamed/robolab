// Robot évite-obstacles
// Broches du driver L298N
const int ENA = 5;   // Vitesse moteur gauche (PWM)
const int IN1 = 7;
const int IN2 = 8;
const int ENB = 6;   // Vitesse moteur droit (PWM)
const int IN3 = 9;
const int IN4 = 10;
const int TRIG = 11;
const int ECHO = 12;

const int VITESSE = 160;       // 0 à 255
const int DISTANCE_MIN = 20;   // Distance de sécurité en cm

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

void setup() {
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
  delay(2000);   // 2 secondes pour poser le robot
}

void loop() {
  long distance = mesurerDistance();
  Serial.println(distance);

  if (distance > 0 && distance < DISTANCE_MIN) {
    arreter();               // Obstacle !
    delay(200);
    reculer(VITESSE);
    delay(400);
    tournerDroite(VITESSE);  // Changer de direction
    delay(400);
  } else {
    avancer(VITESSE);        // Voie libre
  }
  delay(50);
}
