// Variateur de lumière
const int POT = A0;
const int LED = 9;   // Broche ~9 : PWM

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int valeur = analogRead(POT);                    // 0 à 1023
  int luminosite = map(valeur, 0, 1023, 0, 255);   // 0 à 255
  analogWrite(LED, luminosite);

  Serial.print("Potentiometre : ");
  Serial.print(valeur);
  Serial.print("  LED : ");
  Serial.println(luminosite);
  delay(50);
}
