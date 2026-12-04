// Mini piano (buzzer PASSIF obligatoire)
const int BOUTONS[] = {2, 3, 4, 5};
const int NOTES[] = {262, 294, 330, 349};   // Do, Ré, Mi, Fa en hertz
const int BUZZER = 8;

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(BOUTONS[i], INPUT_PULLUP);
  }
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  int note = 0;                         // 0 = aucun bouton appuyé
  for (int i = 0; i < 4; i++) {
    if (digitalRead(BOUTONS[i]) == LOW) {
      note = NOTES[i];
    }
  }
  if (note > 0) {
    tone(BUZZER, note);                 // Joue la note tant qu'on appuie
  } else {
    noTone(BUZZER);                     // Silence
  }
}
