// Feu de circulation
const int ROUGE  = 10;
const int ORANGE = 9;
const int VERT   = 8;

void setup() {
  pinMode(ROUGE, OUTPUT);
  pinMode(ORANGE, OUTPUT);
  pinMode(VERT, OUTPUT);
}

// Allume une seule LED et éteint les deux autres
void allumer(int led) {
  digitalWrite(ROUGE,  led == ROUGE  ? HIGH : LOW);
  digitalWrite(ORANGE, led == ORANGE ? HIGH : LOW);
  digitalWrite(VERT,   led == VERT   ? HIGH : LOW);
}

void loop() {
  allumer(VERT);    // Les voitures passent
  delay(5000);
  allumer(ORANGE);  // Attention
  delay(2000);
  allumer(ROUGE);   // Stop
  delay(5000);
}
