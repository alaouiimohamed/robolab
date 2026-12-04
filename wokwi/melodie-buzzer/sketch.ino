// Mélodie au buzzer (buzzer PASSIF obligatoire)
const int BUZZER = 8;
const int TEMPO = 400;   // Durée d'un temps en ms

// Fréquences des notes en hertz
const int NOTE_DO = 262;
const int NOTE_RE = 294;
const int NOTE_MI = 330;
const int NOTE_FA = 349;
const int NOTE_SOL = 392;

// La mélodie : une note par case, et sa durée en nombre de temps
const int MELODIE[] = {NOTE_DO, NOTE_RE, NOTE_MI, NOTE_DO, NOTE_DO, NOTE_RE, NOTE_MI, NOTE_DO,
                       NOTE_MI, NOTE_FA, NOTE_SOL, NOTE_MI, NOTE_FA, NOTE_SOL};
const int DUREES[]  = {1, 1, 1, 1, 1, 1, 1, 1,
                       1, 1, 2, 1, 1, 2};
const int NB = sizeof(MELODIE) / sizeof(MELODIE[0]);   // Nombre de notes

void setup() {
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  for (int i = 0; i < NB; i++) {
    int duree = DUREES[i] * TEMPO;
    tone(BUZZER, MELODIE[i]);
    delay(duree * 9 / 10);   // La note sonne 90 % du temps...
    noTone(BUZZER);
    delay(duree / 10);       // ...puis un court silence sépare les notes
  }
  delay(2000);               // Pause avant de recommencer
}
