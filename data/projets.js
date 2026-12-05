// Projets (statut : disponible ou bientot)
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_PROJETS = [
  {
    "id": "led-clignotante",
    "niveau": 1,
    "ordre": 1,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 30,
    "difficulte": 1,
    "titre": {
      "fr": "LED clignotante",
      "ar": "المصباح الوامض"
    },
    "resume": {
      "fr": "Ton tout premier programme : faire clignoter une LED.",
      "ar": "برنامجك الأول: اجعل مصباح LED يومض."
    },
    "objectif": {
      "fr": "Comprendre la structure d'un programme Arduino et commander une sortie numérique : la LED s'allume 1 seconde puis s'éteint 1 seconde, à l'infini.",
      "ar": "فهم بنية برنامج الأردوينو والتحكم في مخرج رقمي: يضيء المصباح لمدة ثانية ثم ينطفئ لمدة ثانية، بلا توقف."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 2
      }
    ],
    "connexions": [
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D13",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Cathode (-)",
        "brocheNom": {
          "fr": "Cathode (-)",
          "ar": "المهبط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Placer la LED",
          "ar": "ضع المصباح"
        },
        "texte": {
          "fr": "Plante la LED dans la breadboard. Repère bien la patte longue (+) et la patte courte (-).",
          "ar": "اغرس المصباح في لوحة التجارب. ميّز جيدا الرِّجل الطويلة (+) والرِّجل القصيرة (-)."
        },
        "image": "assets/images/projets/led-clignotante/etape-1.jpg",
        "illustration": "assets/images/projets/led-clignotante/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Ajouter la résistance",
          "ar": "أضف المقاومة"
        },
        "texte": {
          "fr": "Place la résistance de 220 Ω dans la même colonne que la patte longue de la LED.",
          "ar": "ضع المقاومة 220 أوم في نفس العمود الذي توجد فيه الرِّجل الطويلة للمصباح."
        },
        "image": "assets/images/projets/led-clignotante/etape-2.jpg",
        "illustration": "assets/images/projets/led-clignotante/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Câbler vers l'Arduino",
          "ar": "اربط بالأردوينو"
        },
        "texte": {
          "fr": "Relie l'autre extrémité de la résistance à la broche 13 et la patte courte de la LED au GND.",
          "ar": "اربط الطرف الآخر للمقاومة بالمنفذ 13، والرِّجل القصيرة للمصباح بـ GND."
        },
        "image": "assets/images/projets/led-clignotante/etape-3.jpg",
        "illustration": "assets/images/projets/led-clignotante/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Écrire le programme",
          "ar": "اكتب البرنامج"
        },
        "texte": {
          "fr": "Ouvre l'IDE Arduino et copie le code ci-dessous.",
          "ar": "افتح برنامج Arduino IDE وانسخ الشفرة أسفله."
        },
        "image": "assets/images/projets/led-clignotante/etape-4.jpg",
        "illustration": "assets/images/projets/led-clignotante/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Téléverser et observer",
          "ar": "ارفع البرنامج ولاحظ"
        },
        "texte": {
          "fr": "Choisis la carte et le port, clique sur → puis observe la LED clignoter.",
          "ar": "اختر البطاقة والمنفذ، اضغط على → ثم لاحظ المصباح وهو يومض."
        },
        "image": "assets/images/projets/led-clignotante/etape-5.jpg",
        "illustration": "assets/images/projets/led-clignotante/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// LED clignotante\nconst int LED = 13;        // La LED est branchée sur la broche 13\n\nvoid setup() {\n  pinMode(LED, OUTPUT);    // La broche 13 est une sortie\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH); // Allumer la LED\n  delay(1000);             // Attendre 1 seconde (1000 ms)\n  digitalWrite(LED, LOW);  // Éteindre la LED\n  delay(1000);             // Attendre 1 seconde\n}\n",
    "explications": [
      {
        "ligne": "const int LED = 13;",
        "texte": {
          "fr": "On donne un nom à la broche 13 pour rendre le code lisible.",
          "ar": "نعطي اسما للمنفذ 13 لجعل الشفرة سهلة القراءة."
        }
      },
      {
        "ligne": "pinMode(LED, OUTPUT);",
        "texte": {
          "fr": "La broche envoie du courant : c'est une sortie.",
          "ar": "المنفذ يرسل التيار: إنه مخرج."
        }
      },
      {
        "ligne": "digitalWrite(LED, HIGH);",
        "texte": {
          "fr": "HIGH envoie 5 V : la LED s'allume.",
          "ar": "القيمة HIGH ترسل 5 فولت: يضيء المصباح."
        }
      },
      {
        "ligne": "delay(1000);",
        "texte": {
          "fr": "Le programme attend 1000 millisecondes, soit 1 seconde.",
          "ar": "ينتظر البرنامج 1000 ميلي ثانية، أي ثانية واحدة."
        }
      },
      {
        "ligne": "digitalWrite(LED, LOW);",
        "texte": {
          "fr": "LOW envoie 0 V : la LED s'éteint.",
          "ar": "القيمة LOW ترسل 0 فولت: ينطفئ المصباح."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482508929039902721",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La LED ne s'allume pas.",
          "ar": "المصباح لا يضيء."
        },
        "solution": {
          "fr": "Retourne la LED : la patte longue doit aller vers la résistance et la broche 13.",
          "ar": "اقلب المصباح: الرِّجل الطويلة يجب أن تتجه نحو المقاومة والمنفذ 13."
        }
      },
      {
        "probleme": {
          "fr": "Erreur « port not found » au téléversement.",
          "ar": "خطأ « port not found » أثناء الرفع."
        },
        "solution": {
          "fr": "Vérifie le câble USB et choisis le bon port dans Outils → Port.",
          "ar": "تحقق من كابل USB واختر المنفذ الصحيح من Outils ← Port."
        }
      },
      {
        "probleme": {
          "fr": "La petite LED « L » de la carte clignote mais pas la mienne.",
          "ar": "المصباح الصغير « L » في البطاقة يومض لكن مصباحي لا."
        },
        "solution": {
          "fr": "Le programme fonctionne : le problème vient du câblage. Vérifie chaque fil.",
          "ar": "البرنامج يشتغل: المشكل في التوصيل. تحقق من كل سلك."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quelle fonction s'exécute une seule fois au démarrage ?",
          "ar": "ما الدالة التي تُنفَّذ مرة واحدة عند التشغيل؟"
        },
        "choix": [
          {
            "fr": "loop()",
            "ar": "loop()"
          },
          {
            "fr": "setup()",
            "ar": "setup()"
          },
          {
            "fr": "delay()",
            "ar": "delay()"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "setup() s'exécute une fois, loop() se répète à l'infini.",
          "ar": "الدالة setup تُنفَّذ مرة واحدة، والدالة loop تتكرر بلا نهاية."
        }
      },
      {
        "question": {
          "fr": "Que fait delay(500) ?",
          "ar": "ماذا تفعل التعليمة delay(500)؟"
        },
        "choix": [
          {
            "fr": "Attendre 500 secondes",
            "ar": "تنتظر 500 ثانية"
          },
          {
            "fr": "Attendre une demi-seconde",
            "ar": "تنتظر نصف ثانية"
          },
          {
            "fr": "Allumer la LED 500 fois",
            "ar": "تُضيء المصباح 500 مرة"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "delay compte en millisecondes : 500 ms = 0,5 s.",
          "ar": "التعليمة delay تحسب بالميلي ثانية: 500 ميلي ثانية = 0,5 ثانية."
        }
      },
      {
        "question": {
          "fr": "Pourquoi met-on une résistance avec la LED ?",
          "ar": "لماذا نضع مقاومة مع المصباح؟"
        },
        "choix": [
          {
            "fr": "Pour qu'elle brille plus",
            "ar": "لكي يضيء أكثر"
          },
          {
            "fr": "Pour limiter le courant et la protéger",
            "ar": "للحدّ من التيار وحمايته"
          },
          {
            "fr": "Pour la faire clignoter",
            "ar": "لجعله يومض"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Sans résistance, trop de courant traverse la LED et elle grille.",
          "ar": "بدون مقاومة، يمر تيار كبير في المصباح فيحترق."
        }
      },
      {
        "question": {
          "fr": "Quelle patte de la LED est le + (anode) ?",
          "ar": "أي رِجل في المصباح هي القطب الموجب؟"
        },
        "choix": [
          {
            "fr": "La plus longue",
            "ar": "الأطول"
          },
          {
            "fr": "La plus courte",
            "ar": "الأقصر"
          },
          {
            "fr": "Peu importe",
            "ar": "لا يهم"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La patte longue est l'anode (+), la courte est la cathode (-).",
          "ar": "الرِّجل الطويلة هي الموجب، والقصيرة هي السالب."
        }
      }
    ],
    "defi": {
      "fr": "Fais clignoter la LED de plus en plus vite, puis crée un signal SOS en morse (3 courts, 3 longs, 3 courts).",
      "ar": "اجعل المصباح يومض بسرعة متزايدة، ثم أنشئ إشارة SOS بشفرة مورس (3 قصيرة، 3 طويلة، 3 قصيرة)."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/led-clignotante/couverture.svg",
      "cablage": "assets/images/projets/led-clignotante/cablage.svg",
      "resultat": "assets/images/projets/led-clignotante/resultat.jpg"
    }
  },
  {
    "id": "feu-circulation",
    "niveau": 1,
    "ordre": 2,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 1,
    "titre": {
      "fr": "Feu de circulation",
      "ar": "إشارة المرور"
    },
    "resume": {
      "fr": "Reproduis un vrai feu tricolore avec 3 LED.",
      "ar": "أنجز إشارة مرور حقيقية بثلاثة مصابيح."
    },
    "objectif": {
      "fr": "Commander plusieurs sorties dans le bon ordre : vert, orange, puis rouge, comme un feu de carrefour.",
      "ar": "التحكم في عدة مخارج بالترتيب الصحيح: أخضر، برتقالي، ثم أحمر، مثل إشارة المرور في ملتقى الطرق."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 3
      },
      {
        "id": "resistances",
        "quantite": 3
      },
      {
        "id": "fils-dupont",
        "quantite": 4
      }
    ],
    "connexions": [
      {
        "composant": "LED rouge",
        "nom": {
          "fr": "LED rouge",
          "ar": "المصباح الأحمر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D10",
        "couleur": "#e11d48",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED orange",
        "nom": {
          "fr": "LED orange",
          "ar": "المصباح البرتقالي"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D9",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED verte",
        "nom": {
          "fr": "LED verte",
          "ar": "المصباح الأخضر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "3 LED",
        "nom": {
          "fr": "3 LED",
          "ar": "المصابيح الثلاثة"
        },
        "brocheComposant": "Cathodes (-)",
        "brocheNom": {
          "fr": "Cathodes (-)",
          "ar": "المهابط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Placer les 3 LED",
          "ar": "ضع المصابيح الثلاثة"
        },
        "texte": {
          "fr": "Place la LED rouge en haut, l'orange au milieu et la verte en bas, comme un vrai feu.",
          "ar": "ضع المصباح الأحمر في الأعلى، والبرتقالي في الوسط، والأخضر في الأسفل، مثل إشارة حقيقية."
        },
        "image": "assets/images/projets/feu-circulation/etape-1.jpg",
        "illustration": "assets/images/projets/feu-circulation/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Ajouter les résistances",
          "ar": "أضف المقاومات"
        },
        "texte": {
          "fr": "Une résistance de 220 Ω pour chaque LED, côté patte longue.",
          "ar": "مقاومة 220 أوم لكل مصباح، من جهة الرِّجل الطويلة."
        },
        "image": "assets/images/projets/feu-circulation/etape-2.jpg",
        "illustration": "assets/images/projets/feu-circulation/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Relier les masses",
          "ar": "اربط الأرضي"
        },
        "texte": {
          "fr": "Relie toutes les pattes courtes à la ligne - de la breadboard, puis cette ligne au GND de l'Arduino.",
          "ar": "اربط جميع الأرجل القصيرة بالخط - في لوحة التجارب، ثم اربط هذا الخط بـ GND في الأردوينو."
        },
        "image": "assets/images/projets/feu-circulation/etape-3.jpg",
        "illustration": "assets/images/projets/feu-circulation/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Relier les broches",
          "ar": "اربط المنافذ"
        },
        "texte": {
          "fr": "Rouge sur la broche 10, orange sur la broche 9, verte sur la broche 8.",
          "ar": "الأحمر بالمنفذ 10، البرتقالي بالمنفذ 9، الأخضر بالمنفذ 8."
        },
        "image": "assets/images/projets/feu-circulation/etape-4.jpg",
        "illustration": "assets/images/projets/feu-circulation/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Programmer et tester",
          "ar": "برمج وجرّب"
        },
        "texte": {
          "fr": "Téléverse le code et vérifie l'ordre des couleurs.",
          "ar": "ارفع الشفرة وتحقق من ترتيب الألوان."
        },
        "image": "assets/images/projets/feu-circulation/etape-5.jpg",
        "illustration": "assets/images/projets/feu-circulation/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Feu de circulation\nconst int ROUGE  = 10;\nconst int ORANGE = 9;\nconst int VERT   = 8;\n\nvoid setup() {\n  pinMode(ROUGE, OUTPUT);\n  pinMode(ORANGE, OUTPUT);\n  pinMode(VERT, OUTPUT);\n}\n\n// Allume une seule LED et éteint les deux autres\nvoid allumer(int led) {\n  digitalWrite(ROUGE,  led == ROUGE  ? HIGH : LOW);\n  digitalWrite(ORANGE, led == ORANGE ? HIGH : LOW);\n  digitalWrite(VERT,   led == VERT   ? HIGH : LOW);\n}\n\nvoid loop() {\n  allumer(VERT);    // Les voitures passent\n  delay(5000);\n  allumer(ORANGE);  // Attention\n  delay(2000);\n  allumer(ROUGE);   // Stop\n  delay(5000);\n}\n",
    "explications": [
      {
        "ligne": "void allumer(int led)",
        "texte": {
          "fr": "On crée notre propre fonction pour ne pas répéter 3 lignes à chaque fois.",
          "ar": "ننشئ دالتنا الخاصة حتى لا نكرر 3 أسطر في كل مرة."
        }
      },
      {
        "ligne": "led == ROUGE ? HIGH : LOW",
        "texte": {
          "fr": "Si la LED demandée est la rouge, on envoie HIGH, sinon LOW.",
          "ar": "إذا كان المصباح المطلوب هو الأحمر نرسل HIGH، وإلا نرسل LOW."
        }
      },
      {
        "ligne": "allumer(VERT);",
        "texte": {
          "fr": "On appelle la fonction avec la LED verte.",
          "ar": "نستدعي الدالة مع المصباح الأخضر."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509046567462913",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Une seule LED ne s'allume jamais.",
          "ar": "مصباح واحد لا يضيء أبدا."
        },
        "solution": {
          "fr": "Vérifie son sens et que sa résistance est dans la bonne colonne.",
          "ar": "تحقق من اتجاهه ومن أن مقاومته في العمود الصحيح."
        }
      },
      {
        "probleme": {
          "fr": "Les couleurs sont dans le désordre.",
          "ar": "الألوان غير مرتبة."
        },
        "solution": {
          "fr": "Compare les numéros de broches du code avec ton câblage.",
          "ar": "قارن أرقام المنافذ في الشفرة بالتوصيل الذي أنجزته."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Combien de broches de sortie utilise ce projet ?",
          "ar": "كم عدد منافذ الإخراج المستعملة في هذا المشروع؟"
        },
        "choix": [
          {
            "fr": "1",
            "ar": "1"
          },
          {
            "fr": "3",
            "ar": "3"
          },
          {
            "fr": "5",
            "ar": "5"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Une broche par LED : 8, 9 et 10.",
          "ar": "منفذ لكل مصباح: 8 و9 و10."
        }
      },
      {
        "question": {
          "fr": "Pourquoi créer la fonction allumer() ?",
          "ar": "لماذا ننشئ الدالة allumer؟"
        },
        "choix": [
          {
            "fr": "Pour éviter de répéter du code",
            "ar": "لتجنب تكرار الشفرة"
          },
          {
            "fr": "Parce que c'est obligatoire",
            "ar": "لأنها إجبارية"
          },
          {
            "fr": "Pour aller plus vite",
            "ar": "لتسريع المصابيح"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une fonction regroupe des instructions qu'on réutilise plusieurs fois.",
          "ar": "الدالة تجمع تعليمات نعيد استعمالها عدة مرات."
        }
      },
      {
        "question": {
          "fr": "Combien de temps dure un cycle complet du feu ?",
          "ar": "كم تدوم دورة كاملة للإشارة؟"
        },
        "choix": [
          {
            "fr": "9 secondes",
            "ar": "9 ثوان"
          },
          {
            "fr": "12 secondes",
            "ar": "12 ثانية"
          },
          {
            "fr": "15 secondes",
            "ar": "15 ثانية"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "5 s (vert) + 2 s (orange) + 5 s (rouge) = 12 s.",
          "ar": "5 ثوان (أخضر) + 2 (برتقالي) + 5 (أحمر) = 12 ثانية."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un feu pour les piétons (LED rouge et verte) qui passe au vert seulement quand le feu des voitures est rouge.",
      "ar": "أضف إشارة للراجلين (مصباح أحمر وأخضر) تصبح خضراء فقط عندما تكون إشارة السيارات حمراء."
    },
    "points": 105,
    "images": {
      "couverture": "assets/images/projets/feu-circulation/couverture.svg",
      "cablage": "assets/images/projets/feu-circulation/cablage.svg",
      "resultat": "assets/images/projets/feu-circulation/resultat.jpg"
    }
  },
  {
    "id": "chenillard-led",
    "niveau": 1,
    "ordre": 3,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 1,
    "titre": {
      "fr": "Chenillard à 5 LED",
      "ar": "سلسلة أضواء متتابعة بـ 5 مصابيح"
    },
    "resume": {
      "fr": "Une lumière qui court d'une LED à l'autre, comme sur les enseignes et les voitures de film.",
      "ar": "ضوء يجري من مصباح إلى آخر، مثل اللافتات المضيئة وسيارات الأفلام."
    },
    "objectif": {
      "fr": "Commander plusieurs LED avec un tableau et une boucle for, au lieu de répéter le même code cinq fois.",
      "ar": "التحكم في عدة مصابيح بواسطة جدول وحلقة for، بدل تكرار نفس الشفرة خمس مرات."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 5
      },
      {
        "id": "resistances",
        "quantite": 5
      },
      {
        "id": "fils-dupont",
        "quantite": 7
      }
    ],
    "connexions": [
      {
        "composant": "LED 1",
        "nom": {
          "fr": "LED 1",
          "ar": "المصباح 1"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D2",
        "couleur": "#2563eb",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED 2",
        "nom": {
          "fr": "LED 2",
          "ar": "المصباح 2"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D3",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED 3",
        "nom": {
          "fr": "LED 3",
          "ar": "المصباح 3"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D4",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED 4",
        "nom": {
          "fr": "LED 4",
          "ar": "المصباح 4"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D5",
        "couleur": "#eab308",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED 5",
        "nom": {
          "fr": "LED 5",
          "ar": "المصباح 5"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "5 LED",
        "nom": {
          "fr": "5 LED",
          "ar": "المصابيح الخمسة"
        },
        "brocheComposant": "Cathodes (-)",
        "brocheNom": {
          "fr": "Cathodes (-)",
          "ar": "المهابط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Aligner les 5 LED",
          "ar": "صفّف المصابيح الخمسة"
        },
        "texte": {
          "fr": "Plante les 5 LED côte à côte sur la breadboard, patte longue (+) toujours du même côté.",
          "ar": "اغرس المصابيح الخمسة جنبا إلى جنب في لوحة التجارب، والرِّجل الطويلة (+) دائما في نفس الجهة."
        },
        "image": "assets/images/projets/chenillard-led/etape-1.jpg",
        "illustration": "assets/images/projets/chenillard-led/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Ajouter les résistances",
          "ar": "أضف المقاومات"
        },
        "texte": {
          "fr": "Relie chaque patte longue à une broche (D2 à D6) en passant par une résistance de 220 Ω.",
          "ar": "اربط كل رِجل طويلة بمنفذ (من D2 إلى D6) مرورا بمقاومة 220 أوم."
        },
        "image": "assets/images/projets/chenillard-led/etape-2.jpg",
        "illustration": "assets/images/projets/chenillard-led/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Relier les masses",
          "ar": "اربط الأرضي"
        },
        "texte": {
          "fr": "Relie toutes les pattes courtes à la ligne - de la breadboard, puis cette ligne au GND de l'Arduino.",
          "ar": "اربط كل الأرجل القصيرة بالخط - في لوحة التجارب، ثم اربط هذا الخط بـ GND في الأردوينو."
        },
        "image": "assets/images/projets/chenillard-led/etape-3.jpg",
        "illustration": "assets/images/projets/chenillard-led/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Téléverser le code",
          "ar": "ارفع الشفرة"
        },
        "texte": {
          "fr": "Copie le code, téléverse-le et regarde la lumière aller puis revenir.",
          "ar": "انسخ الشفرة وارفعها، ثم لاحظ الضوء وهو يذهب ثم يعود."
        },
        "image": "assets/images/projets/chenillard-led/etape-4.jpg",
        "illustration": "assets/images/projets/chenillard-led/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Changer la vitesse",
          "ar": "غيّر السرعة"
        },
        "texte": {
          "fr": "Modifie la valeur de PAUSE (50, puis 300) et observe la différence.",
          "ar": "غيّر قيمة PAUSE (50 ثم 300) ولاحظ الفرق."
        },
        "image": "assets/images/projets/chenillard-led/etape-5.jpg",
        "illustration": "assets/images/projets/chenillard-led/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Chenillard à 5 LED\nconst int LEDS[] = {2, 3, 4, 5, 6};   // Les 5 broches dans un tableau\nconst int NB = 5;\nconst int PAUSE = 100;                // Temps d'allumage en ms\n\nvoid setup() {\n  for (int i = 0; i < NB; i++) {\n    pinMode(LEDS[i], OUTPUT);\n  }\n}\n\nvoid loop() {\n  // Aller : de la première à la dernière LED\n  for (int i = 0; i < NB; i++) {\n    digitalWrite(LEDS[i], HIGH);\n    delay(PAUSE);\n    digitalWrite(LEDS[i], LOW);\n  }\n  // Retour : de l'avant-dernière à la deuxième\n  for (int i = NB - 2; i > 0; i--) {\n    digitalWrite(LEDS[i], HIGH);\n    delay(PAUSE);\n    digitalWrite(LEDS[i], LOW);\n  }\n}\n",
    "explications": [
      {
        "ligne": "const int LEDS[] = {2, 3, 4, 5, 6};",
        "texte": {
          "fr": "Un tableau range plusieurs valeurs sous un seul nom. LEDS[0] vaut 2, LEDS[4] vaut 6.",
          "ar": "الجدول يجمع عدة قيم تحت اسم واحد. LEDS[0] تساوي 2، و LEDS[4] تساوي 6."
        }
      },
      {
        "ligne": "for (int i = 0; i < NB; i++)",
        "texte": {
          "fr": "La boucle for répète le bloc en faisant varier i de 0 à 4 : une fois pour chaque LED.",
          "ar": "الحلقة for تكرر المقطع مع تغيير i من 0 إلى 4: مرة واحدة لكل مصباح."
        }
      },
      {
        "ligne": "for (int i = NB - 2; i > 0; i--)",
        "texte": {
          "fr": "Pour le retour, i diminue de 3 à 1. On évite ainsi d'allumer deux fois de suite les LED des bouts.",
          "ar": "في العودة، تتناقص i من 3 إلى 1. هكذا نتجنب إشعال مصباحي الطرفين مرتين متتاليتين."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509150211877889",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Une seule LED ne s'allume pas.",
          "ar": "مصباح واحد لا يضيء."
        },
        "solution": {
          "fr": "Elle est sûrement à l'envers ou sa résistance n'est pas dans la bonne colonne.",
          "ar": "على الأرجح هو مقلوب أو مقاومته ليست في العمود الصحيح."
        }
      },
      {
        "probleme": {
          "fr": "Les LED s'allument dans le désordre.",
          "ar": "المصابيح تضيء بدون ترتيب."
        },
        "solution": {
          "fr": "Vérifie que les fils suivent l'ordre D2, D3, D4, D5, D6 de gauche à droite.",
          "ar": "تحقق من أن الأسلاك تتبع الترتيب D2 ثم D3 ثم D4 ثم D5 ثم D6 من اليسار إلى اليمين."
        }
      },
      {
        "probleme": {
          "fr": "Aucune LED ne s'allume.",
          "ar": "لا يضيء أي مصباح."
        },
        "solution": {
          "fr": "La ligne - de la breadboard n'est sans doute pas reliée au GND.",
          "ar": "على الأرجح الخط - في لوحة التجارب غير مربوط بـ GND."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Que vaut LEDS[0] dans ce programme ?",
          "ar": "كم تساوي LEDS[0] في هذا البرنامج؟"
        },
        "choix": [
          {
            "fr": "0",
            "ar": "0"
          },
          {
            "fr": "2",
            "ar": "2"
          },
          {
            "fr": "6",
            "ar": "6"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Les cases d'un tableau sont numérotées à partir de 0 : la première case contient 2.",
          "ar": "خانات الجدول مرقمة انطلاقا من 0: الخانة الأولى تحتوي على 2."
        }
      },
      {
        "question": {
          "fr": "Combien de fois la première boucle for se répète-t-elle ?",
          "ar": "كم مرة تتكرر الحلقة for الأولى؟"
        },
        "choix": [
          {
            "fr": "4 fois",
            "ar": "4 مرات"
          },
          {
            "fr": "5 fois",
            "ar": "5 مرات"
          },
          {
            "fr": "6 fois",
            "ar": "6 مرات"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "i prend les valeurs 0, 1, 2, 3 et 4 : cela fait 5 tours.",
          "ar": "تأخذ i القيم 0 و 1 و 2 و 3 و 4: أي 5 دورات."
        }
      },
      {
        "question": {
          "fr": "Pourquoi utiliser un tableau ?",
          "ar": "لماذا نستعمل جدولا؟"
        },
        "choix": [
          {
            "fr": "Pour écrire moins de code",
            "ar": "لكتابة شفرة أقصر"
          },
          {
            "fr": "Pour que les LED brillent plus",
            "ar": "لكي تضيء المصابيح أكثر"
          },
          {
            "fr": "C'est obligatoire",
            "ar": "لأنه إجباري"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Avec un tableau et une boucle, le même code sert pour toutes les LED.",
          "ar": "بفضل الجدول والحلقة، نفس الشفرة تصلح لكل المصابيح."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute une 6e LED sur la broche 7, puis invente un nouvel effet : allumer les LED une par une jusqu'à ce qu'elles soient toutes allumées.",
      "ar": "أضف مصباحا سادسا على المنفذ 7، ثم ابتكر مؤثرا جديدا: إشعال المصابيح واحدا تلو الآخر حتى تضيء كلها."
    },
    "points": 105,
    "images": {
      "couverture": "assets/images/projets/chenillard-led/couverture.svg",
      "cablage": "assets/images/projets/chenillard-led/cablage.svg",
      "resultat": "assets/images/projets/chenillard-led/resultat.jpg"
    }
  },
  {
    "id": "bouton-interrupteur",
    "niveau": 1,
    "ordre": 4,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 1,
    "titre": {
      "fr": "Bouton marche / arrêt",
      "ar": "زر التشغيل والإطفاء"
    },
    "resume": {
      "fr": "Un appui allume la LED, l'appui suivant l'éteint : comme l'interrupteur de ta chambre.",
      "ar": "ضغطة تشعل المصباح، والضغطة التالية تطفئه: مثل قاطع الضوء في غرفتك."
    },
    "objectif": {
      "fr": "Lire un bouton avec INPUT_PULLUP, détecter le moment de l'appui et mémoriser un état dans une variable.",
      "ar": "قراءة زر بواسطة INPUT_PULLUP، واكتشاف لحظة الضغط، وحفظ حالة في متغير."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 4
      }
    ],
    "connexions": [
      {
        "composant": "Bouton",
        "nom": {
          "fr": "Bouton",
          "ar": "الزر"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D2",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Bouton",
        "nom": {
          "fr": "Bouton",
          "ar": "الزر"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Cathode (-)",
        "brocheNom": {
          "fr": "Cathode (-)",
          "ar": "المهبط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Placer le bouton",
          "ar": "ضع الزر"
        },
        "texte": {
          "fr": "Pose le bouton à cheval sur la rainure du milieu de la breadboard.",
          "ar": "ضع الزر فوق الشق الأوسط للوحة التجارب، بحيث تكون أرجله على الجانبين."
        },
        "image": "assets/images/projets/bouton-interrupteur/etape-1.jpg",
        "illustration": "assets/images/projets/bouton-interrupteur/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Câbler le bouton",
          "ar": "اربط الزر"
        },
        "texte": {
          "fr": "Relie une patte du bouton à D2 et la patte opposée (en diagonale) au GND. Pas besoin de résistance : on utilise celle de l'Arduino.",
          "ar": "اربط رِجلا من الزر بالمنفذ D2 والرِّجل المقابلة لها (قطريا) بـ GND. لا حاجة إلى مقاومة: نستعمل المقاومة الداخلية للأردوينو."
        },
        "image": "assets/images/projets/bouton-interrupteur/etape-2.jpg",
        "illustration": "assets/images/projets/bouton-interrupteur/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Câbler la LED",
          "ar": "اربط المصباح"
        },
        "texte": {
          "fr": "Patte longue vers D8 à travers une résistance de 220 Ω, patte courte au GND.",
          "ar": "الرِّجل الطويلة نحو D8 عبر مقاومة 220 أوم، والرِّجل القصيرة بـ GND."
        },
        "image": "assets/images/projets/bouton-interrupteur/etape-3.jpg",
        "illustration": "assets/images/projets/bouton-interrupteur/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Téléverser et tester",
          "ar": "ارفع الشفرة وجرّب"
        },
        "texte": {
          "fr": "Appuie une fois : la LED s'allume. Appuie encore : elle s'éteint.",
          "ar": "اضغط مرة: يضيء المصباح. اضغط مرة أخرى: ينطفئ."
        },
        "image": "assets/images/projets/bouton-interrupteur/etape-4.jpg",
        "illustration": "assets/images/projets/bouton-interrupteur/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Tester sans anti-rebond",
          "ar": "جرّب بدون مضاد الارتداد"
        },
        "texte": {
          "fr": "Mets delay(50) en commentaire et appuie plusieurs fois : la LED se trompe parfois. C'est le rebond du bouton.",
          "ar": "ضع delay(50) في تعليق واضغط عدة مرات: المصباح يخطئ أحيانا. هذا هو ارتداد الزر."
        },
        "image": "assets/images/projets/bouton-interrupteur/etape-5.jpg",
        "illustration": "assets/images/projets/bouton-interrupteur/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Bouton marche / arrêt\nconst int BOUTON = 2;   // Bouton entre D2 et GND\nconst int LED = 8;\n\nbool ledAllumee = false;\nint etatPrecedent = HIGH;   // HIGH = relâché (INPUT_PULLUP)\n\nvoid setup() {\n  pinMode(BOUTON, INPUT_PULLUP);   // Résistance interne activée\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  int etat = digitalRead(BOUTON);\n  // On réagit seulement au moment où le bouton s'enfonce\n  if (etatPrecedent == HIGH && etat == LOW) {\n    ledAllumee = !ledAllumee;                 // On inverse l'état\n    digitalWrite(LED, ledAllumee ? HIGH : LOW);\n    delay(50);                                // Anti-rebond\n  }\n  etatPrecedent = etat;\n}\n",
    "explications": [
      {
        "ligne": "pinMode(BOUTON, INPUT_PULLUP);",
        "texte": {
          "fr": "Active la résistance interne : la broche lit HIGH au repos et LOW quand on appuie.",
          "ar": "تشغّل المقاومة الداخلية: المنفذ يقرأ HIGH في حالة الراحة و LOW عند الضغط."
        }
      },
      {
        "ligne": "if (etatPrecedent == HIGH && etat == LOW)",
        "texte": {
          "fr": "On compare l'état d'avant et l'état actuel : on ne réagit qu'au moment précis de l'appui, pas tant qu'on garde le doigt dessus.",
          "ar": "نقارن الحالة السابقة بالحالة الحالية: لا نتفاعل إلا في لحظة الضغط بالضبط، وليس طوال بقاء الإصبع على الزر."
        }
      },
      {
        "ligne": "ledAllumee = !ledAllumee;",
        "texte": {
          "fr": "Le ! inverse la valeur : vrai devient faux, faux devient vrai.",
          "ar": "العلامة ! تعكس القيمة: الصحيح يصبح خاطئا، والخاطئ يصبح صحيحا."
        }
      },
      {
        "ligne": "delay(50);",
        "texte": {
          "fr": "Un bouton « rebondit » pendant quelques millisecondes. Cette petite pause évite de compter plusieurs appuis.",
          "ar": "الزر « يرتد » لبضع ميلي ثوان. هذه الاستراحة القصيرة تمنع احتساب عدة ضغطات."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509271479713793",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La LED reste toujours allumée ou toujours éteinte.",
          "ar": "المصباح يبقى دائما مشتعلا أو دائما مطفأ."
        },
        "solution": {
          "fr": "Les deux pattes du bouton sont peut-être reliées en permanence : utilise deux pattes en diagonale.",
          "ar": "ربما رِجلا الزر متصلتان بشكل دائم: استعمل رِجلين متقابلتين قطريا."
        }
      },
      {
        "probleme": {
          "fr": "La LED change plusieurs fois pour un seul appui.",
          "ar": "المصباح يتغير عدة مرات بضغطة واحدة."
        },
        "solution": {
          "fr": "Augmente l'anti-rebond : delay(80) au lieu de delay(50).",
          "ar": "زد مدة مضاد الارتداد: delay(80) بدل delay(50)."
        }
      },
      {
        "probleme": {
          "fr": "Rien ne se passe quand j'appuie.",
          "ar": "لا يحدث شيء عندما أضغط."
        },
        "solution": {
          "fr": "Vérifie que le bouton est relié à D2 et au GND, et que le code contient bien INPUT_PULLUP.",
          "ar": "تحقق من أن الزر مربوط بـ D2 وبـ GND، وأن الشفرة تحتوي فعلا على INPUT_PULLUP."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Avec INPUT_PULLUP, que lit la broche quand on appuie ?",
          "ar": "مع INPUT_PULLUP، ماذا يقرأ المنفذ عند الضغط؟"
        },
        "choix": [
          {
            "fr": "HIGH",
            "ar": "HIGH"
          },
          {
            "fr": "LOW",
            "ar": "LOW"
          },
          {
            "fr": "1023",
            "ar": "1023"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Le bouton relie la broche au GND : elle lit LOW. La logique est inversée.",
          "ar": "الزر يربط المنفذ بـ GND: فيقرأ LOW. المنطق معكوس."
        }
      },
      {
        "question": {
          "fr": "Que fait l'opérateur ! devant une variable bool ?",
          "ar": "ماذا تفعل العلامة ! أمام متغير من نوع bool؟"
        },
        "choix": [
          {
            "fr": "Il l'inverse",
            "ar": "تعكسه"
          },
          {
            "fr": "Il l'efface",
            "ar": "تمحوه"
          },
          {
            "fr": "Il l'affiche",
            "ar": "تعرضه"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "!true donne false et !false donne true.",
          "ar": "!true تعطي false و !false تعطي true."
        }
      },
      {
        "question": {
          "fr": "À quoi sert la variable etatPrecedent ?",
          "ar": "ما فائدة المتغير etatPrecedent؟"
        },
        "choix": [
          {
            "fr": "À détecter le moment de l'appui",
            "ar": "اكتشاف لحظة الضغط"
          },
          {
            "fr": "À compter le temps",
            "ar": "حساب الوقت"
          },
          {
            "fr": "À régler la luminosité",
            "ar": "ضبط الإضاءة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "En la comparant à l'état actuel, on sait si le bouton vient juste d'être enfoncé.",
          "ar": "بمقارنته بالحالة الحالية، نعرف هل ضُغط الزر للتو."
        }
      },
      {
        "question": {
          "fr": "Qu'est-ce que le rebond d'un bouton ?",
          "ar": "ما هو ارتداد الزر؟"
        },
        "choix": [
          {
            "fr": "Des contacts rapides et parasites au moment de l'appui",
            "ar": "اتصالات سريعة ومشوشة لحظة الضغط"
          },
          {
            "fr": "Le bouton qui saute de la breadboard",
            "ar": "قفز الزر من لوحة التجارب"
          },
          {
            "fr": "Un bouton cassé",
            "ar": "زر مكسور"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le métal vibre un court instant : l'Arduino, très rapide, peut voir plusieurs appuis.",
          "ar": "المعدن يهتز لحظة قصيرة: والأردوينو السريع جدا قد يرى عدة ضغطات."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un compteur : la LED clignote autant de fois que le nombre d'appuis depuis le démarrage (affiche aussi ce nombre au moniteur série).",
      "ar": "أضف عدّادا: يومض المصباح بعدد الضغطات منذ التشغيل (واعرض هذا العدد أيضا في الشاشة التسلسلية)."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/bouton-interrupteur/couverture.svg",
      "cablage": "assets/images/projets/bouton-interrupteur/cablage.svg",
      "resultat": "assets/images/projets/bouton-interrupteur/resultat.jpg"
    }
  },
  {
    "id": "variateur-potentiometre",
    "niveau": 1,
    "ordre": 5,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 1,
    "titre": {
      "fr": "Variateur de lumière",
      "ar": "مُعدِّل شدة الضوء"
    },
    "resume": {
      "fr": "Tourne le bouton du potentiomètre : la LED brille plus ou moins fort.",
      "ar": "أدر مقبض مقياس الجهد: يضيء المصباح بقوة أكبر أو أقل."
    },
    "objectif": {
      "fr": "Lire une valeur analogique avec analogRead, la convertir avec map et régler la luminosité d'une LED avec la PWM (analogWrite).",
      "ar": "قراءة قيمة تماثلية بالدالة analogRead، وتحويلها بالدالة map، وضبط إضاءة مصباح بواسطة PWM (analogWrite)."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "potentiometre",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 6
      }
    ],
    "connexions": [
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Patte gauche",
        "brocheNom": {
          "fr": "Patte gauche",
          "ar": "الرِّجل اليسرى"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Curseur (milieu)",
        "brocheNom": {
          "fr": "Curseur (milieu)",
          "ar": "المنزلق (الوسط)"
        },
        "brocheCarte": "A0",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Patte droite",
        "brocheNom": {
          "fr": "Patte droite",
          "ar": "الرِّجل اليمنى"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D9",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Cathode (-)",
        "brocheNom": {
          "fr": "Cathode (-)",
          "ar": "المهبط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher le potentiomètre",
          "ar": "اربط مقياس الجهد"
        },
        "texte": {
          "fr": "Patte de gauche au 5V, patte de droite au GND et patte du milieu (le curseur) sur A0.",
          "ar": "الرِّجل اليسرى بـ 5V، والرِّجل اليمنى بـ GND، والرِّجل الوسطى (المنزلق) بالمنفذ A0."
        },
        "image": "assets/images/projets/variateur-potentiometre/etape-1.jpg",
        "illustration": "assets/images/projets/variateur-potentiometre/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher la LED sur une broche ~",
          "ar": "اربط المصباح بمنفذ ~"
        },
        "texte": {
          "fr": "Patte longue sur D9 à travers une résistance de 220 Ω : la broche 9 porte le signe ~, elle sait faire de la PWM.",
          "ar": "الرِّجل الطويلة بالمنفذ D9 عبر مقاومة 220 أوم: المنفذ 9 يحمل العلامة ~، أي أنه يدعم PWM."
        },
        "image": "assets/images/projets/variateur-potentiometre/etape-2.jpg",
        "illustration": "assets/images/projets/variateur-potentiometre/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Téléverser le code",
          "ar": "ارفع الشفرة"
        },
        "texte": {
          "fr": "Téléverse le programme et ouvre le moniteur série à 9600 bauds.",
          "ar": "ارفع البرنامج وافتح الشاشة التسلسلية بسرعة 9600."
        },
        "image": "assets/images/projets/variateur-potentiometre/etape-3.jpg",
        "illustration": "assets/images/projets/variateur-potentiometre/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Observer les valeurs",
          "ar": "لاحظ القيم"
        },
        "texte": {
          "fr": "Tourne le potentiomètre : la valeur lue va de 0 à 1023 et la luminosité de 0 à 255.",
          "ar": "أدر مقياس الجهد: القيمة المقروءة تتغير من 0 إلى 1023، والإضاءة من 0 إلى 255."
        },
        "image": "assets/images/projets/variateur-potentiometre/etape-4.jpg",
        "illustration": "assets/images/projets/variateur-potentiometre/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Essayer une broche sans ~",
          "ar": "جرّب منفذا بدون ~"
        },
        "texte": {
          "fr": "Déplace la LED sur D8 (et change le code) : elle ne fait plus qu'allumé ou éteint. La PWM ne marche que sur les broches ~.",
          "ar": "انقل المصباح إلى D8 (وغيّر الشفرة): لم يعد إلا مشتعلا أو مطفأ. PWM لا يعمل إلا على المنافذ ~."
        },
        "image": "assets/images/projets/variateur-potentiometre/etape-5.jpg",
        "illustration": "assets/images/projets/variateur-potentiometre/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Variateur de lumière\nconst int POT = A0;\nconst int LED = 9;   // Broche ~9 : PWM\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int valeur = analogRead(POT);                    // 0 à 1023\n  int luminosite = map(valeur, 0, 1023, 0, 255);   // 0 à 255\n  analogWrite(LED, luminosite);\n\n  Serial.print(\"Potentiometre : \");\n  Serial.print(valeur);\n  Serial.print(\"  LED : \");\n  Serial.println(luminosite);\n  delay(50);\n}\n",
    "explications": [
      {
        "ligne": "analogRead(POT)",
        "texte": {
          "fr": "Mesure la tension du curseur et donne un nombre entre 0 (0 V) et 1023 (5 V).",
          "ar": "تقيس توتر المنزلق وتعطي عددا بين 0 (0 فولط) و 1023 (5 فولط)."
        }
      },
      {
        "ligne": "map(valeur, 0, 1023, 0, 255)",
        "texte": {
          "fr": "Convertit la plage 0..1023 du capteur en plage 0..255 attendue par analogWrite.",
          "ar": "تحوّل مجال المستشعر 0..1023 إلى المجال 0..255 الذي تنتظره analogWrite."
        }
      },
      {
        "ligne": "analogWrite(LED, luminosite);",
        "texte": {
          "fr": "PWM : la broche s'allume et s'éteint très vite. Plus la valeur est grande, plus elle reste allumée longtemps.",
          "ar": "PWM: المنفذ يشتعل وينطفئ بسرعة كبيرة. كلما كبرت القيمة، طالت مدة الاشتعال."
        }
      },
      {
        "ligne": "Serial.println(luminosite);",
        "texte": {
          "fr": "Affiche la valeur et va à la ligne : pratique pour vérifier le montage.",
          "ar": "تعرض القيمة ثم ترجع إلى السطر: مفيدة للتحقق من التركيب."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509460906041345",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La valeur lue reste à 0 ou à 1023.",
          "ar": "القيمة المقروءة تبقى 0 أو 1023."
        },
        "solution": {
          "fr": "La patte du milieu n'est pas sur A0, ou une patte du bord n'est pas branchée.",
          "ar": "الرِّجل الوسطى ليست على A0، أو إحدى الرِّجلين الجانبيتين غير مربوطة."
        }
      },
      {
        "probleme": {
          "fr": "La LED est allumée ou éteinte, sans intermédiaire.",
          "ar": "المصباح مشتعل أو مطفأ فقط، دون درجات بينهما."
        },
        "solution": {
          "fr": "La LED est sur une broche sans ~. Utilise 3, 5, 6, 9, 10 ou 11.",
          "ar": "المصباح على منفذ بدون ~. استعمل 3 أو 5 أو 6 أو 9 أو 10 أو 11."
        }
      },
      {
        "probleme": {
          "fr": "La lumière varie à l'envers.",
          "ar": "الضوء يتغير بشكل معكوس."
        },
        "solution": {
          "fr": "Inverse les fils 5V et GND du potentiomètre, ou écris map(valeur, 0, 1023, 255, 0).",
          "ar": "اعكس سلكي 5V و GND لمقياس الجهد، أو اكتب map(valeur, 0, 1023, 255, 0)."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quelle est la plus grande valeur que peut donner analogRead ?",
          "ar": "ما أكبر قيمة يمكن أن تعطيها analogRead؟"
        },
        "choix": [
          {
            "fr": "255",
            "ar": "255"
          },
          {
            "fr": "1023",
            "ar": "1023"
          },
          {
            "fr": "5",
            "ar": "5"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Le convertisseur de l'Uno découpe 0..5 V en 1024 niveaux : de 0 à 1023.",
          "ar": "محوّل أونو يقسم 0..5 فولط إلى 1024 مستوى: من 0 إلى 1023."
        }
      },
      {
        "question": {
          "fr": "Quelle valeur maximale accepte analogWrite ?",
          "ar": "ما القيمة القصوى التي تقبلها analogWrite؟"
        },
        "choix": [
          {
            "fr": "1023",
            "ar": "1023"
          },
          {
            "fr": "100",
            "ar": "100"
          },
          {
            "fr": "255",
            "ar": "255"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "analogWrite va de 0 (éteint) à 255 (allumé en permanence).",
          "ar": "analogWrite تتراوح بين 0 (مطفأ) و 255 (مشتعل باستمرار)."
        }
      },
      {
        "question": {
          "fr": "Sur quelle broche la PWM fonctionne-t-elle ?",
          "ar": "على أي منفذ يعمل PWM؟"
        },
        "choix": [
          {
            "fr": "D8",
            "ar": "D8"
          },
          {
            "fr": "D9",
            "ar": "D9"
          },
          {
            "fr": "D13",
            "ar": "D13"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Seules les broches marquées ~ (3, 5, 6, 9, 10, 11) font de la PWM sur l'Uno.",
          "ar": "المنافذ التي تحمل العلامة ~ (3 و 5 و 6 و 9 و 10 و 11) هي وحدها التي تدعم PWM في أونو."
        }
      },
      {
        "question": {
          "fr": "À quoi sert map() ici ?",
          "ar": "ما فائدة map() هنا؟"
        },
        "choix": [
          {
            "fr": "À convertir 0..1023 en 0..255",
            "ar": "تحويل 0..1023 إلى 0..255"
          },
          {
            "fr": "À dessiner une carte",
            "ar": "رسم خريطة"
          },
          {
            "fr": "À ralentir le programme",
            "ar": "إبطاء البرنامج"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "map() fait une règle de trois : elle passe d'une plage de valeurs à une autre.",
          "ar": "map() تطبق قاعدة التناسب: تنقل القيمة من مجال إلى آخر."
        }
      }
    ],
    "defi": {
      "fr": "Remplace la LED par un servomoteur sur la broche 9 : le potentiomètre doit commander l'angle de 0 à 180°.",
      "ar": "عوّض المصباح بمحرك سيرفو على المنفذ 9: يجب أن يتحكم مقياس الجهد في الزاوية من 0 إلى 180 درجة."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/variateur-potentiometre/couverture.svg",
      "cablage": "assets/images/projets/variateur-potentiometre/cablage.svg",
      "resultat": "assets/images/projets/variateur-potentiometre/resultat.jpg"
    }
  },
  {
    "id": "piano-boutons",
    "niveau": 1,
    "ordre": 6,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 1,
    "titre": {
      "fr": "Mini piano",
      "ar": "البيانو الصغير"
    },
    "resume": {
      "fr": "Quatre boutons, quatre notes : joue Do, Ré, Mi, Fa avec un buzzer passif.",
      "ar": "أربعة أزرار وأربع نغمات: اعزف دو، ري، مي، فا بواسطة طنان خامل."
    },
    "objectif": {
      "fr": "Lire plusieurs boutons avec des tableaux et produire des notes de musique avec tone() et noTone().",
      "ar": "قراءة عدة أزرار بواسطة الجداول وإصدار نغمات موسيقية بالدالتين tone() و noTone()."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 4
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 10
      }
    ],
    "connexions": [
      {
        "composant": "Bouton Do",
        "nom": {
          "fr": "Bouton Do",
          "ar": "زر دو"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D2",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Bouton Ré",
        "nom": {
          "fr": "Bouton Ré",
          "ar": "زر ري"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D3",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "Bouton Mi",
        "nom": {
          "fr": "Bouton Mi",
          "ar": "زر مي"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D4",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Bouton Fa",
        "nom": {
          "fr": "Bouton Fa",
          "ar": "زر فا"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D5",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "4 boutons",
        "nom": {
          "fr": "4 boutons",
          "ar": "الأزرار الأربعة"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D8",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Vérifier le buzzer",
          "ar": "تحقق من الطنان"
        },
        "texte": {
          "fr": "Il faut un buzzer passif. Test : branche-le sur 5V et GND. S'il bipe tout seul, il est actif et ne jouera qu'une seule note.",
          "ar": "يلزم طنان خامل. اختبار: اربطه بـ 5V و GND. إذا صفر وحده فهو نشيط ولن يعزف إلا نغمة واحدة."
        },
        "image": "assets/images/projets/piano-boutons/etape-1.jpg",
        "illustration": "assets/images/projets/piano-boutons/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Placer les 4 boutons",
          "ar": "ضع الأزرار الأربعة"
        },
        "texte": {
          "fr": "Pose les boutons à cheval sur la rainure du milieu, bien espacés comme les touches d'un clavier.",
          "ar": "ضع الأزرار فوق الشق الأوسط، متباعدة جيدا مثل مفاتيح لوحة البيانو."
        },
        "image": "assets/images/projets/piano-boutons/etape-2.jpg",
        "illustration": "assets/images/projets/piano-boutons/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Câbler les boutons",
          "ar": "اربط الأزرار"
        },
        "texte": {
          "fr": "Une patte de chaque bouton va sur D2, D3, D4 et D5. La patte opposée va sur la ligne - reliée au GND.",
          "ar": "رِجل من كل زر تذهب إلى D2 و D3 و D4 و D5. والرِّجل المقابلة تذهب إلى الخط - المربوط بـ GND."
        },
        "image": "assets/images/projets/piano-boutons/etape-3.jpg",
        "illustration": "assets/images/projets/piano-boutons/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Câbler le buzzer",
          "ar": "اربط الطنان"
        },
        "texte": {
          "fr": "Patte + (longue) sur D8, patte - au GND.",
          "ar": "الرِّجل + (الطويلة) بالمنفذ D8، والرِّجل - بـ GND."
        },
        "image": "assets/images/projets/piano-boutons/etape-4.jpg",
        "illustration": "assets/images/projets/piano-boutons/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Jouer",
          "ar": "اعزف"
        },
        "texte": {
          "fr": "Téléverse le code et joue la gamme Do, Ré, Mi, Fa. Essaie de jouer une comptine.",
          "ar": "ارفع الشفرة واعزف السلم دو، ري، مي، فا. حاول عزف أنشودة قصيرة."
        },
        "image": "assets/images/projets/piano-boutons/etape-5.jpg",
        "illustration": "assets/images/projets/piano-boutons/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Mini piano (buzzer PASSIF obligatoire)\nconst int BOUTONS[] = {2, 3, 4, 5};\nconst int NOTES[] = {262, 294, 330, 349};   // Do, Ré, Mi, Fa en hertz\nconst int BUZZER = 8;\n\nvoid setup() {\n  for (int i = 0; i < 4; i++) {\n    pinMode(BOUTONS[i], INPUT_PULLUP);\n  }\n  pinMode(BUZZER, OUTPUT);\n}\n\nvoid loop() {\n  int note = 0;                         // 0 = aucun bouton appuyé\n  for (int i = 0; i < 4; i++) {\n    if (digitalRead(BOUTONS[i]) == LOW) {\n      note = NOTES[i];\n    }\n  }\n  if (note > 0) {\n    tone(BUZZER, note);                 // Joue la note tant qu'on appuie\n  } else {\n    noTone(BUZZER);                     // Silence\n  }\n}\n",
    "explications": [
      {
        "ligne": "const int NOTES[] = {262, 294, 330, 349};",
        "texte": {
          "fr": "Chaque note est une fréquence en hertz : le nombre de vibrations par seconde. Plus il est grand, plus le son est aigu.",
          "ar": "كل نغمة تردد بالهرتز: عدد الاهتزازات في الثانية. كلما كبر العدد، صار الصوت أحد."
        }
      },
      {
        "ligne": "note = NOTES[i];",
        "texte": {
          "fr": "Le bouton numéro i joue la note numéro i : les deux tableaux sont rangés dans le même ordre.",
          "ar": "الزر رقم i يعزف النغمة رقم i: الجدولان مرتبان بنفس الترتيب."
        }
      },
      {
        "ligne": "tone(BUZZER, note);",
        "texte": {
          "fr": "Fait vibrer le buzzer passif à la fréquence demandée. Un buzzer actif ne peut pas le faire.",
          "ar": "تجعل الطنان الخامل يهتز بالتردد المطلوب. الطنان النشيط لا يستطيع ذلك."
        }
      },
      {
        "ligne": "noTone(BUZZER);",
        "texte": {
          "fr": "Arrête le son quand aucun bouton n'est appuyé.",
          "ar": "توقف الصوت عندما لا يكون أي زر مضغوطا."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509596947257345",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Toutes les touches font le même son.",
          "ar": "كل الأزرار تصدر نفس الصوت."
        },
        "solution": {
          "fr": "Ton buzzer est actif : il ne sait jouer qu'une note. Remplace-le par un buzzer passif.",
          "ar": "طنانك نشيط: لا يعرف إلا نغمة واحدة. عوّضه بطنان خامل."
        }
      },
      {
        "probleme": {
          "fr": "Le buzzer sonne sans arrêt.",
          "ar": "الطنان يصفر بلا توقف."
        },
        "solution": {
          "fr": "Un bouton est relié en permanence : tourne-le d'un quart de tour sur la breadboard.",
          "ar": "أحد الأزرار مربوط بشكل دائم: أدره ربع دورة في لوحة التجارب."
        }
      },
      {
        "probleme": {
          "fr": "Un bouton ne joue rien.",
          "ar": "أحد الأزرار لا يعزف شيئا."
        },
        "solution": {
          "fr": "Vérifie son fil vers D2 à D5 et sa patte reliée au GND.",
          "ar": "تحقق من سلكه نحو D2 إلى D5 ومن رِجله المربوطة بـ GND."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quel type de buzzer faut-il pour jouer plusieurs notes ?",
          "ar": "أي نوع من الطنانات يلزم لعزف عدة نغمات؟"
        },
        "choix": [
          {
            "fr": "Un buzzer actif",
            "ar": "طنان نشيط"
          },
          {
            "fr": "Un buzzer passif",
            "ar": "طنان خامل"
          },
          {
            "fr": "N'importe lequel",
            "ar": "أي نوع"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Le buzzer passif suit la fréquence envoyée par tone(). L'actif a sa propre note fixe.",
          "ar": "الطنان الخامل يتبع التردد الذي ترسله tone(). أما النشيط فله نغمة ثابتة خاصة به."
        }
      },
      {
        "question": {
          "fr": "Quelle fonction arrête le son ?",
          "ar": "ما الدالة التي توقف الصوت؟"
        },
        "choix": [
          {
            "fr": "tone()",
            "ar": "tone()"
          },
          {
            "fr": "noTone()",
            "ar": "noTone()"
          },
          {
            "fr": "delay()",
            "ar": "delay()"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "noTone(broche) coupe la note en cours.",
          "ar": "noTone(broche) توقف النغمة الجارية."
        }
      },
      {
        "question": {
          "fr": "Si on double une fréquence (262 → 524 Hz), le son devient :",
          "ar": "إذا ضاعفنا التردد (262 ← 524 هرتز)، يصبح الصوت:"
        },
        "choix": [
          {
            "fr": "Plus aigu",
            "ar": "أحدّ"
          },
          {
            "fr": "Plus grave",
            "ar": "أغلظ"
          },
          {
            "fr": "Plus fort",
            "ar": "أقوى"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Doubler la fréquence donne la même note, une octave plus haut.",
          "ar": "مضاعفة التردد تعطي نفس النغمة، أعلى بثُمن (أوكتاف)."
        }
      },
      {
        "question": {
          "fr": "Pourquoi les boutons n'ont-ils pas de résistance ?",
          "ar": "لماذا لا توجد مقاومة مع الأزرار؟"
        },
        "choix": [
          {
            "fr": "Grâce à INPUT_PULLUP",
            "ar": "بفضل INPUT_PULLUP"
          },
          {
            "fr": "Ils n'en ont jamais besoin",
            "ar": "لا تحتاجها أبدا"
          },
          {
            "fr": "Le buzzer la remplace",
            "ar": "الطنان يعوضها"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "INPUT_PULLUP active une résistance cachée à l'intérieur de l'Arduino.",
          "ar": "INPUT_PULLUP تشغّل مقاومة مخفية داخل الأردوينو."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute une 5e touche (Sol = 392 Hz) sur la broche 6, puis un bouton qui rejoue automatiquement une petite mélodie enregistrée dans deux tableaux (notes et durées).",
      "ar": "أضف زرا خامسا (صول = 392 هرتز) على المنفذ 6، ثم زرا يعيد تلقائيا عزف لحن قصير محفوظ في جدولين (النغمات والمدد)."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/piano-boutons/couverture.svg",
      "cablage": "assets/images/projets/piano-boutons/cablage.svg",
      "resultat": "assets/images/projets/piano-boutons/resultat.jpg"
    }
  },
  {
    "id": "melodie-buzzer",
    "niveau": 1,
    "ordre": 7,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 1,
    "titre": {
      "fr": "Mélodie au buzzer",
      "ar": "لحن بالطنان"
    },
    "resume": {
      "fr": "Joue une vraie petite mélodie avec un buzzer passif, des tableaux de notes et de durées.",
      "ar": "اعزف لحنا قصيرا حقيقيا بطنان خامل وجدولين للنغمات والمدد."
    },
    "objectif": {
      "fr": "Ranger une mélodie dans deux tableaux (notes et durées) et la jouer avec une boucle, tone() et noTone().",
      "ar": "حفظ لحن في جدولين (النغمات والمدد) وعزفه بواسطة حلقة والدالتين tone() و noTone()."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 2
      }
    ],
    "connexions": [
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D8",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Vérifier le buzzer",
          "ar": "تحقق من الطنان"
        },
        "texte": {
          "fr": "Il faut un buzzer passif. Branche-le sur 5V et GND : s'il bipe tout seul, il est actif et ne pourra pas jouer de mélodie.",
          "ar": "يلزم طنان خامل. اربطه بـ 5V و GND: إذا صفر وحده فهو نشيط ولن يستطيع عزف لحن."
        },
        "image": "assets/images/projets/melodie-buzzer/etape-1.jpg",
        "illustration": "assets/images/projets/melodie-buzzer/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le buzzer",
          "ar": "اربط الطنان"
        },
        "texte": {
          "fr": "Patte + (la plus longue) sur D8, patte - au GND.",
          "ar": "الرِّجل + (الأطول) بالمنفذ D8، والرِّجل - بـ GND."
        },
        "image": "assets/images/projets/melodie-buzzer/etape-2.jpg",
        "illustration": "assets/images/projets/melodie-buzzer/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Écouter la mélodie",
          "ar": "استمع إلى اللحن"
        },
        "texte": {
          "fr": "Téléverse le code : le début de « Frère Jacques » se joue, puis recommence après 2 secondes.",
          "ar": "ارفع الشفرة: تُعزف بداية الأنشودة الشهيرة « الأخ جاك »، ثم تعود بعد ثانيتين."
        },
        "image": "assets/images/projets/melodie-buzzer/etape-3.jpg",
        "illustration": "assets/images/projets/melodie-buzzer/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Changer le tempo",
          "ar": "غيّر الإيقاع"
        },
        "texte": {
          "fr": "Modifie TEMPO (200 puis 600) : toute la mélodie va plus vite ou plus lentement.",
          "ar": "غيّر قيمة TEMPO (200 ثم 600): يصبح اللحن كله أسرع أو أبطأ."
        },
        "image": "assets/images/projets/melodie-buzzer/etape-4.jpg",
        "illustration": "assets/images/projets/melodie-buzzer/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Composer",
          "ar": "ألّف لحنك"
        },
        "texte": {
          "fr": "Remplace les deux tableaux par ta propre mélodie. Garde le même nombre de cases dans MELODIE et DUREES.",
          "ar": "عوّض الجدولين بلحنك الخاص. احتفظ بنفس عدد الخانات في MELODIE و DUREES."
        },
        "image": "assets/images/projets/melodie-buzzer/etape-5.jpg",
        "illustration": "assets/images/projets/melodie-buzzer/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Mélodie au buzzer (buzzer PASSIF obligatoire)\nconst int BUZZER = 8;\nconst int TEMPO = 400;   // Durée d'un temps en ms\n\n// Fréquences des notes en hertz\nconst int NOTE_DO = 262;\nconst int NOTE_RE = 294;\nconst int NOTE_MI = 330;\nconst int NOTE_FA = 349;\nconst int NOTE_SOL = 392;\n\n// La mélodie : une note par case, et sa durée en nombre de temps\nconst int MELODIE[] = {NOTE_DO, NOTE_RE, NOTE_MI, NOTE_DO, NOTE_DO, NOTE_RE, NOTE_MI, NOTE_DO,\n                       NOTE_MI, NOTE_FA, NOTE_SOL, NOTE_MI, NOTE_FA, NOTE_SOL};\nconst int DUREES[]  = {1, 1, 1, 1, 1, 1, 1, 1,\n                       1, 1, 2, 1, 1, 2};\nconst int NB = sizeof(MELODIE) / sizeof(MELODIE[0]);   // Nombre de notes\n\nvoid setup() {\n  pinMode(BUZZER, OUTPUT);\n}\n\nvoid loop() {\n  for (int i = 0; i < NB; i++) {\n    int duree = DUREES[i] * TEMPO;\n    tone(BUZZER, MELODIE[i]);\n    delay(duree * 9 / 10);   // La note sonne 90 % du temps...\n    noTone(BUZZER);\n    delay(duree / 10);       // ...puis un court silence sépare les notes\n  }\n  delay(2000);               // Pause avant de recommencer\n}\n",
    "explications": [
      {
        "ligne": "const int MELODIE[] = {...};",
        "texte": {
          "fr": "Le tableau MELODIE contient les notes dans l'ordre. Le tableau DUREES dit combien de temps dure chaque note.",
          "ar": "الجدول MELODIE يحتوي على النغمات بالترتيب. والجدول DUREES يحدد مدة كل نغمة."
        }
      },
      {
        "ligne": "sizeof(MELODIE) / sizeof(MELODIE[0])",
        "texte": {
          "fr": "Calcule automatiquement le nombre de notes : la taille du tableau divisée par la taille d'une case.",
          "ar": "تحسب عدد النغمات تلقائيا: حجم الجدول مقسوما على حجم خانة واحدة."
        }
      },
      {
        "ligne": "int duree = DUREES[i] * TEMPO;",
        "texte": {
          "fr": "Une note de 2 temps dure deux fois plus longtemps. Changer TEMPO accélère ou ralentit toute la mélodie.",
          "ar": "النغمة ذات الزمنين تدوم ضعف المدة. تغيير TEMPO يسرّع اللحن كله أو يبطئه."
        }
      },
      {
        "ligne": "noTone(BUZZER); delay(duree / 10);",
        "texte": {
          "fr": "Un petit silence entre deux notes : sans lui, deux Do à la suite ne feraient qu'un seul son long.",
          "ar": "صمت قصير بين نغمتين: بدونه تصبح نغمتا دو متتاليتان صوتا طويلا واحدا."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509692425361409",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Le buzzer fait toujours la même note.",
          "ar": "الطنان يصدر دائما نفس النغمة."
        },
        "solution": {
          "fr": "C'est un buzzer actif. Il faut un buzzer passif pour jouer des notes différentes.",
          "ar": "إنه طنان نشيط. يلزم طنان خامل لعزف نغمات مختلفة."
        }
      },
      {
        "probleme": {
          "fr": "La mélodie s'arrête au milieu ou fait une note bizarre.",
          "ar": "اللحن يتوقف في الوسط أو يصدر نغمة غريبة."
        },
        "solution": {
          "fr": "Les deux tableaux n'ont pas le même nombre de cases : compte-les.",
          "ar": "الجدولان ليس لهما نفس عدد الخانات: عُدّها."
        }
      },
      {
        "probleme": {
          "fr": "Le son est très faible.",
          "ar": "الصوت ضعيف جدا."
        },
        "solution": {
          "fr": "Retire l'autocollant éventuel sur le buzzer et vérifie que la patte + est bien sur D8.",
          "ar": "انزع الملصق الموجود فوق الطنان إن وُجد، وتحقق من أن الرِّجل + مربوطة فعلا بـ D8."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi utiliser deux tableaux ?",
          "ar": "لماذا نستعمل جدولين؟"
        },
        "choix": [
          {
            "fr": "Un pour les notes, un pour les durées",
            "ar": "واحد للنغمات وواحد للمدد"
          },
          {
            "fr": "Pour jouer deux sons à la fois",
            "ar": "لعزف صوتين في نفس الوقت"
          },
          {
            "fr": "C'est obligatoire avec tone()",
            "ar": "لأنه إجباري مع tone()"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La case i de chaque tableau décrit la même note : sa hauteur et sa durée.",
          "ar": "الخانة i في كل جدول تصف نفس النغمة: درجتها ومدتها."
        }
      },
      {
        "question": {
          "fr": "Si TEMPO passe de 400 à 200, la mélodie :",
          "ar": "إذا تغيرت TEMPO من 400 إلى 200، فإن اللحن:"
        },
        "choix": [
          {
            "fr": "Va deux fois plus vite",
            "ar": "يصبح أسرع بمرتين"
          },
          {
            "fr": "Devient plus aiguë",
            "ar": "يصبح أحدّ"
          },
          {
            "fr": "S'arrête",
            "ar": "يتوقف"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Toutes les durées sont divisées par 2 ; les notes ne changent pas.",
          "ar": "كل المدد تُقسم على 2؛ والنغمات لا تتغير."
        }
      },
      {
        "question": {
          "fr": "À quoi sert le court silence après chaque note ?",
          "ar": "ما فائدة الصمت القصير بعد كل نغمة؟"
        },
        "choix": [
          {
            "fr": "À séparer deux notes identiques",
            "ar": "الفصل بين نغمتين متطابقتين"
          },
          {
            "fr": "À refroidir le buzzer",
            "ar": "تبريد الطنان"
          },
          {
            "fr": "À économiser la pile",
            "ar": "توفير البطارية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans silence, Do puis Do s'entendrait comme un seul Do plus long.",
          "ar": "بدون صمت، تُسمع دو ثم دو كنغمة دو واحدة أطول."
        }
      },
      {
        "question": {
          "fr": "Quelle note a la fréquence la plus haute ?",
          "ar": "أي نغمة لها أعلى تردد؟"
        },
        "choix": [
          {
            "fr": "Do (262 Hz)",
            "ar": "دو (262 هرتز)"
          },
          {
            "fr": "Mi (330 Hz)",
            "ar": "مي (330 هرتز)"
          },
          {
            "fr": "Sol (392 Hz)",
            "ar": "صول (392 هرتز)"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "Plus la fréquence est haute, plus le son est aigu : Sol est la plus aiguë des trois.",
          "ar": "كلما ارتفع التردد صار الصوت أحدّ: صول هي الأحدّ بين الثلاث."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un bouton sur D2 (INPUT_PULLUP) : la mélodie ne se joue que quand on appuie dessus. Puis termine la comptine avec la suite des notes.",
      "ar": "أضف زرا على D2 (INPUT_PULLUP): لا يُعزف اللحن إلا عند الضغط عليه. ثم أكمل الأنشودة ببقية النغمات."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/melodie-buzzer/couverture.svg",
      "cablage": "assets/images/projets/melodie-buzzer/cablage.svg",
      "resultat": "assets/images/projets/melodie-buzzer/resultat.jpg"
    }
  },
  {
    "id": "jeu-reflexes",
    "niveau": 1,
    "ordre": 8,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Jeu de réflexes",
      "ar": "لعبة ردود الفعل"
    },
    "resume": {
      "fr": "Une LED s'allume au hasard : le premier des deux joueurs qui appuie sur son bouton gagne.",
      "ar": "يضيء مصباح في لحظة عشوائية: أول لاعب من الاثنين يضغط على زره يفوز."
    },
    "objectif": {
      "fr": "Utiliser le hasard (random), mesurer un temps avec millis() et gérer les règles d'un jeu avec des conditions.",
      "ar": "استعمال العشوائية (random)، وقياس زمن بالدالة millis()، وتطبيق قواعد لعبة بواسطة الشروط."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 2
      },
      {
        "id": "led",
        "quantite": 3
      },
      {
        "id": "resistances",
        "quantite": 3
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 12
      }
    ],
    "connexions": [
      {
        "composant": "Bouton joueur 1",
        "nom": {
          "fr": "Bouton joueur 1",
          "ar": "زر اللاعب 1"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D2",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Bouton joueur 2",
        "nom": {
          "fr": "Bouton joueur 2",
          "ar": "زر اللاعب 2"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D3",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "2 boutons",
        "nom": {
          "fr": "2 boutons",
          "ar": "الزران"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED joueur 1",
        "nom": {
          "fr": "LED joueur 1",
          "ar": "مصباح اللاعب 1"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D9",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED joueur 2",
        "nom": {
          "fr": "LED joueur 2",
          "ar": "مصباح اللاعب 2"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D10",
        "couleur": "#eab308",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED signal",
        "nom": {
          "fr": "LED signal",
          "ar": "مصباح الإشارة"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D11",
        "couleur": "#2563eb",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "3 LED",
        "nom": {
          "fr": "3 LED",
          "ar": "المصابيح الثلاثة"
        },
        "brocheComposant": "Cathodes (-)",
        "brocheNom": {
          "fr": "Cathodes (-)",
          "ar": "المهابط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D8",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Placer les boutons",
          "ar": "ضع الزرين"
        },
        "texte": {
          "fr": "Un bouton à chaque bout de la breadboard, un pour chaque joueur. Bouton 1 sur D2, bouton 2 sur D3, l'autre patte au GND.",
          "ar": "زر في كل طرف من لوحة التجارب، زر لكل لاعب. الزر 1 على D2، والزر 2 على D3، والرِّجل الأخرى بـ GND."
        },
        "image": "assets/images/projets/jeu-reflexes/etape-1.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher les 3 LED",
          "ar": "اربط المصابيح الثلاثة"
        },
        "texte": {
          "fr": "LED du joueur 1 sur D9, LED du joueur 2 sur D10, LED signal au milieu sur D11, chacune avec une résistance de 220 Ω.",
          "ar": "مصباح اللاعب 1 على D9، ومصباح اللاعب 2 على D10، ومصباح الإشارة في الوسط على D11، كل واحد مع مقاومة 220 أوم."
        },
        "image": "assets/images/projets/jeu-reflexes/etape-2.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le buzzer",
          "ar": "اربط الطنان"
        },
        "texte": {
          "fr": "Patte + sur D8, patte - au GND. Règle BUZZER_ACTIF selon ton buzzer.",
          "ar": "الرِّجل + بالمنفذ D8، والرِّجل - بـ GND. اضبط BUZZER_ACTIF حسب نوع طنانك."
        },
        "image": "assets/images/projets/jeu-reflexes/etape-3.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Téléverser et ouvrir le moniteur",
          "ar": "ارفع الشفرة وافتح الشاشة التسلسلية"
        },
        "texte": {
          "fr": "Le moniteur série affiche le gagnant et son temps de réaction en millisecondes.",
          "ar": "تعرض الشاشة التسلسلية الفائز وزمن رد فعله بالميلي ثانية."
        },
        "image": "assets/images/projets/jeu-reflexes/etape-4.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Jouer",
          "ar": "العبوا"
        },
        "texte": {
          "fr": "Attendez la LED du milieu, puis appuyez le plus vite possible. Attention : appuyer trop tôt fait perdre !",
          "ar": "انتظروا مصباح الوسط، ثم اضغطوا بأسرع ما يمكن. انتبهوا: الضغط المبكر يؤدي إلى الخسارة!"
        },
        "image": "assets/images/projets/jeu-reflexes/etape-5.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Organiser un tournoi",
          "ar": "نظّموا دوريا"
        },
        "texte": {
          "fr": "Jouez 5 manches et notez les temps : qui a le meilleur réflexe de la classe ?",
          "ar": "العبوا 5 جولات وسجّلوا الأزمنة: من صاحب أفضل رد فعل في القسم؟"
        },
        "image": "assets/images/projets/jeu-reflexes/etape-6.jpg",
        "illustration": "assets/images/projets/jeu-reflexes/etape-6.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Jeu de réflexes à 2 joueurs\nconst int BOUTON_J1 = 2;\nconst int BOUTON_J2 = 3;\nconst int LED_J1 = 9;\nconst int LED_J2 = 10;\nconst int LED_SIGNAL = 11;\nconst int BUZZER = 8;\nconst bool BUZZER_ACTIF = true;   // false si ton buzzer est passif\n\nvoid setup() {\n  pinMode(BOUTON_J1, INPUT_PULLUP);\n  pinMode(BOUTON_J2, INPUT_PULLUP);\n  pinMode(LED_J1, OUTPUT);\n  pinMode(LED_J2, OUTPUT);\n  pinMode(LED_SIGNAL, OUTPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(9600);\n  randomSeed(analogRead(A0));      // A0 non branchée : un nombre différent à chaque démarrage\n}\n\nvoid bip(int duree) {\n  if (BUZZER_ACTIF) {\n    digitalWrite(BUZZER, HIGH);\n    delay(duree);\n    digitalWrite(BUZZER, LOW);\n  } else {\n    tone(BUZZER, 1000, duree);\n    delay(duree);\n  }\n}\n\n// Le gagnant : bip puis sa LED clignote\nvoid victoire(int led) {\n  bip(300);\n  for (int i = 0; i < 5; i++) {\n    digitalWrite(led, HIGH);\n    delay(150);\n    digitalWrite(led, LOW);\n    delay(150);\n  }\n  delay(2000);                     // Pause avant la manche suivante\n}\n\nvoid loop() {\n  // 1) Attente au hasard entre 2 et 5 secondes\n  unsigned long attente = random(2000, 5000);\n  unsigned long debut = millis();\n  while (millis() - debut < attente) {\n    // Faux départ : appuyer trop tôt donne la victoire à l'autre joueur\n    if (digitalRead(BOUTON_J1) == LOW) {\n      Serial.println(\"Faux depart du joueur 1\");\n      victoire(LED_J2);\n      return;                      // On recommence une manche\n    }\n    if (digitalRead(BOUTON_J2) == LOW) {\n      Serial.println(\"Faux depart du joueur 2\");\n      victoire(LED_J1);\n      return;\n    }\n  }\n\n  // 2) Signal : la LED du milieu s'allume\n  digitalWrite(LED_SIGNAL, HIGH);\n  unsigned long top = millis();\n\n  // 3) Le premier qui appuie gagne\n  int gagnant = 0;\n  while (gagnant == 0) {\n    if (digitalRead(BOUTON_J1) == LOW) gagnant = 1;\n    else if (digitalRead(BOUTON_J2) == LOW) gagnant = 2;\n  }\n  unsigned long temps = millis() - top;\n  digitalWrite(LED_SIGNAL, LOW);\n\n  Serial.print(\"Joueur \");\n  Serial.print(gagnant);\n  Serial.print(\" gagne en \");\n  Serial.print(temps);\n  Serial.println(\" ms\");\n  victoire(gagnant == 1 ? LED_J1 : LED_J2);\n}\n",
    "explications": [
      {
        "ligne": "randomSeed(analogRead(A0));",
        "texte": {
          "fr": "Une broche analogique non branchée lit un bruit électrique qui change sans arrêt : on s'en sert comme point de départ du hasard.",
          "ar": "المنفذ التماثلي غير المربوط يقرأ تشويشا كهربائيا يتغير باستمرار: نستعمله كنقطة انطلاق للعشوائية."
        }
      },
      {
        "ligne": "random(2000, 5000)",
        "texte": {
          "fr": "Donne un nombre au hasard entre 2000 et 4999 : le signal arrive après 2 à 5 secondes, impossible à deviner.",
          "ar": "تعطي عددا عشوائيا بين 2000 و 4999: تأتي الإشارة بعد 2 إلى 5 ثوان، ولا يمكن توقعها."
        }
      },
      {
        "ligne": "millis() - debut < attente",
        "texte": {
          "fr": "millis() donne le nombre de millisecondes depuis l'allumage. Pendant l'attente, le programme continue de surveiller les boutons (au lieu d'être bloqué par delay).",
          "ar": "تعطي millis() عدد الميلي ثواني منذ التشغيل. أثناء الانتظار يستمر البرنامج في مراقبة الزرين (بدل أن يتوقف بسبب delay)."
        }
      },
      {
        "ligne": "unsigned long temps = millis() - top;",
        "texte": {
          "fr": "Le temps de réaction = l'heure de l'appui moins l'heure du signal.",
          "ar": "زمن رد الفعل = لحظة الضغط ناقص لحظة الإشارة."
        }
      },
      {
        "ligne": "return;",
        "texte": {
          "fr": "Quitte loop() tout de suite : une nouvelle manche commence.",
          "ar": "تخرج من loop() فورا: تبدأ جولة جديدة."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509786449086465",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Un joueur gagne toujours par faux départ.",
          "ar": "أحد اللاعبين يفوز دائما بسبب الانطلاق المبكر."
        },
        "solution": {
          "fr": "Un bouton est relié en permanence : tourne-le d'un quart de tour pour utiliser deux pattes en diagonale.",
          "ar": "أحد الزرين مربوط بشكل دائم: أدره ربع دورة لاستعمال رِجلين متقابلتين قطريا."
        }
      },
      {
        "probleme": {
          "fr": "Le signal arrive toujours au même moment.",
          "ar": "الإشارة تأتي دائما في نفس اللحظة."
        },
        "solution": {
          "fr": "Vérifie que rien n'est branché sur A0 : c'est elle qui fournit le hasard.",
          "ar": "تحقق من أن لا شيء مربوط بـ A0: هو الذي يوفر العشوائية."
        }
      },
      {
        "probleme": {
          "fr": "Le buzzer ne sonne pas.",
          "ar": "الطنان لا يصفر."
        },
        "solution": {
          "fr": "Essaie BUZZER_ACTIF = false (buzzer passif), puis vérifie le sens du buzzer.",
          "ar": "جرّب BUZZER_ACTIF = false (طنان خامل)، ثم تحقق من اتجاه الطنان."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Que renvoie millis() ?",
          "ar": "ماذا تعيد millis()؟"
        },
        "choix": [
          {
            "fr": "Le temps écoulé depuis l'allumage, en ms",
            "ar": "الزمن المنقضي منذ التشغيل بالميلي ثانية"
          },
          {
            "fr": "L'heure de la journée",
            "ar": "ساعة اليوم"
          },
          {
            "fr": "Un nombre au hasard",
            "ar": "عددا عشوائيا"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "millis() compte les millisecondes depuis le démarrage de la carte.",
          "ar": "millis() تعدّ الميلي ثواني منذ تشغيل البطاقة."
        }
      },
      {
        "question": {
          "fr": "Pourquoi ne pas utiliser delay() pendant l'attente ?",
          "ar": "لماذا لا نستعمل delay() أثناء الانتظار؟"
        },
        "choix": [
          {
            "fr": "Pour pouvoir surveiller les boutons en même temps",
            "ar": "لنستطيع مراقبة الزرين في نفس الوقت"
          },
          {
            "fr": "Parce que delay() est trop lent",
            "ar": "لأن delay() بطيئة جدا"
          },
          {
            "fr": "delay() ne marche pas avec les LED",
            "ar": "لأن delay() لا تعمل مع المصابيح"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Pendant un delay(), l'Arduino ne fait rien d'autre : il ne verrait pas un faux départ.",
          "ar": "أثناء delay() لا يفعل الأردوينو أي شيء آخر: فلن يرى الانطلاق المبكر."
        }
      },
      {
        "question": {
          "fr": "Le signal s'allume à 5000 ms, le joueur appuie à 5230 ms. Son temps est :",
          "ar": "تضيء الإشارة عند 5000 ميلي ثانية، ويضغط اللاعب عند 5230. زمنه هو:"
        },
        "choix": [
          {
            "fr": "230 ms",
            "ar": "230 ميلي ثانية"
          },
          {
            "fr": "5230 ms",
            "ar": "5230 ميلي ثانية"
          },
          {
            "fr": "10230 ms",
            "ar": "10230 ميلي ثانية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "5230 - 5000 = 230 ms.",
          "ar": "5230 - 5000 = 230 ميلي ثانية."
        }
      },
      {
        "question": {
          "fr": "À quoi sert randomSeed() ?",
          "ar": "ما فائدة randomSeed()؟"
        },
        "choix": [
          {
            "fr": "À avoir un hasard différent à chaque partie",
            "ar": "الحصول على عشوائية مختلفة في كل لعبة"
          },
          {
            "fr": "À allumer la LED signal",
            "ar": "إشعال مصباح الإشارة"
          },
          {
            "fr": "À choisir le gagnant",
            "ar": "اختيار الفائز"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans randomSeed, la suite de nombres « au hasard » serait la même à chaque démarrage.",
          "ar": "بدون randomSeed تكون سلسلة الأعداد « العشوائية » نفسها عند كل تشغيل."
        }
      }
    ],
    "defi": {
      "fr": "Garde le record : mémorise le meilleur temps depuis le démarrage et annonce « Nouveau record ! » au moniteur série quand il est battu (avec un double bip).",
      "ar": "احتفظ بالرقم القياسي: احفظ أفضل زمن منذ التشغيل، وأعلن في الشاشة التسلسلية عن كل رقم قياسي جديد (مع صفير مزدوج)."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/jeu-reflexes/couverture.svg",
      "cablage": "assets/images/projets/jeu-reflexes/cablage.svg",
      "resultat": "assets/images/projets/jeu-reflexes/resultat.jpg"
    }
  },
  {
    "id": "lampe-auto-ldr",
    "niveau": 2,
    "ordre": 1,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 2,
    "titre": {
      "fr": "Lampe automatique",
      "ar": "المصباح الأوتوماتيكي"
    },
    "resume": {
      "fr": "Une lampe qui s'allume toute seule quand il fait sombre.",
      "ar": "مصباح يضيء لوحده عندما يحل الظلام."
    },
    "objectif": {
      "fr": "Lire un capteur analogique (la LDR), afficher sa valeur et prendre une décision avec if / else, comme l'éclairage public.",
      "ar": "قراءة مستشعر تماثلي (المقاومة الضوئية)، وعرض قيمته واتخاذ قرار بواسطة if / else، مثل الإنارة العمومية."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "ldr",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 2
      },
      {
        "id": "fils-dupont",
        "quantite": 5
      }
    ],
    "connexions": [
      {
        "composant": "LDR",
        "nom": {
          "fr": "LDR",
          "ar": "المقاومة الضوئية LDR"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "LDR",
        "nom": {
          "fr": "LDR",
          "ar": "المقاومة الضوئية LDR"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "A0",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "Résistance 10 kΩ",
        "nom": {
          "fr": "Résistance 10 kΩ",
          "ar": "مقاومة 10 كيلو أوم"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "A0",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "Résistance 10 kΩ",
        "nom": {
          "fr": "Résistance 10 kΩ",
          "ar": "مقاومة 10 كيلو أوم"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D9",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Cathode (-)",
        "brocheNom": {
          "fr": "Cathode (-)",
          "ar": "المهبط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Monter le pont diviseur",
          "ar": "ركّب مقسم التوتر"
        },
        "texte": {
          "fr": "Relie une patte de la LDR au 5V. Relie l'autre patte à la fois à A0 et à une résistance de 10 kΩ qui va au GND.",
          "ar": "اربط رِجلا من المقاومة الضوئية بـ 5V. واربط الرِّجل الأخرى بالمنفذ A0 وبمقاومة 10 كيلو أوم متصلة بـ GND."
        },
        "image": "assets/images/projets/lampe-auto-ldr/etape-1.jpg",
        "illustration": "assets/images/projets/lampe-auto-ldr/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher la LED",
          "ar": "اربط المصباح"
        },
        "texte": {
          "fr": "LED + résistance 220 Ω sur la broche 9, patte courte au GND.",
          "ar": "مصباح مع مقاومة 220 أوم على المنفذ 9، والرِّجل القصيرة بـ GND."
        },
        "image": "assets/images/projets/lampe-auto-ldr/etape-2.jpg",
        "illustration": "assets/images/projets/lampe-auto-ldr/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Lire les valeurs",
          "ar": "اقرأ القيم"
        },
        "texte": {
          "fr": "Téléverse le code, ouvre le moniteur série (9600 bauds) et note la valeur en pleine lumière puis en cachant la LDR avec la main.",
          "ar": "ارفع الشفرة، افتح الشاشة التسلسلية (9600 baud) وسجّل القيمة في الضوء ثم عند تغطية المقاومة الضوئية باليد."
        },
        "image": "assets/images/projets/lampe-auto-ldr/etape-3.jpg",
        "illustration": "assets/images/projets/lampe-auto-ldr/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Régler le seuil",
          "ar": "اضبط العتبة"
        },
        "texte": {
          "fr": "Choisis un SEUIL entre les deux valeurs notées et modifie-le dans le code.",
          "ar": "اختر قيمة SEUIL بين القيمتين اللتين سجلتهما وعدّلها في الشفرة."
        },
        "image": "assets/images/projets/lampe-auto-ldr/etape-4.jpg",
        "illustration": "assets/images/projets/lampe-auto-ldr/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Tester",
          "ar": "جرّب"
        },
        "texte": {
          "fr": "Cache la LDR : la LED doit s'allumer. Éclaire-la : la LED s'éteint.",
          "ar": "غطِّ المقاومة الضوئية: يجب أن يضيء المصباح. أضئها: ينطفئ المصباح."
        },
        "image": "assets/images/projets/lampe-auto-ldr/etape-5.jpg",
        "illustration": "assets/images/projets/lampe-auto-ldr/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Lampe automatique avec LDR\nconst int CAPTEUR = A0;   // Point milieu LDR / résistance 10 kΩ\nconst int LED = 9;\nconst int SEUIL = 400;    // À ajuster selon la lumière de la salle\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);     // Pour afficher les valeurs\n}\n\nvoid loop() {\n  int lumiere = analogRead(CAPTEUR);  // Valeur entre 0 et 1023\n  Serial.print(\"Lumiere : \");\n  Serial.println(lumiere);\n\n  if (lumiere < SEUIL) {\n    digitalWrite(LED, HIGH);  // Il fait sombre : on allume\n  } else {\n    digitalWrite(LED, LOW);   // Il fait clair : on éteint\n  }\n  delay(200);\n}\n",
    "explications": [
      {
        "ligne": "analogRead(CAPTEUR)",
        "texte": {
          "fr": "Lit une tension entre 0 et 5 V et la transforme en nombre entre 0 et 1023.",
          "ar": "تقرأ توترا بين 0 و5 فولت وتحوله إلى عدد بين 0 و1023."
        }
      },
      {
        "ligne": "Serial.begin(9600);",
        "texte": {
          "fr": "Démarre la communication avec l'ordinateur à 9600 bauds.",
          "ar": "تبدأ التواصل مع الحاسوب بسرعة 9600 baud."
        }
      },
      {
        "ligne": "Serial.println(lumiere);",
        "texte": {
          "fr": "Affiche la valeur dans le moniteur série puis passe à la ligne.",
          "ar": "تعرض القيمة في الشاشة التسلسلية ثم تنتقل إلى السطر."
        }
      },
      {
        "ligne": "if (lumiere < SEUIL)",
        "texte": {
          "fr": "Plus il fait sombre, plus la valeur est petite. En dessous du seuil, on allume.",
          "ar": "كلما اشتد الظلام صغرت القيمة. تحت العتبة نُضيء المصباح."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482509924409205761",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La valeur affichée reste à 0 ou à 1023.",
          "ar": "القيمة المعروضة تبقى 0 أو 1023."
        },
        "solution": {
          "fr": "Le pont diviseur est mal câblé : vérifie la résistance de 10 kΩ et le fil vers A0.",
          "ar": "مقسم التوتر موصول بشكل خاطئ: تحقق من مقاومة 10 كيلو أوم والسلك المتجه إلى A0."
        }
      },
      {
        "probleme": {
          "fr": "La LED reste toujours allumée.",
          "ar": "المصباح يبقى مضيئا دائما."
        },
        "solution": {
          "fr": "Le seuil est trop haut pour ta salle : diminue la valeur de SEUIL.",
          "ar": "العتبة مرتفعة جدا بالنسبة لقاعتك: خفّض قيمة SEUIL."
        }
      },
      {
        "probleme": {
          "fr": "Le moniteur série affiche des caractères bizarres.",
          "ar": "الشاشة التسلسلية تعرض رموزا غريبة."
        },
        "solution": {
          "fr": "Choisis 9600 bauds en bas du moniteur série.",
          "ar": "اختر 9600 baud أسفل الشاشة التسلسلية."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quelles valeurs peut renvoyer analogRead() ?",
          "ar": "ما القيم التي يمكن أن تعيدها analogRead؟"
        },
        "choix": [
          {
            "fr": "0 ou 1",
            "ar": "0 أو 1"
          },
          {
            "fr": "0 à 255",
            "ar": "من 0 إلى 255"
          },
          {
            "fr": "0 à 1023",
            "ar": "من 0 إلى 1023"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "Le convertisseur de l'Arduino Uno travaille sur 10 bits : 1024 valeurs.",
          "ar": "محول أردوينو أونو يشتغل بـ 10 بتات: 1024 قيمة."
        }
      },
      {
        "question": {
          "fr": "Quand la lumière diminue, la valeur lue...",
          "ar": "عندما ينقص الضوء، القيمة المقروءة..."
        },
        "choix": [
          {
            "fr": "augmente",
            "ar": "تزداد"
          },
          {
            "fr": "diminue",
            "ar": "تنقص"
          },
          {
            "fr": "ne change pas",
            "ar": "لا تتغير"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Avec ce montage, moins de lumière donne une tension plus faible sur A0.",
          "ar": "مع هذا التركيب، ضوء أقل يعطي توترا أضعف على A0."
        }
      },
      {
        "question": {
          "fr": "À quoi sert le moniteur série ?",
          "ar": "ما فائدة الشاشة التسلسلية؟"
        },
        "choix": [
          {
            "fr": "À afficher des valeurs envoyées par l'Arduino",
            "ar": "عرض القيم المرسلة من الأردوينو"
          },
          {
            "fr": "À alimenter la carte",
            "ar": "تغذية البطاقة"
          },
          {
            "fr": "À téléverser plus vite",
            "ar": "الرفع بسرعة أكبر"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Il permet de voir ce que mesure le capteur, très utile pour régler un seuil.",
          "ar": "يسمح برؤية ما يقيسه المستشعر، وهذا مفيد جدا لضبط العتبة."
        }
      },
      {
        "question": {
          "fr": "Dans la vraie vie, ce projet ressemble à...",
          "ar": "في الحياة الواقعية، يشبه هذا المشروع..."
        },
        "choix": [
          {
            "fr": "l'éclairage public",
            "ar": "الإنارة العمومية"
          },
          {
            "fr": "un ascenseur",
            "ar": "المصعد"
          },
          {
            "fr": "une télécommande",
            "ar": "جهاز التحكم عن بعد"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Les lampadaires s'allument automatiquement à la tombée de la nuit.",
          "ar": "أعمدة الإنارة تضيء تلقائيا عند حلول الليل."
        }
      }
    ],
    "defi": {
      "fr": "Remplace la LED par 3 LED qui s'allument une par une selon le niveau d'obscurité (comme une jauge).",
      "ar": "عوّض المصباح بثلاثة مصابيح تضيء واحدا تلو الآخر حسب درجة الظلام (مثل مقياس)."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/lampe-auto-ldr/couverture.svg",
      "cablage": "assets/images/projets/lampe-auto-ldr/cablage.svg",
      "resultat": "assets/images/projets/lampe-auto-ldr/resultat.jpg"
    }
  },
  {
    "id": "detecteur-noir-blanc",
    "niveau": 2,
    "ordre": 2,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 2,
    "titre": {
      "fr": "Détecteur noir ou blanc",
      "ar": "كاشف الأسود والأبيض"
    },
    "resume": {
      "fr": "Le capteur infrarouge reconnaît une surface noire ou blanche : la base des robots suiveurs de ligne.",
      "ar": "مستشعر الأشعة تحت الحمراء يتعرف على سطح أسود أو أبيض: إنه أساس روبوتات تتبع الخط."
    },
    "objectif": {
      "fr": "Comprendre le capteur TCRT5000, comparer sa sortie numérique (DO) et sa sortie analogique (AO), et choisir un seuil par calibration.",
      "ar": "فهم المستشعر TCRT5000، ومقارنة مخرجه الرقمي (DO) بمخرجه التماثلي (AO)، واختيار عتبة بواسطة المعايرة."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "capteur-ir",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 2
      },
      {
        "id": "resistances",
        "quantite": 2
      },
      {
        "id": "fils-dupont",
        "quantite": 9
      }
    ],
    "connexions": [
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "DO",
        "brocheNom": {
          "fr": "DO",
          "ar": "DO"
        },
        "brocheCarte": "D2",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "AO",
        "brocheNom": {
          "fr": "AO",
          "ar": "AO"
        },
        "brocheCarte": "A0",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "LED verte",
        "nom": {
          "fr": "LED verte",
          "ar": "المصباح الأخضر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D9",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED rouge",
        "nom": {
          "fr": "LED rouge",
          "ar": "المصباح الأحمر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D10",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "2 LED",
        "nom": {
          "fr": "2 LED",
          "ar": "المصباحان"
        },
        "brocheComposant": "Cathodes (-)",
        "brocheNom": {
          "fr": "Cathodes (-)",
          "ar": "المهابط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher le capteur",
          "ar": "اربط المستشعر"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, DO sur D2 et AO sur A0. La LED d'alimentation du module s'allume.",
          "ar": "VCC بـ 5V، و GND بـ GND، و DO بالمنفذ D2، و AO بالمنفذ A0. يضيء مصباح التغذية في الوحدة."
        },
        "image": "assets/images/projets/detecteur-noir-blanc/etape-1.jpg",
        "illustration": "assets/images/projets/detecteur-noir-blanc/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher les 2 LED",
          "ar": "اربط المصباحين"
        },
        "texte": {
          "fr": "LED verte sur D9 et LED rouge sur D10, chacune avec une résistance de 220 Ω. Les pattes courtes vont au GND.",
          "ar": "المصباح الأخضر على D9 والأحمر على D10، كل واحد مع مقاومة 220 أوم. الأرجل القصيرة تذهب إلى GND."
        },
        "image": "assets/images/projets/detecteur-noir-blanc/etape-2.jpg",
        "illustration": "assets/images/projets/detecteur-noir-blanc/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Mesurer le blanc et le noir",
          "ar": "قِس الأبيض والأسود"
        },
        "texte": {
          "fr": "Téléverse le code, ouvre le moniteur série et tiens le capteur à 5-10 mm d'une feuille blanche puis d'un ruban noir. Note les deux valeurs AO.",
          "ar": "ارفع الشفرة، وافتح الشاشة التسلسلية، وأمسك المستشعر على بعد 5 إلى 10 مم من ورقة بيضاء ثم من شريط أسود. سجّل قيمتي AO."
        },
        "image": "assets/images/projets/detecteur-noir-blanc/etape-3.jpg",
        "illustration": "assets/images/projets/detecteur-noir-blanc/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Régler le seuil",
          "ar": "اضبط العتبة"
        },
        "texte": {
          "fr": "Calcule (blanc + noir) / 2 et écris ce nombre dans SEUIL. Téléverse de nouveau.",
          "ar": "احسب (الأبيض + الأسود) / 2 واكتب هذا العدد في SEUIL. ارفع الشفرة من جديد."
        },
        "image": "assets/images/projets/detecteur-noir-blanc/etape-4.jpg",
        "illustration": "assets/images/projets/detecteur-noir-blanc/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Comparer avec DO",
          "ar": "قارن مع DO"
        },
        "texte": {
          "fr": "Tourne doucement le potentiomètre bleu du module : la petite LED du module et la valeur DO basculent à un autre endroit. DO est un seuil réglé à la main.",
          "ar": "أدر ببطء مقياس الجهد الأزرق في الوحدة: المصباح الصغير في الوحدة وقيمة DO يتغيران في موضع آخر. DO عتبة نضبطها باليد."
        },
        "image": "assets/images/projets/detecteur-noir-blanc/etape-5.jpg",
        "illustration": "assets/images/projets/detecteur-noir-blanc/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Détecteur noir ou blanc (capteur TCRT5000)\nconst int CAPTEUR_AO = A0;   // Valeur analogique : 0 à 1023\nconst int CAPTEUR_DO = 2;    // Valeur numérique : 0 ou 1\nconst int LED_VERTE = 9;\nconst int LED_ROUGE = 10;\nconst int SEUIL = 500;       // À remplacer par (blanc + noir) / 2\n\nvoid setup() {\n  pinMode(CAPTEUR_DO, INPUT);\n  pinMode(LED_VERTE, OUTPUT);\n  pinMode(LED_ROUGE, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int valeur = analogRead(CAPTEUR_AO);\n  int numerique = digitalRead(CAPTEUR_DO);\n  Serial.print(\"AO = \");\n  Serial.print(valeur);\n  Serial.print(\"   DO = \");\n  Serial.println(numerique);\n\n  if (valeur > SEUIL) {           // Peu de lumière renvoyée : surface noire\n    digitalWrite(LED_ROUGE, HIGH);\n    digitalWrite(LED_VERTE, LOW);\n  } else {                        // Beaucoup de lumière renvoyée : surface blanche\n    digitalWrite(LED_ROUGE, LOW);\n    digitalWrite(LED_VERTE, HIGH);\n  }\n  delay(100);\n}\n",
    "explications": [
      {
        "ligne": "analogRead(CAPTEUR_AO)",
        "texte": {
          "fr": "Le noir absorbe l'infrarouge : peu de lumière revient et la valeur AO est grande. Le blanc renvoie la lumière : la valeur est petite.",
          "ar": "الأسود يمتص الأشعة تحت الحمراء: يرتد قليل من الضوء فتكون قيمة AO كبيرة. الأبيض يعكس الضوء: فتكون القيمة صغيرة."
        }
      },
      {
        "ligne": "digitalRead(CAPTEUR_DO)",
        "texte": {
          "fr": "Le module compare lui-même AO à un seuil réglé avec sa vis bleue, et donne directement 0 ou 1.",
          "ar": "الوحدة تقارن بنفسها AO بعتبة مضبوطة ببرغيها الأزرق، وتعطي مباشرة 0 أو 1."
        }
      },
      {
        "ligne": "const int SEUIL = 500;",
        "texte": {
          "fr": "Le seuil sépare le noir du blanc. On le choisit au milieu des deux valeurs mesurées : c'est la calibration.",
          "ar": "العتبة تفصل الأسود عن الأبيض. نختارها في منتصف القيمتين المقاستين: هذه هي المعايرة."
        }
      },
      {
        "ligne": "if (valeur > SEUIL)",
        "texte": {
          "fr": "Au-dessus du seuil : noir, LED rouge. En dessous : blanc, LED verte.",
          "ar": "فوق العتبة: أسود، المصباح الأحمر. تحتها: أبيض، المصباح الأخضر."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510051539624961",
    "simulable": true,
    "simulationVariante": {
      "fr": "Dans la simulation, le capteur TCRT5000 est remplacé par un potentiomètre (lumière renvoyée) et un interrupteur (sortie DO).",
      "ar": "في المحاكاة، يُعوَّض المستشعر TCRT5000 بمقياس جهد (الضوء المنعكس) ومفتاح (المخرج DO)."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Les valeurs AO bougent à peine entre le noir et le blanc.",
          "ar": "قيم AO لا تتغير تقريبا بين الأسود والأبيض."
        },
        "solution": {
          "fr": "Le capteur est trop haut : rapproche-le à 5-10 mm de la surface. Évite aussi le soleil direct.",
          "ar": "المستشعر مرتفع جدا: قرّبه إلى 5 أو 10 مم من السطح. وتجنب أيضا أشعة الشمس المباشرة."
        }
      },
      {
        "probleme": {
          "fr": "Les LED font l'inverse (rouge sur le blanc).",
          "ar": "المصباحان يفعلان العكس (الأحمر فوق الأبيض)."
        },
        "solution": {
          "fr": "Certains modules donnent l'inverse : remplace > par < dans le test, ou échange les deux LED dans le code.",
          "ar": "بعض الوحدات تعطي العكس: عوّض > بـ < في الاختبار، أو بدّل المصباحين في الشفرة."
        }
      },
      {
        "probleme": {
          "fr": "DO ne change jamais.",
          "ar": "DO لا يتغير أبدا."
        },
        "solution": {
          "fr": "Tourne la vis bleue du module jusqu'à ce que sa petite LED change entre le noir et le blanc.",
          "ar": "أدر البرغي الأزرق في الوحدة حتى يتغير مصباحها الصغير بين الأسود والأبيض."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi la valeur AO est-elle grande sur le noir ?",
          "ar": "لماذا تكون قيمة AO كبيرة فوق الأسود؟"
        },
        "choix": [
          {
            "fr": "Le noir absorbe l'infrarouge",
            "ar": "الأسود يمتص الأشعة تحت الحمراء"
          },
          {
            "fr": "Le noir est chaud",
            "ar": "الأسود ساخن"
          },
          {
            "fr": "Le noir conduit le courant",
            "ar": "الأسود يوصل التيار"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Peu de lumière revient vers le capteur : sa sortie AO monte.",
          "ar": "يرتد قليل من الضوء نحو المستشعر: فيرتفع مخرجه AO."
        }
      },
      {
        "question": {
          "fr": "Quelle sortie donne seulement 0 ou 1 ?",
          "ar": "أي مخرج يعطي 0 أو 1 فقط؟"
        },
        "choix": [
          {
            "fr": "AO",
            "ar": "AO"
          },
          {
            "fr": "DO",
            "ar": "DO"
          },
          {
            "fr": "VCC",
            "ar": "VCC"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "DO est numérique (Digital Output). AO est analogique (Analog Output).",
          "ar": "DO رقمي (Digital Output). و AO تماثلي (Analog Output)."
        }
      },
      {
        "question": {
          "fr": "Blanc = 120 et noir = 880. Quel seuil choisir ?",
          "ar": "الأبيض = 120 والأسود = 880. أي عتبة نختار؟"
        },
        "choix": [
          {
            "fr": "120",
            "ar": "120"
          },
          {
            "fr": "500",
            "ar": "500"
          },
          {
            "fr": "880",
            "ar": "880"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "(120 + 880) / 2 = 500 : le seuil se place au milieu.",
          "ar": "(120 + 880) / 2 = 500: نضع العتبة في المنتصف."
        }
      },
      {
        "question": {
          "fr": "À quoi sert le potentiomètre bleu du module ?",
          "ar": "ما فائدة مقياس الجهد الأزرق في الوحدة؟"
        },
        "choix": [
          {
            "fr": "Régler le seuil de DO",
            "ar": "ضبط عتبة DO"
          },
          {
            "fr": "Régler la couleur",
            "ar": "ضبط اللون"
          },
          {
            "fr": "Allumer le module",
            "ar": "تشغيل الوحدة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Il règle à partir de quelle valeur la sortie DO bascule.",
          "ar": "يضبط القيمة التي يتغير عندها المخرج DO."
        }
      }
    ],
    "defi": {
      "fr": "Calibration automatique : au démarrage, la LED verte clignote 3 s (pose le capteur sur le blanc), puis la rouge 3 s (sur le noir). Le programme mesure les deux et calcule le seuil tout seul.",
      "ar": "معايرة تلقائية: عند التشغيل، يومض المصباح الأخضر 3 ثوان (ضع المستشعر فوق الأبيض)، ثم الأحمر 3 ثوان (فوق الأسود). يقيس البرنامج القيمتين ويحسب العتبة وحده."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/detecteur-noir-blanc/couverture.svg",
      "cablage": "assets/images/projets/detecteur-noir-blanc/cablage.svg",
      "resultat": "assets/images/projets/detecteur-noir-blanc/resultat.jpg"
    }
  },
  {
    "id": "alarme-proximite",
    "niveau": 2,
    "ordre": 3,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Alarme de proximité",
      "ar": "إنذار الاقتراب"
    },
    "resume": {
      "fr": "Comme une chauve-souris, l'Arduino « voit » avec le son : la LED et le buzzer réagissent selon la distance.",
      "ar": "مثل الخفاش، « يرى » الأردوينو بالصوت: المصباح والطنان يتفاعلان حسب المسافة."
    },
    "objectif": {
      "fr": "Mesurer une distance avec le HC-SR04, la ranger dans des zones avec if / else if, et commander un buzzer actif ou passif avec le même programme.",
      "ar": "قياس مسافة بالمستشعر HC-SR04، وتصنيفها في مناطق بواسطة if / else if، والتحكم في طنان نشيط أو خامل بنفس البرنامج."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 9
      }
    ],
    "connexions": [
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D8",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح"
        },
        "brocheComposant": "Cathode (-)",
        "brocheNom": {
          "fr": "Cathode (-)",
          "ar": "المهبط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D7",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher le capteur ultrason",
          "ar": "اربط المستشعر فوق الصوتي"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, Trig sur D9 et Echo sur D10.",
          "ar": "VCC بـ 5V، و GND بـ GND، و Trig بالمنفذ D9، و Echo بالمنفذ D10."
        },
        "image": "assets/images/projets/alarme-proximite/etape-1.jpg",
        "illustration": "assets/images/projets/alarme-proximite/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher la LED et le buzzer",
          "ar": "اربط المصباح والطنان"
        },
        "texte": {
          "fr": "LED sur D8 avec une résistance de 220 Ω. Buzzer : patte + sur D7, patte - au GND.",
          "ar": "المصباح على D8 مع مقاومة 220 أوم. الطنان: الرِّجل + بالمنفذ D7، والرِّجل - بـ GND."
        },
        "image": "assets/images/projets/alarme-proximite/etape-2.jpg",
        "illustration": "assets/images/projets/alarme-proximite/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Choisir le type de buzzer",
          "ar": "اختر نوع الطنان"
        },
        "texte": {
          "fr": "Dans le code, laisse BUZZER_ACTIF = true pour un buzzer actif, ou mets false pour un buzzer passif.",
          "ar": "في الشفرة، اترك BUZZER_ACTIF = true لطنان نشيط، أو ضع false لطنان خامل."
        },
        "image": "assets/images/projets/alarme-proximite/etape-3.jpg",
        "illustration": "assets/images/projets/alarme-proximite/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Vérifier la mesure",
          "ar": "تحقق من القياس"
        },
        "texte": {
          "fr": "Téléverse et ouvre le moniteur série. Place une boîte à 30 cm et vérifie la distance avec une règle.",
          "ar": "ارفع الشفرة وافتح الشاشة التسلسلية. ضع علبة على بعد 30 سم وتحقق من المسافة بمسطرة."
        },
        "image": "assets/images/projets/alarme-proximite/etape-4.jpg",
        "illustration": "assets/images/projets/alarme-proximite/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Traverser les zones",
          "ar": "اعبر المناطق"
        },
        "texte": {
          "fr": "Approche lentement ta main : plus de 50 cm calme, 20 à 50 cm la LED clignote, 10 à 20 cm la LED et le buzzer bipent, moins de 10 cm tout reste allumé.",
          "ar": "قرّب يدك ببطء: أكثر من 50 سم هدوء، من 20 إلى 50 سم يومض المصباح، من 10 إلى 20 سم يصفر الطنان مع المصباح، أقل من 10 سم يبقى كل شيء مشتغلا."
        },
        "image": "assets/images/projets/alarme-proximite/etape-5.jpg",
        "illustration": "assets/images/projets/alarme-proximite/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Alarme de proximité\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int LED = 8;\nconst int BUZZER = 7;\nconst bool BUZZER_ACTIF = true;    // false si ton buzzer est passif\nconst float VITESSE_SON = 0.034;   // cm par microseconde (float, pas int !)\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(LED, OUTPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(9600);\n}\n\n// Distance en cm, ou -1 si aucun écho (rien devant, ou plus de 5 m)\nfloat mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);                  // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000);   // Attente maximale : 30 ms\n  if (duree == 0) return -1;\n  return duree * VITESSE_SON / 2;            // Aller-retour : on divise par 2\n}\n\n// Le même programme marche avec les deux sortes de buzzer\nvoid sonOn() {\n  if (BUZZER_ACTIF) digitalWrite(BUZZER, HIGH);   // Actif : il suffit de l'alimenter\n  else tone(BUZZER, 1000);                         // Passif : on lui envoie 1000 Hz\n}\n\nvoid sonOff() {\n  if (BUZZER_ACTIF) digitalWrite(BUZZER, LOW);\n  else noTone(BUZZER);\n}\n\nvoid bip(int duree) {\n  sonOn();\n  delay(duree);\n  sonOff();\n}\n\nvoid loop() {\n  float d = mesurerDistance();\n  Serial.print(\"Distance : \");\n  Serial.println(d);\n\n  if (d < 0 || d > 50) {           // Zone calme\n    sonOff();\n    digitalWrite(LED, LOW);\n    delay(200);\n  } else if (d > 20) {             // 20 à 50 cm : attention\n    sonOff();\n    digitalWrite(LED, HIGH);\n    delay(300);\n    digitalWrite(LED, LOW);\n    delay(300);\n  } else if (d > 10) {             // 10 à 20 cm : alerte\n    digitalWrite(LED, HIGH);\n    bip(100);\n    digitalWrite(LED, LOW);\n    delay(150);\n  } else {                         // Moins de 10 cm : danger\n    digitalWrite(LED, HIGH);\n    sonOn();\n    delay(100);\n  }\n}\n",
    "explications": [
      {
        "ligne": "const float VITESSE_SON = 0.034;",
        "texte": {
          "fr": "Le type float garde les chiffres après la virgule. Avec int, 0.034 deviendrait 0 et toutes les distances vaudraient 0.",
          "ar": "النوع float يحتفظ بالأرقام بعد الفاصلة. مع int تصبح 0.034 صفرا، وتصبح كل المسافات 0."
        }
      },
      {
        "ligne": "pulseIn(ECHO, HIGH, 30000)",
        "texte": {
          "fr": "Mesure la durée de l'écho en microsecondes. Le 3e nombre est l'attente maximale (30 ms) : sans lui, le programme pourrait rester bloqué une seconde entière quand rien ne renvoie l'écho.",
          "ar": "تقيس مدة الصدى بالميكرو ثانية. العدد الثالث هو مدة الانتظار القصوى (30 ميلي ثانية): بدونه قد يبقى البرنامج متوقفا ثانية كاملة عندما لا يرتد أي صدى."
        }
      },
      {
        "ligne": "const bool BUZZER_ACTIF = true;",
        "texte": {
          "fr": "Un buzzer actif sonne dès qu'on l'alimente (digitalWrite). Un passif a besoin d'une fréquence (tone). Cette constante choisit la bonne méthode dans sonOn() et sonOff().",
          "ar": "الطنان النشيط يصفر بمجرد تزويده بالتيار (digitalWrite). أما الخامل فيحتاج إلى تردد (tone). هذا الثابت يختار الطريقة الصحيحة في sonOn() و sonOff()."
        }
      },
      {
        "ligne": "} else if (d > 20) {",
        "texte": {
          "fr": "Les conditions sont testées dans l'ordre : on arrive ici seulement si d est entre 0 et 50. Donc cette zone va de 20 à 50 cm.",
          "ar": "الشروط تُختبر بالترتيب: لا نصل إلى هنا إلا إذا كانت d بين 0 و 50. إذن هذه المنطقة من 20 إلى 50 سم."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510279361683457",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La distance vaut toujours -1.",
          "ar": "المسافة دائما -1."
        },
        "solution": {
          "fr": "Trig et Echo sont sûrement inversés, ou le capteur n'est pas alimenté en 5V.",
          "ar": "على الأرجح Trig و Echo معكوسان، أو المستشعر غير مغذى بـ 5V."
        }
      },
      {
        "probleme": {
          "fr": "La distance vaut toujours 0.",
          "ar": "المسافة دائما 0."
        },
        "solution": {
          "fr": "Vérifie que VITESSE_SON est bien déclarée en float : en int, 0.034 devient 0.",
          "ar": "تحقق من أن VITESSE_SON معرّف فعلا بالنوع float: مع int تصبح 0.034 صفرا."
        }
      },
      {
        "probleme": {
          "fr": "Le buzzer fait un clic mais ne sonne pas.",
          "ar": "الطنان يصدر طقة لكنه لا يصفر."
        },
        "solution": {
          "fr": "C'est un buzzer passif : mets BUZZER_ACTIF à false.",
          "ar": "إنه طنان خامل: ضع BUZZER_ACTIF على false."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi VITESSE_SON doit-elle être un float ?",
          "ar": "لماذا يجب أن يكون VITESSE_SON من نوع float؟"
        },
        "choix": [
          {
            "fr": "Pour garder 0.034 et ne pas obtenir 0",
            "ar": "للاحتفاظ بـ 0.034 وعدم الحصول على 0"
          },
          {
            "fr": "Pour aller plus vite",
            "ar": "للحصول على سرعة أكبر"
          },
          {
            "fr": "Parce que le son flotte",
            "ar": "لأن الصوت يطفو"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Un int ne garde que la partie entière : 0.034 deviendrait 0.",
          "ar": "النوع int لا يحتفظ إلا بالجزء الصحيح: 0.034 تصبح 0."
        }
      },
      {
        "question": {
          "fr": "À quoi sert le 30000 dans pulseIn ?",
          "ar": "ما فائدة العدد 30000 في pulseIn؟"
        },
        "choix": [
          {
            "fr": "À limiter l'attente à 30 ms",
            "ar": "تحديد مدة الانتظار في 30 ميلي ثانية"
          },
          {
            "fr": "À mesurer 30 m",
            "ar": "قياس 30 مترا"
          },
          {
            "fr": "À émettre 30000 ultrasons",
            "ar": "إصدار 30000 موجة فوق صوتية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans écho, pulseIn abandonne après 30 ms et renvoie 0 : le programme ne reste pas bloqué.",
          "ar": "بدون صدى، تتوقف pulseIn بعد 30 ميلي ثانية وتعيد 0: فلا يبقى البرنامج متوقفا."
        }
      },
      {
        "question": {
          "fr": "Avec un buzzer passif, quelle fonction le fait sonner ?",
          "ar": "مع طنان خامل، ما الدالة التي تجعله يصفر؟"
        },
        "choix": [
          {
            "fr": "digitalWrite(BUZZER, HIGH)",
            "ar": "digitalWrite(BUZZER, HIGH)"
          },
          {
            "fr": "tone(BUZZER, 1000)",
            "ar": "tone(BUZZER, 1000)"
          },
          {
            "fr": "analogRead(BUZZER)",
            "ar": "analogRead(BUZZER)"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Le passif n'a pas d'oscillateur : il faut lui envoyer une fréquence avec tone().",
          "ar": "الخامل ليس له مذبذب: يجب أن نرسل له ترددا بالدالة tone()."
        }
      },
      {
        "question": {
          "fr": "La distance mesurée est 15 cm. Que se passe-t-il ?",
          "ar": "المسافة المقاسة 15 سم. ماذا يحدث؟"
        },
        "choix": [
          {
            "fr": "Rien",
            "ar": "لا شيء"
          },
          {
            "fr": "La LED clignote seule",
            "ar": "يومض المصباح وحده"
          },
          {
            "fr": "La LED et le buzzer bipent",
            "ar": "يصفر الطنان مع المصباح"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "15 cm est entre 10 et 20 cm : c'est la zone d'alerte.",
          "ar": "15 سم بين 10 و 20 سم: إنها منطقة التنبيه."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un bouton « silence » : un appui coupe le buzzer pendant 10 secondes, mais la LED continue de prévenir.",
      "ar": "أضف زر « صمت »: ضغطة توقف الطنان مدة 10 ثوان، لكن المصباح يستمر في التنبيه."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/alarme-proximite/couverture.svg",
      "cablage": "assets/images/projets/alarme-proximite/cablage.svg",
      "resultat": "assets/images/projets/alarme-proximite/resultat.jpg"
    }
  },
  {
    "id": "alarme-recul",
    "niveau": 2,
    "ordre": 4,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Radar de recul",
      "ar": "رادار الرجوع إلى الخلف"
    },
    "resume": {
      "fr": "Le bip de recul des voitures : plus l'obstacle est proche, plus ça bipe vite.",
      "ar": "صفير الرجوع في السيارات: كلما اقترب العائق، تسارع الصفير."
    },
    "objectif": {
      "fr": "Mesurer une distance avec le capteur ultrason HC-SR04 et transformer cette distance en signal sonore.",
      "ar": "قياس مسافة بواسطة المستشعر فوق الصوتي HC-SR04 وتحويل هذه المسافة إلى إشارة صوتية."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 6
      }
    ],
    "connexions": [
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D8",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Buzzer",
        "nom": {
          "fr": "Buzzer",
          "ar": "الطنان"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher le capteur ultrason",
          "ar": "اربط المستشعر فوق الصوتي"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, Trig sur la broche 9 et Echo sur la broche 10.",
          "ar": "VCC بـ 5V، و GND بـ GND، و Trig بالمنفذ 9، و Echo بالمنفذ 10."
        },
        "image": "assets/images/projets/alarme-recul/etape-1.jpg",
        "illustration": "assets/images/projets/alarme-recul/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le buzzer",
          "ar": "اربط الطنان"
        },
        "texte": {
          "fr": "La patte + (la plus longue) sur la broche 8, la patte - au GND.",
          "ar": "الرِّجل + (الأطول) بالمنفذ 8، والرِّجل - بـ GND."
        },
        "image": "assets/images/projets/alarme-recul/etape-2.jpg",
        "illustration": "assets/images/projets/alarme-recul/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Tester la mesure",
          "ar": "جرّب القياس"
        },
        "texte": {
          "fr": "Téléverse le code et ouvre le moniteur série : approche ta main et vérifie que la distance change.",
          "ar": "ارفع الشفرة وافتح الشاشة التسلسلية: قرّب يدك وتحقق من تغير المسافة."
        },
        "image": "assets/images/projets/alarme-recul/etape-3.jpg",
        "illustration": "assets/images/projets/alarme-recul/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Tester l'alarme",
          "ar": "جرّب الإنذار"
        },
        "texte": {
          "fr": "Entre 10 et 100 cm, le buzzer bipe de plus en plus vite. Sous 10 cm, il sonne en continu.",
          "ar": "بين 10 و100 سم، يصفر الطنان بسرعة متزايدة. تحت 10 سم، يصفر بشكل متواصل."
        },
        "image": "assets/images/projets/alarme-recul/etape-4.jpg",
        "illustration": "assets/images/projets/alarme-recul/etape-4.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Radar de recul\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int BUZZER = 8;   // Buzzer actif\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(9600);\n}\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.print(\"Distance : \");\n  Serial.print(distance);\n  Serial.println(\" cm\");\n\n  if (distance < 0 || distance > 100) {\n    digitalWrite(BUZZER, LOW);      // Rien de proche : silence\n    delay(100);\n  } else if (distance < 10) {\n    digitalWrite(BUZZER, HIGH);     // Danger : son continu\n    delay(100);\n  } else {\n    digitalWrite(BUZZER, HIGH);     // Bip court\n    delay(50);\n    digitalWrite(BUZZER, LOW);\n    delay(distance * 10);           // Pause proportionnelle à la distance\n  }\n}\n",
    "explications": [
      {
        "ligne": "digitalWrite(TRIG, HIGH); ... delayMicroseconds(10);",
        "texte": {
          "fr": "On envoie une impulsion de 10 microsecondes : le capteur émet alors un ultrason.",
          "ar": "نرسل نبضة مدتها 10 ميكرو ثانية: يُصدر المستشعر عندها موجة فوق صوتية."
        }
      },
      {
        "ligne": "pulseIn(ECHO, HIGH, 30000)",
        "texte": {
          "fr": "Mesure le temps de l'aller-retour de l'ultrason (maximum 30 ms).",
          "ar": "تقيس زمن ذهاب وإياب الموجة فوق الصوتية (30 ميلي ثانية كحد أقصى)."
        }
      },
      {
        "ligne": "duree * 0.034 / 2",
        "texte": {
          "fr": "Le son parcourt 0,034 cm par microseconde. On divise par 2 car c'est un aller-retour.",
          "ar": "يقطع الصوت 0,034 سم في كل ميكرو ثانية. نقسم على 2 لأنه ذهاب وإياب."
        }
      },
      {
        "ligne": "delay(distance * 10);",
        "texte": {
          "fr": "Plus l'obstacle est loin, plus la pause entre deux bips est longue.",
          "ar": "كلما ابتعد العائق، طالت الاستراحة بين صفيرين."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510381710062593",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "La distance affichée est toujours -1.",
          "ar": "المسافة المعروضة دائما -1."
        },
        "solution": {
          "fr": "Trig et Echo sont sûrement inversés, ou le capteur n'est pas alimenté en 5 V.",
          "ar": "على الأرجح المنفذان Trig و Echo معكوسان، أو المستشعر غير مغذى بـ 5 فولت."
        }
      },
      {
        "probleme": {
          "fr": "Le buzzer ne fait aucun bruit.",
          "ar": "الطنان لا يصدر أي صوت."
        },
        "solution": {
          "fr": "Vérifie son sens. Si c'est un buzzer passif, remplace digitalWrite par tone(BUZZER, 1000).",
          "ar": "تحقق من اتجاهه. إذا كان طنانا خاملا، عوّض digitalWrite بـ tone(BUZZER, 1000)."
        }
      },
      {
        "probleme": {
          "fr": "Les mesures sautent beaucoup.",
          "ar": "القياسات غير مستقرة."
        },
        "solution": {
          "fr": "Vise une surface plate et dure. Les tissus et objets en biais renvoient mal l'écho.",
          "ar": "صوّب نحو سطح مستو وصلب. الأقمشة والأجسام المائلة تعكس الصدى بشكل سيء."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Sur quel principe fonctionne le HC-SR04 ?",
          "ar": "على أي مبدأ يشتغل المستشعر HC-SR04؟"
        },
        "choix": [
          {
            "fr": "La lumière",
            "ar": "الضوء"
          },
          {
            "fr": "L'écho d'un ultrason",
            "ar": "صدى موجة فوق صوتية"
          },
          {
            "fr": "Le magnétisme",
            "ar": "المغناطيسية"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Il émet un son très aigu et mesure le temps que met l'écho à revenir.",
          "ar": "يُصدر صوتا حادا جدا ويقيس الزمن الذي يستغرقه الصدى للعودة."
        }
      },
      {
        "question": {
          "fr": "Pourquoi divise-t-on la durée par 2 ?",
          "ar": "لماذا نقسم المدة على 2؟"
        },
        "choix": [
          {
            "fr": "Parce que le son fait un aller-retour",
            "ar": "لأن الصوت يقوم بذهاب وإياب"
          },
          {
            "fr": "Pour convertir en mètres",
            "ar": "للتحويل إلى أمتار"
          },
          {
            "fr": "Pour aller plus vite",
            "ar": "للحصول على السرعة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La durée mesurée correspond au trajet aller ET retour.",
          "ar": "المدة المقاسة توافق مسار الذهاب والإياب معا."
        }
      },
      {
        "question": {
          "fr": "Que signifie « else if » ?",
          "ar": "ماذا تعني « else if »؟"
        },
        "choix": [
          {
            "fr": "Sinon, si...",
            "ar": "وإلا، إذا..."
          },
          {
            "fr": "Toujours",
            "ar": "دائما"
          },
          {
            "fr": "Répéter",
            "ar": "كرر"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "else if teste une nouvelle condition quand la précédente est fausse.",
          "ar": "تختبر else if شرطا جديدا عندما يكون الشرط السابق خاطئا."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute 3 LED (verte, orange, rouge) qui indiquent la zone : loin, proche, danger.",
      "ar": "أضف 3 مصابيح (أخضر، برتقالي، أحمر) تبين المنطقة: بعيد، قريب، خطر."
    },
    "points": 100,
    "images": {
      "couverture": "assets/images/projets/alarme-recul/couverture.svg",
      "cablage": "assets/images/projets/alarme-recul/cablage.svg",
      "resultat": "assets/images/projets/alarme-recul/resultat.jpg"
    }
  },
  {
    "id": "telemetre-lcd",
    "niveau": 2,
    "ordre": 5,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Télémètre à écran LCD",
      "ar": "جهاز قياس المسافة بشاشة LCD"
    },
    "resume": {
      "fr": "Un mètre électronique : la distance s'affiche sur un écran, sans ordinateur.",
      "ar": "متر إلكتروني: المسافة تظهر على شاشة، بدون حاسوب."
    },
    "objectif": {
      "fr": "Utiliser une bibliothèque, piloter un écran LCD I2C (position du curseur, effacement d'une ligne) et afficher un nombre à virgule.",
      "ar": "استعمال مكتبة، والتحكم في شاشة LCD بواجهة I2C (موضع المؤشر، ومسح سطر)، وعرض عدد عشري."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "lcd-i2c",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 10
      }
    ],
    "connexions": [
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "SDA",
        "brocheNom": {
          "fr": "SDA",
          "ar": "SDA"
        },
        "brocheCarte": "A4",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "SCL",
        "brocheNom": {
          "fr": "SCL",
          "ar": "SCL"
        },
        "brocheCarte": "A5",
        "couleur": "#9333ea",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Installer la bibliothèque",
          "ar": "ثبّت المكتبة"
        },
        "texte": {
          "fr": "Dans l'IDE : Outils → Gérer les bibliothèques, cherche « LiquidCrystal I2C » et installe-la.",
          "ar": "في البرنامج: من قائمة « Outils » اختر « Gérer les bibliothèques »، ابحث عن « LiquidCrystal I2C » ثم ثبّتها."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-1.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher l'écran",
          "ar": "اربط الشاشة"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, SDA sur A4 et SCL sur A5. Utilise la ligne + de la breadboard pour partager le 5V avec le capteur.",
          "ar": "VCC بـ 5V، و GND بـ GND، و SDA بالمنفذ A4، و SCL بالمنفذ A5. استعمل الخط + في لوحة التجارب لتقاسم 5V مع المستشعر."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-2.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le capteur ultrason",
          "ar": "اربط المستشعر فوق الصوتي"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, Trig sur D9 et Echo sur D10.",
          "ar": "VCC بـ 5V، و GND بـ GND، و Trig بالمنفذ D9، و Echo بالمنفذ D10."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-3.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Téléverser",
          "ar": "ارفع الشفرة"
        },
        "texte": {
          "fr": "Téléverse le code. La ligne du haut affiche « Telemetre ».",
          "ar": "ارفع الشفرة. يعرض السطر العلوي الكلمة « Telemetre »."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-4.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Régler l'affichage",
          "ar": "اضبط العرض"
        },
        "texte": {
          "fr": "Si l'écran est éclairé mais vide, tourne la vis bleue au dos. S'il reste vide, remplace 0x27 par 0x3F dans le code.",
          "ar": "إذا كانت الشاشة مضيئة لكن فارغة، أدر البرغي الأزرق خلفها. إذا بقيت فارغة، عوّض 0x27 بـ 0x3F في الشفرة."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-5.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Mesurer des objets",
          "ar": "قِس أشياء"
        },
        "texte": {
          "fr": "Mesure la largeur de la table, la distance jusqu'au mur… et compare avec un mètre ruban.",
          "ar": "قِس عرض الطاولة، والمسافة حتى الجدار… وقارن مع شريط القياس."
        },
        "image": "assets/images/projets/telemetre-lcd/etape-6.jpg",
        "illustration": "assets/images/projets/telemetre-lcd/etape-6.svg"
      }
    ],
    "bibliotheques": [
      "LiquidCrystal I2C"
    ],
    "code": "// Télémètre à écran LCD\n#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);   // Adresse 0x27 (ou 0x3F), 16 colonnes, 2 lignes\n\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst float VITESSE_SON = 0.034;      // cm par microseconde\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);                // Colonne 0, ligne 0 (en haut)\n  lcd.print(\"Telemetre\");             // Pas d'accents sur l'écran LCD\n}\n\n// Distance en cm, ou -1 si aucun écho (rien devant, ou plus de 5 m)\nfloat mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);                  // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000);   // Attente maximale : 30 ms\n  if (duree == 0) return -1;\n  return duree * VITESSE_SON / 2;            // Aller-retour : on divise par 2\n}\n\nvoid loop() {\n  float d = mesurerDistance();\n\n  lcd.setCursor(0, 1);                // Ligne du bas\n  lcd.print(\"                \");      // 16 espaces : efface l'ancien texte\n  lcd.setCursor(0, 1);\n  if (d < 0) {\n    lcd.print(\"Hors de portee\");\n  } else {\n    lcd.print(d, 1);                  // 1 chiffre après la virgule\n    lcd.print(\" cm\");\n  }\n  delay(300);\n}\n",
    "explications": [
      {
        "ligne": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
        "texte": {
          "fr": "Crée l'objet lcd : adresse I2C de l'écran, nombre de colonnes et de lignes.",
          "ar": "تُنشئ الكائن lcd: عنوان الشاشة في I2C، وعدد الأعمدة والأسطر."
        }
      },
      {
        "ligne": "lcd.setCursor(0, 1);",
        "texte": {
          "fr": "Place le curseur. Attention : la colonne d'abord, puis la ligne. Les deux commencent à 0.",
          "ar": "تضع المؤشر. انتبه: العمود أولا ثم السطر. وكلاهما يبدأ من 0."
        }
      },
      {
        "ligne": "lcd.print(\"                \");",
        "texte": {
          "fr": "L'écran garde les anciens caractères. Si on écrit 9.5 après 120.3, il resterait « 9.5.3 ». On efface donc la ligne avec 16 espaces.",
          "ar": "الشاشة تحتفظ بالحروف القديمة. إذا كتبنا 9.5 بعد 120.3 فسيبقى « 9.5.3 ». لذلك نمسح السطر بـ 16 فراغا."
        }
      },
      {
        "ligne": "lcd.print(d, 1);",
        "texte": {
          "fr": "Affiche le nombre avec 1 chiffre après la virgule (par exemple 23.4).",
          "ar": "تعرض العدد برقم واحد بعد الفاصلة (مثلا 23.4)."
        }
      },
      {
        "ligne": "pulseIn(ECHO, HIGH, 30000)",
        "texte": {
          "fr": "Mesure la durée de l'écho en microsecondes. Le 3e nombre est l'attente maximale (30 ms) : sans lui, le programme pourrait rester bloqué une seconde entière quand rien ne renvoie l'écho.",
          "ar": "تقيس مدة الصدى بالميكرو ثانية. العدد الثالث هو مدة الانتظار القصوى (30 ميلي ثانية): بدونه قد يبقى البرنامج متوقفا ثانية كاملة عندما لا يرتد أي صدى."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510470324191233",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "L'écran est éclairé mais n'affiche rien.",
          "ar": "الشاشة مضيئة لكنها لا تعرض شيئا."
        },
        "solution": {
          "fr": "Tourne la vis du contraste au dos, puis essaie l'adresse 0x3F à la place de 0x27.",
          "ar": "أدر برغي التباين خلفها، ثم جرّب العنوان 0x3F بدل 0x27."
        }
      },
      {
        "probleme": {
          "fr": "L'écran affiche des carrés ou des signes bizarres.",
          "ar": "الشاشة تعرض مربعات أو رموزا غريبة."
        },
        "solution": {
          "fr": "N'écris pas de lettres accentuées : l'écran ne les connaît pas.",
          "ar": "لا تكتب حروفا منبورة ولا حروفا عربية: الشاشة لا تعرفها."
        }
      },
      {
        "probleme": {
          "fr": "Erreur « LiquidCrystal_I2C.h: No such file » à la compilation.",
          "ar": "خطأ « LiquidCrystal_I2C.h: No such file » عند الترجمة."
        },
        "solution": {
          "fr": "La bibliothèque n'est pas installée : refais l'étape 1.",
          "ar": "المكتبة غير مثبتة: أعد الخطوة 1."
        }
      },
      {
        "probleme": {
          "fr": "Des chiffres restent à la fin du nombre.",
          "ar": "تبقى أرقام في نهاية العدد."
        },
        "solution": {
          "fr": "Vérifie que la ligne est bien effacée avec 16 espaces avant d'écrire la distance.",
          "ar": "تحقق من أن السطر يُمسح فعلا بـ 16 فراغا قبل كتابة المسافة."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Sur quelles broches de l'Uno se branche le bus I2C ?",
          "ar": "بأي منافذ أونو يُربط ناقل I2C؟"
        },
        "choix": [
          {
            "fr": "D0 et D1",
            "ar": "D0 و D1"
          },
          {
            "fr": "A4 (SDA) et A5 (SCL)",
            "ar": "A4 (SDA) و A5 (SCL)"
          },
          {
            "fr": "D9 et D10",
            "ar": "D9 و D10"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Sur l'Uno, SDA est sur A4 et SCL sur A5.",
          "ar": "في أونو، SDA على A4 و SCL على A5."
        }
      },
      {
        "question": {
          "fr": "Que fait lcd.setCursor(0, 1) ?",
          "ar": "ماذا تفعل lcd.setCursor(0, 1)؟"
        },
        "choix": [
          {
            "fr": "Place le curseur au début de la 2e ligne",
            "ar": "تضع المؤشر في بداية السطر الثاني"
          },
          {
            "fr": "Efface l'écran",
            "ar": "تمسح الشاشة"
          },
          {
            "fr": "Allume l'écran",
            "ar": "تشغّل الشاشة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Colonne 0, ligne 1 : la numérotation commence à 0, donc c'est la ligne du bas.",
          "ar": "العمود 0، السطر 1: الترقيم يبدأ من 0، إذن إنه السطر السفلي."
        }
      },
      {
        "question": {
          "fr": "Pourquoi écrire 16 espaces avant la distance ?",
          "ar": "لماذا نكتب 16 فراغا قبل المسافة؟"
        },
        "choix": [
          {
            "fr": "Pour effacer les anciens chiffres",
            "ar": "لمسح الأرقام القديمة"
          },
          {
            "fr": "Pour centrer le texte",
            "ar": "لتوسيط النص"
          },
          {
            "fr": "Pour économiser l'énergie",
            "ar": "لتوفير الطاقة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "L'écran n'efface rien tout seul : un nombre plus court laisserait des restes du précédent.",
          "ar": "الشاشة لا تمسح شيئا وحدها: العدد الأقصر يترك بقايا من العدد السابق."
        }
      },
      {
        "question": {
          "fr": "L'écran n'affiche rien avec 0x27. Que faire ?",
          "ar": "الشاشة لا تعرض شيئا مع 0x27. ماذا نفعل؟"
        },
        "choix": [
          {
            "fr": "Essayer l'adresse 0x3F",
            "ar": "تجربة العنوان 0x3F"
          },
          {
            "fr": "Changer de câble USB",
            "ar": "تغيير كابل USB"
          },
          {
            "fr": "Brancher SDA sur D2",
            "ar": "ربط SDA بـ D2"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Selon le fabricant, le module I2C répond à 0x27 ou à 0x3F.",
          "ar": "حسب الصانع، تجيب وحدة I2C على العنوان 0x27 أو 0x3F."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute une barre de progression sur la ligne du haut : un caractère plein (lcd.write(255)) par tranche de 10 cm, jusqu'à 16.",
      "ar": "أضف شريط تقدم في السطر العلوي: حرف ممتلئ (lcd.write(255)) لكل 10 سم، حتى 16 حرفا."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/telemetre-lcd/couverture.svg",
      "cablage": "assets/images/projets/telemetre-lcd/cablage.svg",
      "resultat": "assets/images/projets/telemetre-lcd/resultat.jpg"
    }
  },
  {
    "id": "barriere-servo",
    "niveau": 2,
    "ordre": 6,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Barrière automatique",
      "ar": "الحاجز الأوتوماتيكي"
    },
    "resume": {
      "fr": "Une barrière de parking qui se lève toute seule quand une voiture arrive.",
      "ar": "حاجز موقف سيارات يرتفع لوحده عندما تصل سيارة."
    },
    "objectif": {
      "fr": "Commander un servomoteur à un angle précis grâce à la bibliothèque Servo, déclenché par le capteur ultrason.",
      "ar": "التحكم في محرك سيرفو بزاوية محددة بواسطة مكتبة Servo، انطلاقا من المستشعر فوق الصوتي."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "servo-sg90",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 7
      }
    ],
    "connexions": [
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Rouge (VCC)",
        "brocheNom": {
          "fr": "Rouge (VCC)",
          "ar": "الأحمر (VCC)"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Marron (GND)",
        "brocheNom": {
          "fr": "Marron (GND)",
          "ar": "البني (GND)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Orange (signal)",
        "brocheNom": {
          "fr": "Orange (signal)",
          "ar": "البرتقالي (الإشارة)"
        },
        "brocheCarte": "D6",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Préparer la barrière",
          "ar": "جهّز الحاجز"
        },
        "texte": {
          "fr": "Colle un bâtonnet (ou une paille) sur le bras du servo : ce sera la barrière.",
          "ar": "الصق عودا (أو مصاصة) على ذراع السيرفو: سيكون هو الحاجز."
        },
        "image": "assets/images/projets/barriere-servo/etape-1.jpg",
        "illustration": "assets/images/projets/barriere-servo/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le servo",
          "ar": "اربط السيرفو"
        },
        "texte": {
          "fr": "Fil marron au GND, fil rouge au 5V, fil orange sur la broche 6.",
          "ar": "السلك البني بـ GND، والأحمر بـ 5V، والبرتقالي بالمنفذ 6."
        },
        "image": "assets/images/projets/barriere-servo/etape-2.jpg",
        "illustration": "assets/images/projets/barriere-servo/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le capteur",
          "ar": "اربط المستشعر"
        },
        "texte": {
          "fr": "Comme dans le radar de recul : Trig sur 9, Echo sur 10. Utilise la ligne + de la breadboard pour partager le 5V.",
          "ar": "كما في رادار الرجوع: Trig بالمنفذ 9 و Echo بالمنفذ 10. استعمل الخط + في لوحة التجارب لتقاسم 5V."
        },
        "image": "assets/images/projets/barriere-servo/etape-3.jpg",
        "illustration": "assets/images/projets/barriere-servo/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Programmer",
          "ar": "برمج"
        },
        "texte": {
          "fr": "La bibliothèque Servo est déjà installée avec l'IDE Arduino. Téléverse le code.",
          "ar": "مكتبة Servo مثبتة مسبقا مع برنامج Arduino IDE. ارفع الشفرة."
        },
        "image": "assets/images/projets/barriere-servo/etape-4.jpg",
        "illustration": "assets/images/projets/barriere-servo/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Simuler une voiture",
          "ar": "حاكِ وصول سيارة"
        },
        "texte": {
          "fr": "Approche une petite voiture ou ta main à moins de 15 cm : la barrière se lève 3 secondes puis redescend.",
          "ar": "قرّب سيارة صغيرة أو يدك لأقل من 15 سم: يرتفع الحاجز 3 ثوان ثم ينزل."
        },
        "image": "assets/images/projets/barriere-servo/etape-5.jpg",
        "illustration": "assets/images/projets/barriere-servo/etape-5.svg"
      }
    ],
    "bibliotheques": [
      "Servo"
    ],
    "code": "// Barrière automatique\n#include <Servo.h>\n\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int PIN_SERVO = 6;\nconst int FERMEE = 0;     // Angle barrière baissée\nconst int OUVERTE = 90;   // Angle barrière levée\n\nServo barriere;\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  barriere.attach(PIN_SERVO);\n  barriere.write(FERMEE);\n  Serial.begin(9600);\n}\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.println(distance);\n\n  if (distance > 0 && distance < 15) {   // Une voiture arrive\n    barriere.write(OUVERTE);\n    delay(3000);                         // Laisser passer\n    barriere.write(FERMEE);\n    delay(1000);\n  }\n  delay(100);\n}\n",
    "explications": [
      {
        "ligne": "#include <Servo.h>",
        "texte": {
          "fr": "On importe la bibliothèque qui sait commander les servomoteurs.",
          "ar": "نستورد المكتبة التي تتحكم في محركات السيرفو."
        }
      },
      {
        "ligne": "Servo barriere;",
        "texte": {
          "fr": "On crée un objet nommé « barriere » qui représente notre servo.",
          "ar": "ننشئ كائنا اسمه « barriere » يمثل السيرفو."
        }
      },
      {
        "ligne": "barriere.attach(PIN_SERVO);",
        "texte": {
          "fr": "On indique sur quelle broche est branché le fil de signal.",
          "ar": "نحدد المنفذ الموصول به سلك الإشارة."
        }
      },
      {
        "ligne": "barriere.write(OUVERTE);",
        "texte": {
          "fr": "Le servo tourne jusqu'à l'angle demandé (ici 90°).",
          "ar": "يدور السيرفو إلى الزاوية المطلوبة (هنا 90 درجة)."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510562419585025",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Le servo tremble ou l'Arduino redémarre.",
          "ar": "السيرفو يرتجف أو الأردوينو يعيد التشغيل."
        },
        "solution": {
          "fr": "Le servo consomme trop : utilise un câble USB court et de bonne qualité, ou une alimentation externe 5 V.",
          "ar": "السيرفو يستهلك كثيرا: استعمل كابل USB قصيرا وجيدا، أو تغذية خارجية 5 فولت."
        }
      },
      {
        "probleme": {
          "fr": "La barrière s'ouvre dans le mauvais sens.",
          "ar": "الحاجز يُفتح في الاتجاه الخاطئ."
        },
        "solution": {
          "fr": "Inverse les angles : FERMEE = 90 et OUVERTE = 0, ou remonte le bras autrement.",
          "ar": "اعكس الزوايا: FERMEE = 90 و OUVERTE = 0، أو أعد تركيب الذراع."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Entre quels angles tourne un servo SG90 ?",
          "ar": "بين أي زاويتين يدور سيرفو SG90؟"
        },
        "choix": [
          {
            "fr": "0° et 90°",
            "ar": "0 و90 درجة"
          },
          {
            "fr": "0° et 180°",
            "ar": "0 و180 درجة"
          },
          {
            "fr": "0° et 360°",
            "ar": "0 و360 درجة"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Un servo standard se positionne entre 0° et 180°.",
          "ar": "السيرفو العادي يتموضع بين 0 و180 درجة."
        }
      },
      {
        "question": {
          "fr": "À quoi sert #include <Servo.h> ?",
          "ar": "ما فائدة #include <Servo.h>؟"
        },
        "choix": [
          {
            "fr": "À importer une bibliothèque",
            "ar": "استيراد مكتبة"
          },
          {
            "fr": "À déclarer une broche",
            "ar": "تعريف منفذ"
          },
          {
            "fr": "À afficher un message",
            "ar": "عرض رسالة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une bibliothèque contient du code prêt à l'emploi.",
          "ar": "المكتبة تحتوي على شفرة جاهزة للاستعمال."
        }
      },
      {
        "question": {
          "fr": "Quel fil du servo transporte le signal ?",
          "ar": "أي سلك في السيرفو ينقل الإشارة؟"
        },
        "choix": [
          {
            "fr": "Marron",
            "ar": "البني"
          },
          {
            "fr": "Rouge",
            "ar": "الأحمر"
          },
          {
            "fr": "Orange",
            "ar": "البرتقالي"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "Marron = GND, rouge = 5V, orange = signal.",
          "ar": "البني = GND، الأحمر = 5V، البرتقالي = الإشارة."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un feu (LED verte et rouge) : vert quand la barrière est levée, rouge quand elle est baissée.",
      "ar": "أضف إشارة (مصباح أخضر وأحمر): أخضر عندما يكون الحاجز مرفوعا، وأحمر عندما يكون منخفضا."
    },
    "points": 105,
    "images": {
      "couverture": "assets/images/projets/barriere-servo/couverture.svg",
      "cablage": "assets/images/projets/barriere-servo/cablage.svg",
      "resultat": "assets/images/projets/barriere-servo/resultat.jpg"
    }
  },
  {
    "id": "thermometre-lcd",
    "niveau": 2,
    "ordre": 7,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Thermomètre à écran",
      "ar": "ميزان الحرارة بشاشة"
    },
    "resume": {
      "fr": "Affiche la température et l'humidité sur un écran LCD.",
      "ar": "اعرض درجة الحرارة والرطوبة على شاشة LCD."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "dht11",
        "quantite": 1
      },
      {
        "id": "lcd-i2c",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/thermometre-lcd/couverture.svg"
    }
  },
  {
    "id": "compteur-passages",
    "niveau": 2,
    "ordre": 8,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 60,
    "difficulte": 2,
    "titre": {
      "fr": "Compteur de passages",
      "ar": "عدّاد المرور"
    },
    "resume": {
      "fr": "Le capteur infrarouge compte les objets qui passent devant lui et l'écran affiche le total.",
      "ar": "مستشعر الأشعة تحت الحمراء يعدّ الأشياء التي تمر أمامه، والشاشة تعرض المجموع."
    },
    "objectif": {
      "fr": "Détecter le moment où un objet arrive (et non sa simple présence), compter avec une variable et afficher le résultat sur l'écran LCD.",
      "ar": "اكتشاف لحظة وصول الشيء (وليس مجرد وجوده)، والعدّ بمتغير، وعرض النتيجة على شاشة LCD."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "capteur-ir",
        "quantite": 1
      },
      {
        "id": "lcd-i2c",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 11
      }
    ],
    "connexions": [
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Capteur TCRT5000",
        "nom": {
          "fr": "Capteur TCRT5000",
          "ar": "مستشعر TCRT5000"
        },
        "brocheComposant": "AO",
        "brocheNom": {
          "fr": "AO",
          "ar": "AO"
        },
        "brocheCarte": "A0",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Bouton remise à zéro",
        "nom": {
          "fr": "Bouton remise à zéro",
          "ar": "زر الإرجاع إلى الصفر"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D3",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "Bouton remise à zéro",
        "nom": {
          "fr": "Bouton remise à zéro",
          "ar": "زر الإرجاع إلى الصفر"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "SDA",
        "brocheNom": {
          "fr": "SDA",
          "ar": "SDA"
        },
        "brocheCarte": "A4",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Écran LCD I2C",
        "nom": {
          "fr": "Écran LCD I2C",
          "ar": "شاشة LCD بواجهة I2C"
        },
        "brocheComposant": "SCL",
        "brocheNom": {
          "fr": "SCL",
          "ar": "SCL"
        },
        "brocheCarte": "A5",
        "couleur": "#9333ea",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher l'écran LCD",
          "ar": "اربط شاشة LCD"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, SDA sur A4 et SCL sur A5 (bibliothèque « LiquidCrystal I2C » installée).",
          "ar": "VCC بـ 5V، و GND بـ GND، و SDA بالمنفذ A4، و SCL بالمنفذ A5 (مع تثبيت المكتبة « LiquidCrystal I2C »)."
        },
        "image": "assets/images/projets/compteur-passages/etape-1.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le capteur",
          "ar": "اربط المستشعر"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND et AO sur A0. Place-le au bord d'un couloir de passage (une boîte, un tapis de carton).",
          "ar": "VCC بـ 5V، و GND بـ GND، و AO بالمنفذ A0. ضعه على حافة ممر (علبة، أو شريط من الكرتون)."
        },
        "image": "assets/images/projets/compteur-passages/etape-2.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le bouton",
          "ar": "اربط الزر"
        },
        "texte": {
          "fr": "Une patte sur D3, la patte opposée au GND. Il remettra le compteur à zéro.",
          "ar": "رِجل على D3، والرِّجل المقابلة بـ GND. سيعيد العدّاد إلى الصفر."
        },
        "image": "assets/images/projets/compteur-passages/etape-3.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Calibrer",
          "ar": "قم بالمعايرة"
        },
        "texte": {
          "fr": "Ouvre le moniteur série : note la valeur AO sans objet, puis avec un objet à 1 cm. Mets le milieu dans SEUIL.",
          "ar": "افتح الشاشة التسلسلية: سجّل قيمة AO دون أي شيء، ثم مع شيء على بعد 1 سم. ضع القيمة الوسطى في SEUIL."
        },
        "image": "assets/images/projets/compteur-passages/etape-4.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Compter",
          "ar": "عُدّ"
        },
        "texte": {
          "fr": "Fais passer des objets un par un devant le capteur : le nombre augmente d'un à chaque passage, même si l'objet s'arrête.",
          "ar": "مرّر أشياء واحدا تلو الآخر أمام المستشعر: يزيد العدد بواحد في كل مرور، حتى لو توقف الشيء."
        },
        "image": "assets/images/projets/compteur-passages/etape-5.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Remettre à zéro",
          "ar": "أعد إلى الصفر"
        },
        "texte": {
          "fr": "Appuie sur le bouton : l'écran affiche de nouveau 0.",
          "ar": "اضغط على الزر: تعرض الشاشة 0 من جديد."
        },
        "image": "assets/images/projets/compteur-passages/etape-6.jpg",
        "illustration": "assets/images/projets/compteur-passages/etape-6.svg"
      }
    ],
    "bibliotheques": [
      "LiquidCrystal I2C"
    ],
    "code": "// Compteur de passages\n#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);   // Essayer 0x3F si rien ne s'affiche\n\nconst int CAPTEUR = A0;     // Sortie AO du TCRT5000\nconst int BOUTON = 3;       // Remise à zéro\nconst int SEUIL = 500;      // À calibrer : objet devant = petite valeur\n\nint compteur = 0;\nbool objetPresent = false;  // Y avait-il un objet au tour précédent ?\n\nvoid afficher() {\n  lcd.setCursor(0, 1);\n  lcd.print(\"                \");      // Efface la ligne (16 espaces)\n  lcd.setCursor(0, 1);\n  lcd.print(compteur);\n  lcd.print(\" passage(s)\");\n}\n\nvoid setup() {\n  pinMode(BOUTON, INPUT_PULLUP);\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);\n  lcd.print(\"Compteur\");\n  afficher();\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int valeur = analogRead(CAPTEUR);\n  Serial.println(valeur);            // Utile pour la calibration\n  bool present = (valeur < SEUIL);   // L'objet renvoie la lumière : valeur basse\n\n  // On compte seulement quand un objet ARRIVE\n  if (present && !objetPresent) {\n    compteur++;\n    afficher();\n  }\n  objetPresent = present;\n\n  if (digitalRead(BOUTON) == LOW) {  // Remise à zéro\n    compteur = 0;\n    afficher();\n    delay(300);\n  }\n  delay(20);\n}\n",
    "explications": [
      {
        "ligne": "bool present = (valeur < SEUIL);",
        "texte": {
          "fr": "Un objet tout proche renvoie la lumière infrarouge : la valeur AO baisse sous le seuil.",
          "ar": "الشيء القريب جدا يعكس الأشعة تحت الحمراء: فتنخفض قيمة AO تحت العتبة."
        }
      },
      {
        "ligne": "if (present && !objetPresent)",
        "texte": {
          "fr": "On compte uniquement au moment où l'objet arrive (il n'était pas là au tour précédent). Sinon, un objet immobile serait compté des centaines de fois.",
          "ar": "نعدّ فقط لحظة وصول الشيء (لم يكن موجودا في الدورة السابقة). وإلا فإن شيئا ثابتا سيُعدّ مئات المرات."
        }
      },
      {
        "ligne": "compteur++;",
        "texte": {
          "fr": "Ajoute 1 à la variable compteur. C'est la même chose que compteur = compteur + 1.",
          "ar": "تضيف 1 إلى المتغير compteur. وهي نفس compteur = compteur + 1."
        }
      },
      {
        "ligne": "void afficher()",
        "texte": {
          "fr": "Une fonction qui efface la ligne du bas puis écrit le nombre : on l'appelle à chaque changement.",
          "ar": "دالة تمسح السطر السفلي ثم تكتب العدد: نستدعيها عند كل تغيير."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510692169354241",
    "simulable": true,
    "simulationVariante": {
      "fr": "Dans la simulation, le capteur TCRT5000 est remplacé par un potentiomètre : tourne-le vers 0 pour faire passer un objet.",
      "ar": "في المحاكاة، يُعوَّض المستشعر TCRT5000 بمقياس جهد: أدِره نحو 0 لتمرير جسم."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Le compteur augmente tout seul.",
          "ar": "العدّاد يزيد وحده."
        },
        "solution": {
          "fr": "Le seuil est mal réglé ou la lumière de la salle gêne : refais la calibration et protège le capteur de la lumière directe.",
          "ar": "العتبة غير مضبوطة جيدا أو ضوء القاعة يشوش: أعد المعايرة واحمِ المستشعر من الضوء المباشر."
        }
      },
      {
        "probleme": {
          "fr": "Rien n'est compté.",
          "ar": "لا شيء يُعدّ."
        },
        "solution": {
          "fr": "Certains modules donnent l'inverse : remplace < par > dans la ligne present, ou rapproche l'objet du capteur.",
          "ar": "بعض الوحدات تعطي العكس: عوّض < بـ > في سطر present، أو قرّب الشيء من المستشعر."
        }
      },
      {
        "probleme": {
          "fr": "Un seul passage compte 2 ou 3 fois.",
          "ar": "مرور واحد يُعدّ مرتين أو ثلاثا."
        },
        "solution": {
          "fr": "Le bord de l'objet fait hésiter la mesure : augmente delay(20) à delay(50).",
          "ar": "حافة الشيء تجعل القياس مترددا: زد delay(20) إلى delay(50)."
        }
      },
      {
        "probleme": {
          "fr": "L'écran reste vide.",
          "ar": "الشاشة تبقى فارغة."
        },
        "solution": {
          "fr": "Tourne la vis du contraste au dos et essaie l'adresse 0x3F.",
          "ar": "أدر برغي التباين خلفها وجرّب العنوان 0x3F."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi utiliser la variable objetPresent ?",
          "ar": "لماذا نستعمل المتغير objetPresent؟"
        },
        "choix": [
          {
            "fr": "Pour compter une seule fois par passage",
            "ar": "لنعدّ مرة واحدة فقط في كل مرور"
          },
          {
            "fr": "Pour allumer l'écran",
            "ar": "لتشغيل الشاشة"
          },
          {
            "fr": "Pour mesurer la vitesse",
            "ar": "لقياس السرعة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "On compare l'état d'avant et l'état actuel, comme pour le bouton marche / arrêt.",
          "ar": "نقارن الحالة السابقة بالحالة الحالية، كما في مشروع زر التشغيل والإطفاء."
        }
      },
      {
        "question": {
          "fr": "Que fait compteur++ ?",
          "ar": "ماذا تفعل compteur++؟"
        },
        "choix": [
          {
            "fr": "Ajoute 1",
            "ar": "تضيف 1"
          },
          {
            "fr": "Remet à 0",
            "ar": "تعيد إلى 0"
          },
          {
            "fr": "Double la valeur",
            "ar": "تضاعف القيمة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "++ ajoute 1 à une variable.",
          "ar": "العلامة ++ تضيف 1 إلى المتغير."
        }
      },
      {
        "question": {
          "fr": "Sans objet AO = 900, avec objet AO = 100. Quel seuil ?",
          "ar": "بدون شيء AO = 900، ومع شيء AO = 100. أي عتبة؟"
        },
        "choix": [
          {
            "fr": "100",
            "ar": "100"
          },
          {
            "fr": "500",
            "ar": "500"
          },
          {
            "fr": "900",
            "ar": "900"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "(900 + 100) / 2 = 500.",
          "ar": "(900 + 100) / 2 = 500."
        }
      },
      {
        "question": {
          "fr": "Sur quelles broches se branche l'écran I2C ?",
          "ar": "بأي منافذ تُربط شاشة I2C؟"
        },
        "choix": [
          {
            "fr": "A4 et A5",
            "ar": "A4 و A5"
          },
          {
            "fr": "D2 et D3",
            "ar": "D2 و D3"
          },
          {
            "fr": "A0 et A1",
            "ar": "A0 و A1"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "SDA sur A4, SCL sur A5 pour l'Arduino Uno.",
          "ar": "SDA على A4، و SCL على A5 في أردوينو أونو."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un buzzer qui fait un bip à chaque passage, et un objectif : quand le compteur atteint 10, l'écran affiche « Objectif atteint » et le buzzer joue 3 bips.",
      "ar": "أضف طنانا يصدر صفيرا عند كل مرور، وهدفا: عندما يصل العدّاد إلى 10، تعرض الشاشة رسالة نجاح (بحروف لاتينية بدون نبر) ويصفر الطنان 3 مرات."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/compteur-passages/couverture.svg",
      "cablage": "assets/images/projets/compteur-passages/cablage.svg",
      "resultat": "assets/images/projets/compteur-passages/resultat.jpg"
    }
  },
  {
    "id": "theremine",
    "niveau": 2,
    "ordre": 9,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 45,
    "difficulte": 2,
    "titre": {
      "fr": "Thérémine à ultrason",
      "ar": "آلة موسيقية بالموجات فوق الصوتية"
    },
    "resume": {
      "fr": "Fais de la musique sans rien toucher : la note change avec la distance de ta main.",
      "ar": "اعزف الموسيقى دون لمس أي شيء: النغمة تتغير حسب بُعد يدك."
    },
    "objectif": {
      "fr": "Transformer une mesure (la distance) en une autre grandeur (une fréquence) avec map(), et ne jouer que dans une plage choisie.",
      "ar": "تحويل قياس (المسافة) إلى مقدار آخر (تردد) بالدالة map()، والعزف فقط داخل مجال محدد."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 6
      }
    ],
    "connexions": [
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "+",
        "brocheNom": {
          "fr": "+",
          "ar": "+"
        },
        "brocheCarte": "D8",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "Buzzer passif",
        "nom": {
          "fr": "Buzzer passif",
          "ar": "الطنان الخامل"
        },
        "brocheComposant": "-",
        "brocheNom": {
          "fr": "-",
          "ar": "-"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Brancher le capteur ultrason",
          "ar": "اربط المستشعر فوق الصوتي"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, Trig sur D9 et Echo sur D10. Tourne le capteur vers le plafond.",
          "ar": "VCC بـ 5V، و GND بـ GND، و Trig بالمنفذ D9، و Echo بالمنفذ D10. وجّه المستشعر نحو السقف."
        },
        "image": "assets/images/projets/theremine/etape-1.jpg",
        "illustration": "assets/images/projets/theremine/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le buzzer passif",
          "ar": "اربط الطنان الخامل"
        },
        "texte": {
          "fr": "Patte + sur D8, patte - au GND. Un buzzer actif ne donnerait qu'une seule note.",
          "ar": "الرِّجل + بالمنفذ D8، والرِّجل - بـ GND. الطنان النشيط لا يعطي إلا نغمة واحدة."
        },
        "image": "assets/images/projets/theremine/etape-2.jpg",
        "illustration": "assets/images/projets/theremine/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Téléverser",
          "ar": "ارفع الشفرة"
        },
        "texte": {
          "fr": "Sans main au-dessus du capteur, le thérémine reste silencieux.",
          "ar": "دون يد فوق المستشعر، تبقى الآلة صامتة."
        },
        "image": "assets/images/projets/theremine/etape-3.jpg",
        "illustration": "assets/images/projets/theremine/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Jouer",
          "ar": "اعزف"
        },
        "texte": {
          "fr": "Passe ta main entre 5 et 50 cm au-dessus du capteur : proche = aigu, loin = grave.",
          "ar": "حرّك يدك بين 5 و 50 سم فوق المستشعر: قريبة = صوت حاد، بعيدة = صوت غليظ."
        },
        "image": "assets/images/projets/theremine/etape-4.jpg",
        "illustration": "assets/images/projets/theremine/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Régler l'instrument",
          "ar": "اضبط الآلة"
        },
        "texte": {
          "fr": "Change D_MAX et les fréquences 200 et 1000 dans map() pour trouver le son que tu préfères.",
          "ar": "غيّر D_MAX والترددين 200 و 1000 في map() لتجد الصوت الذي تفضله."
        },
        "image": "assets/images/projets/theremine/etape-5.jpg",
        "illustration": "assets/images/projets/theremine/etape-5.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Thérémine à ultrason (buzzer PASSIF obligatoire)\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int BUZZER = 8;\nconst float VITESSE_SON = 0.034;   // cm par microseconde\nconst int D_MIN = 5;               // Plage de jeu en cm\nconst int D_MAX = 50;\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(BUZZER, OUTPUT);\n}\n\n// Distance en cm, ou -1 si aucun écho (rien devant, ou plus de 5 m)\nfloat mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);                  // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000);   // Attente maximale : 30 ms\n  if (duree == 0) return -1;\n  return duree * VITESSE_SON / 2;            // Aller-retour : on divise par 2\n}\n\nvoid loop() {\n  float d = mesurerDistance();\n\n  if (d < D_MIN || d > D_MAX) {      // Pas de main (ou -1) : silence\n    noTone(BUZZER);\n  } else {\n    // Main proche = son aigu, main loin = son grave\n    int frequence = map((int)d, D_MIN, D_MAX, 1000, 200);\n    tone(BUZZER, frequence);\n  }\n  delay(30);\n}\n",
    "explications": [
      {
        "ligne": "map((int)d, D_MIN, D_MAX, 1000, 200)",
        "texte": {
          "fr": "Transforme 5..50 cm en 1000..200 Hz. Les deux derniers nombres sont inversés : plus la main est proche, plus la fréquence est haute.",
          "ar": "تحوّل 5..50 سم إلى 1000..200 هرتز. العددان الأخيران معكوسان: كلما اقتربت اليد ارتفع التردد."
        }
      },
      {
        "ligne": "(int)d",
        "texte": {
          "fr": "map() travaille avec des nombres entiers : on convertit la distance (float) en int.",
          "ar": "map() تعمل بأعداد صحيحة: نحوّل المسافة (float) إلى int."
        }
      },
      {
        "ligne": "if (d < D_MIN || d > D_MAX)",
        "texte": {
          "fr": "En dehors de la plage, ou sans écho (-1), on coupe le son pour que l'instrument se taise quand on ne joue pas.",
          "ar": "خارج المجال، أو بدون صدى (-1)، نوقف الصوت حتى تصمت الآلة عندما لا نعزف."
        }
      },
      {
        "ligne": "const float VITESSE_SON = 0.034;",
        "texte": {
          "fr": "Le type float garde les chiffres après la virgule. Avec int, 0.034 deviendrait 0 et toutes les distances vaudraient 0.",
          "ar": "النوع float يحتفظ بالأرقام بعد الفاصلة. مع int تصبح 0.034 صفرا، وتصبح كل المسافات 0."
        }
      },
      {
        "ligne": "pulseIn(ECHO, HIGH, 30000)",
        "texte": {
          "fr": "Mesure la durée de l'écho en microsecondes. Le 3e nombre est l'attente maximale (30 ms) : sans lui, le programme pourrait rester bloqué une seconde entière quand rien ne renvoie l'écho.",
          "ar": "تقيس مدة الصدى بالميكرو ثانية. العدد الثالث هو مدة الانتظار القصوى (30 ميلي ثانية): بدونه قد يبقى البرنامج متوقفا ثانية كاملة عندما لا يرتد أي صدى."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510770652133377",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Toujours la même note, quelle que soit la main.",
          "ar": "نفس النغمة دائما مهما كانت اليد."
        },
        "solution": {
          "fr": "Le buzzer est actif : il faut un buzzer passif.",
          "ar": "الطنان نشيط: يلزم طنان خامل."
        }
      },
      {
        "probleme": {
          "fr": "Le son grésille ou saute.",
          "ar": "الصوت يتقطع أو يقفز."
        },
        "solution": {
          "fr": "Garde la main bien à plat au-dessus du capteur, et éloigne les objets voisins (murs, cartables).",
          "ar": "أبقِ يدك مسطحة فوق المستشعر، وأبعد الأشياء المجاورة (الجدران، المحافظ)."
        }
      },
      {
        "probleme": {
          "fr": "Il joue tout seul sans main.",
          "ar": "يعزف وحده دون يد."
        },
        "solution": {
          "fr": "Le plafond ou un objet est à moins de 50 cm : diminue D_MAX ou change le capteur de place.",
          "ar": "السقف أو شيء ما على بعد أقل من 50 سم: قلّل D_MAX أو غيّر مكان المستشعر."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "La main est à 5 cm. Quelle fréquence est jouée ?",
          "ar": "اليد على بعد 5 سم. ما التردد الذي يُعزف؟"
        },
        "choix": [
          {
            "fr": "200 Hz",
            "ar": "200 هرتز"
          },
          {
            "fr": "1000 Hz",
            "ar": "1000 هرتز"
          },
          {
            "fr": "Aucune",
            "ar": "لا شيء"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "5 cm est le début de la plage (D_MIN) : map() donne la première valeur, 1000 Hz.",
          "ar": "5 سم بداية المجال (D_MIN): تعطي map() القيمة الأولى، 1000 هرتز."
        }
      },
      {
        "question": {
          "fr": "Pourquoi faut-il un buzzer passif ?",
          "ar": "لماذا يلزم طنان خامل؟"
        },
        "choix": [
          {
            "fr": "Pour changer de note avec tone()",
            "ar": "لتغيير النغمة بالدالة tone()"
          },
          {
            "fr": "Pour qu'il soit plus fort",
            "ar": "لكي يكون أقوى"
          },
          {
            "fr": "Pour mesurer la distance",
            "ar": "لقياس المسافة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le buzzer actif a une note fixe ; seul le passif suit la fréquence demandée.",
          "ar": "الطنان النشيط له نغمة ثابتة؛ والخامل وحده يتبع التردد المطلوب."
        }
      },
      {
        "question": {
          "fr": "Que se passe-t-il quand la mesure vaut -1 ?",
          "ar": "ماذا يحدث عندما يكون القياس -1؟"
        },
        "choix": [
          {
            "fr": "Silence",
            "ar": "صمت"
          },
          {
            "fr": "Note la plus aiguë",
            "ar": "أحدّ نغمة"
          },
          {
            "fr": "Le programme s'arrête",
            "ar": "يتوقف البرنامج"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "-1 est plus petit que D_MIN : on appelle noTone().",
          "ar": "-1 أصغر من D_MIN: فنستدعي noTone()."
        }
      },
      {
        "question": {
          "fr": "Que fait (int)d ?",
          "ar": "ماذا تفعل (int)d؟"
        },
        "choix": [
          {
            "fr": "Elle garde la partie entière de d",
            "ar": "تحتفظ بالجزء الصحيح من d"
          },
          {
            "fr": "Elle double d",
            "ar": "تضاعف d"
          },
          {
            "fr": "Elle mesure la distance",
            "ar": "تقيس المسافة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "23.7 devient 23 : map() attend des nombres entiers.",
          "ar": "23.7 تصبح 23: لأن map() تنتظر أعدادا صحيحة."
        }
      }
    ],
    "defi": {
      "fr": "Mode « gamme » : au lieu d'un son continu, découpe la plage en 8 zones et joue seulement les 8 notes Do, Ré, Mi, Fa, Sol, La, Si, Do rangées dans un tableau.",
      "ar": "وضع « السلّم »: بدل صوت متواصل، قسّم المجال إلى 8 مناطق واعزف فقط النغمات الثماني دو، ري، مي، فا، صول، لا، سي، دو المحفوظة في جدول."
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/theremine/couverture.svg",
      "cablage": "assets/images/projets/theremine/cablage.svg",
      "resultat": "assets/images/projets/theremine/resultat.jpg"
    }
  },
  {
    "id": "radar-ultrason",
    "niveau": 3,
    "montages": ["montage-radar"],
    "ordre": 1,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 90,
    "difficulte": 3,
    "titre": {
      "fr": "Radar à ultrason",
      "ar": "رادار بالموجات فوق الصوتية"
    },
    "resume": {
      "fr": "Un capteur ultrason monté sur un servomoteur balaie la pièce et repère les obstacles, comme un vrai radar.",
      "ar": "مستشعر فوق صوتي مثبت على محرك سيرفو يمسح الغرفة ويحدد العوائق، مثل رادار حقيقي."
    },
    "objectif": {
      "fr": "Combiner un servomoteur et un capteur ultrason, découper le programme en fonctions et tracer des mesures avec le traceur série.",
      "ar": "الجمع بين محرك سيرفو ومستشعر فوق صوتي، وتقسيم البرنامج إلى دوال، ورسم القياسات بالراسم التسلسلي."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "servo-sg90",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "led",
        "quantite": 3
      },
      {
        "id": "resistances",
        "quantite": 3
      },
      {
        "id": "fils-dupont",
        "quantite": 14
      }
    ],
    "connexions": [
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Rouge (VCC)",
        "brocheNom": {
          "fr": "Rouge (VCC)",
          "ar": "الأحمر (VCC)"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Marron (GND)",
        "brocheNom": {
          "fr": "Marron (GND)",
          "ar": "البني (GND)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "nom": {
          "fr": "Servo SG90",
          "ar": "محرك السيرفو SG90"
        },
        "brocheComposant": "Orange (signal)",
        "brocheNom": {
          "fr": "Orange (signal)",
          "ar": "البرتقالي (الإشارة)"
        },
        "brocheCarte": "D6",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED verte",
        "nom": {
          "fr": "LED verte",
          "ar": "المصباح الأخضر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D3",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED jaune",
        "nom": {
          "fr": "LED jaune",
          "ar": "المصباح الأصفر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D4",
        "couleur": "#eab308",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED rouge",
        "nom": {
          "fr": "LED rouge",
          "ar": "المصباح الأحمر"
        },
        "brocheComposant": "Anode (+)",
        "brocheNom": {
          "fr": "Anode (+)",
          "ar": "المصعد (+)"
        },
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "3 LED",
        "nom": {
          "fr": "3 LED",
          "ar": "المصابيح الثلاثة"
        },
        "brocheComposant": "Cathodes (-)",
        "brocheNom": {
          "fr": "Cathodes (-)",
          "ar": "المهابط (-)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Fixer le capteur sur le servo",
          "ar": "ثبّت المستشعر على السيرفو"
        },
        "texte": {
          "fr": "Colle ou attache le HC-SR04 sur le palonnier du servo (ruban adhésif double face ou élastique). Le servo doit pouvoir tourner librement.",
          "ar": "ألصق أو اربط HC-SR04 فوق ذراع السيرفو (شريط لاصق مزدوج الوجه أو مطاط). يجب أن يستطيع السيرفو الدوران بحرية."
        },
        "image": "assets/images/projets/radar-ultrason/etape-1.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le servo",
          "ar": "اربط السيرفو"
        },
        "texte": {
          "fr": "Fil marron au GND, fil rouge au 5V et fil orange sur D6.",
          "ar": "السلك البني بـ GND، والسلك الأحمر بـ 5V، والسلك البرتقالي بالمنفذ D6."
        },
        "image": "assets/images/projets/radar-ultrason/etape-2.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le capteur ultrason",
          "ar": "اربط المستشعر فوق الصوتي"
        },
        "texte": {
          "fr": "VCC au 5V, GND au GND, Trig sur D9 et Echo sur D10. Laisse les fils assez longs pour suivre la rotation.",
          "ar": "VCC بـ 5V، و GND بـ GND، و Trig بالمنفذ D9، و Echo بالمنفذ D10. اترك الأسلاك طويلة بما يكفي لتتبع الدوران."
        },
        "image": "assets/images/projets/radar-ultrason/etape-3.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Brancher les 3 LED",
          "ar": "اربط المصابيح الثلاثة"
        },
        "texte": {
          "fr": "Verte sur D3, jaune sur D4, rouge sur D5, chacune avec une résistance de 220 Ω. Pattes courtes au GND.",
          "ar": "الأخضر على D3، والأصفر على D4، والأحمر على D5، كل واحد مع مقاومة 220 أوم. الأرجل القصيرة بـ GND."
        },
        "image": "assets/images/projets/radar-ultrason/etape-4.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Lancer le balayage",
          "ar": "ابدأ المسح"
        },
        "texte": {
          "fr": "Téléverse le code : le servo tourne de 0 à 180° et revient. Les LED indiquent si un obstacle est loin, proche ou très proche.",
          "ar": "ارفع الشفرة: يدور السيرفو من 0 إلى 180 درجة ثم يعود. المصابيح تبين هل العائق بعيد أو قريب أو قريب جدا."
        },
        "image": "assets/images/projets/radar-ultrason/etape-5.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Voir le radar en courbe",
          "ar": "شاهد الرادار على شكل منحنى"
        },
        "texte": {
          "fr": "Ferme le moniteur série et ouvre le traceur série : tu vois l'angle et la distance évoluer. Place des objets autour et repère-les.",
          "ar": "أغلق الشاشة التسلسلية وافتح الراسم التسلسلي: سترى الزاوية والمسافة تتغيران. ضع أشياء حوله وحدد مواضعها."
        },
        "image": "assets/images/projets/radar-ultrason/etape-6.jpg",
        "illustration": "assets/images/projets/radar-ultrason/etape-6.svg"
      }
    ],
    "bibliotheques": [
      "Servo"
    ],
    "code": "// Radar à ultrason\n#include <Servo.h>\n\nconst int PIN_SERVO = 6;\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int LED_VERTE = 3;\nconst int LED_JAUNE = 4;\nconst int LED_ROUGE = 5;\nconst float VITESSE_SON = 0.034;   // cm par microseconde\nconst int PAS = 5;                  // Degrés entre deux mesures\n\nServo tourelle;\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(LED_VERTE, OUTPUT);\n  pinMode(LED_JAUNE, OUTPUT);\n  pinMode(LED_ROUGE, OUTPUT);\n  tourelle.attach(PIN_SERVO);\n  Serial.begin(9600);\n}\n\n// Distance en cm, ou -1 si aucun écho (rien devant, ou plus de 5 m)\nfloat mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);                  // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000);   // Attente maximale : 30 ms\n  if (duree == 0) return -1;\n  return duree * VITESSE_SON / 2;            // Aller-retour : on divise par 2\n}\n\n// Une seule LED allumée selon la distance\nvoid afficherZone(float d) {\n  bool loin = (d < 0 || d > 40);\n  digitalWrite(LED_VERTE, loin ? HIGH : LOW);\n  digitalWrite(LED_JAUNE, (!loin && d > 15) ? HIGH : LOW);\n  digitalWrite(LED_ROUGE, (!loin && d <= 15) ? HIGH : LOW);\n}\n\n// Tourne, mesure, affiche\nvoid mesurerA(int angle) {\n  tourelle.write(angle);\n  delay(60);                        // Laisser le servo arriver\n  float d = mesurerDistance();\n  afficherZone(d);\n  // Format Nom:valeur pour le traceur série\n  Serial.print(\"Angle:\");\n  Serial.print(angle);\n  Serial.print(\",Distance:\");\n  Serial.println(d < 0 ? 0 : d);\n}\n\nvoid loop() {\n  for (int angle = 0; angle <= 180; angle += PAS) {\n    mesurerA(angle);\n  }\n  for (int angle = 180; angle >= 0; angle -= PAS) {\n    mesurerA(angle);\n  }\n}\n",
    "explications": [
      {
        "ligne": "for (int angle = 0; angle <= 180; angle += PAS)",
        "texte": {
          "fr": "Le servo avance de 5° à chaque tour de boucle : 37 mesures pour un demi-tour.",
          "ar": "يتقدم السيرفو 5 درجات في كل دورة: 37 قياسا لنصف دورة."
        }
      },
      {
        "ligne": "delay(60);",
        "texte": {
          "fr": "Le servo a besoin d'un peu de temps pour arriver à l'angle demandé avant la mesure.",
          "ar": "يحتاج السيرفو إلى بعض الوقت ليصل إلى الزاوية المطلوبة قبل القياس."
        }
      },
      {
        "ligne": "void mesurerA(int angle)",
        "texte": {
          "fr": "Une fonction regroupe des instructions sous un nom. On l'appelle deux fois (aller et retour) sans recopier le code.",
          "ar": "الدالة تجمع تعليمات تحت اسم واحد. نستدعيها مرتين (الذهاب والإياب) دون إعادة كتابة الشفرة."
        }
      },
      {
        "ligne": "Serial.print(\"Angle:\");",
        "texte": {
          "fr": "Le format Nom:valeur, séparé par des virgules, permet au traceur série de dessiner une courbe par valeur.",
          "ar": "الصيغة Nom:valeur المفصولة بفواصل تسمح للراسم التسلسلي برسم منحنى لكل قيمة."
        }
      },
      {
        "ligne": "const float VITESSE_SON = 0.034;",
        "texte": {
          "fr": "Le type float garde les chiffres après la virgule. Avec int, 0.034 deviendrait 0 et toutes les distances vaudraient 0.",
          "ar": "النوع float يحتفظ بالأرقام بعد الفاصلة. مع int تصبح 0.034 صفرا، وتصبح كل المسافات 0."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510884545336321",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "L'Arduino redémarre quand le servo bouge.",
          "ar": "الأردوينو يعيد التشغيل عندما يتحرك السيرفو."
        },
        "solution": {
          "fr": "Le servo consomme beaucoup : branche l'Arduino directement sur un port USB de l'ordinateur, ou utilise une alimentation externe.",
          "ar": "السيرفو يستهلك كثيرا: اربط الأردوينو مباشرة بمنفذ USB في الحاسوب، أو استعمل تغذية خارجية."
        }
      },
      {
        "probleme": {
          "fr": "Les fils du capteur se débranchent pendant la rotation.",
          "ar": "أسلاك المستشعر تنفصل أثناء الدوران."
        },
        "solution": {
          "fr": "Utilise des fils plus longs et laisse-les former une boucle souple.",
          "ar": "استعمل أسلاكا أطول واتركها تشكل حلقة مرنة."
        }
      },
      {
        "probleme": {
          "fr": "Les distances sautent beaucoup.",
          "ar": "المسافات غير مستقرة."
        },
        "solution": {
          "fr": "Augmente delay(60) à delay(100) : le capteur bouge encore pendant la mesure.",
          "ar": "زد delay(60) إلى delay(100): المستشعر ما زال يتحرك أثناء القياس."
        }
      },
      {
        "probleme": {
          "fr": "Le traceur n'affiche rien.",
          "ar": "الراسم لا يعرض شيئا."
        },
        "solution": {
          "fr": "Ferme d'abord le moniteur série : les deux ne peuvent pas être ouverts en même temps.",
          "ar": "أغلق الشاشة التسلسلية أولا: لا يمكن فتح الاثنين في نفس الوقت."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Avec PAS = 5, combien de mesures pour aller de 0 à 180° ?",
          "ar": "مع PAS = 5، كم قياسا يلزم للانتقال من 0 إلى 180 درجة؟"
        },
        "choix": [
          {
            "fr": "36",
            "ar": "36"
          },
          {
            "fr": "37",
            "ar": "37"
          },
          {
            "fr": "180",
            "ar": "180"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "0, 5, 10… 180 : 180 / 5 + 1 = 37 mesures.",
          "ar": "0، 5، 10… 180: أي 180 / 5 + 1 = 37 قياسا."
        }
      },
      {
        "question": {
          "fr": "Pourquoi faire une fonction mesurerA() ?",
          "ar": "لماذا نكتب الدالة mesurerA()؟"
        },
        "choix": [
          {
            "fr": "Pour ne pas recopier le même code",
            "ar": "لكي لا نكرر نفس الشفرة"
          },
          {
            "fr": "Pour que le servo tourne plus vite",
            "ar": "لكي يدور السيرفو أسرع"
          },
          {
            "fr": "C'est obligatoire en Arduino",
            "ar": "لأنها إجبارية في الأردوينو"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Elle est utilisée à l'aller et au retour : le code est plus court et plus clair.",
          "ar": "تُستعمل في الذهاب والإياب: الشفرة أقصر وأوضح."
        }
      },
      {
        "question": {
          "fr": "Quel format comprend le traceur série ?",
          "ar": "ما الصيغة التي يفهمها الراسم التسلسلي؟"
        },
        "choix": [
          {
            "fr": "Angle:90,Distance:25",
            "ar": "Angle:90,Distance:25"
          },
          {
            "fr": "Angle = 90 ; Distance = 25",
            "ar": "Angle = 90 ; Distance = 25"
          },
          {
            "fr": "90 degrés 25 cm",
            "ar": "90 درجة 25 سم"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Des paires Nom:valeur séparées par des virgules, une ligne par mesure.",
          "ar": "أزواج Nom:valeur مفصولة بفواصل، سطر واحد لكل قياس."
        }
      },
      {
        "question": {
          "fr": "Un objet est à 12 cm. Quelle LED s'allume ?",
          "ar": "عائق على بعد 12 سم. أي مصباح يضيء؟"
        },
        "choix": [
          {
            "fr": "Verte",
            "ar": "الأخضر"
          },
          {
            "fr": "Jaune",
            "ar": "الأصفر"
          },
          {
            "fr": "Rouge",
            "ar": "الأحمر"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "12 cm est inférieur ou égal à 15 cm : zone rouge.",
          "ar": "12 سم أصغر من 15 سم أو تساويها: المنطقة الحمراء."
        }
      }
    ],
    "defi": {
      "fr": "Mémorise l'obstacle le plus proche pendant un balayage (sa distance et son angle), puis affiche-le au moniteur série à la fin de chaque aller.",
      "ar": "احفظ أقرب عائق خلال المسح (مسافته وزاويته)، ثم اعرضه في الشاشة التسلسلية في نهاية كل ذهاب."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/radar-ultrason/couverture.svg",
      "cablage": "assets/images/projets/radar-ultrason/cablage.svg",
      "resultat": "assets/images/projets/radar-ultrason/resultat.jpg"
    }
  },
  {
    "id": "robot-figures",
    "niveau": 3,
    "montages": ["montage-robot"],
    "ordre": 2,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 120,
    "difficulte": 3,
    "titre": {
      "fr": "Robot qui trace des figures",
      "ar": "روبوت يرسم أشكالا"
    },
    "resume": {
      "fr": "Premiers pas avec les moteurs : le robot avance, tourne et dessine un carré, un cercle ou un 8 sur le sol.",
      "ar": "الخطوات الأولى مع المحركات: الروبوت يتقدم ويدور ويرسم مربعا أو دائرة أو رقم 8 على الأرض."
    },
    "objectif": {
      "fr": "Piloter deux moteurs avec le L298N, écrire des fonctions de déplacement et calibrer le robot (ligne droite, distance, angle).",
      "ar": "التحكم في محركين بواسطة L298N، وكتابة دوال للتنقل، ومعايرة الروبوت (الخط المستقيم، المسافة، الزاوية)."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "chassis-robot",
        "quantite": 1
      },
      {
        "id": "moteur-dc",
        "quantite": 2
      },
      {
        "id": "l298n",
        "quantite": 1
      },
      {
        "id": "batterie",
        "quantite": 1
      },
      {
        "id": "interrupteur",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 10
      }
    ],
    "connexions": [
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENA",
        "brocheNom": {
          "fr": "ENA",
          "ar": "ENA"
        },
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN1",
        "brocheNom": {
          "fr": "IN1",
          "ar": "IN1"
        },
        "brocheCarte": "D7",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN2",
        "brocheNom": {
          "fr": "IN2",
          "ar": "IN2"
        },
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENB",
        "brocheNom": {
          "fr": "ENB",
          "ar": "ENB"
        },
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN3",
        "brocheNom": {
          "fr": "IN3",
          "ar": "IN3"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN4",
        "brocheNom": {
          "fr": "IN4",
          "ar": "IN4"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "5V",
        "brocheNom": {
          "fr": "5V",
          "ar": "5V"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Monter le châssis",
          "ar": "ركّب الهيكل"
        },
        "texte": {
          "fr": "Fixe les 2 moteurs, les roues, la roue folle et le support d'accus. Place l'interrupteur sur le fil rouge (+) de la batterie.",
          "ar": "ثبّت المحركين والعجلتين والعجلة الحرة وحامل البطاريات. ضع القاطع على السلك الأحمر (+) للبطارية."
        },
        "image": "assets/images/projets/robot-figures/etape-1.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Câbler le L298N",
          "ar": "اربط L298N"
        },
        "texte": {
          "fr": "Moteur gauche sur OUT1-OUT2, moteur droit sur OUT3-OUT4. Batterie + sur la borne 12V, batterie - sur GND. Retire les cavaliers ENA et ENB.",
          "ar": "المحرك الأيسر على OUT1-OUT2، والمحرك الأيمن على OUT3-OUT4. القطب + للبطارية على المربط 12V، والقطب - على GND. انزع الجسرين ENA و ENB."
        },
        "image": "assets/images/projets/robot-figures/etape-2.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Relier à l'Arduino",
          "ar": "اربط بالأردوينو"
        },
        "texte": {
          "fr": "ENA→5, IN1→7, IN2→8, ENB→6, IN3→9, IN4→10. Relie aussi le GND et le 5V du L298N à ceux de l'Arduino (masse commune).",
          "ar": "اربط ENA بالمنفذ 5، و IN1 بالمنفذ 7، و IN2 بالمنفذ 8، و ENB بالمنفذ 6، و IN3 بالمنفذ 9، و IN4 بالمنفذ 10. اربط أيضا GND و 5V في L298N بنظيريهما في الأردوينو (أرضي مشترك)."
        },
        "image": "assets/images/projets/robot-figures/etape-3.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Calibrer la ligne droite",
          "ar": "عاير الخط المستقيم"
        },
        "texte": {
          "fr": "Mets FIGURE = 1 et regarde le premier côté : si le robot tire à droite, baisse VITESSE_G ; s'il tire à gauche, baisse VITESSE_D.",
          "ar": "ضع FIGURE = 1 وراقب الضلع الأول: إذا انحرف الروبوت نحو اليمين، خفّض VITESSE_G؛ وإذا انحرف نحو اليسار، خفّض VITESSE_D."
        },
        "image": "assets/images/projets/robot-figures/etape-4.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Calibrer la distance et l'angle",
          "ar": "عاير المسافة والزاوية"
        },
        "texte": {
          "fr": "Mesure la distance parcourue en 1 seconde pour régler TEMPS_10CM, puis ajuste TEMPS_90 jusqu'à obtenir un vrai quart de tour.",
          "ar": "قِس المسافة المقطوعة في ثانية واحدة لضبط TEMPS_10CM، ثم عدّل TEMPS_90 حتى تحصل على ربع دورة حقيقي."
        },
        "image": "assets/images/projets/robot-figures/etape-5.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Tracer les figures",
          "ar": "ارسم الأشكال"
        },
        "texte": {
          "fr": "Essaie FIGURE = 1 (carré), 2 (cercle) puis 3 (huit). Un feutre fixé à l'arrière peut dessiner sur une grande feuille.",
          "ar": "جرّب FIGURE = 1 (مربع)، ثم 2 (دائرة)، ثم 3 (رقم 8). يمكن لقلم مثبت في الخلف أن يرسم على ورقة كبيرة."
        },
        "image": "assets/images/projets/robot-figures/etape-6.jpg",
        "illustration": "assets/images/projets/robot-figures/etape-6.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Robot qui trace des figures\n// Broches du driver L298N\nconst int ENA = 5;   // Vitesse moteur gauche (PWM)\nconst int IN1 = 7;\nconst int IN2 = 8;\nconst int ENB = 6;   // Vitesse moteur droit (PWM)\nconst int IN3 = 9;\nconst int IN4 = 10;\n\n// ---- Réglages à calibrer ----\nconst int VITESSE_G = 160;     // Moteur gauche (0 à 255)\nconst int VITESSE_D = 160;     // Moteur droit : à corriger si le robot dévie\nconst int TEMPS_10CM = 300;    // ms pour avancer de 10 cm\nconst int TEMPS_90 = 350;      // ms pour pivoter de 90°\nconst int FIGURE = 1;          // 1 = carré, 2 = cercle, 3 = huit\n\n// sens : 1 avant, -1 arrière, 0 arrêt\nvoid moteurs(int sensG, int vG, int sensD, int vD) {\n  digitalWrite(IN1, sensG == 1 ? HIGH : LOW);\n  digitalWrite(IN2, sensG == -1 ? HIGH : LOW);\n  analogWrite(ENA, sensG == 0 ? 0 : vG);\n  digitalWrite(IN3, sensD == 1 ? HIGH : LOW);\n  digitalWrite(IN4, sensD == -1 ? HIGH : LOW);\n  analogWrite(ENB, sensD == 0 ? 0 : vD);\n}\n\nvoid arreter() {\n  moteurs(0, 0, 0, 0);\n  delay(300);                  // Laisser le robot s'immobiliser\n}\n\nvoid avancer(int cm) {\n  moteurs(1, VITESSE_G, 1, VITESSE_D);\n  delay((long)TEMPS_10CM * cm / 10);\n  arreter();\n}\n\nvoid pivoterDroite() {         // Quart de tour sur place\n  moteurs(1, VITESSE_G, -1, VITESSE_D);\n  delay(TEMPS_90);\n  arreter();\n}\n\n// Cercle : une roue tourne plus vite que l'autre\nvoid cercle(bool versDroite, int duree) {\n  if (versDroite) moteurs(1, VITESSE_G, 1, VITESSE_D / 2);\n  else            moteurs(1, VITESSE_G / 2, 1, VITESSE_D);\n  delay(duree);\n  arreter();\n}\n\nvoid setup() {\n  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);\n  delay(3000);                 // 3 secondes pour poser le robot\n\n  if (FIGURE == 1) {           // Carré de 30 cm de côté\n    for (int i = 0; i < 4; i++) {\n      avancer(30);\n      pivoterDroite();\n    }\n  } else if (FIGURE == 2) {    // Un cercle\n    cercle(true, 4000);\n  } else {                     // Un 8 : un cercle de chaque côté\n    cercle(true, 4000);\n    cercle(false, 4000);\n  }\n}\n\nvoid loop() {\n  // Rien : la figure est tracée une seule fois, dans setup()\n}\n",
    "explications": [
      {
        "ligne": "void moteurs(int sensG, int vG, int sensD, int vD)",
        "texte": {
          "fr": "Une seule fonction règle les deux moteurs : IN1 à IN4 choisissent le sens, ENA et ENB (PWM) la vitesse.",
          "ar": "دالة واحدة تضبط المحركين: من IN1 إلى IN4 تختار الاتجاه، و ENA و ENB (PWM) السرعة."
        }
      },
      {
        "ligne": "const int VITESSE_D = 160;",
        "texte": {
          "fr": "Deux moteurs ne tournent jamais exactement à la même vitesse. Régler chaque côté à part corrige l'écart : c'est la compensation.",
          "ar": "المحركان لا يدوران أبدا بنفس السرعة تماما. ضبط كل جهة على حدة يصحح الفرق: هذا هو التعويض."
        }
      },
      {
        "ligne": "delay((long)TEMPS_10CM * cm / 10);",
        "texte": {
          "fr": "Sans capteur de distance, on avance pendant un temps calculé : 30 cm = 3 fois le temps pour 10 cm.",
          "ar": "بدون مستشعر للمسافة، نتقدم مدة زمنية محسوبة: 30 سم = 3 أضعاف زمن 10 سم."
        }
      },
      {
        "ligne": "moteurs(1, VITESSE_G, -1, VITESSE_D);",
        "texte": {
          "fr": "Une roue en avant et l'autre en arrière : le robot pivote sur place.",
          "ar": "عجلة إلى الأمام والأخرى إلى الخلف: الروبوت يدور في مكانه."
        }
      },
      {
        "ligne": "VITESSE_D / 2",
        "texte": {
          "fr": "Quand une roue va deux fois moins vite que l'autre, le robot décrit un cercle.",
          "ar": "عندما تدور عجلة بنصف سرعة الأخرى، يرسم الروبوت دائرة."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482510978148586497",
    "simulable": true,
    "simulationVariante": {
      "fr": "Dans la simulation, le module L298N et les moteurs sont remplacés par des LED : vertes = marche avant, rouges = marche arrière, jaunes = vitesse.",
      "ar": "في المحاكاة، تُعوَّض وحدة L298N والمحركات بمصابيح: الخضراء = إلى الأمام، الحمراء = إلى الخلف، الصفراء = السرعة."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Une roue tourne à l'envers.",
          "ar": "إحدى العجلتين تدور في الاتجاه المعاكس."
        },
        "solution": {
          "fr": "Inverse les deux fils de ce moteur sur le bornier du L298N.",
          "ar": "اعكس سلكي هذا المحرك في مرابط L298N."
        }
      },
      {
        "probleme": {
          "fr": "Les moteurs ne tournent pas, l'Arduino est allumé.",
          "ar": "المحركان لا يدوران، والأردوينو مشتغل."
        },
        "solution": {
          "fr": "Vérifie l'interrupteur et la batterie, que les cavaliers ENA/ENB sont retirés et que les GND sont reliés.",
          "ar": "تحقق من القاطع والبطارية، ومن نزع الجسرين ENA و ENB، ومن ربط GND ببعضها."
        }
      },
      {
        "probleme": {
          "fr": "Le carré ne se referme pas.",
          "ar": "المربع لا ينغلق."
        },
        "solution": {
          "fr": "Les virages sont trop longs ou trop courts : ajuste TEMPS_90 par pas de 20 ms. Recalibre quand la batterie faiblit.",
          "ar": "المنعطفات طويلة جدا أو قصيرة جدا: عدّل TEMPS_90 بخطوات من 20 ميلي ثانية. أعد المعايرة عندما تضعف البطارية."
        }
      },
      {
        "probleme": {
          "fr": "Une roue ne bouge pas pendant le cercle.",
          "ar": "إحدى العجلتين لا تتحرك أثناء الدائرة."
        },
        "solution": {
          "fr": "La vitesse divisée par 2 est trop faible pour ce moteur : augmente VITESSE_G et VITESSE_D.",
          "ar": "السرعة المقسومة على 2 ضعيفة جدا لهذا المحرك: زد VITESSE_G و VITESSE_D."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quelles broches du L298N règlent la vitesse ?",
          "ar": "ما منافذ L298N التي تضبط السرعة؟"
        },
        "choix": [
          {
            "fr": "IN1 et IN2",
            "ar": "IN1 و IN2"
          },
          {
            "fr": "ENA et ENB",
            "ar": "ENA و ENB"
          },
          {
            "fr": "OUT1 et OUT2",
            "ar": "OUT1 و OUT2"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "ENA et ENB reçoivent un signal PWM (analogWrite) : de 0 à 255.",
          "ar": "ENA و ENB تستقبلان إشارة PWM (analogWrite): من 0 إلى 255."
        }
      },
      {
        "question": {
          "fr": "Le robot dévie vers la droite. Que faire ?",
          "ar": "الروبوت ينحرف نحو اليمين. ماذا نفعل؟"
        },
        "choix": [
          {
            "fr": "Baisser la vitesse du moteur gauche",
            "ar": "تخفيض سرعة المحرك الأيسر"
          },
          {
            "fr": "Baisser la vitesse du moteur droit",
            "ar": "تخفيض سرعة المحرك الأيمن"
          },
          {
            "fr": "Changer la batterie",
            "ar": "تغيير البطارية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Il part à droite car la roue gauche va plus vite : on la ralentit.",
          "ar": "ينحرف نحو اليمين لأن العجلة اليسرى أسرع: فنبطئها."
        }
      },
      {
        "question": {
          "fr": "Comment le robot pivote-t-il sur place ?",
          "ar": "كيف يدور الروبوت في مكانه؟"
        },
        "choix": [
          {
            "fr": "Une roue en avant, l'autre en arrière",
            "ar": "عجلة إلى الأمام والأخرى إلى الخلف"
          },
          {
            "fr": "Les deux roues en avant",
            "ar": "العجلتان إلى الأمام"
          },
          {
            "fr": "Une seule roue arrêtée",
            "ar": "عجلة واحدة متوقفة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Les deux roues tournent en sens opposé autour du centre du robot.",
          "ar": "العجلتان تدوران في اتجاهين متعاكسين حول مركز الروبوت."
        }
      },
      {
        "question": {
          "fr": "TEMPS_10CM = 300. Combien de ms pour 30 cm ?",
          "ar": "TEMPS_10CM = 300. كم ميلي ثانية لـ 30 سم؟"
        },
        "choix": [
          {
            "fr": "300",
            "ar": "300"
          },
          {
            "fr": "600",
            "ar": "600"
          },
          {
            "fr": "900",
            "ar": "900"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "30 cm = 3 × 10 cm, donc 3 × 300 = 900 ms.",
          "ar": "30 سم = 3 × 10 سم، إذن 3 × 300 = 900 ميلي ثانية."
        }
      }
    ],
    "defi": {
      "fr": "Chorégraphie : enchaîne un carré, un demi-tour et un 8, puis invente une figure à toi (triangle, étoile…). Ajoute un buzzer qui bipe à chaque virage.",
      "ar": "رقصة: اجمع مربعا ونصف دورة ورقم 8، ثم ابتكر شكلا خاصا بك (مثلث، نجمة…). أضف طنانا يصفر عند كل منعطف."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/robot-figures/couverture.svg",
      "cablage": "assets/images/projets/robot-figures/cablage.svg",
      "resultat": "assets/images/projets/robot-figures/resultat.jpg"
    }
  },
  {
    "id": "robot-evite-obstacles",
    "niveau": 3,
    "montages": ["montage-robot", "montage-ultrason"],
    "ordre": 3,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 120,
    "difficulte": 3,
    "titre": {
      "fr": "Robot évite-obstacles",
      "ar": "روبوت تفادي العوائق"
    },
    "resume": {
      "fr": "Un robot autonome qui roule et contourne tout seul les obstacles.",
      "ar": "روبوت مستقل يتحرك ويتفادى العوائق لوحده."
    },
    "objectif": {
      "fr": "Assembler un robot mobile, commander deux moteurs avec le L298N et utiliser le capteur ultrason pour prendre des décisions.",
      "ar": "تجميع روبوت متحرك، والتحكم في محركين بواسطة L298N، واستعمال المستشعر فوق الصوتي لاتخاذ القرارات."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "chassis-robot",
        "quantite": 1
      },
      {
        "id": "moteur-dc",
        "quantite": 2
      },
      {
        "id": "l298n",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "batterie",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 12
      }
    ],
    "connexions": [
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENA",
        "brocheNom": {
          "fr": "ENA",
          "ar": "ENA"
        },
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN1",
        "brocheNom": {
          "fr": "IN1",
          "ar": "IN1"
        },
        "brocheCarte": "D7",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN2",
        "brocheNom": {
          "fr": "IN2",
          "ar": "IN2"
        },
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENB",
        "brocheNom": {
          "fr": "ENB",
          "ar": "ENB"
        },
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN3",
        "brocheNom": {
          "fr": "IN3",
          "ar": "IN3"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN4",
        "brocheNom": {
          "fr": "IN4",
          "ar": "IN4"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "5V",
        "brocheNom": {
          "fr": "5V",
          "ar": "5V"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Trig",
        "brocheNom": {
          "fr": "Trig",
          "ar": "Trig"
        },
        "brocheCarte": "D11",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "Echo",
        "brocheNom": {
          "fr": "Echo",
          "ar": "Echo"
        },
        "brocheCarte": "D12",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "nom": {
          "fr": "HC-SR04",
          "ar": "المستشعر HC-SR04"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Monter le châssis",
          "ar": "ركّب الهيكل"
        },
        "texte": {
          "fr": "Fixe les 2 moteurs, les roues, la roue folle et le support de piles sur le plateau.",
          "ar": "ثبّت المحركين والعجلتين والعجلة الحرة وحامل البطاريات على اللوحة."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-1.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le L298N",
          "ar": "اربط وحدة L298N"
        },
        "texte": {
          "fr": "Moteur gauche sur OUT1-OUT2, moteur droit sur OUT3-OUT4. Batterie + sur la borne 12V, batterie - sur GND. Retire les cavaliers ENA et ENB.",
          "ar": "المحرك الأيسر بـ OUT1-OUT2، والمحرك الأيمن بـ OUT3-OUT4. موجب البطارية بالمربط 12V، وسالبها بـ GND. انزع القنطرتين ENA و ENB."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-2.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Relier le L298N à l'Arduino",
          "ar": "اربط L298N بالأردوينو"
        },
        "texte": {
          "fr": "ENA→5, IN1→7, IN2→8, ENB→6, IN3→9, IN4→10. Relie le GND du L298N au GND de l'Arduino et le 5V du L298N au 5V de l'Arduino.",
          "ar": "اربط ENA بالمنفذ 5، و IN1 بالمنفذ 7، و IN2 بالمنفذ 8، و ENB بالمنفذ 6، و IN3 بالمنفذ 9، و IN4 بالمنفذ 10. ثم اربط GND الخاص بـ L298N بـ GND الأردوينو، و5V الخاص بـ L298N بـ 5V الأردوينو."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-3.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Installer le capteur",
          "ar": "ركّب المستشعر"
        },
        "texte": {
          "fr": "Fixe le HC-SR04 à l'avant du robot. Trig→11, Echo→12, VCC→5V, GND→GND.",
          "ar": "ثبّت HC-SR04 في مقدمة الروبوت. اربط Trig بالمنفذ 11، و Echo بالمنفذ 12، و VCC بـ 5V، و GND بـ GND."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-4.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Tester roues levées",
          "ar": "جرّب والعجلات مرفوعة"
        },
        "texte": {
          "fr": "Téléverse le code avec le robot posé sur une boîte, roues dans le vide, et vérifie le sens des roues.",
          "ar": "ارفع الشفرة والروبوت موضوع فوق علبة والعجلات في الهواء، وتحقق من اتجاه دوران العجلات."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-5.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Lâcher le robot",
          "ar": "أطلق الروبوت"
        },
        "texte": {
          "fr": "Pose-le au sol et place des obstacles (cartables, boîtes). Ajuste VITESSE et DISTANCE_MIN.",
          "ar": "ضعه على الأرض وضع عوائق (محافظ، علب). اضبط VITESSE و DISTANCE_MIN."
        },
        "image": "assets/images/projets/robot-evite-obstacles/etape-6.jpg",
        "illustration": "assets/images/projets/robot-evite-obstacles/etape-6.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Robot évite-obstacles\n// Broches du driver L298N\nconst int ENA = 5;   // Vitesse moteur gauche (PWM)\nconst int IN1 = 7;\nconst int IN2 = 8;\nconst int ENB = 6;   // Vitesse moteur droit (PWM)\nconst int IN3 = 9;\nconst int IN4 = 10;\nconst int TRIG = 11;\nconst int ECHO = 12;\n\nconst int VITESSE = 160;       // 0 à 255\nconst int DISTANCE_MIN = 20;   // Distance de sécurité en cm\n\n// Moteur A = gauche, moteur B = droit\nvoid moteurGauche(int sens, int vitesse) {   // sens : 1 avant, -1 arrière, 0 stop\n  digitalWrite(IN1, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN2, sens == -1 ? HIGH : LOW);\n  analogWrite(ENA, sens == 0 ? 0 : vitesse);\n}\n\nvoid moteurDroit(int sens, int vitesse) {\n  digitalWrite(IN3, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN4, sens == -1 ? HIGH : LOW);\n  analogWrite(ENB, sens == 0 ? 0 : vitesse);\n}\n\nvoid avancer(int v)        { moteurGauche(1, v);  moteurDroit(1, v);  }\nvoid reculer(int v)        { moteurGauche(-1, v); moteurDroit(-1, v); }\nvoid tournerDroite(int v)  { moteurGauche(1, v);  moteurDroit(-1, v); }\nvoid tournerGauche(int v)  { moteurGauche(-1, v); moteurDroit(1, v);  }\nvoid arreter()             { moteurGauche(0, 0);  moteurDroit(0, 0);  }\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid setup() {\n  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  Serial.begin(9600);\n  delay(2000);   // 2 secondes pour poser le robot\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.println(distance);\n\n  if (distance > 0 && distance < DISTANCE_MIN) {\n    arreter();               // Obstacle !\n    delay(200);\n    reculer(VITESSE);\n    delay(400);\n    tournerDroite(VITESSE);  // Changer de direction\n    delay(400);\n  } else {\n    avancer(VITESSE);        // Voie libre\n  }\n  delay(50);\n}\n",
    "explications": [
      {
        "ligne": "moteurGauche(int sens, int vitesse)",
        "texte": {
          "fr": "IN1/IN2 choisissent le sens, ENA règle la vitesse grâce au PWM.",
          "ar": "المنفذان IN1/IN2 يحددان الاتجاه، و ENA يضبط السرعة بواسطة PWM."
        }
      },
      {
        "ligne": "analogWrite(ENA, vitesse);",
        "texte": {
          "fr": "Envoie un signal PWM de 0 (arrêt) à 255 (pleine vitesse).",
          "ar": "ترسل إشارة PWM من 0 (توقف) إلى 255 (السرعة القصوى)."
        }
      },
      {
        "ligne": "tournerDroite(int v)",
        "texte": {
          "fr": "Une roue avance, l'autre recule : le robot pivote sur place.",
          "ar": "عجلة تتقدم والأخرى تتراجع: يدور الروبوت في مكانه."
        }
      },
      {
        "ligne": "if (distance > 0 && distance < DISTANCE_MIN)",
        "texte": {
          "fr": "&& veut dire « ET » : les deux conditions doivent être vraies.",
          "ar": "الرمز && يعني « و »: يجب أن يتحقق الشرطان معا."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482511056642905089",
    "simulable": true,
    "simulationVariante": {
      "fr": "Dans la simulation, le module L298N et les moteurs sont remplacés par des LED : vertes = marche avant, rouges = marche arrière, jaunes = vitesse.",
      "ar": "في المحاكاة، تُعوَّض وحدة L298N والمحركات بمصابيح: الخضراء = إلى الأمام، الحمراء = إلى الخلف، الصفراء = السرعة."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Une roue tourne à l'envers.",
          "ar": "عجلة تدور في الاتجاه المعاكس."
        },
        "solution": {
          "fr": "Inverse les deux fils de ce moteur sur le bornier du L298N.",
          "ar": "اعكس سلكي هذا المحرك في مربط L298N."
        }
      },
      {
        "probleme": {
          "fr": "Les moteurs ne tournent pas mais l'Arduino fonctionne.",
          "ar": "المحركات لا تدور لكن الأردوينو يشتغل."
        },
        "solution": {
          "fr": "Vérifie la batterie, la masse commune (GND) et que les cavaliers ENA/ENB sont retirés et remplacés par les fils.",
          "ar": "تحقق من البطارية، ومن الأرضي المشترك GND، ومن أن القنطرتين ENA/ENB منزوعتان وعُوِّضتا بالأسلاك."
        }
      },
      {
        "probleme": {
          "fr": "Le robot bourdonne mais n'avance pas.",
          "ar": "الروبوت يطن لكنه لا يتحرك."
        },
        "solution": {
          "fr": "La vitesse est trop faible : augmente VITESSE (entre 120 et 255).",
          "ar": "السرعة ضعيفة جدا: زِد قيمة VITESSE (بين 120 و255)."
        }
      },
      {
        "probleme": {
          "fr": "Le robot fonce dans les obstacles.",
          "ar": "الروبوت يصطدم بالعوائق."
        },
        "solution": {
          "fr": "Augmente DISTANCE_MIN ou diminue VITESSE : le robot n'a pas le temps de freiner.",
          "ar": "زِد DISTANCE_MIN أو خفّض VITESSE: الروبوت لا يجد الوقت الكافي للتوقف."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi utiliser un L298N au lieu de brancher les moteurs sur l'Arduino ?",
          "ar": "لماذا نستعمل L298N بدل ربط المحركات بالأردوينو مباشرة؟"
        },
        "choix": [
          {
            "fr": "Les moteurs demandent trop de courant",
            "ar": "المحركات تحتاج تيارا كبيرا"
          },
          {
            "fr": "Pour avoir plus de broches",
            "ar": "للحصول على منافذ أكثر"
          },
          {
            "fr": "C'est plus joli",
            "ar": "لأنه أجمل"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une broche Arduino donne 40 mA maximum, un moteur en demande plusieurs centaines.",
          "ar": "منفذ الأردوينو يعطي 40 ميلي أمبير كحد أقصى، والمحرك يحتاج مئات."
        }
      },
      {
        "question": {
          "fr": "Que fait analogWrite(ENA, 255) ?",
          "ar": "ماذا تفعل analogWrite(ENA, 255)؟"
        },
        "choix": [
          {
            "fr": "Arrête le moteur",
            "ar": "توقف المحرك"
          },
          {
            "fr": "Pleine vitesse",
            "ar": "السرعة القصوى"
          },
          {
            "fr": "Change le sens",
            "ar": "تغير الاتجاه"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "255 est la valeur PWM maximale.",
          "ar": "255 هي أقصى قيمة PWM."
        }
      },
      {
        "question": {
          "fr": "Pourquoi relier les GND de l'Arduino et du L298N ?",
          "ar": "لماذا نربط GND الأردوينو بـ GND وحدة L298N؟"
        },
        "choix": [
          {
            "fr": "Pour avoir une référence commune",
            "ar": "للحصول على مرجع مشترك"
          },
          {
            "fr": "Pour recharger la batterie",
            "ar": "لشحن البطارية"
          },
          {
            "fr": "Ce n'est pas nécessaire",
            "ar": "ليس ضروريا"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans masse commune, le L298N ne comprend pas les signaux de l'Arduino.",
          "ar": "بدون أرضي مشترك، لا تفهم وحدة L298N إشارات الأردوينو."
        }
      },
      {
        "question": {
          "fr": "Comment le robot tourne-t-il sur place ?",
          "ar": "كيف يدور الروبوت في مكانه؟"
        },
        "choix": [
          {
            "fr": "Les deux roues avancent",
            "ar": "العجلتان تتقدمان"
          },
          {
            "fr": "Une roue avance, l'autre recule",
            "ar": "عجلة تتقدم والأخرى تتراجع"
          },
          {
            "fr": "Les deux roues s'arrêtent",
            "ar": "العجلتان تتوقفان"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "En tournant en sens opposés, les roues font pivoter le robot.",
          "ar": "بالدوران في اتجاهين متعاكسين، تجعل العجلات الروبوت يدور."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un servo sous le capteur pour regarder à gauche et à droite, et tourner du côté le plus dégagé.",
      "ar": "أضف سيرفو تحت المستشعر لينظر يمينا ويسارا، ثم يتجه نحو الجهة الأكثر خلوا."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/robot-evite-obstacles/couverture.svg",
      "cablage": "assets/images/projets/robot-evite-obstacles/cablage.svg",
      "resultat": "assets/images/projets/robot-evite-obstacles/resultat.jpg"
    }
  },
  {
    "id": "robot-suiveur-ligne",
    "niveau": 3,
    "montages": ["montage-robot", "montage-ligne"],
    "ordre": 4,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 120,
    "difficulte": 4,
    "titre": {
      "fr": "Robot suiveur de ligne",
      "ar": "روبوت تتبع الخط"
    },
    "resume": {
      "fr": "Un robot qui suit une ligne noire tracée au sol, comme les robots d'usine.",
      "ar": "روبوت يتبع خطا أسود مرسوما على الأرض، مثل روبوتات المصانع."
    },
    "objectif": {
      "fr": "Lire deux capteurs infrarouges et corriger la trajectoire du robot en temps réel.",
      "ar": "قراءة مستشعرين بالأشعة تحت الحمراء وتصحيح مسار الروبوت في الوقت الحقيقي."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "chassis-robot",
        "quantite": 1
      },
      {
        "id": "moteur-dc",
        "quantite": 2
      },
      {
        "id": "l298n",
        "quantite": 1
      },
      {
        "id": "capteur-ir",
        "quantite": 2
      },
      {
        "id": "batterie",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 14
      }
    ],
    "connexions": [
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENA",
        "brocheNom": {
          "fr": "ENA",
          "ar": "ENA"
        },
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN1",
        "brocheNom": {
          "fr": "IN1",
          "ar": "IN1"
        },
        "brocheCarte": "D7",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN2",
        "brocheNom": {
          "fr": "IN2",
          "ar": "IN2"
        },
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "ENB",
        "brocheNom": {
          "fr": "ENB",
          "ar": "ENB"
        },
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN3",
        "brocheNom": {
          "fr": "IN3",
          "ar": "IN3"
        },
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN4",
        "brocheNom": {
          "fr": "IN4",
          "ar": "IN4"
        },
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "5V",
        "brocheNom": {
          "fr": "5V",
          "ar": "5V"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "IR gauche",
        "nom": {
          "fr": "IR gauche",
          "ar": "مستشعر الخط الأيسر"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "IR gauche",
        "nom": {
          "fr": "IR gauche",
          "ar": "مستشعر الخط الأيسر"
        },
        "brocheComposant": "OUT",
        "brocheNom": {
          "fr": "OUT",
          "ar": "OUT"
        },
        "brocheCarte": "D2",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "IR gauche",
        "nom": {
          "fr": "IR gauche",
          "ar": "مستشعر الخط الأيسر"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "IR droit",
        "nom": {
          "fr": "IR droit",
          "ar": "مستشعر الخط الأيمن"
        },
        "brocheComposant": "VCC",
        "brocheNom": {
          "fr": "VCC",
          "ar": "VCC"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "IR droit",
        "nom": {
          "fr": "IR droit",
          "ar": "مستشعر الخط الأيمن"
        },
        "brocheComposant": "OUT",
        "brocheNom": {
          "fr": "OUT",
          "ar": "OUT"
        },
        "brocheCarte": "D3",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "IR droit",
        "nom": {
          "fr": "IR droit",
          "ar": "مستشعر الخط الأيمن"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Monter le châssis",
          "ar": "ركّب الهيكل"
        },
        "texte": {
          "fr": "Fixe les 2 moteurs, les roues, la roue folle et le support de piles sur le plateau.",
          "ar": "ثبّت المحركين والعجلتين والعجلة الحرة وحامل البطاريات على اللوحة."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-1.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le L298N",
          "ar": "اربط وحدة L298N"
        },
        "texte": {
          "fr": "Moteur gauche sur OUT1-OUT2, moteur droit sur OUT3-OUT4. Batterie + sur la borne 12V, batterie - sur GND. Retire les cavaliers ENA et ENB.",
          "ar": "المحرك الأيسر بـ OUT1-OUT2، والمحرك الأيمن بـ OUT3-OUT4. موجب البطارية بالمربط 12V، وسالبها بـ GND. انزع القنطرتين ENA و ENB."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-2.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Relier le L298N à l'Arduino",
          "ar": "اربط L298N بالأردوينو"
        },
        "texte": {
          "fr": "ENA→5, IN1→7, IN2→8, ENB→6, IN3→9, IN4→10. Relie le GND du L298N au GND de l'Arduino et le 5V du L298N au 5V de l'Arduino.",
          "ar": "اربط ENA بالمنفذ 5، و IN1 بالمنفذ 7، و IN2 بالمنفذ 8، و ENB بالمنفذ 6، و IN3 بالمنفذ 9، و IN4 بالمنفذ 10. ثم اربط GND الخاص بـ L298N بـ GND الأردوينو، و5V الخاص بـ L298N بـ 5V الأردوينو."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-3.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Installer les capteurs IR",
          "ar": "ركّب مستشعرات الأشعة"
        },
        "texte": {
          "fr": "Fixe les 2 capteurs sous l'avant du robot, à 5-10 mm du sol, écartés un peu plus que la largeur de la ligne. Gauche→2, droit→3.",
          "ar": "ثبّت المستشعرين تحت مقدمة الروبوت، على بعد 5 إلى 10 مم من الأرض، ومتباعدين أكثر قليلا من عرض الخط. الأيسر بالمنفذ 2، والأيمن بالمنفذ 3."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-4.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Tracer la piste",
          "ar": "ارسم المسار"
        },
        "texte": {
          "fr": "Colle du ruban adhésif noir (2 cm de large) sur un sol ou un carton blanc, avec des virages doux.",
          "ar": "الصق شريطا لاصقا أسود (عرضه 2 سم) على أرضية أو كرتون أبيض، مع منعطفات خفيفة."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-5.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Régler les capteurs",
          "ar": "اضبط المستشعرات"
        },
        "texte": {
          "fr": "Tourne la vis bleue de chaque capteur : sa petite LED doit s'éteindre sur le noir et s'allumer sur le blanc.",
          "ar": "أدر البرغي الأزرق لكل مستشعر: يجب أن ينطفئ مصباحه الصغير فوق الأسود ويضيء فوق الأبيض."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-6.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-6.svg"
      },
      {
        "titre": {
          "fr": "Tester sur la piste",
          "ar": "جرّب على المسار"
        },
        "texte": {
          "fr": "Pose le robot sur la ligne, entre les deux capteurs, et ajuste VITESSE si besoin.",
          "ar": "ضع الروبوت فوق الخط، بين المستشعرين، واضبط VITESSE عند الحاجة."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-7.jpg",
        "illustration": "assets/images/projets/robot-suiveur-ligne/etape-7.svg"
      }
    ],
    "bibliotheques": [],
    "code": "// Robot suiveur de ligne\n// Broches du driver L298N\nconst int ENA = 5;   // Vitesse moteur gauche (PWM)\nconst int IN1 = 7;\nconst int IN2 = 8;\nconst int ENB = 6;   // Vitesse moteur droit (PWM)\nconst int IN3 = 9;\nconst int IN4 = 10;\nconst int IR_GAUCHE = 2;\nconst int IR_DROIT  = 3;\nconst int NOIR_DETECTE = HIGH;  // Mettre LOW si vos capteurs fonctionnent à l'inverse\n\nconst int VITESSE = 130;        // Lent = plus précis\n\n// Moteur A = gauche, moteur B = droit\nvoid moteurGauche(int sens, int vitesse) {   // sens : 1 avant, -1 arrière, 0 stop\n  digitalWrite(IN1, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN2, sens == -1 ? HIGH : LOW);\n  analogWrite(ENA, sens == 0 ? 0 : vitesse);\n}\n\nvoid moteurDroit(int sens, int vitesse) {\n  digitalWrite(IN3, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN4, sens == -1 ? HIGH : LOW);\n  analogWrite(ENB, sens == 0 ? 0 : vitesse);\n}\n\nvoid avancer(int v)        { moteurGauche(1, v);  moteurDroit(1, v);  }\nvoid reculer(int v)        { moteurGauche(-1, v); moteurDroit(-1, v); }\nvoid tournerDroite(int v)  { moteurGauche(1, v);  moteurDroit(-1, v); }\nvoid tournerGauche(int v)  { moteurGauche(-1, v); moteurDroit(1, v);  }\nvoid arreter()             { moteurGauche(0, 0);  moteurDroit(0, 0);  }\n\nvoid setup() {\n  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);\n  pinMode(IR_GAUCHE, INPUT);\n  pinMode(IR_DROIT, INPUT);\n  delay(2000);\n}\n\nvoid loop() {\n  bool gaucheNoir = digitalRead(IR_GAUCHE) == NOIR_DETECTE;\n  bool droitNoir  = digitalRead(IR_DROIT)  == NOIR_DETECTE;\n\n  if (!gaucheNoir && !droitNoir) {\n    avancer(VITESSE);              // Ligne entre les capteurs : tout droit\n  } else if (gaucheNoir && !droitNoir) {\n    moteurGauche(0, 0);            // Ligne à gauche : on tourne à gauche\n    moteurDroit(1, VITESSE);\n  } else if (!gaucheNoir && droitNoir) {\n    moteurGauche(1, VITESSE);      // Ligne à droite : on tourne à droite\n    moteurDroit(0, 0);\n  } else {\n    arreter();                     // Les deux sur le noir : fin de piste\n  }\n}\n",
    "explications": [
      {
        "ligne": "const int NOIR_DETECTE = HIGH;",
        "texte": {
          "fr": "La plupart des modules donnent HIGH sur le noir. Si le robot fait l'inverse, mets LOW.",
          "ar": "معظم الوحدات تعطي HIGH فوق الأسود. إذا فعل الروبوت العكس، ضع LOW."
        }
      },
      {
        "ligne": "bool gaucheNoir = ...",
        "texte": {
          "fr": "Une variable booléenne vaut vrai (true) ou faux (false).",
          "ar": "المتغير المنطقي قيمته إما صحيح (true) أو خطأ (false)."
        }
      },
      {
        "ligne": "!gaucheNoir",
        "texte": {
          "fr": "Le point d'exclamation veut dire « NON ».",
          "ar": "علامة التعجب تعني « لا » (النفي)."
        }
      },
      {
        "ligne": "moteurGauche(0, 0); moteurDroit(1, VITESSE);",
        "texte": {
          "fr": "Seule la roue droite tourne : le robot vire vers la gauche pour retrouver la ligne.",
          "ar": "العجلة اليمنى وحدها تدور: ينعطف الروبوت نحو اليسار ليعود إلى الخط."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482511199752573953",
    "simulable": true,
    "simulationVariante": {
      "fr": "Dans la simulation, les moteurs sont remplacés par des LED et les deux capteurs de ligne par deux interrupteurs.",
      "ar": "في المحاكاة، تُعوَّض المحركات بمصابيح ومستشعرا الخط بمفتاحين."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Une roue tourne à l'envers.",
          "ar": "عجلة تدور في الاتجاه المعاكس."
        },
        "solution": {
          "fr": "Inverse les deux fils de ce moteur sur le bornier du L298N.",
          "ar": "اعكس سلكي هذا المحرك في مربط L298N."
        }
      },
      {
        "probleme": {
          "fr": "Les moteurs ne tournent pas mais l'Arduino fonctionne.",
          "ar": "المحركات لا تدور لكن الأردوينو يشتغل."
        },
        "solution": {
          "fr": "Vérifie la batterie, la masse commune (GND) et que les cavaliers ENA/ENB sont retirés et remplacés par les fils.",
          "ar": "تحقق من البطارية، ومن الأرضي المشترك GND، ومن أن القنطرتين ENA/ENB منزوعتان وعُوِّضتا بالأسلاك."
        }
      },
      {
        "probleme": {
          "fr": "Le robot bourdonne mais n'avance pas.",
          "ar": "الروبوت يطن لكنه لا يتحرك."
        },
        "solution": {
          "fr": "La vitesse est trop faible : augmente VITESSE (entre 120 et 255).",
          "ar": "السرعة ضعيفة جدا: زِد قيمة VITESSE (بين 120 و255)."
        }
      },
      {
        "probleme": {
          "fr": "Le robot s'éloigne de la ligne au lieu de la suivre.",
          "ar": "الروبوت يبتعد عن الخط بدل أن يتبعه."
        },
        "solution": {
          "fr": "Les capteurs gauche et droit sont inversés : échange les fils des broches 2 et 3.",
          "ar": "المستشعران الأيسر والأيمن معكوسان: بدّل سلكي المنفذين 2 و3."
        }
      },
      {
        "probleme": {
          "fr": "Le robot sort de la piste dans les virages.",
          "ar": "الروبوت يخرج من المسار في المنعطفات."
        },
        "solution": {
          "fr": "Diminue VITESSE et rends les virages moins serrés.",
          "ar": "خفّض VITESSE واجعل المنعطفات أقل حدة."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi le capteur IR distingue-t-il le noir du blanc ?",
          "ar": "لماذا يميز مستشعر الأشعة بين الأسود والأبيض؟"
        },
        "choix": [
          {
            "fr": "Le blanc réfléchit l'infrarouge, le noir l'absorbe",
            "ar": "الأبيض يعكس الأشعة تحت الحمراء والأسود يمتصها"
          },
          {
            "fr": "Il voit les couleurs comme une caméra",
            "ar": "يرى الألوان مثل الكاميرا"
          },
          {
            "fr": "Il mesure la température",
            "ar": "يقيس الحرارة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le capteur émet de l'infrarouge et regarde s'il revient.",
          "ar": "يُصدر المستشعر أشعة تحت حمراء وينظر هل تعود."
        }
      },
      {
        "question": {
          "fr": "Si le capteur gauche voit la ligne, le robot doit...",
          "ar": "إذا رأى المستشعر الأيسر الخط، يجب على الروبوت أن..."
        },
        "choix": [
          {
            "fr": "tourner à droite",
            "ar": "ينعطف يمينا"
          },
          {
            "fr": "tourner à gauche",
            "ar": "ينعطف يسارا"
          },
          {
            "fr": "reculer",
            "ar": "يتراجع"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "La ligne est partie vers la gauche : il faut aller la rechercher de ce côté.",
          "ar": "الخط اتجه نحو اليسار: يجب البحث عنه من تلك الجهة."
        }
      },
      {
        "question": {
          "fr": "Que signifie l'opérateur ! en C ?",
          "ar": "ماذا يعني الرمز ! في لغة C؟"
        },
        "choix": [
          {
            "fr": "ET",
            "ar": "و"
          },
          {
            "fr": "OU",
            "ar": "أو"
          },
          {
            "fr": "NON",
            "ar": "لا (النفي)"
          }
        ],
        "bonne": 2,
        "explication": {
          "fr": "!vrai donne faux, et !faux donne vrai.",
          "ar": "نفي الصحيح يعطي خطأ، ونفي الخطأ يعطي صحيحا."
        }
      }
    ],
    "defi": {
      "fr": "Organise une course entre les équipes : le robot le plus rapide à faire un tour complet sans sortir gagne !",
      "ar": "نظّم سباقا بين الفرق: الروبوت الأسرع في إكمال دورة كاملة دون الخروج من المسار هو الفائز!"
    },
    "points": 115,
    "images": {
      "couverture": "assets/images/projets/robot-suiveur-ligne/couverture.svg",
      "cablage": "assets/images/projets/robot-suiveur-ligne/cablage.svg",
      "resultat": "assets/images/projets/robot-suiveur-ligne/resultat.jpg"
    }
  },
  {
    "id": "bras-robotise",
    "niveau": 3,
    "ordre": 5,
    "statut": "disponible",
    "carte": "arduino-uno",
    "duree": 90,
    "difficulte": 3,
    "titre": {
      "fr": "Bras robotisé à pince",
      "ar": "ذراع روبوتية بملقط"
    },
    "resume": {
      "fr": "Une pince commandée par un potentiomètre, qui mémorise des mouvements et les rejoue toute seule.",
      "ar": "ملقط يُتحكم فيه بمقياس الجهد، يحفظ الحركات ويعيدها وحده."
    },
    "objectif": {
      "fr": "Commander un servomoteur avec un potentiomètre en limitant ses angles, puis enregistrer des positions dans un tableau pour les rejouer.",
      "ar": "التحكم في محرك سيرفو بمقياس الجهد مع تحديد زواياه، ثم تسجيل مواضع في جدول لإعادة تنفيذها."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "servo-sg90",
        "quantite": 1
      },
      {
        "id": "pince-robot",
        "quantite": 1
      },
      {
        "id": "potentiometre",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 2
      },
      {
        "id": "fils-dupont",
        "quantite": 12
      }
    ],
    "connexions": [
      {
        "composant": "Servo SG90 (pince)",
        "nom": {
          "fr": "Servo SG90 (pince)",
          "ar": "سيرفو الملقط SG90"
        },
        "brocheComposant": "Rouge (VCC)",
        "brocheNom": {
          "fr": "Rouge (VCC)",
          "ar": "الأحمر (VCC)"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Servo SG90 (pince)",
        "nom": {
          "fr": "Servo SG90 (pince)",
          "ar": "سيرفو الملقط SG90"
        },
        "brocheComposant": "Marron (GND)",
        "brocheNom": {
          "fr": "Marron (GND)",
          "ar": "البني (GND)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Servo SG90 (pince)",
        "nom": {
          "fr": "Servo SG90 (pince)",
          "ar": "سيرفو الملقط SG90"
        },
        "brocheComposant": "Orange (signal)",
        "brocheNom": {
          "fr": "Orange (signal)",
          "ar": "البرتقالي (الإشارة)"
        },
        "brocheCarte": "D6",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Patte gauche",
        "brocheNom": {
          "fr": "Patte gauche",
          "ar": "الرِّجل اليسرى"
        },
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Curseur (milieu)",
        "brocheNom": {
          "fr": "Curseur (milieu)",
          "ar": "المنزلق (الوسط)"
        },
        "brocheCarte": "A0",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Potentiomètre",
        "nom": {
          "fr": "Potentiomètre",
          "ar": "مقياس الجهد"
        },
        "brocheComposant": "Patte droite",
        "brocheNom": {
          "fr": "Patte droite",
          "ar": "الرِّجل اليمنى"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Bouton mémoire",
        "nom": {
          "fr": "Bouton mémoire",
          "ar": "زر الذاكرة"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D2",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "Bouton rejouer",
        "nom": {
          "fr": "Bouton rejouer",
          "ar": "زر الإعادة"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرِّجل 1"
        },
        "brocheCarte": "D3",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "2 boutons",
        "nom": {
          "fr": "2 boutons",
          "ar": "الزران"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2",
          "ar": "الرِّجل 2"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Monter la pince",
          "ar": "ركّب الملقط"
        },
        "texte": {
          "fr": "Avant de fixer la pince, téléverse le code et tourne le potentiomètre à mi-course : le servo se place au milieu. Monte alors la pince sur le servo.",
          "ar": "قبل تثبيت الملقط، ارفع الشفرة وأدر مقياس الجهد إلى منتصفه: يتموضع السيرفو في الوسط. ثم ركّب الملقط على السيرفو."
        },
        "image": "assets/images/projets/bras-robotise/etape-1.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Brancher le servo",
          "ar": "اربط السيرفو"
        },
        "texte": {
          "fr": "Fil marron au GND, fil rouge au 5V, fil orange sur D6.",
          "ar": "السلك البني بـ GND، والسلك الأحمر بـ 5V، والسلك البرتقالي بالمنفذ D6."
        },
        "image": "assets/images/projets/bras-robotise/etape-2.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le potentiomètre",
          "ar": "اربط مقياس الجهد"
        },
        "texte": {
          "fr": "Pattes des bords au 5V et au GND, curseur (milieu) sur A0.",
          "ar": "الرِّجلان الجانبيتان بـ 5V و GND، والمنزلق (الوسط) بالمنفذ A0."
        },
        "image": "assets/images/projets/bras-robotise/etape-3.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Brancher les 2 boutons",
          "ar": "اربط الزرين"
        },
        "texte": {
          "fr": "Bouton « mémoire » sur D2, bouton « rejouer » sur D3, l'autre patte de chacun au GND.",
          "ar": "زر « الذاكرة » على D2، وزر « الإعادة » على D3، والرِّجل الأخرى لكل منهما بـ GND."
        },
        "image": "assets/images/projets/bras-robotise/etape-4.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Régler les limites",
          "ar": "اضبط الحدود"
        },
        "texte": {
          "fr": "Tourne doucement : si la pince force en position fermée ou ouverte, change ANGLE_MIN ou ANGLE_MAX. Un servo qui force chauffe et s'abîme.",
          "ar": "أدر ببطء: إذا ضغط الملقط في وضعية الإغلاق أو الفتح، غيّر ANGLE_MIN أو ANGLE_MAX. السيرفو الذي يضغط يسخن ويتلف."
        },
        "image": "assets/images/projets/bras-robotise/etape-5.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Enregistrer et rejouer",
          "ar": "سجّل وأعد"
        },
        "texte": {
          "fr": "Choisis une position, appuie sur « mémoire » ; recommence plusieurs fois, puis appuie sur « rejouer ». Les deux boutons ensemble effacent la mémoire.",
          "ar": "اختر وضعية واضغط على « الذاكرة »؛ كرر ذلك عدة مرات، ثم اضغط على « الإعادة ». الضغط على الزرين معا يمحو الذاكرة."
        },
        "image": "assets/images/projets/bras-robotise/etape-6.jpg",
        "illustration": "assets/images/projets/bras-robotise/etape-6.svg"
      }
    ],
    "bibliotheques": [
      "Servo"
    ],
    "code": "// Bras robotisé à pince\n#include <Servo.h>\n\nconst int PIN_SERVO = 6;\nconst int POT = A0;\nconst int BOUTON_MEMO = 2;      // Enregistrer la position\nconst int BOUTON_REJOUER = 3;   // Rejouer les positions\nconst int ANGLE_MIN = 10;       // Pince fermée : à régler sans forcer\nconst int ANGLE_MAX = 100;      // Pince ouverte\nconst int MAX_POSITIONS = 10;\n\nServo pince;\nint positions[MAX_POSITIONS];   // La mémoire du bras\nint nb = 0;                     // Nombre de positions enregistrées\n\nvoid setup() {\n  pinMode(BOUTON_MEMO, INPUT_PULLUP);\n  pinMode(BOUTON_REJOUER, INPUT_PULLUP);\n  pince.attach(PIN_SERVO);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // 1) Le potentiomètre commande la pince, entre les deux limites\n  int angle = map(analogRead(POT), 0, 1023, ANGLE_MIN, ANGLE_MAX);\n  pince.write(angle);\n\n  bool memo = (digitalRead(BOUTON_MEMO) == LOW);\n  bool rejouer = (digitalRead(BOUTON_REJOUER) == LOW);\n\n  if (memo && rejouer) {                  // 2) Les deux ensemble : tout effacer\n    nb = 0;\n    Serial.println(\"Memoire effacee\");\n    delay(500);\n  } else if (memo && nb < MAX_POSITIONS) { // 3) Mémoriser la position\n    positions[nb] = angle;\n    nb++;\n    Serial.print(\"Position \");\n    Serial.print(nb);\n    Serial.print(\" : \");\n    Serial.println(angle);\n    delay(300);                           // Un seul enregistrement par appui\n  } else if (rejouer && nb > 0) {         // 4) Rejouer toutes les positions\n    for (int i = 0; i < nb; i++) {\n      pince.write(positions[i]);\n      delay(800);\n    }\n  }\n  delay(20);\n}\n",
    "explications": [
      {
        "ligne": "map(analogRead(POT), 0, 1023, ANGLE_MIN, ANGLE_MAX)",
        "texte": {
          "fr": "Le potentiomètre (0 à 1023) devient un angle entre les deux limites : la pince ne peut jamais forcer.",
          "ar": "مقياس الجهد (من 0 إلى 1023) يتحول إلى زاوية بين الحدين: فلا يمكن للملقط أن يضغط أبدا."
        }
      },
      {
        "ligne": "int positions[MAX_POSITIONS];",
        "texte": {
          "fr": "Un tableau de 10 cases sert de mémoire : chaque case garde un angle.",
          "ar": "جدول من 10 خانات يُستعمل كذاكرة: كل خانة تحفظ زاوية."
        }
      },
      {
        "ligne": "positions[nb] = angle; nb++;",
        "texte": {
          "fr": "On range l'angle dans la première case libre, puis on avance au rang suivant.",
          "ar": "نضع الزاوية في أول خانة فارغة، ثم ننتقل إلى الرتبة التالية."
        }
      },
      {
        "ligne": "if (memo && rejouer)",
        "texte": {
          "fr": "On teste d'abord les deux boutons ensemble : sinon l'appui double serait pris pour un simple « mémoire ».",
          "ar": "نختبر أولا الزرين معا: وإلا اعتُبر الضغط المزدوج ضغطة « ذاكرة » بسيطة."
        }
      },
      {
        "ligne": "for (int i = 0; i < nb; i++)",
        "texte": {
          "fr": "Pour rejouer, on parcourt la mémoire dans l'ordre et on attend 800 ms entre deux positions.",
          "ar": "للإعادة، نمر على الذاكرة بالترتيب وننتظر 800 ميلي ثانية بين وضعيتين."
        }
      }
    ],
    "wokwiUrl": "https://wokwi.com/projects/482516788591003649",
    "simulable": true,
    "depannage": [
      {
        "probleme": {
          "fr": "Le servo tremble ou l'Arduino redémarre.",
          "ar": "السيرفو يرتجف أو الأردوينو يعيد التشغيل."
        },
        "solution": {
          "fr": "La pince force en butée : réduis ANGLE_MAX ou augmente ANGLE_MIN. Branche l'Arduino directement sur l'ordinateur.",
          "ar": "الملقط يضغط عند نهاية حركته: قلّل ANGLE_MAX أو زد ANGLE_MIN. اربط الأردوينو مباشرة بالحاسوب."
        }
      },
      {
        "probleme": {
          "fr": "La pince bouge à l'envers du potentiomètre.",
          "ar": "الملقط يتحرك عكس مقياس الجهد."
        },
        "solution": {
          "fr": "Inverse ANGLE_MIN et ANGLE_MAX dans map(), ou les fils 5V et GND du potentiomètre.",
          "ar": "اعكس ANGLE_MIN و ANGLE_MAX في map()، أو سلكي 5V و GND لمقياس الجهد."
        }
      },
      {
        "probleme": {
          "fr": "Un appui enregistre plusieurs positions.",
          "ar": "ضغطة واحدة تسجّل عدة وضعيات."
        },
        "solution": {
          "fr": "Relâche le bouton plus vite, ou augmente delay(300) à delay(500).",
          "ar": "ارفع إصبعك أسرع، أو زد delay(300) إلى delay(500)."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi limiter l'angle entre ANGLE_MIN et ANGLE_MAX ?",
          "ar": "لماذا نحدّ الزاوية بين ANGLE_MIN و ANGLE_MAX؟"
        },
        "choix": [
          {
            "fr": "Pour que la pince ne force pas",
            "ar": "حتى لا يضغط الملقط"
          },
          {
            "fr": "Pour aller plus vite",
            "ar": "للحصول على سرعة أكبر"
          },
          {
            "fr": "Pour économiser la mémoire",
            "ar": "لتوفير الذاكرة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Un servo bloqué en butée consomme beaucoup, chauffe et peut casser ses engrenages.",
          "ar": "السيرفو المتوقف عند نهاية حركته يستهلك كثيرا ويسخن، وقد تنكسر تروسه."
        }
      },
      {
        "question": {
          "fr": "Combien de positions la mémoire peut-elle garder ?",
          "ar": "كم وضعية يمكن أن تحفظها الذاكرة؟"
        },
        "choix": [
          {
            "fr": "1",
            "ar": "1"
          },
          {
            "fr": "10",
            "ar": "10"
          },
          {
            "fr": "180",
            "ar": "180"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Le tableau positions a MAX_POSITIONS = 10 cases.",
          "ar": "الجدول positions له MAX_POSITIONS = 10 خانات."
        }
      },
      {
        "question": {
          "fr": "Après 3 enregistrements, que vaut nb ?",
          "ar": "بعد 3 تسجيلات، كم تساوي nb؟"
        },
        "choix": [
          {
            "fr": "2",
            "ar": "2"
          },
          {
            "fr": "3",
            "ar": "3"
          },
          {
            "fr": "10",
            "ar": "10"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "nb augmente de 1 à chaque enregistrement : 3. Les angles sont dans les cases 0, 1 et 2.",
          "ar": "تزيد nb بواحد عند كل تسجيل: 3. والزوايا في الخانات 0 و 1 و 2."
        }
      },
      {
        "question": {
          "fr": "Comment effacer la mémoire ?",
          "ar": "كيف نمحو الذاكرة؟"
        },
        "choix": [
          {
            "fr": "Appuyer sur les deux boutons ensemble",
            "ar": "الضغط على الزرين معا"
          },
          {
            "fr": "Tourner le potentiomètre à fond",
            "ar": "إدارة مقياس الجهد إلى النهاية"
          },
          {
            "fr": "Débrancher le servo",
            "ar": "فصل السيرفو"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Les deux boutons ensemble remettent nb à 0. Débrancher l'Arduino efface aussi tout.",
          "ar": "الزران معا يعيدان nb إلى 0. وفصل الأردوينو يمحو كل شيء أيضا."
        }
      }
    ],
    "defi": {
      "fr": "Avec un deuxième servo, monte la pince sur la base rotative : un bouton choisit quel servo le potentiomètre commande, et la mémoire garde les deux angles à chaque position.",
      "ar": "بسيرفو ثانٍ، ركّب الملقط على القاعدة الدوارة: زر يختار السيرفو الذي يتحكم فيه مقياس الجهد، والذاكرة تحفظ الزاويتين في كل وضعية."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/bras-robotise/couverture.svg",
      "cablage": "assets/images/projets/bras-robotise/cablage.svg",
      "resultat": "assets/images/projets/bras-robotise/resultat.jpg"
    }
  },
  {
    "id": "quiz-lcd",
    "niveau": 3,
    "ordre": 6,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Quiz sur écran LCD",
      "ar": "مسابقة على شاشة LCD"
    },
    "resume": {
      "fr": "L'écran pose des questions, on répond avec deux boutons et le buzzer annonce le résultat.",
      "ar": "الشاشة تطرح أسئلة، نجيب بزرين، والطنان يعلن النتيجة."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "lcd-i2c",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 2
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 10
      }
    ],
    "images": {
      "couverture": "assets/images/projets/quiz-lcd/couverture.svg"
    }
  },
  {
    "id": "centre-controle",
    "niveau": 3,
    "ordre": 7,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Centre de contrôle",
      "ar": "مركز المراقبة"
    },
    "resume": {
      "fr": "Capteurs, écran et alarme réunis dans un tableau de bord qui surveille la salle.",
      "ar": "مستشعرات وشاشة وإنذار مجتمعة في لوحة قيادة تراقب القاعة."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "ldr",
        "quantite": 1
      },
      {
        "id": "lcd-i2c",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 14
      }
    ],
    "images": {
      "couverture": "assets/images/projets/centre-controle/couverture.svg"
    }
  },
  {
    "id": "robot-bluetooth-esp32",
    "niveau": 4,
    "montages": ["montage-robot"],
    "ordre": 1,
    "statut": "disponible",
    "carte": "esp32",
    "duree": 120,
    "difficulte": 4,
    "titre": {
      "fr": "Robot piloté par téléphone",
      "ar": "روبوت يُقاد بالهاتف"
    },
    "resume": {
      "fr": "Pilote ton robot depuis ton téléphone grâce au Bluetooth intégré de l'ESP32.",
      "ar": "قُد روبوتك من هاتفك بفضل البلوتوث المدمج في ESP32."
    },
    "objectif": {
      "fr": "Programmer l'ESP32, recevoir des commandes Bluetooth et les transformer en mouvements du robot.",
      "ar": "برمجة ESP32، واستقبال أوامر عبر البلوتوث وتحويلها إلى حركات للروبوت."
    },
    "materiel": [
      {
        "id": "esp32",
        "quantite": 1
      },
      {
        "id": "chassis-robot",
        "quantite": 1
      },
      {
        "id": "moteur-dc",
        "quantite": 2
      },
      {
        "id": "l298n",
        "quantite": 1
      },
      {
        "id": "batterie",
        "quantite": 1
      },
      {
        "id": "fils-dupont",
        "quantite": 8
      }
    ],
    "connexions": [
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN1",
        "brocheNom": {
          "fr": "IN1",
          "ar": "IN1"
        },
        "brocheCarte": "GPIO 27",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN2",
        "brocheNom": {
          "fr": "IN2",
          "ar": "IN2"
        },
        "brocheCarte": "GPIO 26",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN3",
        "brocheNom": {
          "fr": "IN3",
          "ar": "IN3"
        },
        "brocheCarte": "GPIO 25",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "IN4",
        "brocheNom": {
          "fr": "IN4",
          "ar": "IN4"
        },
        "brocheCarte": "GPIO 33",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "5V",
        "brocheNom": {
          "fr": "5V",
          "ar": "5V"
        },
        "brocheCarte": "VIN",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "nom": {
          "fr": "L298N",
          "ar": "وحدة L298N"
        },
        "brocheComposant": "GND",
        "brocheNom": {
          "fr": "GND",
          "ar": "GND"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "etapes": [
      {
        "titre": {
          "fr": "Installer l'ESP32 dans l'IDE",
          "ar": "ثبّت ESP32 في البرنامج"
        },
        "texte": {
          "fr": "Ajoute les cartes ESP32 (voir la page Bases), puis choisis « ESP32 Dev Module » dans Outils → Carte.",
          "ar": "أضف بطاقات ESP32 (انظر صفحة الأساسيات)، ثم اختر « ESP32 Dev Module » من Outils ← Carte."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-1.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-1.svg"
      },
      {
        "titre": {
          "fr": "Monter le châssis",
          "ar": "ركّب الهيكل"
        },
        "texte": {
          "fr": "Fixe les 2 moteurs, les roues, la roue folle et le support de piles sur le plateau.",
          "ar": "ثبّت المحركين والعجلتين والعجلة الحرة وحامل البطاريات على اللوحة."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-2.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-2.svg"
      },
      {
        "titre": {
          "fr": "Brancher le L298N",
          "ar": "اربط وحدة L298N"
        },
        "texte": {
          "fr": "Moteurs sur OUT1-OUT2 et OUT3-OUT4, batterie sur 12V et GND. Laisse les cavaliers ENA et ENB en place (pleine vitesse).",
          "ar": "المحركان بـ OUT1-OUT2 و OUT3-OUT4، والبطارية بـ 12V و GND. اترك القنطرتين ENA و ENB في مكانهما (السرعة القصوى)."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-3.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-3.svg"
      },
      {
        "titre": {
          "fr": "Relier à l'ESP32",
          "ar": "اربط بـ ESP32"
        },
        "texte": {
          "fr": "IN1→27, IN2→26, IN3→25, IN4→33. 5V du L298N sur VIN de l'ESP32, GND sur GND.",
          "ar": "اربط IN1 بالمنفذ 27، و IN2 بالمنفذ 26، و IN3 بالمنفذ 25، و IN4 بالمنفذ 33. واربط منفذ 5V في L298N بـ VIN في ESP32، و GND بـ GND."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-4.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-4.svg"
      },
      {
        "titre": {
          "fr": "Installer l'application",
          "ar": "ثبّت التطبيق"
        },
        "texte": {
          "fr": "Sur un téléphone Android, installe « Serial Bluetooth Terminal ». Crée 5 boutons : F (avancer), B (reculer), L (gauche), R (droite), S (stop).",
          "ar": "على هاتف أندرويد، ثبّت تطبيق « Serial Bluetooth Terminal ». أنشئ 5 أزرار: F (تقدم)، B (تراجع)، L (يسار)، R (يمين)، S (توقف)."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-5.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-5.svg"
      },
      {
        "titre": {
          "fr": "Se connecter et piloter",
          "ar": "اتصل وقُد الروبوت"
        },
        "texte": {
          "fr": "Active le Bluetooth, associe « RoboLab-Equipe1 », connecte-toi dans l'application et appuie sur les boutons.",
          "ar": "شغّل البلوتوث، اقرن الجهاز « RoboLab-Equipe1 »، اتصل من التطبيق واضغط على الأزرار."
        },
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-6.jpg",
        "illustration": "assets/images/projets/robot-bluetooth-esp32/etape-6.svg"
      }
    ],
    "bibliotheques": [
      "BluetoothSerial (incluse avec les cartes ESP32)"
    ],
    "code": "// Robot piloté par téléphone (ESP32 + Bluetooth)\n#include \"BluetoothSerial.h\"\n\nBluetoothSerial SerialBT;\n\n// Broches du L298N (cavaliers ENA et ENB laissés en place)\nconst int IN1 = 27;\nconst int IN2 = 26;\nconst int IN3 = 25;\nconst int IN4 = 33;\n\nvoid moteurs(int a, int b, int c, int d) {\n  digitalWrite(IN1, a);\n  digitalWrite(IN2, b);\n  digitalWrite(IN3, c);\n  digitalWrite(IN4, d);\n}\n\nvoid avancer()       { moteurs(HIGH, LOW,  HIGH, LOW);  }\nvoid reculer()       { moteurs(LOW,  HIGH, LOW,  HIGH); }\nvoid tournerGauche() { moteurs(LOW,  HIGH, HIGH, LOW);  }\nvoid tournerDroite() { moteurs(HIGH, LOW,  LOW,  HIGH); }\nvoid arreter()       { moteurs(LOW,  LOW,  LOW,  LOW);  }\n\nvoid setup() {\n  pinMode(IN1, OUTPUT);\n  pinMode(IN2, OUTPUT);\n  pinMode(IN3, OUTPUT);\n  pinMode(IN4, OUTPUT);\n  arreter();\n  Serial.begin(115200);\n  SerialBT.begin(\"RoboLab-Equipe1\");   // Nom visible sur le téléphone\n  Serial.println(\"Bluetooth pret !\");\n}\n\nvoid loop() {\n  if (SerialBT.available()) {\n    char commande = SerialBT.read();\n    Serial.println(commande);\n    switch (commande) {\n      case 'F': avancer();       break;\n      case 'B': reculer();       break;\n      case 'L': tournerGauche(); break;\n      case 'R': tournerDroite(); break;\n      case 'S': arreter();       break;\n    }\n  }\n}\n",
    "explications": [
      {
        "ligne": "#include \"BluetoothSerial.h\"",
        "texte": {
          "fr": "Bibliothèque fournie avec l'ESP32 pour utiliser son Bluetooth intégré.",
          "ar": "مكتبة مرفقة مع ESP32 لاستعمال البلوتوث المدمج فيها."
        }
      },
      {
        "ligne": "SerialBT.begin(\"RoboLab-Equipe1\");",
        "texte": {
          "fr": "Démarre le Bluetooth avec ce nom. Change-le pour chaque équipe !",
          "ar": "تشغّل البلوتوث بهذا الاسم. غيّره لكل فريق!"
        }
      },
      {
        "ligne": "SerialBT.available()",
        "texte": {
          "fr": "Vrai quand le téléphone a envoyé un caractère.",
          "ar": "تكون صحيحة عندما يرسل الهاتف حرفا."
        }
      },
      {
        "ligne": "switch (commande)",
        "texte": {
          "fr": "Choisit l'action selon la lettre reçue, plus lisible qu'une suite de if.",
          "ar": "تختار الإجراء حسب الحرف المستقبَل، وهي أوضح من سلسلة if."
        }
      }
    ],
    "wokwiUrl": null,
    "simulable": false,
    "simulationNote": {
      "fr": "Le simulateur Wokwi ne gère ni le Bluetooth ni les moteurs : teste ce projet sur ton robot, avec ton téléphone.",
      "ar": "محاكي Wokwi لا يدعم البلوتوث ولا المحركات: جرّب هذا المشروع على روبوتك باستعمال هاتفك."
    },
    "depannage": [
      {
        "probleme": {
          "fr": "Le téléphone ne trouve pas le robot.",
          "ar": "الهاتف لا يجد الروبوت."
        },
        "solution": {
          "fr": "Les iPhone ne gèrent pas ce Bluetooth « classique » : utilise un téléphone Android.",
          "ar": "هواتف آيفون لا تدعم هذا البلوتوث « الكلاسيكي »: استعمل هاتف أندرويد."
        }
      },
      {
        "probleme": {
          "fr": "Erreur de compilation sur BluetoothSerial.",
          "ar": "خطأ في الترجمة يخص BluetoothSerial."
        },
        "solution": {
          "fr": "Vérifie que la carte choisie est « ESP32 Dev Module ». Les modèles ESP32-S3 et C3 n'ont pas de Bluetooth classique.",
          "ar": "تحقق من أن البطاقة المختارة هي « ESP32 Dev Module ». نماذج ESP32-S3 و C3 لا تتوفر على البلوتوث الكلاسيكي."
        }
      },
      {
        "probleme": {
          "fr": "Le téléversement échoue (« Failed to connect »).",
          "ar": "فشل الرفع (« Failed to connect »)."
        },
        "solution": {
          "fr": "Maintiens le bouton BOOT de l'ESP32 appuyé quand « Connecting... » s'affiche.",
          "ar": "اضغط باستمرار على زر BOOT في ESP32 عند ظهور « Connecting... »."
        }
      },
      {
        "probleme": {
          "fr": "Une roue tourne à l'envers.",
          "ar": "عجلة تدور في الاتجاه المعاكس."
        },
        "solution": {
          "fr": "Inverse les deux fils de ce moteur sur le bornier du L298N.",
          "ar": "اعكس سلكي هذا المحرك في مربط L298N."
        }
      }
    ],
    "quiz": [
      {
        "question": {
          "fr": "Quel est l'avantage de l'ESP32 pour ce projet ?",
          "ar": "ما ميزة ESP32 في هذا المشروع؟"
        },
        "choix": [
          {
            "fr": "Il a le Bluetooth intégré",
            "ar": "يتوفر على بلوتوث مدمج"
          },
          {
            "fr": "Il est plus grand",
            "ar": "إنه أكبر"
          },
          {
            "fr": "Il n'a pas besoin de programme",
            "ar": "لا يحتاج إلى برنامج"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Pas besoin de module HC-05 : le Bluetooth est dans la puce.",
          "ar": "لا حاجة لوحدة HC-05: البلوتوث موجود داخل الشريحة."
        }
      },
      {
        "question": {
          "fr": "En quelle tension fonctionnent les broches de l'ESP32 ?",
          "ar": "بأي توتر تشتغل منافذ ESP32؟"
        },
        "choix": [
          {
            "fr": "3,3 V",
            "ar": "3,3 فولت"
          },
          {
            "fr": "5 V",
            "ar": "5 فولت"
          },
          {
            "fr": "12 V",
            "ar": "12 فولت"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Attention : envoyer 5 V sur une broche peut abîmer l'ESP32.",
          "ar": "انتبه: إرسال 5 فولت إلى منفذ قد يُتلف ESP32."
        }
      },
      {
        "question": {
          "fr": "Que se passe-t-il quand le téléphone envoie la lettre S ?",
          "ar": "ماذا يحدث عندما يرسل الهاتف الحرف S؟"
        },
        "choix": [
          {
            "fr": "Le robot avance",
            "ar": "يتقدم الروبوت"
          },
          {
            "fr": "Le robot s'arrête",
            "ar": "يتوقف الروبوت"
          },
          {
            "fr": "Le robot tourne",
            "ar": "يدور الروبوت"
          }
        ],
        "bonne": 1,
        "explication": {
          "fr": "Dans le switch, 'S' appelle la fonction arreter().",
          "ar": "في البنية switch، الحرف 'S' يستدعي الدالة arreter."
        }
      },
      {
        "question": {
          "fr": "Pourquoi changer le nom Bluetooth pour chaque équipe ?",
          "ar": "لماذا نغير اسم البلوتوث لكل فريق؟"
        },
        "choix": [
          {
            "fr": "Pour ne pas se connecter au robot d'une autre équipe",
            "ar": "حتى لا نتصل بروبوت فريق آخر"
          },
          {
            "fr": "Pour aller plus vite",
            "ar": "للسرعة"
          },
          {
            "fr": "Ce n'est pas utile",
            "ar": "ليس مفيدا"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Avec des noms identiques, impossible de savoir quel robot on pilote.",
          "ar": "مع أسماء متطابقة، يستحيل معرفة أي روبوت نقود."
        }
      }
    ],
    "defi": {
      "fr": "Ajoute un klaxon (buzzer) commandé par la lettre K, et des phares (2 LED) commandés par la lettre P.",
      "ar": "أضف منبها (طنانا) يُشغَّل بالحرف K، وأضواء أمامية (مصباحان) تُشغَّل بالحرف P."
    },
    "points": 120,
    "images": {
      "couverture": "assets/images/projets/robot-bluetooth-esp32/couverture.svg",
      "cablage": "assets/images/projets/robot-bluetooth-esp32/cablage.svg",
      "resultat": "assets/images/projets/robot-bluetooth-esp32/resultat.jpg"
    }
  },
  {
    "id": "arrosage-auto",
    "niveau": 4,
    "ordre": 2,
    "statut": "bientot",
    "carte": "esp32",
    "titre": {
      "fr": "Arrosage intelligent",
      "ar": "السقي الذكي"
    },
    "resume": {
      "fr": "Une pompe basse tension commandée par relais selon l'humidité du sol.",
      "ar": "مضخة ذات توتر منخفض يتحكم فيها مرحّل حسب رطوبة التربة."
    },
    "materiel": [
      {
        "id": "esp32",
        "quantite": 1
      },
      {
        "id": "relais",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/arrosage-auto/couverture.svg"
    }
  },
  {
    "id": "station-meteo-wifi",
    "niveau": 4,
    "ordre": 3,
    "statut": "bientot",
    "carte": "esp32",
    "titre": {
      "fr": "Station météo WiFi",
      "ar": "محطة الطقس بالواي فاي"
    },
    "resume": {
      "fr": "Consulte la température de la classe depuis ton téléphone via une page web.",
      "ar": "اطّلع على حرارة القسم من هاتفك عبر صفحة ويب."
    },
    "materiel": [
      {
        "id": "esp32",
        "quantite": 1
      },
      {
        "id": "dht11",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/station-meteo-wifi/couverture.svg"
    }
  },
  {
    "id": "robot-tout-terrain",
    "niveau": 4,
    "ordre": 4,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Robot tout-terrain",
      "ar": "روبوت كل التضاريس"
    },
    "resume": {
      "fr": "Le robot suit une ligne et contourne les obstacles posés sur son chemin, puis retrouve sa ligne.",
      "ar": "الروبوت يتتبع خطا ويلتف حول العوائق الموضوعة في طريقه، ثم يعود إلى خطه."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "chassis-robot",
        "quantite": 1
      },
      {
        "id": "moteur-dc",
        "quantite": 2
      },
      {
        "id": "l298n",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "capteur-ir",
        "quantite": 2
      },
      {
        "id": "batterie",
        "quantite": 1
      },
      {
        "id": "interrupteur",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/robot-tout-terrain/couverture.svg"
    }
  }
];
