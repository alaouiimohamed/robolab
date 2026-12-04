// Compteur de passages
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);   // Essayer 0x3F si rien ne s'affiche

const int CAPTEUR = A0;     // Sortie AO du TCRT5000
const int BOUTON = 3;       // Remise à zéro
const int SEUIL = 500;      // À calibrer : objet devant = petite valeur

int compteur = 0;
bool objetPresent = false;  // Y avait-il un objet au tour précédent ?

void afficher() {
  lcd.setCursor(0, 1);
  lcd.print("                ");      // Efface la ligne (16 espaces)
  lcd.setCursor(0, 1);
  lcd.print(compteur);
  lcd.print(" passage(s)");
}

void setup() {
  pinMode(BOUTON, INPUT_PULLUP);
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Compteur");
  afficher();
  Serial.begin(9600);
}

void loop() {
  int valeur = analogRead(CAPTEUR);
  Serial.println(valeur);            // Utile pour la calibration
  bool present = (valeur < SEUIL);   // L'objet renvoie la lumière : valeur basse

  // On compte seulement quand un objet ARRIVE
  if (present && !objetPresent) {
    compteur++;
    afficher();
  }
  objetPresent = present;

  if (digitalRead(BOUTON) == LOW) {  // Remise à zéro
    compteur = 0;
    afficher();
    delay(300);
  }
  delay(20);
}
