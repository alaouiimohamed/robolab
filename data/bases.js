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
  }
];
