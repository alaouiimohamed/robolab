// Programme en 13 séances de 2 h (page « Programme »)
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_PROGRAMME = {
  "modules": {
    "1": {
      "fr": "Module 1 — Les bases de l'électricité",
      "ar": "الوحدة 1 — أساسيات الكهرباء"
    },
    "2": {
      "fr": "Module 2 — Capteurs et interaction",
      "ar": "الوحدة 2 — المستشعرات والتفاعل"
    },
    "3": {
      "fr": "Module 3 — Afficher et communiquer",
      "ar": "الوحدة 3 — العرض والتواصل"
    },
    "4": {
      "fr": "Module 4 — Mouvement et robots",
      "ar": "الوحدة 4 — الحركة والروبوتات"
    },
    "5": {
      "fr": "Module 5 — Grands projets et compétition",
      "ar": "الوحدة 5 — مشاريع كبرى ومنافسة"
    }
  },
  "seances": [
    {
      "num": 1,
      "module": 1,
      "titre": {
        "fr": "Ma première lumière",
        "ar": "ضوئي الأول"
      },
      "objectif": {
        "fr": "Allumer une LED avec une pile, comprendre le circuit fermé et le sens de la LED.",
        "ar": "إشعال مصباح LED ببطارية، وفهم الدارة المغلقة واتجاه المصباح."
      },
      "duree": 120,
      "materiel": [
        "batterie",
        "led",
        "resistances",
        "fils-dupont"
      ],
      "bases": [
        "electricite",
        "ohm"
      ],
      "projets": [],
      "activites": {
        "fr": [
          "Découvrir les composants avec des comparaisons : réservoir d'eau, porte à sens unique, ralentisseur.",
          "Défi : faire briller une LED sans aide, puis comparer les solutions.",
          "Trois expériences : sans résistance (à ne pas faire longtemps !), LED à l'envers, différentes couleurs.",
          "Défis par niveau : 2 LED, 3 couleurs, un sapin de 6 LED."
        ],
        "ar": [
          "اكتشاف المكونات بواسطة تشبيهات: خزان الماء، باب في اتجاه واحد، مخفّض السرعة.",
          "تحدٍّ: إشعال مصباح دون مساعدة، ثم مقارنة الحلول.",
          "ثلاث تجارب: بدون مقاومة (لا تطل التجربة!)، مصباح مقلوب، ألوان مختلفة.",
          "تحديات حسب المستوى: مصباحان، 3 ألوان، شجرة من 6 مصابيح."
        ]
      }
    },
    {
      "num": 2,
      "module": 1,
      "titre": {
        "fr": "La ville électrique",
        "ar": "المدينة الكهربائية"
      },
      "objectif": {
        "fr": "Maîtriser la breadboard et ranger proprement un circuit.",
        "ar": "إتقان لوحة التجارب وتنظيم الدارة بشكل جيد."
      },
      "duree": 120,
      "materiel": [
        "breadboard",
        "batterie",
        "led",
        "resistances",
        "fils-dupont"
      ],
      "bases": [
        "breadboard",
        "electricite"
      ],
      "projets": [],
      "activites": {
        "fr": [
          "Explorer la breadboard : quels trous sont reliés ? Les rails + et -, la rainure du milieu.",
          "Imaginer la breadboard comme une ville : autoroutes (rails), immeubles (colonnes), rivière (rainure).",
          "Construire ensemble un premier circuit propre.",
          "Défis : 3 fleurs lumineuses, un arc-en-ciel de 5 LED, un feu tricolore en 10 fils maximum."
        ],
        "ar": [
          "استكشاف لوحة التجارب: ما الثقوب المتصلة؟ الخطان + و -، والشق الأوسط.",
          "تخيّل لوحة التجارب كمدينة: طرق سيارة (الخطوط)، عمارات (الأعمدة)، نهر (الشق).",
          "بناء أول دارة منظمة بشكل جماعي.",
          "تحديات: 3 أزهار مضيئة، قوس قزح من 5 مصابيح، إشارة مرور بـ 10 أسلاك على الأكثر."
        ]
      }
    },
    {
      "num": 3,
      "module": 1,
      "titre": {
        "fr": "Le cerveau du robot",
        "ar": "دماغ الروبوت"
      },
      "objectif": {
        "fr": "Écrire un premier programme Arduino, lire un bouton et faire sonner un buzzer.",
        "ar": "كتابة أول برنامج أردوينو، وقراءة زر، وتشغيل طنان."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "led",
        "bouton",
        "buzzer",
        "resistances"
      ],
      "bases": [
        "arduino",
        "ide",
        "programme",
        "pull-up",
        "buzzer"
      ],
      "projets": [
        "led-clignotante",
        "bouton-interrupteur",
        "melodie-buzzer"
      ],
      "activites": {
        "fr": [
          "Découvrir la carte : broches, prise USB, 5V et GND, la petite LED « L ».",
          "Installer l'IDE et téléverser le premier programme qui fait clignoter une LED.",
          "Défis de clignotement : très rapide, signal SOS, battement de cœur.",
          "Allumer une LED avec un bouton, puis jouer des sons graves et aigus avec tone()."
        ],
        "ar": [
          "اكتشاف البطاقة: المنافذ، مقبس USB، و 5V و GND، والمصباح الصغير « L ».",
          "تثبيت البرنامج ورفع أول برنامج يجعل مصباحا يومض.",
          "تحديات الوميض: سريع جدا، إشارة SOS، نبضات القلب.",
          "إشعال مصباح بزر، ثم إصدار أصوات غليظة وحادة بالدالة tone()."
        ]
      }
    },
    {
      "num": 4,
      "module": 1,
      "titre": {
        "fr": "Mini-projet : feu de circulation",
        "ar": "مشروع صغير: إشارة المرور"
      },
      "objectif": {
        "fr": "Programmer une séquence avec setup(), loop() et des temporisations.",
        "ar": "برمجة تسلسل بواسطة setup() و loop() والتأخيرات الزمنية."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "led",
        "bouton",
        "resistances",
        "potentiometre"
      ],
      "bases": [
        "programme",
        "pwm",
        "numerique-analogique"
      ],
      "projets": [
        "feu-circulation",
        "chenillard-led",
        "variateur-potentiometre",
        "piano-boutons"
      ],
      "activites": {
        "fr": [
          "Rappel : refaire clignoter une LED sans regarder le modèle.",
          "Programmer un feu automatique : vert 3 s, orange 1 s, rouge 3 s.",
          "Extension : un bouton pour les piétons et une LED piéton qui clignote.",
          "Présenter son feu au groupe et voter pour le plus réussi."
        ],
        "ar": [
          "تذكير: إعادة جعل مصباح يومض دون النظر إلى النموذج.",
          "برمجة إشارة مرور تلقائية: أخضر 3 ثوان، برتقالي ثانية واحدة، أحمر 3 ثوان.",
          "توسيع: زر للراجلين ومصباح خاص بهم يومض.",
          "تقديم الإشارة أمام المجموعة والتصويت على أفضلها."
        ]
      }
    },
    {
      "num": 5,
      "module": 2,
      "titre": {
        "fr": "Le radar chauve-souris",
        "ar": "رادار الخفاش"
      },
      "objectif": {
        "fr": "Mesurer une distance grâce à l'écho d'un ultrason (HC-SR04).",
        "ar": "قياس مسافة بواسطة صدى موجة فوق صوتية (HC-SR04)."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "hc-sr04",
        "buzzer",
        "led",
        "resistances"
      ],
      "bases": [
        "moniteur-serie",
        "buzzer"
      ],
      "projets": [
        "alarme-proximite",
        "alarme-recul",
        "theremine"
      ],
      "activites": {
        "fr": [
          "Comprendre l'écho : taper dans ses mains face à un mur, comme une chauve-souris.",
          "Les 4 broches du capteur, pulseIn() et le calcul : temps aller-retour divisé par 2.",
          "Afficher une barre de distance dans le moniteur série.",
          "Laboratoire : tester différents angles et matières (carton, tissu, main)."
        ],
        "ar": [
          "فهم الصدى: التصفيق أمام جدار، مثل الخفاش.",
          "المنافذ الأربعة للمستشعر، والدالة pulseIn() والحساب: زمن الذهاب والإياب مقسوم على 2.",
          "عرض شريط للمسافة في الشاشة التسلسلية.",
          "مختبر: تجربة زوايا ومواد مختلفة (كرتون، قماش، يد)."
        ]
      }
    },
    {
      "num": 6,
      "module": 2,
      "titre": {
        "fr": "Le détecteur de ligne",
        "ar": "كاشف الخط"
      },
      "objectif": {
        "fr": "Distinguer le noir du blanc grâce à la lumière infrarouge (TCRT5000).",
        "ar": "التمييز بين الأسود والأبيض بواسطة الأشعة تحت الحمراء (TCRT5000)."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "capteur-ir",
        "led",
        "buzzer",
        "resistances",
        "ldr"
      ],
      "bases": [
        "numerique-analogique",
        "calibration"
      ],
      "projets": [
        "detecteur-noir-blanc",
        "compteur-passages",
        "lampe-auto-ldr"
      ],
      "activites": {
        "fr": [
          "La lumière invisible : regarder une LED infrarouge avec la caméra d'un téléphone.",
          "Comparer les sorties DO (0 ou 1) et AO (0 à 1023).",
          "Calibrer : mesurer le noir et le blanc, puis seuil = (min + max) / 2.",
          "Défis : détecteur de bord de table, lecteur de bandes noires et blanches."
        ],
        "ar": [
          "الضوء غير المرئي: النظر إلى مصباح تحت أحمر بكاميرا الهاتف.",
          "مقارنة المخرجين DO (0 أو 1) و AO (من 0 إلى 1023).",
          "المعايرة: قياس الأسود والأبيض، ثم العتبة = (الأدنى + الأقصى) / 2.",
          "تحديات: كاشف حافة الطاولة، قارئ أشرطة سوداء وبيضاء."
        ]
      }
    },
    {
      "num": 7,
      "module": 3,
      "titre": {
        "fr": "L'écran LCD",
        "ar": "شاشة LCD"
      },
      "objectif": {
        "fr": "Afficher du texte et des mesures sur un écran LCD I2C.",
        "ar": "عرض نص وقياسات على شاشة LCD بواجهة I2C."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "lcd-i2c",
        "bouton",
        "buzzer",
        "hc-sr04"
      ],
      "bases": [
        "moniteur-serie"
      ],
      "projets": [
        "telemetre-lcd",
        "quiz-lcd",
        "jeu-reflexes"
      ],
      "activites": {
        "fr": [
          "Découvrir l'I2C : 4 fils seulement et une adresse (0x27 ou 0x3F).",
          "Écrire un premier message, puis effacer et réécrire une ligne.",
          "Petites animations : barre de chargement, cœur qui bat.",
          "Projet : un jeu de réaction avec millis() et un record à battre."
        ],
        "ar": [
          "اكتشاف I2C: 4 أسلاك فقط وعنوان (0x27 أو 0x3F).",
          "كتابة أول رسالة، ثم مسح سطر وإعادة الكتابة عليه.",
          "رسوم متحركة صغيرة: شريط تحميل، قلب ينبض.",
          "مشروع: لعبة رد الفعل بالدالة millis() ورقم قياسي يجب تجاوزه."
        ]
      }
    },
    {
      "num": 8,
      "module": 4,
      "titre": {
        "fr": "La tourelle radar",
        "ar": "برج الرادار"
      },
      "objectif": {
        "fr": "Commander un servomoteur et balayer 180° avec le capteur ultrason.",
        "ar": "التحكم في محرك سيرفو والمسح على 180 درجة بالمستشعر فوق الصوتي."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "breadboard",
        "servo-sg90",
        "hc-sr04",
        "led",
        "pince-robot"
      ],
      "bases": [
        "pwm",
        "moniteur-serie"
      ],
      "projets": [
        "barriere-servo",
        "radar-ultrason",
        "bras-robotise"
      ],
      "activites": {
        "fr": [
          "Manipuler le servo sans le forcer ; ses 3 fils.",
          "Le signal de commande : une impulsion de 1 à 2 ms toutes les 20 ms.",
          "Centrer le servo à 90° avant de fixer le capteur, puis balayer 0°, 90°, 180°.",
          "Zones verte, jaune et rouge, puis tracer les mesures avec le traceur série."
        ],
        "ar": [
          "التعامل مع السيرفو دون إجباره؛ أسلاكه الثلاثة.",
          "إشارة التحكم: نبضة من 1 إلى 2 ميلي ثانية كل 20 ميلي ثانية.",
          "توسيط السيرفو على 90 درجة قبل تثبيت المستشعر، ثم المسح 0 و 90 و 180 درجة.",
          "مناطق خضراء وصفراء وحمراء، ثم رسم القياسات بالراسم التسلسلي."
        ]
      }
    },
    {
      "num": 9,
      "module": 4,
      "titre": {
        "fr": "Les roues motrices",
        "ar": "العجلات المحرّكة"
      },
      "objectif": {
        "fr": "Piloter deux moteurs avec le module L298N.",
        "ar": "التحكم في محركين بواسطة الوحدة L298N."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "chassis-robot",
        "moteur-dc",
        "l298n",
        "batterie",
        "interrupteur"
      ],
      "bases": [
        "pwm",
        "depannage-securite"
      ],
      "projets": [
        "robot-figures"
      ],
      "activites": {
        "fr": [
          "Pourquoi un pont en H : IN1 à IN4 pour le sens, ENA et ENB pour la vitesse.",
          "Monter le châssis et câbler un moteur, puis deux (masse commune).",
          "Écrire les fonctions avancer, reculer, tourner.",
          "Corriger l'écart entre les deux moteurs, puis tracer un L, un carré, un 8."
        ],
        "ar": [
          "لماذا جسر H: من IN1 إلى IN4 للاتجاه، و ENA و ENB للسرعة.",
          "تركيب الهيكل وربط محرك، ثم محركين (أرضي مشترك).",
          "كتابة دوال التقدم والرجوع والدوران.",
          "تصحيح الفرق بين المحركين، ثم رسم حرف L ومربع ورقم 8."
        ]
      }
    },
    {
      "num": 10,
      "module": 4,
      "titre": {
        "fr": "Le robot explorateur",
        "ar": "الروبوت المستكشف"
      },
      "objectif": {
        "fr": "Éviter les obstacles de façon autonome.",
        "ar": "تجنب العوائق بشكل مستقل."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "chassis-robot",
        "moteur-dc",
        "l298n",
        "hc-sr04",
        "batterie"
      ],
      "bases": [
        "calibration"
      ],
      "projets": [
        "robot-evite-obstacles"
      ],
      "activites": {
        "fr": [
          "Percevoir, décider, agir : la boucle de tous les robots.",
          "Version 1 : reculer et tourner toujours du même côté.",
          "Version 2 : regarder à gauche et à droite avant de choisir.",
          "Mission : sortir d'un petit labyrinthe."
        ],
        "ar": [
          "الإدراك ثم القرار ثم الفعل: حلقة كل الروبوتات.",
          "النسخة 1: الرجوع والدوران دائما في نفس الجهة.",
          "النسخة 2: النظر يسارا ويمينا قبل الاختيار.",
          "مهمة: الخروج من متاهة صغيرة."
        ]
      }
    },
    {
      "num": 11,
      "module": 4,
      "titre": {
        "fr": "Le robot détective",
        "ar": "الروبوت المحقق"
      },
      "objectif": {
        "fr": "Suivre une ligne noire de façon autonome.",
        "ar": "تتبع خط أسود بشكل مستقل."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "chassis-robot",
        "moteur-dc",
        "l298n",
        "capteur-ir",
        "batterie"
      ],
      "bases": [
        "calibration"
      ],
      "projets": [
        "robot-suiveur-ligne"
      ],
      "activites": {
        "fr": [
          "Fixer les 2 capteurs à 5-10 mm du sol et régler leurs potentiomètres.",
          "Construire la table de décision à 2 capteurs.",
          "Tester sur une piste d'entraînement en ruban noir.",
          "Course chronométrée sur la piste finale."
        ],
        "ar": [
          "تثبيت المستشعرين على بعد 5 إلى 10 مم من الأرض وضبط مقياسي الجهد.",
          "بناء جدول القرار بمستشعرين.",
          "التجربة على مسار تدريبي من شريط أسود.",
          "سباق موقوت على المسار النهائي."
        ]
      }
    },
    {
      "num": 12,
      "module": 5,
      "titre": {
        "fr": "Le robot tout-terrain",
        "ar": "روبوت كل التضاريس"
      },
      "objectif": {
        "fr": "Suivre une ligne et éviter les obstacles en même temps.",
        "ar": "تتبع خط وتجنب العوائق في نفس الوقت."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "chassis-robot",
        "moteur-dc",
        "l298n",
        "capteur-ir",
        "hc-sr04",
        "batterie"
      ],
      "bases": [
        "calibration",
        "depannage-securite"
      ],
      "projets": [
        "robot-tout-terrain"
      ],
      "activites": {
        "fr": [
          "Sécurité d'abord : vérifier l'obstacle avant tout le reste.",
          "Une machine à 3 états : suivre la ligne, contourner, retrouver la ligne.",
          "Parcours mixte avec des boîtes posées sur la piste."
        ],
        "ar": [
          "السلامة أولا: التحقق من العائق قبل كل شيء.",
          "آلة بثلاث حالات: تتبع الخط، الالتفاف، العودة إلى الخط.",
          "مسار مختلط مع علب موضوعة على الطريق."
        ]
      }
    },
    {
      "num": 13,
      "module": 5,
      "titre": {
        "fr": "Optimiser son robot",
        "ar": "تحسين الروبوت"
      },
      "objectif": {
        "fr": "Rendre le robot fiable et rapide avec une méthode scientifique.",
        "ar": "جعل الروبوت موثوقا وسريعا بطريقة علمية."
      },
      "duree": 120,
      "materiel": [
        "arduino-uno",
        "chassis-robot",
        "capteur-ir",
        "hc-sr04"
      ],
      "bases": [
        "calibration",
        "depannage-securite"
      ],
      "projets": [],
      "activites": {
        "fr": [
          "Faire 10 mesures du noir et du blanc pour chaque capteur et calculer les moyennes.",
          "Changer un seul réglage à la fois et faire 3 essais à chaque fois.",
          "Vitesse adaptée : rapide en ligne droite, prudente dans les virages.",
          "Compétition finale et fiche de présentation du robot."
        ],
        "ar": [
          "إجراء 10 قياسات للأسود والأبيض لكل مستشعر وحساب المتوسطات.",
          "تغيير إعداد واحد فقط في كل مرة وإجراء 3 تجارب في كل مرة.",
          "سرعة متكيفة: سريعة في الخط المستقيم، وحذرة في المنعطفات.",
          "المنافسة النهائية وبطاقة تقديم الروبوت."
        ]
      }
    }
  ]
};
