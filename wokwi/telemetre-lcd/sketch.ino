// Télémètre à écran LCD
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);   // Adresse 0x27 (ou 0x3F), 16 colonnes, 2 lignes

const int TRIG = 9;
const int ECHO = 10;
const float VITESSE_SON = 0.034;      // cm par microseconde

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);                // Colonne 0, ligne 0 (en haut)
  lcd.print("Telemetre");             // Pas d'accents sur l'écran LCD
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

  lcd.setCursor(0, 1);                // Ligne du bas
  lcd.print("                ");      // 16 espaces : efface l'ancien texte
  lcd.setCursor(0, 1);
  if (d < 0) {
    lcd.print("Hors de portee");
  } else {
    lcd.print(d, 1);                  // 1 chiffre après la virgule
    lcd.print(" cm");
  }
  delay(300);
}
