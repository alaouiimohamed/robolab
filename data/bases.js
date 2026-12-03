// Page « Bases » du niveau débutant
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_BASES = [
  {
    "id": "arduino",
    "emoji": "🧠",
    "titre": {
      "fr": "Qu'est-ce qu'un Arduino ?",
      "ar": "ما هو الأردوينو؟"
    },
    "paragraphes": {
      "fr": [
        "L'Arduino est une petite carte électronique programmable. C'est le « cerveau » de nos robots.",
        "Il reçoit des informations grâce aux capteurs (lumière, distance, température), réfléchit grâce au programme que nous écrivons, puis agit grâce aux actionneurs (LED, moteurs, buzzer).",
        "On écrit le programme sur l'ordinateur dans l'IDE Arduino, puis on l'envoie à la carte avec un câble USB."
      ],
      "ar": [
        "الأردوينو بطاقة إلكترونية صغيرة قابلة للبرمجة. إنه « دماغ » روبوتاتنا.",
        "يستقبل المعلومات بواسطة المستشعرات (الضوء، المسافة، الحرارة)، ثم يفكر بواسطة البرنامج الذي نكتبه، ثم يتصرف بواسطة المشغلات (المصابيح، المحركات، الطنان).",
        "نكتب البرنامج على الحاسوب في برنامج Arduino IDE، ثم نرسله إلى البطاقة بواسطة كابل USB."
      ]
    },
    "schema": {
      "fr": "Capteurs → Arduino → Actionneurs",
      "ar": "المستشعرات ← الأردوينو ← المشغلات"
    }
  },
  {
    "id": "electricite",
    "emoji": "🔋",
    "titre": {
      "fr": "L'électricité en 3 idées",
      "ar": "الكهرباء في 3 أفكار"
    },
    "paragraphes": {
      "fr": [
        "Imagine de l'eau dans des tuyaux. La tension (en volts) est comme la pression qui pousse l'eau. Le courant (en ampères) est la quantité d'eau qui circule. La résistance (en ohms) est un tuyau étroit qui freine l'eau.",
        "Le courant ne circule que dans un circuit fermé : il part du + de la pile, traverse les composants et revient au - (la masse, GND). Si un fil est débranché, le circuit est ouvert et rien ne fonctionne.",
        "La LED est polarisée : elle ne laisse passer le courant que dans un sens. Sa patte longue (anode, +) va vers le + et sa patte courte (cathode, -) vers GND. Il faut toujours lui ajouter une résistance, sinon elle grille."
      ],
      "ar": [
        "تخيّل الماء داخل الأنابيب. التوتر (بالفولط) يشبه الضغط الذي يدفع الماء. التيار (بالأمبير) هو كمية الماء التي تجري. المقاومة (بالأوم) أنبوب ضيق يكبح الماء.",
        "لا يمر التيار إلا في دارة مغلقة: ينطلق من القطب + للبطارية، ويعبر المكونات، ثم يعود إلى القطب - (الأرضي GND). إذا انفصل سلك واحد، تصبح الدارة مفتوحة ولا يشتغل أي شيء.",
        "المصباح LED له قطبية: لا يمرر التيار إلا في اتجاه واحد. رِجله الطويلة (المصعد، +) تتجه نحو + ورِجله القصيرة (المهبط، -) نحو GND. يجب دائما أن نضيف له مقاومة، وإلا احترق."
      ]
    },
    "schema": {
      "fr": "Pile (+) → Résistance → LED → Pile (-)",
      "ar": "البطارية (+) ← المقاومة ← المصباح ← البطارية (-)"
    }
  },
  {
    "id": "breadboard",
    "emoji": "🔲",
    "titre": {
      "fr": "La breadboard",
      "ar": "لوحة التجارب"
    },
    "paragraphes": {
      "fr": [
        "La breadboard permet de construire un circuit sans soudure, et de le modifier facilement.",
        "Au centre, les trous d'une même colonne de 5 sont reliés entre eux. Les deux moitiés (haut et bas) ne sont pas reliées.",
        "Sur les côtés, les longues lignes marquées + et - servent à distribuer l'alimentation (5V et GND)."
      ],
      "ar": [
        "تسمح لوحة التجارب ببناء دارة بدون لحام، وبتعديلها بسهولة.",
        "في الوسط، الثقوب الخمسة لنفس العمود متصلة فيما بينها. النصفان العلوي والسفلي غير متصلين.",
        "على الجانبين، الخطوط الطويلة المعلّمة بـ + و - تُستعمل لتوزيع التغذية (5V و GND)."
      ]
    }
  },
  {
    "id": "ohm",
    "emoji": "⚡",
    "titre": {
      "fr": "La loi d'Ohm simplifiée",
      "ar": "قانون أوم المبسط"
    },
    "paragraphes": {
      "fr": [
        "La tension (U, en volts) pousse le courant. Le courant (I, en ampères) circule dans le circuit. La résistance (R, en ohms) freine le courant.",
        "La loi d'Ohm s'écrit : U = R × I.",
        "Exemple : pour une LED rouge sur 5 V, il reste environ 3 V aux bornes de la résistance. Pour un courant de 15 mA : R = 3 / 0,015 = 200 Ω. On choisit la valeur standard 220 Ω."
      ],
      "ar": [
        "التوتر (U بالفولت) يدفع التيار. التيار (I بالأمبير) يمر في الدارة. المقاومة (R بالأوم) تكبح التيار.",
        "يُكتب قانون أوم كما يلي: U = R × I.",
        "مثال: بالنسبة لـ LED حمراء على 5 فولت، يبقى حوالي 3 فولت بين مربطي المقاومة. لتيار شدته 15 ميلي أمبير: R = 3 / 0,015 = 200 أوم. نختار القيمة المعيارية 220 أوم."
      ]
    },
    "formule": "U = R × I"
  },
  {
    "id": "ide",
    "emoji": "💻",
    "titre": {
      "fr": "Installer l'IDE Arduino",
      "ar": "تثبيت برنامج Arduino IDE"
    },
    "etapes": {
      "fr": [
        "Aller sur le site officiel arduino.cc, rubrique « Software ».",
        "Télécharger l'IDE Arduino 2 pour votre système (Windows, macOS ou Linux) et l'installer.",
        "Brancher la carte avec le câble USB.",
        "Dans le menu « Outils », choisir la carte (Arduino Uno) et le port (COM3, COM4...).",
        "Ouvrir l'exemple Fichier → Exemples → 01.Basics → Blink puis cliquer sur la flèche → pour téléverser.",
        "Pour l'ESP32 : Fichier → Préférences, ajouter l'URL du gestionnaire de cartes ESP32, puis installer « esp32 » dans le gestionnaire de cartes."
      ],
      "ar": [
        "ادخل إلى الموقع الرسمي arduino.cc، قسم « Software ».",
        "حمّل برنامج Arduino IDE 2 الخاص بنظامك (ويندوز، ماك أو لينكس) ثم ثبّته.",
        "اربط البطاقة بالحاسوب بواسطة كابل USB.",
        "من قائمة « Outils »، اختر البطاقة (Arduino Uno) والمنفذ (COM3، COM4...).",
        "افتح المثال Fichier ← Exemples ← 01.Basics ← Blink ثم اضغط على السهم → لرفع البرنامج.",
        "بالنسبة لـ ESP32: من Fichier ← Préférences أضف رابط مدير بطاقات ESP32، ثم ثبّت « esp32 » من مدير البطاقات."
      ]
    }
  },
  {
    "id": "programme",
    "emoji": "📝",
    "titre": {
      "fr": "Structure d'un programme Arduino",
      "ar": "بنية برنامج الأردوينو"
    },
    "paragraphes": {
      "fr": [
        "Tout programme Arduino contient deux fonctions obligatoires.",
        "setup() s'exécute une seule fois au démarrage : on y déclare les broches (pinMode).",
        "loop() se répète à l'infini : on y écrit ce que le robot doit faire en permanence."
      ],
      "ar": [
        "كل برنامج أردوينو يحتوي على دالتين إجباريتين.",
        "الدالة setup تُنفَّذ مرة واحدة عند التشغيل: نعرّف فيها المنافذ (pinMode).",
        "الدالة loop تتكرر بلا نهاية: نكتب فيها ما يجب على الروبوت فعله باستمرار."
      ]
    },
    "code": "void setup() {\n  // S'exécute une seule fois\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  // Se répète à l'infini\n}"
  },
  {
    "id": "numerique-analogique",
    "emoji": "🎚️",
    "titre": {
      "fr": "Numérique ou analogique ?",
      "ar": "رقمي أم تماثلي؟"
    },
    "paragraphes": {
      "fr": [
        "Un signal numérique n'a que deux valeurs : 0 (LOW, 0 V) ou 1 (HIGH, 5 V). Un bouton est appuyé ou non. On le lit avec digitalRead() sur les broches D0 à D13.",
        "Un signal analogique peut prendre beaucoup de valeurs. L'Arduino le mesure sur les broches A0 à A5 avec analogRead(), qui donne un nombre entre 0 (0 V) et 1023 (5 V). Exemples : potentiomètre, LDR, sortie AO du capteur infrarouge.",
        "La fonction map() convertit une plage de valeurs en une autre. Par exemple, pour passer de 0..1023 (capteur) à 0..180 (angle d'un servo)."
      ],
      "ar": [
        "الإشارة الرقمية لها قيمتان فقط: 0 (LOW، 0 فولط) أو 1 (HIGH، 5 فولط). الزر إما مضغوط أو غير مضغوط. نقرؤها بالدالة digitalRead() على المنافذ من D0 إلى D13.",
        "الإشارة التماثلية يمكن أن تأخذ قيما كثيرة. يقيسها الأردوينو على المنافذ من A0 إلى A5 بالدالة analogRead()، التي تعطي عددا بين 0 (0 فولط) و 1023 (5 فولط). أمثلة: مقياس الجهد، المقاومة الضوئية، المخرج AO لمستشعر الأشعة تحت الحمراء.",
        "الدالة map() تحوّل مجالا من القيم إلى مجال آخر. مثلا للانتقال من 0..1023 (المستشعر) إلى 0..180 (زاوية السيرفو)."
      ]
    },
    "formule": "angle = map(valeur, 0, 1023, 0, 180)",
    "code": "const int BOUTON = 2;\nconst int POT = A0;\n\nvoid setup() {\n  pinMode(BOUTON, INPUT_PULLUP);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int etat = digitalRead(BOUTON);   // 0 ou 1\n  int valeur = analogRead(POT);     // 0 à 1023\n  int angle = map(valeur, 0, 1023, 0, 180);\n  Serial.print(etat);\n  Serial.print(\"  \");\n  Serial.println(angle);\n  delay(200);\n}"
  },
  {
    "id": "pull-up",
    "emoji": "🔘",
    "titre": {
      "fr": "Bouton : résistance de tirage (pull-up)",
      "ar": "الزر: مقاومة السحب (pull-up)"
    },
    "paragraphes": {
      "fr": [
        "Une broche d'entrée reliée à rien est « flottante » : elle lit des 0 et des 1 au hasard. Il faut donc toujours la tirer vers une valeur connue.",
        "Pull-down : une résistance de 10 kΩ relie la broche à GND. Bouton relâché = LOW, bouton appuyé = HIGH.",
        "Pull-up : la résistance relie la broche au 5V. Bouton relâché = HIGH, bouton appuyé = LOW. L'Arduino possède déjà cette résistance à l'intérieur : il suffit d'écrire pinMode(broche, INPUT_PULLUP) et de brancher le bouton entre la broche et GND, sans résistance.",
        "Attention : avec INPUT_PULLUP, la logique est inversée. On teste donc if (digitalRead(BOUTON) == LOW) pour savoir si le bouton est appuyé."
      ],
      "ar": [
        "منفذ الإدخال غير المربوط بأي شيء يكون « عائما »: يقرأ أصفارا وآحادا بشكل عشوائي. لذلك يجب دائما سحبه نحو قيمة معروفة.",
        "السحب نحو الأسفل (pull-down): مقاومة 10 كيلو أوم تربط المنفذ بـ GND. الزر غير مضغوط = LOW، الزر مضغوط = HIGH.",
        "السحب نحو الأعلى (pull-up): المقاومة تربط المنفذ بـ 5V. الزر غير مضغوط = HIGH، الزر مضغوط = LOW. الأردوينو يملك هذه المقاومة في داخله: يكفي أن نكتب pinMode(broche, INPUT_PULLUP) وأن نربط الزر بين المنفذ و GND، بدون مقاومة.",
        "انتبه: مع INPUT_PULLUP يكون المنطق معكوسا. لذلك نختبر if (digitalRead(BOUTON) == LOW) لنعرف هل الزر مضغوط."
      ]
    },
    "code": "const int BOUTON = 2;   // bouton entre D2 et GND\nconst int LED = 13;\n\nvoid setup() {\n  pinMode(BOUTON, INPUT_PULLUP);  // résistance interne activée\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  if (digitalRead(BOUTON) == LOW) {  // LOW = appuyé\n    digitalWrite(LED, HIGH);\n  } else {\n    digitalWrite(LED, LOW);\n  }\n}"
  },
  {
    "id": "moniteur-serie",
    "emoji": "📟",
    "titre": {
      "fr": "Le moniteur série et le traceur",
      "ar": "الشاشة التسلسلية والراسم"
    },
    "paragraphes": {
      "fr": [
        "Le moniteur série permet à l'Arduino d'écrire des messages sur l'écran de l'ordinateur, par le câble USB. C'est l'outil n°1 pour comprendre ce que voit un capteur.",
        "Dans setup(), on écrit Serial.begin(9600). Ensuite Serial.print() écrit sans aller à la ligne et Serial.println() écrit puis va à la ligne. Dans l'IDE : Outils → Moniteur série, et choisir la même vitesse (9600 bauds).",
        "Le traceur série (Outils → Traceur série) dessine les valeurs sous forme de courbe. Pour afficher plusieurs courbes, on écrit les valeurs sur une même ligne sous la forme Nom:valeur, séparées par des virgules."
      ],
      "ar": [
        "الشاشة التسلسلية تسمح للأردوينو بكتابة رسائل على شاشة الحاسوب عبر كابل USB. إنها الأداة رقم 1 لفهم ما يقيسه المستشعر.",
        "في الدالة setup نكتب Serial.begin(9600). بعد ذلك، Serial.print() تكتب دون الرجوع إلى السطر، و Serial.println() تكتب ثم ترجع إلى السطر. في البرنامج: من قائمة « Outils » اختر « Moniteur série »، ثم اختر نفس السرعة (9600).",
        "الراسم التسلسلي (« Outils » ← « Traceur série ») يرسم القيم على شكل منحنى. لعرض عدة منحنيات، نكتب القيم في نفس السطر على شكل Nom:valeur مفصولة بفواصل."
      ]
    },
    "code": "void setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int lumiere = analogRead(A0);\n  int pot = analogRead(A1);\n  // Une ligne = un point de chaque courbe du traceur\n  Serial.print(\"Lumiere:\");\n  Serial.print(lumiere);\n  Serial.print(\",Pot:\");\n  Serial.println(pot);\n  delay(100);\n}"
  },
  {
    "id": "pwm",
    "emoji": "〰️",
    "titre": {
      "fr": "La PWM : faire varier une puissance",
      "ar": "تعديل عرض النبضة PWM: تغيير القدرة"
    },
    "paragraphes": {
      "fr": [
        "Une broche numérique ne donne que 0 V ou 5 V. Pour obtenir « un peu » de lumière, l'Arduino allume et éteint la broche très vite : c'est la PWM (modulation de largeur d'impulsion). L'œil ne voit pas le clignotement, il voit une LED moins forte.",
        "On écrit analogWrite(broche, valeur) avec une valeur de 0 (toujours éteint) à 255 (toujours allumé). 127 donne environ la moitié de la puissance.",
        "Sur l'Arduino Uno, seules les broches marquées ~ font de la PWM : 3, 5, 6, 9, 10 et 11.",
        "La PWM sert à régler la luminosité d'une LED et la vitesse des moteurs DC (broches ENA/ENB du L298N). Le servomoteur utilise lui aussi des impulsions, mais la bibliothèque Servo s'en occupe : on donne seulement un angle avec write()."
      ],
      "ar": [
        "المنفذ الرقمي لا يعطي إلا 0 فولط أو 5 فولط. للحصول على ضوء « خفيف »، يشعل الأردوينو المنفذ ويطفئه بسرعة كبيرة: هذا هو PWM (تعديل عرض النبضة). العين لا ترى الوميض، بل ترى مصباحا أقل إضاءة.",
        "نكتب analogWrite(broche, valeur) بقيمة من 0 (مطفأ دائما) إلى 255 (مشتعل دائما). القيمة 127 تعطي حوالي نصف القدرة.",
        "في أردوينو أونو، المنافذ التي تحمل العلامة ~ هي وحدها التي تدعم PWM: 3 و 5 و 6 و 9 و 10 و 11.",
        "يُستعمل PWM لضبط إضاءة المصباح وسرعة محركات التيار المستمر (المنفذان ENA و ENB في L298N). محرك السيرفو يستعمل هو أيضا نبضات، لكن المكتبة Servo تتكفل بذلك: نعطي فقط زاوية بالدالة write()."
      ]
    },
    "formule": "analogWrite(9, 0 … 255)",
    "code": "const int LED = 9;   // broche ~9 (PWM)\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  for (int v = 0; v <= 255; v++) {   // la LED s'allume doucement\n    analogWrite(LED, v);\n    delay(5);\n  }\n  for (int v = 255; v >= 0; v--) {   // puis s'éteint doucement\n    analogWrite(LED, v);\n    delay(5);\n  }\n}"
  },
  {
    "id": "buzzer",
    "emoji": "🔊",
    "titre": {
      "fr": "Buzzer actif ou buzzer passif ?",
      "ar": "طنان نشيط أم طنان خامل؟"
    },
    "paragraphes": {
      "fr": [
        "Les deux se ressemblent beaucoup, mais ils ne se programment pas de la même façon.",
        "Le buzzer actif contient un petit circuit qui crée le son tout seul. Il suffit de lui donner du courant : digitalWrite(BUZZER, HIGH) le fait sonner, LOW l'arrête. Il ne joue qu'une seule note, toujours la même. Il est parfait pour une alarme ou un bip.",
        "Le buzzer passif n'a pas ce circuit : c'est l'Arduino qui doit le faire vibrer. On utilise tone(BUZZER, fréquence) pour jouer une note (262 Hz = Do, 440 Hz = La) et noTone(BUZZER) pour l'arrêter. Il peut donc jouer des mélodies.",
        "Pour les reconnaître : branche-le sur 5V et GND. S'il bipe tout seul, il est actif. S'il reste muet (ou fait juste un « clic »), il est passif. Souvent, le buzzer actif a un autocollant sur le dessus et le dessous fermé par de la résine noire.",
        "Dans les projets RoboLab, une constante BUZZER_ACTIF permet d'utiliser l'un ou l'autre avec le même programme."
      ],
      "ar": [
        "النوعان متشابهان كثيرا، لكن برمجتهما مختلفة.",
        "الطنان النشيط يحتوي على دارة صغيرة تُنتج الصوت وحدها. يكفي أن نزوده بالتيار: digitalWrite(BUZZER, HIGH) يجعله يصفر، و LOW يوقفه. لا يعزف إلا نغمة واحدة دائما. إنه مثالي لجهاز إنذار أو لصفير قصير.",
        "الطنان الخامل ليست له هذه الدارة: الأردوينو هو الذي يجب أن يجعله يهتز. نستعمل tone(BUZZER, fréquence) لعزف نغمة (262 هرتز = دو، 440 هرتز = لا) و noTone(BUZZER) لإيقافها. لذلك يمكنه عزف الألحان.",
        "للتمييز بينهما: اربطه بـ 5V و GND. إذا صفر وحده فهو نشيط. وإذا بقي صامتا (أو أصدر « طقة » فقط) فهو خامل. غالبا ما يحمل الطنان النشيط ملصقا فوقه، وأسفله مغلق براتنج أسود.",
        "في مشاريع RoboLab، يسمح الثابت BUZZER_ACTIF باستعمال أحدهما أو الآخر بنفس البرنامج."
      ]
    },
    "code": "const int BUZZER = 8;\nconst bool BUZZER_ACTIF = true;  // false si ton buzzer est passif\n\nvoid bip(int duree) {\n  if (BUZZER_ACTIF) {\n    digitalWrite(BUZZER, HIGH);   // actif : il suffit de l'alimenter\n    delay(duree);\n    digitalWrite(BUZZER, LOW);\n  } else {\n    tone(BUZZER, 1000, duree);    // passif : on lui envoie 1000 Hz\n    delay(duree);\n  }\n}\n\nvoid setup() {\n  pinMode(BUZZER, OUTPUT);\n}\n\nvoid loop() {\n  bip(200);\n  delay(800);\n}"
  },
  {
    "id": "calibration",
    "emoji": "🎯",
    "titre": {
      "fr": "Calibrer un capteur",
      "ar": "معايرة المستشعر"
    },
    "paragraphes": {
      "fr": [
        "Un capteur ne donne pas les mêmes valeurs partout : la lumière de la salle, la couleur de la table ou la hauteur du capteur changent les mesures. Calibrer, c'est mesurer avant de décider.",
        "Méthode : afficher les valeurs au moniteur série, noter la valeur minimale (par exemple sur le blanc) et la valeur maximale (sur le noir), puis choisir le seuil au milieu.",
        "Hystérésis : si la mesure est juste à côté du seuil, la décision change sans arrêt (la LED clignote). On utilise alors deux seuils : on allume au-dessus du seuil haut et on éteint seulement en dessous du seuil bas."
      ],
      "ar": [
        "المستشعر لا يعطي نفس القيم في كل مكان: ضوء القاعة ولون الطاولة وارتفاع المستشعر كلها تغيّر القياسات. المعايرة هي أن نقيس قبل أن نقرر.",
        "الطريقة: اعرض القيم في الشاشة التسلسلية، وسجّل القيمة الدنيا (مثلا فوق الأبيض) والقيمة القصوى (فوق الأسود)، ثم اختر العتبة في الوسط.",
        "التخلف (Hystérésis): إذا كان القياس قريبا جدا من العتبة، يتغير القرار باستمرار (المصباح يومض). نستعمل حينئذ عتبتين: نشعل فوق العتبة العليا، ولا نطفئ إلا تحت العتبة الدنيا."
      ]
    },
    "formule": "seuil = (min + max) / 2",
    "code": "const int CAPTEUR = A0;\nconst int LED = 9;\nconst int SEUIL_HAUT = 550;\nconst int SEUIL_BAS = 450;\nbool allumee = false;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int v = analogRead(CAPTEUR);\n  Serial.println(v);              // pour trouver min et max\n  if (!allumee && v > SEUIL_HAUT) allumee = true;\n  if (allumee && v < SEUIL_BAS) allumee = false;\n  digitalWrite(LED, allumee ? HIGH : LOW);\n  delay(50);\n}"
  },
  {
    "id": "depannage-securite",
    "emoji": "🛟",
    "titre": {
      "fr": "Dépanner et travailler en sécurité",
      "ar": "إصلاح الأعطال والعمل بأمان"
    },
    "paragraphes": {
      "fr": [
        "Quand ça ne marche pas, on ne change qu'une seule chose à la fois, puis on teste. Sinon, on ne sait plus ce qui a réparé (ou cassé) le montage.",
        "Ordre de vérification : 1) l'alimentation (5V et GND bien reliés), 2) les fils (bonne colonne de la breadboard, bonne broche), 3) le sens des composants (LED, buzzer), 4) le programme (bonnes broches dans le code, bonne carte et bon port dans l'IDE), 5) le moniteur série pour voir ce que lit le capteur."
      ],
      "ar": [
        "عندما لا يشتغل التركيب، نغيّر شيئا واحدا فقط في كل مرة، ثم نجرب. وإلا فلن نعرف ما الذي أصلح التركيب (أو أفسده).",
        "ترتيب التحقق: 1) التغذية (5V و GND مربوطان جيدا)، 2) الأسلاك (العمود الصحيح في لوحة التجارب، والمنفذ الصحيح)، 3) اتجاه المكونات (المصباح، الطنان)، 4) البرنامج (المنافذ الصحيحة في الشفرة، والبطاقة والمنفذ الصحيحان في البرنامج)، 5) الشاشة التسلسلية لرؤية ما يقرؤه المستشعر."
      ]
    },
    "etapes": {
      "fr": [
        "Débrancher le câble USB et la batterie avant de modifier le câblage.",
        "Ne jamais relier directement 5V et GND : c'est un court-circuit.",
        "Toujours mettre une résistance avec une LED.",
        "Ne jamais brancher un moteur directement sur une broche Arduino : passer par le L298N.",
        "Accus lithium : ne pas les court-circuiter, les percer ni les chauffer ; les recharger avec leur chargeur, sous surveillance.",
        "Si un composant chauffe ou sent le brûlé : tout débrancher immédiatement et prévenir l'enseignant."
      ],
      "ar": [
        "افصل كابل USB والبطارية قبل تغيير الأسلاك.",
        "لا تربط أبدا 5V مباشرة بـ GND: هذا تماس قصير.",
        "ضع دائما مقاومة مع المصباح LED.",
        "لا تربط أبدا محركا مباشرة بمنفذ الأردوينو: استعمل وحدة L298N.",
        "بطاريات الليثيوم: لا تقم بتماس قصير لها ولا تثقبها ولا تسخنها، واشحنها بشاحنها تحت المراقبة.",
        "إذا سخن مكون أو انبعثت منه رائحة احتراق: افصل كل شيء فورا وأخبر الأستاذ."
      ]
    }
  }
];
