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
        "brocheComposant": "Anode (+)",
        "brocheCarte": "D13",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "brocheComposant": "Cathode (-)",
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
        "image": "assets/images/projets/led-clignotante/etape-1.jpg"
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
        "image": "assets/images/projets/led-clignotante/etape-2.jpg"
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
        "image": "assets/images/projets/led-clignotante/etape-3.jpg"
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
        "image": "assets/images/projets/led-clignotante/etape-4.jpg"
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
        "image": "assets/images/projets/led-clignotante/etape-5.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 1 : LED clignotante\nconst int LED = 13;        // La LED est branchée sur la broche 13\n\nvoid setup() {\n  pinMode(LED, OUTPUT);    // La broche 13 est une sortie\n}\n\nvoid loop() {\n  digitalWrite(LED, HIGH); // Allumer la LED\n  delay(1000);             // Attendre 1 seconde (1000 ms)\n  digitalWrite(LED, LOW);  // Éteindre la LED\n  delay(1000);             // Attendre 1 seconde\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
        "brocheComposant": "Anode (+)",
        "brocheCarte": "D10",
        "couleur": "#e11d48",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED orange",
        "brocheComposant": "Anode (+)",
        "brocheCarte": "D9",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED verte",
        "brocheComposant": "Anode (+)",
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "3 LED",
        "brocheComposant": "Cathodes (-)",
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
        "image": "assets/images/projets/feu-circulation/etape-1.jpg"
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
        "image": "assets/images/projets/feu-circulation/etape-2.jpg"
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
        "image": "assets/images/projets/feu-circulation/etape-3.jpg"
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
        "image": "assets/images/projets/feu-circulation/etape-4.jpg"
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
        "image": "assets/images/projets/feu-circulation/etape-5.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 2 : Feu de circulation\nconst int ROUGE  = 10;\nconst int ORANGE = 9;\nconst int VERT   = 8;\n\nvoid setup() {\n  pinMode(ROUGE, OUTPUT);\n  pinMode(ORANGE, OUTPUT);\n  pinMode(VERT, OUTPUT);\n}\n\n// Allume une seule LED et éteint les deux autres\nvoid allumer(int led) {\n  digitalWrite(ROUGE,  led == ROUGE  ? HIGH : LOW);\n  digitalWrite(ORANGE, led == ORANGE ? HIGH : LOW);\n  digitalWrite(VERT,   led == VERT   ? HIGH : LOW);\n}\n\nvoid loop() {\n  allumer(VERT);    // Les voitures passent\n  delay(5000);\n  allumer(ORANGE);  // Attention\n  delay(2000);\n  allumer(ROUGE);   // Stop\n  delay(5000);\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "id": "piano-boutons",
    "niveau": 1,
    "ordre": 3,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Mini piano",
      "ar": "البيانو الصغير"
    },
    "resume": {
      "fr": "Joue des notes avec des boutons et un buzzer.",
      "ar": "اعزف نغمات بواسطة أزرار وطنان."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "bouton",
        "quantite": 1
      },
      {
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "breadboard",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/piano-boutons/couverture.svg"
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
        "brocheComposant": "Patte 1",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "LDR",
        "brocheComposant": "Patte 2",
        "brocheCarte": "A0",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "Résistance 10 kΩ",
        "brocheComposant": "Patte 1",
        "brocheCarte": "A0",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "Résistance 10 kΩ",
        "brocheComposant": "Patte 2",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "brocheComposant": "Anode (+)",
        "brocheCarte": "D9",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 أوم"
        }
      },
      {
        "composant": "LED",
        "brocheComposant": "Cathode (-)",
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
        "image": "assets/images/projets/lampe-auto-ldr/etape-1.jpg"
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
        "image": "assets/images/projets/lampe-auto-ldr/etape-2.jpg"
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
        "image": "assets/images/projets/lampe-auto-ldr/etape-3.jpg"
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
        "image": "assets/images/projets/lampe-auto-ldr/etape-4.jpg"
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
        "image": "assets/images/projets/lampe-auto-ldr/etape-5.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 3 : Lampe automatique avec LDR\nconst int CAPTEUR = A0;   // Point milieu LDR / résistance 10 kΩ\nconst int LED = 9;\nconst int SEUIL = 400;    // À ajuster selon la lumière de la salle\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(9600);     // Pour afficher les valeurs\n}\n\nvoid loop() {\n  int lumiere = analogRead(CAPTEUR);  // Valeur entre 0 et 1023\n  Serial.print(\"Lumiere : \");\n  Serial.println(lumiere);\n\n  if (lumiere < SEUIL) {\n    digitalWrite(LED, HIGH);  // Il fait sombre : on allume\n  } else {\n    digitalWrite(LED, LOW);   // Il fait clair : on éteint\n  }\n  delay(200);\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "id": "alarme-recul",
    "niveau": 2,
    "ordre": 2,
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
        "brocheComposant": "VCC",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Trig",
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Echo",
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "GND",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Buzzer",
        "brocheComposant": "+",
        "brocheCarte": "D8",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "Buzzer",
        "brocheComposant": "-",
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
        "image": "assets/images/projets/alarme-recul/etape-1.jpg"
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
        "image": "assets/images/projets/alarme-recul/etape-2.jpg"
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
        "image": "assets/images/projets/alarme-recul/etape-3.jpg"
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
        "image": "assets/images/projets/alarme-recul/etape-4.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 4 : Radar de recul\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int BUZZER = 8;   // Buzzer actif\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(9600);\n}\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.print(\"Distance : \");\n  Serial.print(distance);\n  Serial.println(\" cm\");\n\n  if (distance < 0 || distance > 100) {\n    digitalWrite(BUZZER, LOW);      // Rien de proche : silence\n    delay(100);\n  } else if (distance < 10) {\n    digitalWrite(BUZZER, HIGH);     // Danger : son continu\n    delay(100);\n  } else {\n    digitalWrite(BUZZER, HIGH);     // Bip court\n    delay(50);\n    digitalWrite(BUZZER, LOW);\n    delay(distance * 10);           // Pause proportionnelle à la distance\n  }\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "id": "barriere-servo",
    "niveau": 2,
    "ordre": 3,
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
        "brocheComposant": "Rouge (VCC)",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "brocheComposant": "Marron (GND)",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "Servo SG90",
        "brocheComposant": "Orange (signal)",
        "brocheCarte": "D6",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "VCC",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Trig",
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Echo",
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "GND",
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
        "image": "assets/images/projets/barriere-servo/etape-1.jpg"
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
        "image": "assets/images/projets/barriere-servo/etape-2.jpg"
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
        "image": "assets/images/projets/barriere-servo/etape-3.jpg"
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
        "image": "assets/images/projets/barriere-servo/etape-4.jpg"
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
        "image": "assets/images/projets/barriere-servo/etape-5.jpg"
      }
    ],
    "bibliotheques": [
      "Servo"
    ],
    "code": "// Projet 5 : Barrière automatique\n#include <Servo.h>\n\nconst int TRIG = 9;\nconst int ECHO = 10;\nconst int PIN_SERVO = 6;\nconst int FERMEE = 0;     // Angle barrière baissée\nconst int OUVERTE = 90;   // Angle barrière levée\n\nServo barriere;\n\nvoid setup() {\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  barriere.attach(PIN_SERVO);\n  barriere.write(FERMEE);\n  Serial.begin(9600);\n}\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.println(distance);\n\n  if (distance > 0 && distance < 15) {   // Une voiture arrive\n    barriere.write(OUVERTE);\n    delay(3000);                         // Laisser passer\n    barriere.write(FERMEE);\n    delay(1000);\n  }\n  delay(100);\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "ordre": 4,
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
    "id": "robot-evite-obstacles",
    "niveau": 3,
    "ordre": 1,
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
        "brocheComposant": "ENA",
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN1",
        "brocheCarte": "D7",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN2",
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "ENB",
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN3",
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN4",
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "5V",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "GND",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "VCC",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Trig",
        "brocheCarte": "D11",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "Echo",
        "brocheCarte": "D12",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "HC-SR04",
        "brocheComposant": "GND",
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-1.jpg"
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-2.jpg"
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-3.jpg"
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-4.jpg"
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-5.jpg"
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
        "image": "assets/images/projets/robot-evite-obstacles/etape-6.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 6 : Robot évite-obstacles\n// Broches du driver L298N\nconst int ENA = 5;   // Vitesse moteur gauche (PWM)\nconst int IN1 = 7;\nconst int IN2 = 8;\nconst int ENB = 6;   // Vitesse moteur droit (PWM)\nconst int IN3 = 9;\nconst int IN4 = 10;\nconst int TRIG = 11;\nconst int ECHO = 12;\n\nconst int VITESSE = 160;       // 0 à 255\nconst int DISTANCE_MIN = 20;   // Distance de sécurité en cm\n\n// Moteur A = gauche, moteur B = droit\nvoid moteurGauche(int sens, int vitesse) {   // sens : 1 avant, -1 arrière, 0 stop\n  digitalWrite(IN1, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN2, sens == -1 ? HIGH : LOW);\n  analogWrite(ENA, sens == 0 ? 0 : vitesse);\n}\n\nvoid moteurDroit(int sens, int vitesse) {\n  digitalWrite(IN3, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN4, sens == -1 ? HIGH : LOW);\n  analogWrite(ENB, sens == 0 ? 0 : vitesse);\n}\n\nvoid avancer(int v)        { moteurGauche(1, v);  moteurDroit(1, v);  }\nvoid reculer(int v)        { moteurGauche(-1, v); moteurDroit(-1, v); }\nvoid tournerDroite(int v)  { moteurGauche(1, v);  moteurDroit(-1, v); }\nvoid tournerGauche(int v)  { moteurGauche(-1, v); moteurDroit(1, v);  }\nvoid arreter()             { moteurGauche(0, 0);  moteurDroit(0, 0);  }\n\n// Mesure la distance en cm (renvoie -1 si aucun écho)\nlong mesurerDistance() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);       // Impulsion de 10 µs\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  long duree = pulseIn(ECHO, HIGH, 30000); // Temps aller-retour en µs\n  if (duree == 0) return -1;\n  return duree * 0.034 / 2;        // Vitesse du son : 0,034 cm/µs\n}\n\nvoid setup() {\n  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  Serial.begin(9600);\n  delay(2000);   // 2 secondes pour poser le robot\n}\n\nvoid loop() {\n  long distance = mesurerDistance();\n  Serial.println(distance);\n\n  if (distance > 0 && distance < DISTANCE_MIN) {\n    arreter();               // Obstacle !\n    delay(200);\n    reculer(VITESSE);\n    delay(400);\n    tournerDroite(VITESSE);  // Changer de direction\n    delay(400);\n  } else {\n    avancer(VITESSE);        // Voie libre\n  }\n  delay(50);\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "ordre": 2,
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
        "brocheComposant": "ENA",
        "brocheCarte": "D5",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN1",
        "brocheCarte": "D7",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN2",
        "brocheCarte": "D8",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "ENB",
        "brocheCarte": "D6",
        "couleur": "#9333ea",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN3",
        "brocheCarte": "D9",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN4",
        "brocheCarte": "D10",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "5V",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "GND",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "IR gauche",
        "brocheComposant": "VCC",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "IR gauche",
        "brocheComposant": "OUT",
        "brocheCarte": "D2",
        "couleur": "#eab308",
        "via": null
      },
      {
        "composant": "IR gauche",
        "brocheComposant": "GND",
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "IR droit",
        "brocheComposant": "VCC",
        "brocheCarte": "5V",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "IR droit",
        "brocheComposant": "OUT",
        "brocheCarte": "D3",
        "couleur": "#f97316",
        "via": null
      },
      {
        "composant": "IR droit",
        "brocheComposant": "GND",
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-1.jpg"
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-2.jpg"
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-3.jpg"
      },
      {
        "titre": {
          "fr": "Installer les capteurs IR",
          "ar": "ركّب مستشعرات الأشعة"
        },
        "texte": {
          "fr": "Fixe les 2 capteurs sous l'avant du robot, à 1 cm du sol, écartés un peu plus que la largeur de la ligne. Gauche→2, droit→3.",
          "ar": "ثبّت المستشعرين تحت مقدمة الروبوت، على بعد 1 سم من الأرض، ومتباعدين أكثر قليلا من عرض الخط. الأيسر بالمنفذ 2، والأيمن بالمنفذ 3."
        },
        "image": "assets/images/projets/robot-suiveur-ligne/etape-4.jpg"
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-5.jpg"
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-6.jpg"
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
        "image": "assets/images/projets/robot-suiveur-ligne/etape-7.jpg"
      }
    ],
    "bibliotheques": [],
    "code": "// Projet 7 : Robot suiveur de ligne\n// Broches du driver L298N\nconst int ENA = 5;   // Vitesse moteur gauche (PWM)\nconst int IN1 = 7;\nconst int IN2 = 8;\nconst int ENB = 6;   // Vitesse moteur droit (PWM)\nconst int IN3 = 9;\nconst int IN4 = 10;\nconst int IR_GAUCHE = 2;\nconst int IR_DROIT  = 3;\nconst int NOIR_DETECTE = HIGH;  // Mettre LOW si vos capteurs fonctionnent à l'inverse\n\nconst int VITESSE = 130;        // Lent = plus précis\n\n// Moteur A = gauche, moteur B = droit\nvoid moteurGauche(int sens, int vitesse) {   // sens : 1 avant, -1 arrière, 0 stop\n  digitalWrite(IN1, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN2, sens == -1 ? HIGH : LOW);\n  analogWrite(ENA, sens == 0 ? 0 : vitesse);\n}\n\nvoid moteurDroit(int sens, int vitesse) {\n  digitalWrite(IN3, sens == 1 ? HIGH : LOW);\n  digitalWrite(IN4, sens == -1 ? HIGH : LOW);\n  analogWrite(ENB, sens == 0 ? 0 : vitesse);\n}\n\nvoid avancer(int v)        { moteurGauche(1, v);  moteurDroit(1, v);  }\nvoid reculer(int v)        { moteurGauche(-1, v); moteurDroit(-1, v); }\nvoid tournerDroite(int v)  { moteurGauche(1, v);  moteurDroit(-1, v); }\nvoid tournerGauche(int v)  { moteurGauche(-1, v); moteurDroit(1, v);  }\nvoid arreter()             { moteurGauche(0, 0);  moteurDroit(0, 0);  }\n\nvoid setup() {\n  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);\n  pinMode(IR_GAUCHE, INPUT);\n  pinMode(IR_DROIT, INPUT);\n  delay(2000);\n}\n\nvoid loop() {\n  bool gaucheNoir = digitalRead(IR_GAUCHE) == NOIR_DETECTE;\n  bool droitNoir  = digitalRead(IR_DROIT)  == NOIR_DETECTE;\n\n  if (!gaucheNoir && !droitNoir) {\n    avancer(VITESSE);              // Ligne entre les capteurs : tout droit\n  } else if (gaucheNoir && !droitNoir) {\n    moteurGauche(0, 0);            // Ligne à gauche : on tourne à gauche\n    moteurDroit(1, VITESSE);\n  } else if (!gaucheNoir && droitNoir) {\n    moteurGauche(1, VITESSE);      // Ligne à droite : on tourne à droite\n    moteurDroit(0, 0);\n  } else {\n    arreter();                     // Les deux sur le noir : fin de piste\n  }\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/arduino-uno",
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
    "id": "radar-ultrason",
    "niveau": 3,
    "ordre": 3,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Radar à balayage",
      "ar": "الرادار الماسح"
    },
    "resume": {
      "fr": "Un capteur ultrason qui tourne sur un servo pour cartographier la pièce.",
      "ar": "مستشعر فوق صوتي يدور فوق سيرفو لرسم خريطة القاعة."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "hc-sr04",
        "quantite": 1
      },
      {
        "id": "servo-sg90",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/radar-ultrason/couverture.svg"
    }
  },
  {
    "id": "bras-robotise",
    "niveau": 3,
    "ordre": 4,
    "statut": "bientot",
    "carte": "arduino-uno",
    "titre": {
      "fr": "Bras robotisé",
      "ar": "الذراع الآلية"
    },
    "resume": {
      "fr": "Un petit bras articulé avec 3 servos commandés par potentiomètres.",
      "ar": "ذراع صغيرة مفصلية بثلاثة محركات سيرفو تُتحكم فيها بمقاييس الجهد."
    },
    "materiel": [
      {
        "id": "arduino-uno",
        "quantite": 1
      },
      {
        "id": "servo-sg90",
        "quantite": 1
      },
      {
        "id": "potentiometre",
        "quantite": 1
      }
    ],
    "images": {
      "couverture": "assets/images/projets/bras-robotise/couverture.svg"
    }
  },
  {
    "id": "robot-bluetooth-esp32",
    "niveau": 4,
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
        "brocheComposant": "IN1",
        "brocheCarte": "GPIO 27",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN2",
        "brocheCarte": "GPIO 26",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN3",
        "brocheCarte": "GPIO 25",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "IN4",
        "brocheCarte": "GPIO 33",
        "couleur": "#16a34a",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "5V",
        "brocheCarte": "VIN",
        "couleur": "#e11d48",
        "via": null
      },
      {
        "composant": "L298N",
        "brocheComposant": "GND",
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-1.jpg"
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-2.jpg"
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-3.jpg"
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-4.jpg"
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-5.jpg"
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
        "image": "assets/images/projets/robot-bluetooth-esp32/etape-6.jpg"
      }
    ],
    "bibliotheques": [
      "BluetoothSerial (incluse avec les cartes ESP32)"
    ],
    "code": "// Projet 8 : Robot piloté par téléphone (ESP32 + Bluetooth)\n#include \"BluetoothSerial.h\"\n\nBluetoothSerial SerialBT;\n\n// Broches du L298N (cavaliers ENA et ENB laissés en place)\nconst int IN1 = 27;\nconst int IN2 = 26;\nconst int IN3 = 25;\nconst int IN4 = 33;\n\nvoid moteurs(int a, int b, int c, int d) {\n  digitalWrite(IN1, a);\n  digitalWrite(IN2, b);\n  digitalWrite(IN3, c);\n  digitalWrite(IN4, d);\n}\n\nvoid avancer()       { moteurs(HIGH, LOW,  HIGH, LOW);  }\nvoid reculer()       { moteurs(LOW,  HIGH, LOW,  HIGH); }\nvoid tournerGauche() { moteurs(LOW,  HIGH, HIGH, LOW);  }\nvoid tournerDroite() { moteurs(HIGH, LOW,  LOW,  HIGH); }\nvoid arreter()       { moteurs(LOW,  LOW,  LOW,  LOW);  }\n\nvoid setup() {\n  pinMode(IN1, OUTPUT);\n  pinMode(IN2, OUTPUT);\n  pinMode(IN3, OUTPUT);\n  pinMode(IN4, OUTPUT);\n  arreter();\n  Serial.begin(115200);\n  SerialBT.begin(\"RoboLab-Equipe1\");   // Nom visible sur le téléphone\n  Serial.println(\"Bluetooth pret !\");\n}\n\nvoid loop() {\n  if (SerialBT.available()) {\n    char commande = SerialBT.read();\n    Serial.println(commande);\n    switch (commande) {\n      case 'F': avancer();       break;\n      case 'B': reculer();       break;\n      case 'L': tournerGauche(); break;\n      case 'R': tournerDroite(); break;\n      case 'S': arreter();       break;\n    }\n  }\n}\n",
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
    "wokwiUrl": "https://wokwi.com/projects/new/esp32",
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
  }
];
