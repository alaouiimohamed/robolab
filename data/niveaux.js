// Les 4 niveaux
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_NIVEAUX = [
  {
    "id": 1,
    "cle": "debutant",
    "emoji": "🟢",
    "couleur": "#22c55e",
    "nom": {
      "fr": "Débutant",
      "ar": "مبتدئ"
    },
    "description": {
      "fr": "Découvrir l'électricité, la breadboard et ses premiers programmes Arduino.",
      "ar": "اكتشف الكهرباء ولوحة التجارب وأول برامجك على الأردوينو."
    },
    "notions": {
      "fr": [
        "Circuit électrique",
        "LED et résistance",
        "setup() et loop()",
        "digitalWrite et delay",
        "Boutons et INPUT_PULLUP",
        "PWM et analogWrite",
        "Hasard (random) et millis()"
      ],
      "ar": [
        "الدارة الكهربائية",
        "LED والمقاومة",
        "الدالتان setup و loop",
        "التعليمتان digitalWrite و delay",
        "الأزرار و INPUT_PULLUP",
        "تعديل عرض النبضة PWM و analogWrite",
        "العشوائية (random) و millis()"
      ]
    }
  },
  {
    "id": 2,
    "cle": "intermediaire",
    "emoji": "🟡",
    "couleur": "#eab308",
    "nom": {
      "fr": "Intermédiaire",
      "ar": "متوسط"
    },
    "description": {
      "fr": "Faire réagir ses montages grâce aux capteurs : lumière, distance, mouvement.",
      "ar": "اجعل تركيباتك تتفاعل بفضل المستشعرات: الضوء، المسافة، الحركة."
    },
    "notions": {
      "fr": [
        "Entrées analogiques",
        "Capteur ultrason",
        "Servomoteur",
        "Moniteur série",
        "Conditions if/else",
        "Capteur infrarouge TCRT5000",
        "Écran LCD I2C"
      ],
      "ar": [
        "المداخل التماثلية",
        "مستشعر الموجات فوق الصوتية",
        "محرك السيرفو",
        "الشاشة التسلسلية",
        "الشروط if/else",
        "مستشعر الأشعة تحت الحمراء TCRT5000",
        "شاشة LCD بواجهة I2C"
      ]
    }
  },
  {
    "id": 3,
    "cle": "avance",
    "emoji": "🟠",
    "couleur": "#f97316",
    "nom": {
      "fr": "Avancé",
      "ar": "متقدم"
    },
    "description": {
      "fr": "Construire de vrais robots mobiles qui se déplacent tout seuls.",
      "ar": "ابنِ روبوتات متحركة حقيقية تتنقل لوحدها."
    },
    "notions": {
      "fr": [
        "Moteurs DC et L298N",
        "Fonctions",
        "Robot autonome",
        "Capteurs infrarouges",
        "Radar à balayage",
        "Calibration des moteurs"
      ],
      "ar": [
        "محركات التيار المستمر و L298N",
        "الدوال",
        "الروبوت المستقل",
        "مستشعرات الأشعة تحت الحمراء",
        "رادار المسح",
        "معايرة المحركات"
      ]
    }
  },
  {
    "id": 4,
    "cle": "expert",
    "emoji": "🔴",
    "couleur": "#ef4444",
    "nom": {
      "fr": "Expert",
      "ar": "خبير"
    },
    "description": {
      "fr": "Connecter ses robots : ESP32, Bluetooth, WiFi et Internet des objets.",
      "ar": "اربط روبوتاتك: ESP32، البلوتوث، الواي فاي وإنترنت الأشياء."
    },
    "notions": {
      "fr": [
        "ESP32",
        "Bluetooth",
        "WiFi",
        "Commande par téléphone"
      ],
      "ar": [
        "بطاقة ESP32",
        "البلوتوث",
        "الواي فاي",
        "التحكم عبر الهاتف"
      ]
    }
  }
];

// Barème des points
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_POINTS = {
  "etape": 5,
  "quiz_bonne_reponse": 10,
  "projet_termine": 50,
  "defi": 30
};

// Badges
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_BADGES = [
  // Parcours Python (module préalable)
  {
    "id": "premier-programme",
    "emoji": "🐍",
    "nom": {
      "fr": "Premier programme",
      "ar": "البرنامج الأول"
    },
    "condition": {
      "fr": "Terminer sa première leçon Python.",
      "ar": "أنهِ أول درس بايثون لك."
    },
    "regle": {
      "type": "py_lecons",
      "valeur": 1
    }
  },
  {
    "id": "pythoniste",
    "emoji": "🧱",
    "nom": {
      "fr": "Pythoniste",
      "ar": "مبرمج بايثون"
    },
    "condition": {
      "fr": "Terminer toutes les leçons du niveau Bases du parcours Python.",
      "ar": "أنهِ جميع دروس مستوى الأساسيات في مسار بايثون."
    },
    "regle": {
      "type": "py_niveau",
      "valeur": 1
    }
  },
  {
    "id": "logicien",
    "emoji": "🔀",
    "nom": {
      "fr": "Logicien",
      "ar": "المنطقي"
    },
    "condition": {
      "fr": "Terminer toutes les leçons du niveau Logique du parcours Python.",
      "ar": "أنهِ جميع دروس مستوى المنطق في مسار بايثون."
    },
    "regle": {
      "type": "py_niveau",
      "valeur": 2
    }
  },
  {
    "id": "createur-jeux",
    "emoji": "🎮",
    "nom": {
      "fr": "Créateur de jeux",
      "ar": "صانع الألعاب"
    },
    "condition": {
      "fr": "Terminer les trois projets Python : devinette, calculatrice et quiz.",
      "ar": "أنهِ مشاريع بايثون الثلاثة: التخمين، والآلة الحاسبة، والاختبار."
    },
    "regle": {
      "type": "py_liste",
      "valeur": [
        "py-devinette",
        "py-calculatrice",
        "py-quiz"
      ]
    }
  },
  {
    "id": "codeur-autonome",
    "emoji": "⚡",
    "nom": {
      "fr": "Codeur autonome",
      "ar": "مبرمج مستقل"
    },
    "condition": {
      "fr": "Réussir 10 exercices Python vérifiés automatiquement.",
      "ar": "أنجز بنجاح 10 تمارين بايثون يتم التحقق منها تلقائيا."
    },
    "regle": {
      "type": "py_exos_auto",
      "valeur": 10
    }
  },
  {
    "id": "pont-robot",
    "emoji": "🔌",
    "nom": {
      "fr": "Pont vers le robot",
      "ar": "الجسر نحو الروبوت"
    },
    "condition": {
      "fr": "Terminer une leçon MicroPython sur ESP32.",
      "ar": "أنهِ درسا من دروس MicroPython على ESP32."
    },
    "regle": {
      "type": "py_niveau_un",
      "valeur": 4
    }
  },
  // Robotique
  {
    "id": "premier-pas",
    "emoji": "👣",
    "nom": {
      "fr": "Premier pas",
      "ar": "الخطوة الأولى"
    },
    "condition": {
      "fr": "Terminer sa première étape.",
      "ar": "أنهِ أول خطوة لك."
    },
    "regle": {
      "type": "etapes",
      "valeur": 1
    }
  },
  {
    "id": "maitre-led",
    "emoji": "💡",
    "nom": {
      "fr": "Maître des LED",
      "ar": "سيد الأضواء"
    },
    "condition": {
      "fr": "Terminer tous les projets du niveau Débutant.",
      "ar": "أنهِ جميع مشاريع المستوى المبتدئ."
    },
    "regle": {
      "type": "niveau",
      "valeur": 1
    }
  },
  {
    "id": "chasseur-capteurs",
    "emoji": "📡",
    "nom": {
      "fr": "Chasseur de capteurs",
      "ar": "صياد المستشعرات"
    },
    "condition": {
      "fr": "Terminer tous les projets du niveau Intermédiaire.",
      "ar": "أنهِ جميع مشاريع المستوى المتوسط."
    },
    "regle": {
      "type": "niveau",
      "valeur": 2
    }
  },
  {
    "id": "ingenieur-robot",
    "emoji": "🤖",
    "nom": {
      "fr": "Ingénieur robot",
      "ar": "مهندس الروبوت"
    },
    "condition": {
      "fr": "Terminer tous les projets du niveau Avancé.",
      "ar": "أنهِ جميع مشاريع المستوى المتقدم."
    },
    "regle": {
      "type": "niveau",
      "valeur": 3
    }
  },
  {
    "id": "explorateur-iot",
    "emoji": "🌐",
    "nom": {
      "fr": "Explorateur IoT",
      "ar": "مستكشف إنترنت الأشياء"
    },
    "condition": {
      "fr": "Terminer un projet du niveau Expert.",
      "ar": "أنهِ مشروعا من المستوى الخبير."
    },
    "regle": {
      "type": "niveau_un",
      "valeur": 4
    }
  },
  {
    "id": "musicien",
    "emoji": "🎹",
    "nom": {
      "fr": "Musicien",
      "ar": "الموسيقي"
    },
    "condition": {
      "fr": "Terminer le projet Mini piano.",
      "ar": "أنهِ مشروع البيانو الصغير."
    },
    "regle": {
      "type": "projets",
      "valeur": [
        "piano-boutons"
      ]
    }
  },
  {
    "id": "maitre-mesures",
    "emoji": "📏",
    "nom": {
      "fr": "Maître des mesures",
      "ar": "سيد القياسات"
    },
    "condition": {
      "fr": "Terminer le Détecteur noir ou blanc, l'Alarme de proximité et le Télémètre à écran LCD.",
      "ar": "أنهِ كاشف الأسود والأبيض، وإنذار الاقتراب، وجهاز قياس المسافة بشاشة LCD."
    },
    "regle": {
      "type": "projets",
      "valeur": [
        "detecteur-noir-blanc",
        "alarme-proximite",
        "telemetre-lcd"
      ]
    }
  },
  {
    "id": "cerveau",
    "emoji": "🧠",
    "nom": {
      "fr": "Cerveau",
      "ar": "العبقري"
    },
    "condition": {
      "fr": "Réussir 3 quiz sans aucune erreur.",
      "ar": "انجح في 3 اختبارات دون أي خطأ."
    },
    "regle": {
      "type": "quiz_parfaits",
      "valeur": 3
    }
  },
  {
    "id": "releveur-defis",
    "emoji": "🚀",
    "nom": {
      "fr": "Releveur de défis",
      "ar": "رافع التحديات"
    },
    "condition": {
      "fr": "Réussir 3 défis bonus.",
      "ar": "أنجز 3 تحديات إضافية."
    },
    "regle": {
      "type": "defis",
      "valeur": 3
    }
  },
  {
    "id": "champion",
    "emoji": "🏆",
    "nom": {
      "fr": "Champion RoboLab",
      "ar": "بطل روبولاب"
    },
    "condition": {
      "fr": "Terminer tous les projets disponibles.",
      "ar": "أنهِ جميع المشاريع المتاحة."
    },
    "regle": {
      "type": "tous",
      "valeur": 0
    }
  }
];
