// Parcours « Coding Python » : niveaux et leçons (page #/python, leçons #/lecon/<id>)
// Fichier généré : modifiable à la main, garder la même structure (voir data/README-DONNEES.md).
// Les sorties d'exemple (« sortie ») et les sorties attendues des tests (« attendu »)
// ont été obtenues en exécutant le code : si vous changez un code, mettez-les à jour.
window.ROBOLAB_PY_NIVEAUX = [
  {
    "id": 1,
    "emoji": "🐍",
    "couleur": "#16a34a",
    "nom": {
      "fr": "Bases",
      "ar": "الأساسيات"
    },
    "description": {
      "fr": "Tes premiers programmes : afficher, ranger des valeurs, calculer et dialoguer avec l'utilisateur.",
      "ar": "برامجك الأولى: العرض، وتخزين القيم، والحساب، والتحاور مع المستخدم."
    },
    "notions": {
      "fr": [
        "print()",
        "variables",
        "int / float / str",
        "+ - * / // %",
        "input()"
      ],
      "ar": [
        "print()",
        "المتغيرات",
        "int / float / str",
        "+ - * / // %",
        "input()"
      ]
    }
  },
  {
    "id": 2,
    "emoji": "🔀",
    "couleur": "#2563eb",
    "nom": {
      "fr": "Logique",
      "ar": "المنطق"
    },
    "description": {
      "fr": "Faire des choix et répéter des actions : conditions, boucles et listes.",
      "ar": "اتخاذ القرارات وتكرار الأفعال: الشروط والحلقات والقوائم."
    },
    "notions": {
      "fr": [
        "if / elif / else",
        "and / or / not",
        "for / range()",
        "while / break",
        "listes"
      ],
      "ar": [
        "if / elif / else",
        "and / or / not",
        "for / range()",
        "while / break",
        "القوائم"
      ]
    }
  },
  {
    "id": 3,
    "emoji": "🎮",
    "couleur": "#f97316",
    "nom": {
      "fr": "Fonctions et projets",
      "ar": "الدوال والمشاريع"
    },
    "description": {
      "fr": "Organiser son code en fonctions, utiliser le hasard, et créer de vrais petits jeux. Puis faire le lien avec la robotique.",
      "ar": "تنظيم الشفرة في دوال، واستعمال العشوائية، وإنشاء ألعاب صغيرة حقيقية. ثم الربط مع الروبوتيك."
    },
    "notions": {
      "fr": [
        "def / return",
        "import random",
        "jeux",
        "robot simulé"
      ],
      "ar": [
        "def / return",
        "import random",
        "ألعاب",
        "روبوت افتراضي"
      ]
    }
  },
  {
    "id": 4,
    "emoji": "🔌",
    "couleur": "#9333ea",
    "nom": {
      "fr": "MicroPython sur ESP32",
      "ar": "MicroPython على ESP32"
    },
    "description": {
      "fr": "Python sur une vraie carte : installer MicroPython avec Thonny, puis piloter une LED, lire un bouton et mesurer une distance.",
      "ar": "بايثون على بطاقة حقيقية: تثبيت MicroPython بواسطة Thonny، ثم التحكم في مصباح، وقراءة زر، وقياس مسافة."
    },
    "notions": {
      "fr": [
        "Thonny",
        "machine.Pin",
        "time.sleep()",
        "PULL_UP",
        "HC-SR04"
      ],
      "ar": [
        "Thonny",
        "machine.Pin",
        "time.sleep()",
        "PULL_UP",
        "HC-SR04"
      ]
    }
  }
];

window.ROBOLAB_LECONS = [
  {
    "id": "py-installer",
    "niveau": 1,
    "ordre": 0,
    "emoji": "💻",
    "type": "pratique",
    "duree": 40,
    "titre": {
      "fr": "Installer Python et PyCharm",
      "ar": "تثبيت بايثون وPyCharm"
    },
    "resume": {
      "fr": "Prépare ton ordinateur pour programmer en Python, crée ton premier projet et lance ton premier programme.",
      "ar": "جهّز حاسوبك للبرمجة ببايثون، وأنشئ أول مشروع لك وشغّل أول برنامج."
    },
    "parties": [
      {
        "titre": {
          "fr": "Python, c'est quoi ?",
          "ar": "ما هي بايثون؟"
        },
        "texte": {
          "fr": [
            "Python est un **langage de programmation** : une façon d'écrire des instructions que l'ordinateur sait exécuter. Il est simple à lire et très utilisé : sites web, intelligence artificielle, jeux, et même cartes électroniques comme l'ESP32.",
            "Dans RoboLab, tu peux écrire et exécuter ton code **directement dans la page**. Pour travailler sur ton ordinateur, on installe deux logiciels gratuits : **Python** (qui exécute le code) et **PyCharm** (l'éditeur où on écrit le code)."
          ],
          "ar": [
            "بايثون **لغة برمجة**: طريقة لكتابة تعليمات يستطيع الحاسوب تنفيذها. قراءتها سهلة وهي مستعملة كثيرا: مواقع الويب، الذكاء الاصطناعي، الألعاب، وحتى البطاقات الإلكترونية مثل ESP32.",
            "في روبولاب، يمكنك كتابة برنامجك وتشغيله **داخل الصفحة مباشرة**. وللعمل على حاسوبك، نثبّت برنامجين مجانيين: **بايثون** (الذي ينفّذ الشفرة) و**PyCharm** (المحرر الذي نكتب فيه الشفرة)."
          ]
        }
      },
      {
        "titre": {
          "fr": "Installer Python",
          "ar": "تثبيت بايثون"
        },
        "texte": {
          "fr": [
            "Sur Windows, l'installation prend environ 5 minutes :"
          ],
          "ar": [
            "على ويندوز، يستغرق التثبيت حوالي 5 دقائق:"
          ]
        },
        "liste": {
          "fr": [
            "Va sur le site officiel `python.org`, menu **Downloads**, et télécharge la dernière version de Python 3 pour Windows.",
            "Lance le fichier téléchargé. **Très important** : coche la case **Add python.exe to PATH** en bas de la fenêtre.",
            "Clique sur **Install Now** et attends la fin de l'installation.",
            "Pour vérifier : ouvre l'**Invite de commandes** (tape `cmd` dans le menu Démarrer) et tape `python --version`. Tu dois voir `Python 3.` suivi d'un numéro."
          ],
          "ar": [
            "ادخل إلى الموقع الرسمي `python.org`، قائمة **Downloads**، وحمّل آخر نسخة من بايثون 3 لويندوز.",
            "شغّل الملف المحمَّل. **مهم جدا**: فعّل الخانة **Add python.exe to PATH** في أسفل النافذة.",
            "اضغط على **Install Now** وانتظر انتهاء التثبيت.",
            "للتحقق: افتح **موجه الأوامر** (اكتب `cmd` في قائمة ابدأ) واكتب `python --version`. يجب أن ترى `Python 3.` متبوعا برقم."
          ]
        },
        "code": "python --version",
        "executable": false,
        "fichier": "cmd"
      },
      {
        "titre": {
          "fr": "Installer PyCharm",
          "ar": "تثبيت PyCharm"
        },
        "texte": {
          "fr": [
            "PyCharm est un éditeur fait pour Python : il colore le code, signale les erreurs et lance les programmes en un clic."
          ],
          "ar": [
            "PyCharm محرر مخصّص لبايثون: يلوّن الشفرة، وينبّه إلى الأخطاء، ويشغّل البرامج بنقرة واحدة."
          ]
        },
        "liste": {
          "fr": [
            "Va sur `jetbrains.com/pycharm` et télécharge PyCharm pour Windows (la version gratuite suffit).",
            "Lance l'installation en gardant les options proposées, puis ouvre PyCharm.",
            "Au premier démarrage, accepte les conditions et choisis le thème que tu préfères."
          ],
          "ar": [
            "ادخل إلى `jetbrains.com/pycharm` وحمّل PyCharm لويندوز (النسخة المجانية كافية).",
            "شغّل التثبيت مع الإبقاء على الخيارات المقترحة، ثم افتح PyCharm.",
            "عند أول تشغيل، وافق على الشروط واختر المظهر الذي تفضّله."
          ]
        }
      },
      {
        "titre": {
          "fr": "Mon premier projet",
          "ar": "مشروعي الأول"
        },
        "texte": {
          "fr": [
            "Dans PyCharm, chaque travail est un **projet** (un dossier) qui contient des fichiers `.py`."
          ],
          "ar": [
            "في PyCharm، كل عمل هو **مشروع** (مجلد) يحتوي على ملفات `.py`."
          ]
        },
        "liste": {
          "fr": [
            "Clique sur **New Project**, nomme-le `robolab-python`, vérifie que l'interpréteur Python installé est bien choisi, puis clique sur **Create**.",
            "Clic droit sur le dossier du projet → **New** → **Python File**, et nomme le fichier `hello`.",
            "Écris la ligne de code ci-dessous dans le fichier.",
            "Clic droit dans le code → **Run 'hello'** (ou le triangle vert ▶). Le résultat s'affiche dans la fenêtre **Run**, en bas.",
            "Quand un programme utilise `input()`, tu tapes ta réponse dans cette même fenêtre **Run**, puis tu appuies sur Entrée."
          ],
          "ar": [
            "اضغط على **New Project**، وسمّه `robolab-python`، وتأكد من اختيار مفسّر بايثون المثبّت، ثم اضغط على **Create**.",
            "انقر بالزر الأيمن على مجلد المشروع ← **New** ← **Python File**، وسمّ الملف `hello`.",
            "اكتب سطر الشفرة أسفله في الملف.",
            "انقر بالزر الأيمن داخل الشفرة ← **Run 'hello'** (أو المثلث الأخضر ▶). تظهر النتيجة في نافذة **Run** في الأسفل.",
            "عندما يستعمل البرنامج `input()`، تكتب جوابك في نافذة **Run** نفسها، ثم تضغط على مفتاح Enter."
          ]
        },
        "code": "print(\"Hello RoboLab!\")",
        "fichier": "hello.py",
        "sortie": "Hello RoboLab!"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Prépare ton poste de travail et lance ton premier programme sur ton ordinateur."
        ],
        "ar": [
          "جهّز حاسوبك وشغّل أول برنامج لك عليه."
        ]
      },
      "taches": {
        "fr": [
          "Installe Python (avec **Add python.exe to PATH**) et vérifie avec `python --version`.",
          "Installe PyCharm et crée le projet `robolab-python`.",
          "Crée le fichier `hello.py` qui affiche trois lignes : un bonjour, le nom de ta ville et ton plat préféré.",
          "Lance le programme et vérifie le résultat dans la fenêtre **Run**."
        ],
        "ar": [
          "ثبّت بايثون (مع **Add python.exe to PATH**) وتحقّق بالأمر `python --version`.",
          "ثبّت PyCharm وأنشئ المشروع `robolab-python`.",
          "أنشئ الملف `hello.py` الذي يعرض ثلاثة أسطر: تحية، واسم مدينتك، وطبقك المفضّل.",
          "شغّل البرنامج وتحقّق من النتيجة في نافذة **Run**."
        ]
      },
      "correction": "print(\"Hello!\")\nprint(\"I live in Marrakech\")\nprint(\"My favourite dish: couscous\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Pendant l'installation de Python sur Windows, quelle case ne faut-il pas oublier ?",
          "ar": "أثناء تثبيت بايثون على ويندوز، ما الخانة التي يجب ألا ننساها؟"
        },
        "choix": [
          {
            "fr": "Add python.exe to PATH",
            "ar": "Add python.exe to PATH"
          },
          {
            "fr": "Install for all users",
            "ar": "Install for all users"
          },
          {
            "fr": "Disable path length limit",
            "ar": "Disable path length limit"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans elle, la commande `python` n'est pas reconnue dans l'Invite de commandes.",
          "ar": "بدونها، لا يتعرّف موجه الأوامر على الأمر `python`."
        }
      },
      {
        "question": {
          "fr": "Quelle est l'extension d'un fichier Python ?",
          "ar": "ما هو امتداد ملف بايثون؟"
        },
        "choix": [
          {
            "fr": ".py",
            "ar": ".py"
          },
          {
            "fr": ".ino",
            "ar": ".ino"
          },
          {
            "fr": ".txt",
            "ar": ".txt"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Un fichier Python se termine par `.py`, par exemple `hello.py`. `.ino` est l'extension des programmes Arduino.",
          "ar": "ملف بايثون ينتهي بـ `.py`، مثلا `hello.py`. أما `.ino` فهو امتداد برامج الأردوينو."
        }
      },
      {
        "question": {
          "fr": "Dans PyCharm, où s'affiche le résultat d'un programme ?",
          "ar": "في PyCharm، أين تظهر نتيجة البرنامج؟"
        },
        "choix": [
          {
            "fr": "Dans la fenêtre Run, en bas",
            "ar": "في نافذة Run في الأسفل"
          },
          {
            "fr": "Dans un navigateur web",
            "ar": "في متصفح الويب"
          },
          {
            "fr": "Dans le nom du fichier",
            "ar": "في اسم الملف"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La fenêtre **Run** affiche ce que le programme écrit avec `print()`, et c'est là qu'on répond aux `input()`.",
          "ar": "نافذة **Run** تعرض ما يكتبه البرنامج بـ `print()`، وفيها نجيب عن `input()`."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`python` n'est pas reconnu dans l'Invite de commandes.",
          "ar": "الأمر `python` غير معروف في موجه الأوامر."
        },
        "solution": {
          "fr": "Relancer l'installateur, choisir **Modify** puis cocher **Add Python to environment variables** ; ou réinstaller en cochant **Add python.exe to PATH**.",
          "ar": "أعد تشغيل برنامج التثبيت، واختر **Modify** ثم فعّل **Add Python to environment variables**؛ أو أعد التثبيت مع تفعيل **Add python.exe to PATH**."
        }
      },
      {
        "probleme": {
          "fr": "PyCharm affiche « No Python interpreter configured ».",
          "ar": "يعرض PyCharm الرسالة «No Python interpreter configured»."
        },
        "solution": {
          "fr": "Ouvrir **Settings → Project → Python Interpreter** et choisir le Python installé (Add Interpreter → System Interpreter).",
          "ar": "افتح **Settings ← Project ← Python Interpreter** واختر بايثون المثبّت (Add Interpreter ← System Interpreter)."
        }
      }
    ]
  },
  {
    "id": "py-print",
    "niveau": 1,
    "ordre": 1,
    "emoji": "🖨️",
    "duree": 30,
    "titre": {
      "fr": "Afficher avec print()",
      "ar": "العرض بواسطة print()"
    },
    "resume": {
      "fr": "Ta première instruction : afficher du texte et des nombres à l'écran, et écrire des commentaires.",
      "ar": "أول تعليمة لك: عرض نصوص وأعداد على الشاشة، وكتابة التعليقات."
    },
    "parties": [
      {
        "titre": {
          "fr": "Afficher du texte",
          "ar": "عرض نص"
        },
        "texte": {
          "fr": [
            "`print()` affiche à l'écran ce qu'on met entre ses parenthèses. Un **texte** s'écrit entre guillemets : `\"Hello\"` ou `'Hello'`. Un **nombre** s'écrit sans guillemets.",
            "Chaque `print()` affiche une nouvelle ligne. Python exécute les lignes **dans l'ordre**, de haut en bas."
          ],
          "ar": [
            "تعرض `print()` على الشاشة ما نضعه بين قوسيها. **النص** يُكتب بين علامتي تنصيص: `\"Hello\"` أو `'Hello'`. أما **العدد** فيُكتب بدونهما.",
            "كل `print()` تعرض سطرا جديدا. تنفّذ بايثون الأسطر **بالترتيب** من الأعلى إلى الأسفل."
          ]
        },
        "code": "print(\"Hello!\")\nprint(\"Welcome to RoboLab\")\nprint(2026)",
        "sortie": "Hello!\nWelcome to RoboLab\n2026"
      },
      {
        "titre": {
          "fr": "Plusieurs valeurs et lignes vides",
          "ar": "عدة قيم وأسطر فارغة"
        },
        "texte": {
          "fr": [
            "On peut afficher plusieurs valeurs dans un même `print()` en les séparant par des **virgules** : Python ajoute un espace entre elles.",
            "Un `print()` vide affiche une ligne vide."
          ],
          "ar": [
            "يمكن عرض عدة قيم في نفس `print()` بفصلها **بفواصل**: تضيف بايثون مسافة بينها.",
            "و`print()` الفارغة تعرض سطرا فارغا."
          ]
        },
        "code": "print(\"Price:\", 15, \"DH\")\nprint()\nprint(\"Done\")",
        "sortie": "Price: 15 DH\n\nDone"
      },
      {
        "titre": {
          "fr": "Les commentaires",
          "ar": "التعليقات"
        },
        "texte": {
          "fr": [
            "Tout ce qui suit le signe `#` est un **commentaire** : Python l'ignore. Il sert à expliquer le code aux humains.",
            "On peut aussi « désactiver » une ligne en mettant `#` devant, sans l'effacer."
          ],
          "ar": [
            "كل ما يأتي بعد العلامة `#` هو **تعليق**: تتجاهله بايثون. يفيد في شرح الشفرة للبشر.",
            "يمكن أيضا «تعطيل» سطر بوضع `#` أمامه، دون حذفه."
          ]
        },
        "code": "# This line is a comment: Python ignores it\nprint(\"Line 1\")  # a comment can follow the code\n# print(\"Line 2\")",
        "sortie": "Line 1"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui affiche **exactement** cette carte d'élève (mêmes mots, mêmes majuscules, mêmes espaces).",
          "Utilise un `print()` par ligne."
        ],
        "ar": [
          "اكتب برنامجا يعرض بطاقة التلميذ هذه **تماما** (نفس الكلمات، نفس الحروف الكبيرة، نفس المسافات).",
          "استعمل `print()` واحدة لكل سطر."
        ]
      },
      "depart": "# Write your code below\n",
      "tests": [
        {
          "attendu": "*** Student card ***\nName: Sara\nCity: Rabat\nLevel: 1"
        }
      ],
      "indice": {
        "fr": [
          "Le texte doit être entre guillemets : `print(\"Name: Sara\")`."
        ],
        "ar": [
          "يجب أن يكون النص بين علامتي تنصيص: `print(\"Name: Sara\")`."
        ]
      },
      "correction": "print(\"*** Student card ***\")\nprint(\"Name: Sara\")\nprint(\"City: Rabat\")\nprint(\"Level: 1\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Qu'affiche cette ligne ?",
          "ar": "ماذا يعرض هذا السطر؟"
        },
        "choix": [
          "`A B`",
          "`AB`",
          "`A, B`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Les valeurs séparées par des virgules sont affichées avec un espace entre elles.",
          "ar": "القيم المفصولة بفواصل تُعرض مع مسافة بينها."
        },
        "code": "print(\"A\", \"B\")"
      },
      {
        "question": {
          "fr": "Quelle ligne est ignorée par Python ?",
          "ar": "أي سطر تتجاهله بايثون؟"
        },
        "choix": [
          "`# print(\"Hi\")`",
          "`print(\"# Hi\")`",
          "`print(\"Hi\")`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une ligne qui commence par `#` est un commentaire. Dans `print(\"# Hi\")`, le `#` est dans le texte : il est affiché.",
          "ar": "السطر الذي يبدأ بـ `#` تعليق. أما في `print(\"# Hi\")` فالعلامة `#` داخل النص: تُعرض على الشاشة."
        }
      },
      {
        "question": {
          "fr": "`print(Hello)` provoque une erreur. Pourquoi ?",
          "ar": "السطر `print(Hello)` يسبب خطأ. لماذا؟"
        },
        "choix": [
          {
            "fr": "Il manque les guillemets autour du texte",
            "ar": "تنقص علامتا التنصيص حول النص"
          },
          {
            "fr": "print s'écrit avec une majuscule",
            "ar": "تُكتب print بحرف كبير"
          },
          {
            "fr": "Il faut un point-virgule à la fin",
            "ar": "يجب وضع فاصلة منقوطة في النهاية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans guillemets, Python cherche une variable nommée `Hello` et ne la trouve pas (`NameError`).",
          "ar": "بدون علامتي تنصيص، تبحث بايثون عن متغير اسمه `Hello` فلا تجده (`NameError`)."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`Print(\"Hi\")` donne `NameError`.",
          "ar": "`Print(\"Hi\")` يعطي `NameError`."
        },
        "solution": {
          "fr": "Python distingue majuscules et minuscules : on écrit `print` en minuscules.",
          "ar": "بايثون تميّز بين الحروف الكبيرة والصغيرة: نكتب `print` بحروف صغيرة."
        }
      },
      {
        "probleme": {
          "fr": "La vérification échoue alors que « ça a l'air pareil ».",
          "ar": "يفشل التحقق رغم أن النتيجة «تبدو متطابقة»."
        },
        "solution": {
          "fr": "Comparer caractère par caractère : un espace, une majuscule ou les deux-points manquent souvent. La ligne différente est surlignée.",
          "ar": "قارن حرفا بحرف: غالبا ما تنقص مسافة أو حرف كبير أو النقطتان. السطر المختلف يظهر ملوّنا."
        }
      }
    ]
  },
  {
    "id": "py-variables",
    "niveau": 1,
    "ordre": 2,
    "emoji": "📦",
    "duree": 30,
    "titre": {
      "fr": "Les variables",
      "ar": "المتغيرات"
    },
    "resume": {
      "fr": "Ranger des valeurs dans des « boîtes » nommées, puis les modifier.",
      "ar": "تخزين القيم في «صناديق» لها أسماء، ثم تغييرها."
    },
    "parties": [
      {
        "titre": {
          "fr": "Une boîte avec un nom",
          "ar": "صندوق له اسم"
        },
        "texte": {
          "fr": [
            "Une **variable** est une boîte qui porte un nom et qui garde une valeur. On la crée avec `=` : `score = 0` veut dire « range 0 dans la boîte `score` ».",
            "Attention : en Python, `=` ne veut pas dire « est égal à », mais « **ranger dans** »."
          ],
          "ar": [
            "**المتغير** صندوق له اسم ويحتفظ بقيمة. ننشئه بـ `=`: `score = 0` تعني «ضع 0 في الصندوق `score`».",
            "انتبه: في بايثون، `=` لا تعني «يساوي»، بل تعني «**ضع في**»."
          ]
        },
        "code": "score = 0\nname = \"Amine\"\nprint(name)\nprint(score)",
        "sortie": "Amine\n0"
      },
      {
        "titre": {
          "fr": "Changer la valeur",
          "ar": "تغيير القيمة"
        },
        "texte": {
          "fr": [
            "Une variable peut changer pendant le programme. Dans `score = score + 5`, Python calcule d'abord la partie de droite (`score + 5`), puis range le résultat dans `score`.",
            "L'ancienne valeur est alors remplacée."
          ],
          "ar": [
            "يمكن أن تتغير قيمة المتغير أثناء البرنامج. في `score = score + 5`، تحسب بايثون أولا الجزء الأيمن (`score + 5`)، ثم تضع النتيجة في `score`.",
            "وهكذا تُعوَّض القيمة القديمة."
          ]
        },
        "code": "score = 10\nprint(score)\nscore = score + 5\nprint(score)",
        "sortie": "10\n15"
      },
      {
        "titre": {
          "fr": "Bien nommer ses variables",
          "ar": "اختيار أسماء جيدة للمتغيرات"
        },
        "texte": {
          "fr": [
            "Un nom de variable contient des lettres, des chiffres et `_`, **sans espace** et **sans commencer par un chiffre**. Python distingue les majuscules : `Score` et `score` sont deux variables différentes.",
            "Choisis des noms qui disent ce que contient la boîte, en anglais comme le reste du code : `price`, `total`, `student_name`."
          ],
          "ar": [
            "اسم المتغير يتكوّن من حروف وأرقام و`_`، **بدون مسافات** و**لا يبدأ برقم**. وبايثون تميّز الحروف الكبيرة: `Score` و`score` متغيران مختلفان.",
            "اختر أسماء تدل على محتوى الصندوق، بالإنجليزية مثل باقي الشفرة: `price` و`total` و`student_name`."
          ]
        },
        "code": "student_name = \"Sara\"\nprice_dh = 12\nprint(student_name, \"pays\", price_dh, \"DH\")",
        "sortie": "Sara pays 12 DH"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Un jeu commence avec un score de 0. Le joueur gagne un bonus de 10 points, puis perd 3 points.",
          "Crée la variable `score`, puis affiche-la **après chaque changement**, comme dans la sortie attendue. Utilise `score = score + ...` et `score = score - ...` : n'écris pas les résultats à la main !"
        ],
        "ar": [
          "تبدأ لعبة بنتيجة 0. يربح اللاعب مكافأة 10 نقاط، ثم يخسر 3 نقاط.",
          "أنشئ المتغير `score`، ثم اعرضه **بعد كل تغيير**، كما في النتيجة المنتظرة. استعمل `score = score + ...` و`score = score - ...`: لا تكتب النتائج بيدك!"
        ]
      },
      "depart": "score = 0\nprint(\"Score:\", score)\n# Add the bonus, then remove the penalty\n",
      "tests": [
        {
          "attendu": "Score: 0\nScore: 10\nScore: 7"
        }
      ],
      "indice": {
        "fr": [
          "Après `score = score + 10`, réutilise la même ligne `print(\"Score:\", score)`."
        ],
        "ar": [
          "بعد `score = score + 10`، أعد استعمال نفس السطر `print(\"Score:\", score)`."
        ]
      },
      "correction": "score = 0\nprint(\"Score:\", score)\nscore = score + 10\nprint(\"Score:\", score)\nscore = score - 3\nprint(\"Score:\", score)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Qu'affiche ce programme ?",
          "ar": "ماذا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`7`",
          "`5`",
          "`x + 2`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`x` vaut 5, puis on range `5 + 2`, donc 7, dans `x`.",
          "ar": "`x` يساوي 5، ثم نضع `5 + 2` أي 7 في `x`."
        },
        "code": "x = 5\nx = x + 2\nprint(x)"
      },
      {
        "question": {
          "fr": "Quel nom de variable est **interdit** ?",
          "ar": "أي اسم متغير **غير مسموح به**؟"
        },
        "choix": [
          "`2nd_place`",
          "`total_price`",
          "`name2`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Un nom de variable ne peut pas commencer par un chiffre.",
          "ar": "لا يمكن أن يبدأ اسم المتغير برقم."
        }
      },
      {
        "question": {
          "fr": "Que fait `=` en Python ?",
          "ar": "ماذا تفعل `=` في بايثون؟"
        },
        "choix": [
          {
            "fr": "Il range la valeur de droite dans la variable de gauche",
            "ar": "تضع القيمة اليمنى في المتغير الأيسر"
          },
          {
            "fr": "Il vérifie si deux valeurs sont égales",
            "ar": "تتحقق من تساوي قيمتين"
          },
          {
            "fr": "Il affiche la valeur",
            "ar": "تعرض القيمة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`=` est l'**affectation**. Pour comparer, on utilisera `==` dans le niveau Logique.",
          "ar": "`=` هي **الإسناد**. للمقارنة سنستعمل `==` في مستوى المنطق."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`NameError: name 'Score' is not defined`.",
          "ar": "`NameError: name 'Score' is not defined`."
        },
        "solution": {
          "fr": "La variable a été créée sous le nom `score` : vérifier les majuscules.",
          "ar": "أُنشئ المتغير باسم `score`: تحقّق من الحروف الكبيرة."
        }
      },
      {
        "probleme": {
          "fr": "L'élève écrit `score + 10` sans `score =` devant : la valeur ne change pas.",
          "ar": "يكتب التلميذ `score + 10` دون `score =` قبلها: لا تتغير القيمة."
        },
        "solution": {
          "fr": "Le calcul est fait mais jamais rangé : il faut `score = score + 10`.",
          "ar": "الحساب يُنجز لكنه لا يُخزَّن: يجب كتابة `score = score + 10`."
        }
      }
    ]
  },
  {
    "id": "py-types",
    "niveau": 1,
    "ordre": 3,
    "emoji": "🔤",
    "duree": 35,
    "titre": {
      "fr": "Les types de données",
      "ar": "أنواع البيانات"
    },
    "resume": {
      "fr": "Nombres entiers, nombres à virgule, textes et booléens : reconnaître les types et passer de l'un à l'autre.",
      "ar": "الأعداد الصحيحة، والأعداد العشرية، والنصوص، والقيم المنطقية: التعرّف على الأنواع والتحويل بينها."
    },
    "parties": [
      {
        "titre": {
          "fr": "Les 4 types de base",
          "ar": "الأنواع الأربعة الأساسية"
        },
        "texte": {
          "fr": [
            "`int` : nombre entier (`16`). `float` : nombre à virgule, écrit avec un **point** (`1.75`). `str` : texte entre guillemets (`\"Fes\"`). `bool` : vrai ou faux (`True` ou `False`).",
            "La fonction `type()` donne le type d'une valeur."
          ],
          "ar": [
            "`int`: عدد صحيح (`16`). `float`: عدد عشري يُكتب **بنقطة** (`1.75`). `str`: نص بين علامتي تنصيص (`\"Fes\"`). `bool`: صحيح أو خطأ (`True` أو `False`).",
            "الدالة `type()` تعطي نوع القيمة."
          ]
        },
        "code": "age = 16\nheight = 1.75\ncity = \"Fes\"\nis_student = True\nprint(type(age))\nprint(type(height))\nprint(type(city))\nprint(type(is_student))",
        "sortie": "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>"
      },
      {
        "titre": {
          "fr": "Texte ou nombre ?",
          "ar": "نص أم عدد؟"
        },
        "texte": {
          "fr": [
            "`5 + 5` donne `10`, mais `\"5\" + \"5\"` donne `\"55\"` : avec des textes, `+` **colle** les morceaux. `*` répète un texte.",
            "Additionner un texte et un nombre (`\"5\" + 5`) provoque une erreur `TypeError`."
          ],
          "ar": [
            "`5 + 5` تعطي `10`، لكن `\"5\" + \"5\"` تعطي `\"55\"`: مع النصوص، `+` **تلصق** الأجزاء. و`*` تكرّر النص.",
            "جمع نص مع عدد (`\"5\" + 5`) يسبب خطأ `TypeError`."
          ]
        },
        "code": "print(5 + 5)\nprint(\"5\" + \"5\")\nprint(\"Ha\" * 3)",
        "sortie": "10\n55\nHaHaHa"
      },
      {
        "titre": {
          "fr": "Convertir",
          "ar": "التحويل"
        },
        "texte": {
          "fr": [
            "`int()` transforme en entier, `float()` en nombre à virgule, `str()` en texte.",
            "C'est indispensable quand on veut calculer avec un nombre écrit sous forme de texte, ou coller un nombre dans un texte."
          ],
          "ar": [
            "`int()` تحوّل إلى عدد صحيح، و`float()` إلى عدد عشري، و`str()` إلى نص.",
            "هذا ضروري عندما نريد الحساب بعدد مكتوب على شكل نص، أو لصق عدد داخل نص."
          ]
        },
        "code": "price = \"12\"\nquantity = 3\ntotal = int(price) * quantity\nprint(total)\nprint(\"Total: \" + str(total) + \" DH\")",
        "sortie": "36\nTotal: 36 DH"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Les variables `a` et `b` contiennent des **textes**. Affiche, sur trois lignes :",
          "1) `a` et `b` collés (`73`) ; 2) leur somme comme nombres (`10`) ; 3) la phrase `Result: 10` construite avec `+` et `str()`."
        ],
        "ar": [
          "المتغيران `a` و`b` يحتويان على **نصوص**. اعرض في ثلاثة أسطر:",
          "1) `a` و`b` ملتصقين (`73`)؛ 2) مجموعهما كعددين (`10`)؛ 3) الجملة `Result: 10` مبنية بـ `+` و`str()`."
        ]
      },
      "depart": "a = \"7\"\nb = \"3\"\n# 1. a and b glued together\n# 2. the sum of the numbers\n# 3. Result: 10\n",
      "tests": [
        {
          "attendu": "73\n10\nResult: 10"
        }
      ],
      "indice": {
        "fr": [
          "Pour la somme : `int(a) + int(b)`. Pour la phrase : `\"Result: \" + str(...)`."
        ],
        "ar": [
          "للمجموع: `int(a) + int(b)`. وللجملة: `\"Result: \" + str(...)`."
        ]
      },
      "correction": "a = \"7\"\nb = \"3\"\nprint(a + b)\nprint(int(a) + int(b))\nprint(\"Result: \" + str(int(a) + int(b)))"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quel est le type de `3.0` ?",
          "ar": "ما نوع `3.0`؟"
        },
        "choix": [
          "`float`",
          "`int`",
          "`str`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Il y a un point : c'est un nombre à virgule, même si la partie décimale est 0.",
          "ar": "فيه نقطة: إنه عدد عشري، حتى لو كان الجزء العشري 0."
        }
      },
      {
        "question": {
          "fr": "Que donne `\"3\" + \"4\"` ?",
          "ar": "ماذا تعطي `\"3\" + \"4\"`؟"
        },
        "choix": [
          "`\"34\"`",
          "`7`",
          {
            "fr": "Une erreur",
            "ar": "خطأ"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Ce sont deux textes : `+` les colle.",
          "ar": "إنهما نصان: `+` تلصقهما."
        }
      },
      {
        "question": {
          "fr": "Quelle conversion permet de calculer avec le texte `\"15\"` ?",
          "ar": "أي تحويل يسمح بالحساب بالنص `\"15\"`؟"
        },
        "choix": [
          "`int(\"15\")`",
          "`str(\"15\")`",
          "`type(\"15\")`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`int()` transforme le texte `\"15\"` en nombre entier 15.",
          "ar": "`int()` تحوّل النص `\"15\"` إلى العدد الصحيح 15."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`TypeError: can only concatenate str (not \"int\") to str`.",
          "ar": "`TypeError: can only concatenate str (not \"int\") to str`."
        },
        "solution": {
          "fr": "On colle un texte et un nombre : entourer le nombre de `str()`, ou utiliser des virgules dans `print()`.",
          "ar": "نلصق نصا بعدد: ضع العدد داخل `str()`، أو استعمل الفواصل في `print()`."
        }
      },
      {
        "probleme": {
          "fr": "Écrire `1,75` au lieu de `1.75`.",
          "ar": "كتابة `1,75` بدل `1.75`."
        },
        "solution": {
          "fr": "En Python, la virgule décimale est un **point**. `1,75` est compris comme deux valeurs.",
          "ar": "في بايثون، الفاصلة العشرية **نقطة**. `1,75` تُفهم كقيمتين."
        }
      }
    ]
  },
  {
    "id": "py-operations",
    "niveau": 1,
    "ordre": 4,
    "emoji": "➗",
    "duree": 35,
    "titre": {
      "fr": "Les opérations",
      "ar": "العمليات الحسابية"
    },
    "resume": {
      "fr": "Calculer avec Python : les 4 opérations, la division entière, le reste, les puissances et les f-strings.",
      "ar": "الحساب ببايثون: العمليات الأربع، والقسمة الصحيحة، والباقي، والقوى، وصيغ f-string."
    },
    "parties": [
      {
        "titre": {
          "fr": "Les opérations de base",
          "ar": "العمليات الأساسية"
        },
        "texte": {
          "fr": [
            "`+` addition, `-` soustraction, `*` multiplication, `/` division.",
            "La division `/` donne **toujours** un nombre à virgule (`float`), même quand le résultat tombe juste."
          ],
          "ar": [
            "`+` الجمع، `-` الطرح، `*` الضرب، `/` القسمة.",
            "القسمة `/` تعطي **دائما** عددا عشريا (`float`)، حتى عندما تكون النتيجة صحيحة."
          ]
        },
        "code": "print(7 + 2)\nprint(7 - 2)\nprint(7 * 2)\nprint(7 / 2)\nprint(8 / 2)",
        "sortie": "9\n5\n14\n3.5\n4.0"
      },
      {
        "titre": {
          "fr": "Division entière, reste et puissance",
          "ar": "القسمة الصحيحة والباقي والقوة"
        },
        "texte": {
          "fr": [
            "`//` donne le quotient entier, `%` donne le **reste** de la division, `**` la puissance.",
            "Exemple : avec 17 dirhams, on achète 3 cahiers à 5 DH (`17 // 5`) et il reste 2 DH (`17 % 5`). Le reste sert aussi à savoir si un nombre est pair : `n % 2` vaut 0."
          ],
          "ar": [
            "`//` تعطي حاصل القسمة الصحيح، و`%` تعطي **باقي** القسمة، و`**` القوة.",
            "مثال: بـ 17 درهما، نشتري 3 دفاتر بـ 5 دراهم (`17 // 5`) ويبقى درهمان (`17 % 5`). ويفيد الباقي أيضا لمعرفة هل العدد زوجي: `n % 2` يساوي 0."
          ]
        },
        "code": "print(17 // 5)\nprint(17 % 5)\nprint(2 ** 3)",
        "sortie": "3\n2\n8"
      },
      {
        "titre": {
          "fr": "Priorités et parenthèses",
          "ar": "الأولويات والأقواس"
        },
        "texte": {
          "fr": [
            "Comme en mathématiques : `*` et `/` passent avant `+` et `-`. Les parenthèses sont calculées en premier."
          ],
          "ar": [
            "كما في الرياضيات: `*` و`/` قبل `+` و`-`. وما بين الأقواس يُحسب أولا."
          ]
        },
        "code": "print(2 + 3 * 4)\nprint((2 + 3) * 4)",
        "sortie": "14\n20"
      },
      {
        "titre": {
          "fr": "Les f-strings",
          "ar": "صيغ f-string"
        },
        "texte": {
          "fr": [
            "Une **f-string** commence par `f` avant les guillemets. Ce qu'on écrit entre accolades `{ }` est remplacé par sa valeur.",
            "`round(x, 2)` arrondit `x` à 2 chiffres après la virgule."
          ],
          "ar": [
            "**f-string** نص يبدأ بالحرف `f` قبل علامة التنصيص. ما نكتبه بين معقوفتين `{ }` يُعوَّض بقيمته.",
            "`round(x, 2)` تقرّب `x` إلى رقمين بعد الفاصلة."
          ]
        },
        "code": "price = 4.5\nquantity = 3\ntotal = price * quantity\nprint(f\"{quantity} x {price} DH = {total} DH\")\nprint(round(10 / 3, 2))",
        "sortie": "3 x 4.5 DH = 13.5 DH\n3.33"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Un terrain de sport mesure 40 m de long et 20 m de large. Calcule son **aire** (longueur × largeur) et son **périmètre** (2 × (longueur + largeur)) avec les variables `length` et `width`.",
          "Affiche les résultats exactement comme dans la sortie attendue."
        ],
        "ar": [
          "ملعب رياضي طوله 40 م وعرضه 20 م. احسب **مساحته** (الطول × العرض) و**محيطه** (2 × (الطول + العرض)) باستعمال المتغيرين `length` و`width`.",
          "اعرض النتائج تماما كما في النتيجة المنتظرة."
        ]
      },
      "depart": "length = 40\nwidth = 20\n# Compute the area and the perimeter, then display them\n",
      "tests": [
        {
          "attendu": "Area: 800 m2\nPerimeter: 120 m"
        }
      ],
      "indice": {
        "fr": [
          "`area = length * width`, puis `print(f\"Area: {area} m2\")`. N'oublie pas les parenthèses pour le périmètre."
        ],
        "ar": [
          "`area = length * width`، ثم `print(f\"Area: {area} m2\")`. لا تنس الأقواس في المحيط."
        ]
      },
      "correction": "length = 40\nwidth = 20\narea = length * width\nperimeter = 2 * (length + width)\nprint(f\"Area: {area} m2\")\nprint(f\"Perimeter: {perimeter} m\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Que donne `17 % 5` ?",
          "ar": "ماذا تعطي `17 % 5`؟"
        },
        "choix": [
          "`2`",
          "`3`",
          "`3.4`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "17 = 3 × 5 + 2 : le reste est 2.",
          "ar": "17 = 3 × 5 + 2: الباقي هو 2."
        }
      },
      {
        "question": {
          "fr": "Que donne `2 + 3 * 4` ?",
          "ar": "ماذا تعطي `2 + 3 * 4`؟"
        },
        "choix": [
          "`14`",
          "`20`",
          "`24`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "La multiplication passe d'abord : 3 × 4 = 12, puis 2 + 12 = 14.",
          "ar": "الضرب أولا: 3 × 4 = 12، ثم 2 + 12 = 14."
        }
      },
      {
        "question": {
          "fr": "Que donne `8 / 2` ?",
          "ar": "ماذا تعطي `8 / 2`؟"
        },
        "choix": [
          "`4.0`",
          "`4`",
          "`\"4\"`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`/` donne toujours un `float`. Pour un entier, on utilise `8 // 2`.",
          "ar": "`/` تعطي دائما `float`. للحصول على عدد صحيح نستعمل `8 // 2`."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Périmètre faux (`80` au lieu de `120`).",
          "ar": "المحيط خاطئ (`80` بدل `120`)."
        },
        "solution": {
          "fr": "Sans parenthèses, `2 * length + width` calcule 2 × 40 + 20. Écrire `2 * (length + width)`.",
          "ar": "بدون أقواس، `2 * length + width` تحسب 2 × 40 + 20. يجب كتابة `2 * (length + width)`."
        }
      },
      {
        "probleme": {
          "fr": "Les accolades s'affichent telles quelles : `Area: {area} m2`.",
          "ar": "تظهر المعقوفتان كما هما: `Area: {area} m2`."
        },
        "solution": {
          "fr": "Il manque le `f` devant les guillemets de la f-string.",
          "ar": "ينقص الحرف `f` قبل علامة التنصيص."
        }
      }
    ]
  },
  {
    "id": "py-input",
    "niveau": 1,
    "ordre": 5,
    "emoji": "⌨️",
    "duree": 35,
    "titre": {
      "fr": "Lire le clavier avec input()",
      "ar": "القراءة من لوحة المفاتيح بـ input()"
    },
    "resume": {
      "fr": "Rendre ton programme interactif : poser des questions à l'utilisateur et utiliser ses réponses.",
      "ar": "اجعل برنامجك تفاعليا: اطرح أسئلة على المستخدم واستعمل أجوبته."
    },
    "parties": [
      {
        "titre": {
          "fr": "Poser une question",
          "ar": "طرح سؤال"
        },
        "texte": {
          "fr": [
            "`input(\"...\")` affiche la question, **attend** que l'utilisateur tape une réponse et appuie sur Entrée, puis renvoie ce qu'il a tapé.",
            "On range la réponse dans une variable pour l'utiliser ensuite."
          ],
          "ar": [
            "`input(\"...\")` تعرض السؤال، و**تنتظر** أن يكتب المستخدم جوابه ويضغط على مفتاح Enter، ثم تُرجع ما كتبه.",
            "نخزّن الجواب في متغير لنستعمله بعد ذلك."
          ]
        },
        "code": "name = input(\"What is your name? \")\nprint(\"Hello\", name)",
        "astuce": {
          "fr": [
            "Dans RoboLab, un champ de saisie apparaît sous le résultat : tape ta réponse puis appuie sur Entrée."
          ],
          "ar": [
            "في روبولاب، تظهر خانة كتابة تحت النتيجة: اكتب جوابك ثم اضغط على مفتاح Enter."
          ]
        }
      },
      {
        "titre": {
          "fr": "input() renvoie toujours du texte",
          "ar": "input() تُرجع دائما نصا"
        },
        "texte": {
          "fr": [
            "Même si l'utilisateur tape `16`, `input()` renvoie le **texte** `\"16\"`. Pour calculer, on le convertit avec `int()` ou `float()`.",
            "On peut tout écrire sur une ligne : `age = int(input(\"Your age? \"))`."
          ],
          "ar": [
            "حتى لو كتب المستخدم `16`، تُرجع `input()` **النص** `\"16\"`. للحساب، نحوّله بـ `int()` أو `float()`.",
            "يمكن كتابة كل شيء في سطر واحد: `age = int(input(\"Your age? \"))`."
          ]
        },
        "code": "age = int(input(\"Your age? \"))\nprint(\"Next year you will be\", age + 1)"
      },
      {
        "titre": {
          "fr": "Exemple complet : le prix à payer",
          "ar": "مثال كامل: الثمن المطلوب"
        },
        "texte": {
          "fr": [
            "Un petit programme de caisse : il demande le prix d'un sandwich et la quantité, puis calcule le total."
          ],
          "ar": [
            "برنامج صغير للصندوق: يطلب ثمن الشطيرة والكمية، ثم يحسب المجموع."
          ]
        },
        "code": "price = float(input(\"Price of a sandwich (DH)? \"))\ncount = int(input(\"How many? \"))\ntotal = price * count\nprint(f\"Total: {total} DH\")"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui demande **deux notes sur 20** (elles peuvent avoir une virgule, écrite avec un point : `14.5`), puis affiche leur moyenne sous la forme `Average: 13.5`.",
          "Le texte des questions posées avec `input()` est libre : seule la ligne affichée avec `print()` est vérifiée, avec plusieurs notes différentes."
        ],
        "ar": [
          "اكتب برنامجا يطلب **نقطتين على 20** (يمكن أن تكون فيهما فاصلة تُكتب بنقطة: `14.5`)، ثم يعرض معدّلهما على الشكل `Average: 13.5`.",
          "نص الأسئلة المطروحة بـ `input()` حر: يتم التحقق فقط من السطر المعروض بـ `print()`، بعدة نقط مختلفة."
        ]
      },
      "depart": "# Ask for two grades, then display the average\n",
      "tests": [
        {
          "entrees": [
            "12",
            "15"
          ],
          "attendu": "Average: 13.5"
        },
        {
          "entrees": [
            "10",
            "10"
          ],
          "attendu": "Average: 10.0"
        },
        {
          "entrees": [
            "14.5",
            "17"
          ],
          "attendu": "Average: 15.75"
        }
      ],
      "indice": {
        "fr": [
          "`grade1 = float(input(\"Grade 1: \"))`. Attention aux parenthèses : `(grade1 + grade2) / 2`."
        ],
        "ar": [
          "`grade1 = float(input(\"Grade 1: \"))`. انتبه للأقواس: `(grade1 + grade2) / 2`."
        ]
      },
      "correction": "grade1 = float(input(\"Grade 1: \"))\ngrade2 = float(input(\"Grade 2: \"))\naverage = (grade1 + grade2) / 2\nprint(\"Average:\", average)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quel est le type de la valeur renvoyée par `input()` ?",
          "ar": "ما نوع القيمة التي تُرجعها `input()`؟"
        },
        "choix": [
          "`str`",
          "`int`",
          {
            "fr": "Ça dépend de ce qu'on tape",
            "ar": "حسب ما نكتبه"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`input()` renvoie toujours un texte, même si on tape un nombre.",
          "ar": "`input()` تُرجع دائما نصا، حتى لو كتبنا عددا."
        }
      },
      {
        "question": {
          "fr": "L'utilisateur tape `abc`. Que se passe-t-il ?",
          "ar": "يكتب المستخدم `abc`. ماذا يحدث؟"
        },
        "choix": [
          {
            "fr": "Une erreur ValueError",
            "ar": "خطأ ValueError"
          },
          {
            "fr": "n vaut 0",
            "ar": "يصبح n يساوي 0"
          },
          {
            "fr": "n vaut \"abc\"",
            "ar": "يصبح n يساوي \"abc\""
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`int(\"abc\")` est impossible : Python s'arrête avec `ValueError`.",
          "ar": "`int(\"abc\")` مستحيل: تتوقف بايثون مع `ValueError`."
        },
        "code": "n = int(input(\"Number? \"))"
      },
      {
        "question": {
          "fr": "Que fait `input(\"Age? \")` ?",
          "ar": "ماذا تفعل `input(\"Age? \")`؟"
        },
        "choix": [
          {
            "fr": "Affiche « Age? » et attend la réponse",
            "ar": "تعرض «Age?» وتنتظر الجواب"
          },
          {
            "fr": "Affiche l'âge de l'utilisateur",
            "ar": "تعرض عمر المستخدم"
          },
          {
            "fr": "Crée une variable Age",
            "ar": "تنشئ متغيرا اسمه Age"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le texte entre parenthèses est la question affichée ; le programme attend ensuite que l'utilisateur réponde.",
          "ar": "النص بين القوسين هو السؤال المعروض؛ ثم ينتظر البرنامج جواب المستخدم."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Moyenne fausse : `12 + 15 / 2` donne `19.5`.",
          "ar": "معدّل خاطئ: `12 + 15 / 2` تعطي `19.5`."
        },
        "solution": {
          "fr": "La division passe avant l'addition : mettre la somme entre parenthèses.",
          "ar": "القسمة قبل الجمع: ضع المجموع بين قوسين."
        }
      },
      {
        "probleme": {
          "fr": "`TypeError: unsupported operand type(s) for /: 'str' and 'int'`.",
          "ar": "`TypeError: unsupported operand type(s) for /: 'str' and 'int'`."
        },
        "solution": {
          "fr": "Les notes n'ont pas été converties : utiliser `float(input(...))`.",
          "ar": "لم تُحوَّل النقط: استعمل `float(input(...))`."
        }
      }
    ]
  },
  {
    "id": "py-if",
    "niveau": 2,
    "ordre": 1,
    "emoji": "🚦",
    "duree": 35,
    "titre": {
      "fr": "Les conditions if / else",
      "ar": "الشروط if / else"
    },
    "resume": {
      "fr": "Faire réagir ton programme différemment selon la situation : comparer des valeurs et choisir.",
      "ar": "اجعل برنامجك يتصرف بطريقة مختلفة حسب الوضعية: مقارنة القيم والاختيار."
    },
    "parties": [
      {
        "titre": {
          "fr": "Comparer deux valeurs",
          "ar": "مقارنة قيمتين"
        },
        "texte": {
          "fr": [
            "Une comparaison donne `True` (vrai) ou `False` (faux). Les opérateurs : `==` égal, `!=` différent, `<` plus petit, `>` plus grand, `<=` plus petit ou égal, `>=` plus grand ou égal.",
            "Ne confonds pas `=` (ranger une valeur) et `==` (comparer deux valeurs)."
          ],
          "ar": [
            "المقارنة تعطي `True` (صحيح) أو `False` (خطأ). العوامل هي: `==` يساوي، `!=` يخالف، `<` أصغر، `>` أكبر، `<=` أصغر أو يساوي، `>=` أكبر أو يساوي.",
            "لا تخلط بين `=` (وضع قيمة) و`==` (مقارنة قيمتين)."
          ]
        },
        "code": "grade = 14\nprint(grade >= 10)\nprint(grade == 20)\nprint(grade != 0)",
        "sortie": "True\nFalse\nTrue"
      },
      {
        "titre": {
          "fr": "if / else : choisir",
          "ar": "if / else: الاختيار"
        },
        "texte": {
          "fr": [
            "`if condition:` exécute le bloc décalé en dessous **seulement si** la condition est vraie. Sinon, c'est le bloc de `else:` qui est exécuté.",
            "N'oublie pas les **deux-points** `:` à la fin des lignes `if` et `else`."
          ],
          "ar": [
            "`if condition:` تنفّذ الكتلة المزاحة تحتها **فقط إذا** كان الشرط صحيحا. وإلا تُنفَّذ كتلة `else:`.",
            "لا تنس **النقطتين** `:` في نهاية سطري `if` و`else`."
          ]
        },
        "code": "grade = 8\nif grade >= 10:\n    print(\"Passed\")\nelse:\n    print(\"Failed\")\nprint(\"End\")",
        "sortie": "Failed\nEnd"
      },
      {
        "titre": {
          "fr": "L'indentation",
          "ar": "الإزاحة"
        },
        "texte": {
          "fr": [
            "En Python, ce sont les **espaces au début de la ligne** (l'indentation) qui disent quelles lignes sont dans le bloc. On utilise 4 espaces (touche Tab dans l'éditeur).",
            "Ici, les deux premiers `print` sont dans le `if` ; le dernier est en dehors : il s'exécute toujours."
          ],
          "ar": [
            "في بايثون، **المسافات في بداية السطر** (الإزاحة) هي التي تحدد الأسطر الموجودة داخل الكتلة. نستعمل 4 مسافات (مفتاح Tab في المحرر).",
            "هنا، أول `print` اثنتان داخل `if`؛ والأخيرة خارجها: تُنفَّذ دائما."
          ]
        },
        "code": "temperature = 32\nif temperature > 30:\n    print(\"It is hot!\")\n    print(\"Drink water.\")\nprint(\"Have a nice day\")",
        "sortie": "It is hot!\nDrink water.\nHave a nice day"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui demande un **nombre entier**, puis affiche s'il est pair (`even`) ou impair (`odd`), exactement sous cette forme : `4 is even` ou `7 is odd`.",
          "Rappel : un nombre est pair quand le reste de sa division par 2 vaut 0."
        ],
        "ar": [
          "اكتب برنامجا يطلب **عددا صحيحا**، ثم يعرض هل هو زوجي (`even`) أم فردي (`odd`)، على هذا الشكل تماما: `4 is even` أو `7 is odd`.",
          "تذكير: يكون العدد زوجيا عندما يكون باقي قسمته على 2 يساوي 0."
        ]
      },
      "depart": "n = int(input(\"A whole number: \"))\n# even or odd?\n",
      "tests": [
        {
          "entrees": [
            "4"
          ],
          "attendu": "4 is even"
        },
        {
          "entrees": [
            "7"
          ],
          "attendu": "7 is odd"
        },
        {
          "entrees": [
            "0"
          ],
          "attendu": "0 is even"
        },
        {
          "entrees": [
            "-3"
          ],
          "attendu": "-3 is odd"
        }
      ],
      "indice": {
        "fr": [
          "La condition est `n % 2 == 0`. Pour l'affichage : `print(n, \"is even\")`."
        ],
        "ar": [
          "الشرط هو `n % 2 == 0`. وللعرض: `print(n, \"is even\")`."
        ]
      },
      "correction": "n = int(input(\"A whole number: \"))\nif n % 2 == 0:\n    print(n, \"is even\")\nelse:\n    print(n, \"is odd\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Qu'affiche ce programme ?",
          "ar": "ماذا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`A`",
          "`B`",
          "`A` puis `B`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "5 > 3 est vrai : seul le bloc du `if` s'exécute.",
          "ar": "5 > 3 صحيح: تُنفَّذ كتلة `if` فقط."
        },
        "code": "x = 5\nif x > 3:\n    print(\"A\")\nelse:\n    print(\"B\")"
      },
      {
        "question": {
          "fr": "Quel opérateur teste si deux valeurs sont égales ?",
          "ar": "أي عامل يختبر تساوي قيمتين؟"
        },
        "choix": [
          "`==`",
          "`=`",
          "`!=`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`==` compare. `=` range une valeur, `!=` teste si elles sont différentes.",
          "ar": "`==` تقارن. `=` تضع قيمة، و`!=` تختبر الاختلاف."
        }
      },
      {
        "question": {
          "fr": "Que manque-t-il à cette ligne ?",
          "ar": "ماذا ينقص هذا السطر؟"
        },
        "choix": [
          {
            "fr": "Les deux-points à la fin",
            "ar": "النقطتان في النهاية"
          },
          {
            "fr": "Des parenthèses",
            "ar": "أقواس"
          },
          {
            "fr": "Le mot then",
            "ar": "الكلمة then"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une ligne `if` se termine toujours par `:`.",
          "ar": "سطر `if` ينتهي دائما بـ `:`."
        },
        "code": "if age > 18"
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`SyntaxError` sur `if n % 2 = 0:`.",
          "ar": "`SyntaxError` في `if n % 2 = 0:`."
        },
        "solution": {
          "fr": "Pour comparer, il faut `==` et non `=`.",
          "ar": "للمقارنة نستعمل `==` وليس `=`."
        }
      },
      {
        "probleme": {
          "fr": "`IndentationError: expected an indented block`.",
          "ar": "`IndentationError: expected an indented block`."
        },
        "solution": {
          "fr": "La ligne sous le `if` doit être décalée de 4 espaces.",
          "ar": "السطر تحت `if` يجب أن يُزاح بأربع مسافات."
        }
      }
    ]
  },
  {
    "id": "py-elif",
    "niveau": 2,
    "ordre": 2,
    "emoji": "🧭",
    "duree": 35,
    "titre": {
      "fr": "elif et les opérateurs logiques",
      "ar": "elif والعوامل المنطقية"
    },
    "resume": {
      "fr": "Gérer plus de deux cas, et combiner plusieurs conditions avec and, or et not.",
      "ar": "معالجة أكثر من حالتين، والجمع بين عدة شروط بواسطة and وor وnot."
    },
    "parties": [
      {
        "titre": {
          "fr": "Plusieurs cas avec elif",
          "ar": "عدة حالات بواسطة elif"
        },
        "texte": {
          "fr": [
            "`elif` (contraction de « else if ») ajoute un nouveau cas. Python teste les conditions **dans l'ordre** et exécute **seulement le premier** bloc dont la condition est vraie.",
            "Exemple : la mention d'une note sur 20 (Very good, Good, Fairly good, Pass)."
          ],
          "ar": [
            "`elif` (اختصار «else if») تضيف حالة جديدة. تختبر بايثون الشروط **بالترتيب** وتنفّذ **أول** كتلة شرطها صحيح فقط.",
            "مثال: الميزة حسب نقطة على 20 (Very good، Good، Fairly good، Pass)."
          ]
        },
        "code": "grade = 13.5\nif grade >= 16:\n    print(\"Very good\")\nelif grade >= 14:\n    print(\"Good\")\nelif grade >= 12:\n    print(\"Fairly good\")\nelif grade >= 10:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
        "sortie": "Fairly good"
      },
      {
        "titre": {
          "fr": "and, or, not",
          "ar": "and وor وnot"
        },
        "texte": {
          "fr": [
            "`and` : les deux conditions doivent être vraies. `or` : au moins une des deux. `not` : inverse vrai et faux."
          ],
          "ar": [
            "`and`: يجب أن يكون الشرطان صحيحين. `or`: يكفي أن يكون أحدهما صحيحا. `not`: تعكس الصحيح والخطأ."
          ]
        },
        "code": "age = 17\nhas_ticket = True\nif age >= 12 and has_ticket:\n    print(\"You can enter\")\n\nday = \"saturday\"\nif day == \"saturday\" or day == \"sunday\":\n    print(\"Weekend!\")\n\nprint(not True)",
        "sortie": "You can enter\nWeekend!\nFalse"
      },
      {
        "titre": {
          "fr": "L'ordre des conditions compte",
          "ar": "ترتيب الشروط مهم"
        },
        "texte": {
          "fr": [
            "Si on teste `grade >= 10` en premier, une note de 17 affiche « Pass » : la première condition vraie gagne, les suivantes ne sont même pas testées.",
            "Avec `>=`, on range donc les cas **du plus grand au plus petit**."
          ],
          "ar": [
            "إذا اختبرنا `grade >= 10` أولا، فإن نقطة 17 تعرض «Pass»: أول شرط صحيح هو الذي يُنفَّذ، والشروط التالية لا تُختبر أصلا.",
            "مع `>=`، نرتّب الحالات إذن **من الأكبر إلى الأصغر**."
          ]
        },
        "code": "grade = 17\nif grade >= 10:\n    print(\"Pass\")\nelif grade >= 16:\n    print(\"Very good\")",
        "sortie": "Pass"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Le prix d'un billet de cinéma dépend de l'âge : moins de 12 ans → 10 DH ; de 12 à 59 ans → 25 DH ; 60 ans et plus → 15 DH.",
          "Écris le programme qui demande l'âge et affiche le prix, exactement sous la forme `Price: 25 DH`."
        ],
        "ar": [
          "ثمن تذكرة السينما يتعلق بالعمر: أقل من 12 سنة ← 10 دراهم؛ من 12 إلى 59 سنة ← 25 درهما؛ 60 سنة فما فوق ← 15 درهما.",
          "اكتب البرنامج الذي يطلب العمر ويعرض الثمن، على الشكل `Price: 25 DH` تماما."
        ]
      },
      "depart": "age = int(input(\"Your age: \"))\n# Display the price of the ticket\n",
      "tests": [
        {
          "entrees": [
            "30"
          ],
          "attendu": "Price: 25 DH"
        },
        {
          "entrees": [
            "8"
          ],
          "attendu": "Price: 10 DH"
        },
        {
          "entrees": [
            "12"
          ],
          "attendu": "Price: 25 DH"
        },
        {
          "entrees": [
            "59"
          ],
          "attendu": "Price: 25 DH"
        },
        {
          "entrees": [
            "60"
          ],
          "attendu": "Price: 15 DH"
        },
        {
          "entrees": [
            "75"
          ],
          "attendu": "Price: 15 DH"
        }
      ],
      "indice": {
        "fr": [
          "Trois cas : `if age < 12:`, `elif age < 60:`, `else:`. Attention aux âges limites 12 et 60 : ils sont testés."
        ],
        "ar": [
          "ثلاث حالات: `if age < 12:` و`elif age < 60:` و`else:`. انتبه للأعمار الحدّية 12 و60: سيتم اختبارها."
        ]
      },
      "correction": "age = int(input(\"Your age: \"))\nif age < 12:\n    print(\"Price: 10 DH\")\nelif age < 60:\n    print(\"Price: 25 DH\")\nelse:\n    print(\"Price: 15 DH\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Avec le premier exemple de la leçon, qu'affiche `grade = 15` ?",
          "ar": "باستعمال أول مثال في الدرس، ماذا تعرض `grade = 15`؟"
        },
        "choix": [
          "`Good`",
          "`Very good`",
          "`Fairly good`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "15 n'est pas >= 16, mais 15 >= 14 : c'est la première condition vraie.",
          "ar": "15 ليست >= 16، لكن 15 >= 14: إنه أول شرط صحيح."
        }
      },
      {
        "question": {
          "fr": "Pour `x = 10`, que vaut `x > 0 and x < 10` ?",
          "ar": "إذا كان `x = 10`، ما قيمة `x > 0 and x < 10`؟"
        },
        "choix": [
          "`False`",
          "`True`",
          "`10`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`x < 10` est faux quand x vaut 10, donc `and` donne `False`.",
          "ar": "`x < 10` خطأ عندما تكون x تساوي 10، إذن `and` تعطي `False`."
        }
      },
      {
        "question": {
          "fr": "Que vaut `not (3 > 5)` ?",
          "ar": "ما قيمة `not (3 > 5)`؟"
        },
        "choix": [
          "`True`",
          "`False`",
          "`-2`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`3 > 5` est faux, et `not` inverse : on obtient `True`.",
          "ar": "`3 > 5` خطأ، و`not` تعكس: نحصل على `True`."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Un enfant de 8 ans paie 25 DH.",
          "ar": "طفل عمره 8 سنوات يؤدي 25 درهما."
        },
        "solution": {
          "fr": "Le test `age < 60` est placé avant `age < 12` : il est vrai pour 8 et passe en premier. Mettre les cas dans le bon ordre.",
          "ar": "الاختبار `age < 60` موضوع قبل `age < 12`: إنه صحيح بالنسبة لـ 8 فيُنفَّذ أولا. رتّب الحالات بشكل صحيح."
        }
      },
      {
        "probleme": {
          "fr": "`if day == \"saturday\" or \"sunday\":` est toujours vrai.",
          "ar": "`if day == \"saturday\" or \"sunday\":` صحيح دائما."
        },
        "solution": {
          "fr": "Il faut répéter la comparaison : `day == \"saturday\" or day == \"sunday\"`.",
          "ar": "يجب تكرار المقارنة: `day == \"saturday\" or day == \"sunday\"`."
        }
      }
    ]
  },
  {
    "id": "py-for",
    "niveau": 2,
    "ordre": 3,
    "emoji": "🔁",
    "duree": 35,
    "titre": {
      "fr": "La boucle for",
      "ar": "الحلقة for"
    },
    "resume": {
      "fr": "Répéter des instructions un nombre précis de fois avec for et range().",
      "ar": "تكرار التعليمات عددا محددا من المرات بواسطة for وrange()."
    },
    "parties": [
      {
        "titre": {
          "fr": "Répéter avec for et range()",
          "ar": "التكرار بـ for وrange()"
        },
        "texte": {
          "fr": [
            "`for i in range(5):` répète le bloc 5 fois. À chaque tour, la variable `i` prend une nouvelle valeur : 0, 1, 2, 3, puis 4.",
            "Attention : `range(5)` commence à 0 et **s'arrête avant** 5."
          ],
          "ar": [
            "`for i in range(5):` تكرّر الكتلة 5 مرات. في كل دورة، يأخذ المتغير `i` قيمة جديدة: 0، 1، 2، 3، ثم 4.",
            "انتبه: `range(5)` تبدأ من 0 و**تتوقف قبل** 5."
          ]
        },
        "code": "for i in range(5):\n    print(\"Hello\", i)",
        "sortie": "Hello 0\nHello 1\nHello 2\nHello 3\nHello 4"
      },
      {
        "titre": {
          "fr": "range(début, fin, pas)",
          "ar": "range(البداية، النهاية، الخطوة)"
        },
        "texte": {
          "fr": [
            "`range(1, 6)` donne 1, 2, 3, 4, 5 (la fin est exclue). Un troisième nombre indique le **pas** : `range(10, 0, -3)` compte à rebours de 3 en 3.",
            "On peut aussi parcourir les lettres d'un texte : `for letter in \"ROBOT\":`."
          ],
          "ar": [
            "`range(1, 6)` تعطي 1، 2، 3، 4، 5 (النهاية غير محسوبة). وعدد ثالث يحدد **الخطوة**: `range(10, 0, -3)` تعدّ تنازليا 3 بـ 3.",
            "يمكن أيضا المرور على حروف نص: `for letter in \"ROBOT\":`."
          ]
        },
        "code": "for n in range(1, 6):\n    print(n)\n\nfor n in range(10, 0, -3):\n    print(n)\n\nfor letter in \"ROBOT\":\n    print(letter)",
        "sortie": "1\n2\n3\n4\n5\n10\n7\n4\n1\nR\nO\nB\nO\nT"
      },
      {
        "titre": {
          "fr": "Accumuler un total",
          "ar": "تجميع مجموع"
        },
        "texte": {
          "fr": [
            "On crée une variable `total = 0` **avant** la boucle, et à chaque tour on lui ajoute quelque chose. À la fin, on affiche le résultat **après** la boucle (sans indentation)."
          ],
          "ar": [
            "ننشئ متغيرا `total = 0` **قبل** الحلقة، وفي كل دورة نضيف إليه شيئا. في النهاية نعرض النتيجة **بعد** الحلقة (بدون إزاحة)."
          ]
        },
        "code": "total = 0\nfor n in range(1, 11):\n    total = total + n\nprint(\"Sum:\", total)",
        "sortie": "Sum: 55"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui demande un nombre `n`, puis affiche sa **table de multiplication** de 1 à 10, exactement sous la forme `7 x 3 = 21`."
        ],
        "ar": [
          "اكتب برنامجا يطلب عددا `n`، ثم يعرض **جدول الضرب** الخاص به من 1 إلى 10، على الشكل `7 x 3 = 21` تماما."
        ]
      },
      "depart": "n = int(input(\"Which table? \"))\n# Display the 10 lines of the table\n",
      "tests": [
        {
          "entrees": [
            "7"
          ],
          "attendu": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
        },
        {
          "entrees": [
            "3"
          ],
          "attendu": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30"
        }
      ],
      "indice": {
        "fr": [
          "`for i in range(1, 11):` puis `print(f\"{n} x {i} = {n * i}\")`."
        ],
        "ar": [
          "`for i in range(1, 11):` ثم `print(f\"{n} x {i} = {n * i}\")`."
        ]
      },
      "correction": "n = int(input(\"Which table? \"))\nfor i in range(1, 11):\n    print(f\"{n} x {i} = {n * i}\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quelles valeurs prend `i` dans `for i in range(3):` ?",
          "ar": "ما القيم التي يأخذها `i` في `for i in range(3):`؟"
        },
        "choix": [
          "`0, 1, 2`",
          "`1, 2, 3`",
          "`0, 1, 2, 3`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`range(3)` commence à 0 et s'arrête avant 3.",
          "ar": "`range(3)` تبدأ من 0 وتتوقف قبل 3."
        }
      },
      {
        "question": {
          "fr": "Combien de fois la boucle `for i in range(2, 8):` tourne-t-elle ?",
          "ar": "كم مرة تدور الحلقة `for i in range(2, 8):`؟"
        },
        "choix": [
          "`6`",
          "`8`",
          "`7`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Valeurs : 2, 3, 4, 5, 6, 7, soit 6 tours.",
          "ar": "القيم: 2، 3، 4، 5، 6، 7، أي 6 دورات."
        }
      },
      {
        "question": {
          "fr": "Qu'affiche ce programme ?",
          "ar": "ماذا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`6`",
          "`10`",
          "`4`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "0 + 1 + 2 + 3 = 6.",
          "ar": "0 + 1 + 2 + 3 = 6."
        },
        "code": "total = 0\nfor i in range(4):\n    total = total + i\nprint(total)"
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "La table s'arrête à 9.",
          "ar": "يتوقف الجدول عند 9."
        },
        "solution": {
          "fr": "`range(1, 10)` s'arrête avant 10 : écrire `range(1, 11)`.",
          "ar": "`range(1, 10)` تتوقف قبل 10: اكتب `range(1, 11)`."
        }
      },
      {
        "probleme": {
          "fr": "Le total s'affiche à chaque tour.",
          "ar": "يُعرض المجموع في كل دورة."
        },
        "solution": {
          "fr": "Le `print` est indenté, donc dans la boucle. Le remettre au début de la ligne, après la boucle.",
          "ar": "السطر `print` مزاح، أي داخل الحلقة. أرجعه إلى بداية السطر بعد الحلقة."
        }
      }
    ]
  },
  {
    "id": "py-while",
    "niveau": 2,
    "ordre": 4,
    "emoji": "⏳",
    "duree": 35,
    "titre": {
      "fr": "La boucle while",
      "ar": "الحلقة while"
    },
    "resume": {
      "fr": "Répéter tant qu'une condition est vraie : comptes à rebours, saisies contrôlées, et l'instruction break.",
      "ar": "التكرار ما دام الشرط صحيحا: العد التنازلي، والتحقق من الإدخال، والتعليمة break."
    },
    "parties": [
      {
        "titre": {
          "fr": "Répéter tant que…",
          "ar": "التكرار ما دام…"
        },
        "texte": {
          "fr": [
            "`while condition:` répète le bloc **tant que** la condition est vraie. Elle est vérifiée avant chaque tour.",
            "On utilise `while` quand on ne sait pas à l'avance combien de tours il faudra."
          ],
          "ar": [
            "`while condition:` تكرّر الكتلة **ما دام** الشرط صحيحا. يُتحقَّق منه قبل كل دورة.",
            "نستعمل `while` عندما لا نعرف مسبقا عدد الدورات اللازمة."
          ]
        },
        "code": "count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint(\"Go!\")",
        "sortie": "3\n2\n1\nGo!"
      },
      {
        "titre": {
          "fr": "Attention à la boucle infinie",
          "ar": "احذر الحلقة اللانهائية"
        },
        "texte": {
          "fr": [
            "Si la condition ne devient jamais fausse, la boucle ne s'arrête jamais. Ici, on a oublié `count = count - 1` : `count` reste à 3 pour toujours.",
            "Si cela t'arrive dans l'exercice, clique sur **⏹ Arrêter**. Sur PyCharm, c'est le carré rouge."
          ],
          "ar": [
            "إذا لم يصبح الشرط خاطئا أبدا، فلن تتوقف الحلقة أبدا. هنا نسينا `count = count - 1`: يبقى `count` يساوي 3 إلى الأبد.",
            "إذا حدث لك هذا في التمرين، اضغط على **⏹ إيقاف**. وفي PyCharm، هو المربع الأحمر."
          ]
        },
        "code": "count = 3\nwhile count > 0:\n    print(count)\n# count never changes: this loop never stops!",
        "executable": false
      },
      {
        "titre": {
          "fr": "Redemander jusqu'à une bonne réponse",
          "ar": "إعادة السؤال حتى الحصول على جواب صحيح"
        },
        "texte": {
          "fr": [
            "`while` est parfait pour redemander tant que la réponse ne convient pas.",
            "`break` sort de la boucle immédiatement. Avec `while True:`, la boucle ne s'arrête que grâce à `break`."
          ],
          "ar": [
            "`while` مثالية لإعادة السؤال ما دام الجواب غير مناسب.",
            "`break` تخرج من الحلقة فورا. ومع `while True:`، لا تتوقف الحلقة إلا بفضل `break`."
          ]
        },
        "code": "password = \"\"\nwhile password != \"robot\":\n    password = input(\"Password? \")\nprint(\"Access granted\")\n\nwhile True:\n    answer = input(\"Type q to quit: \")\n    if answer == \"q\":\n        break\nprint(\"Bye\")"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui demande une note (nombre entier) **jusqu'à** ce qu'elle soit entre 0 et 20.",
          "Pour chaque note refusée, affiche `Invalid grade`. Quand la note est bonne, affiche `Grade saved: 14` (avec la note tapée)."
        ],
        "ar": [
          "اكتب برنامجا يطلب نقطة (عددا صحيحا) **إلى أن** تكون بين 0 و20.",
          "لكل نقطة مرفوضة، اعرض `Invalid grade`. وعندما تكون النقطة صحيحة، اعرض `Grade saved: 14` (مع النقطة المكتوبة)."
        ]
      },
      "depart": "grade = int(input(\"Grade (0-20): \"))\n# Ask again while the grade is not between 0 and 20\n",
      "tests": [
        {
          "entrees": [
            "25",
            "-3",
            "14"
          ],
          "attendu": "Invalid grade\nInvalid grade\nGrade saved: 14"
        },
        {
          "entrees": [
            "20"
          ],
          "attendu": "Grade saved: 20"
        },
        {
          "entrees": [
            "21",
            "0"
          ],
          "attendu": "Invalid grade\nGrade saved: 0"
        }
      ],
      "indice": {
        "fr": [
          "`while grade < 0 or grade > 20:` puis, dans la boucle, afficher le message et redemander."
        ],
        "ar": [
          "`while grade < 0 or grade > 20:` ثم، داخل الحلقة، اعرض الرسالة وأعد السؤال."
        ]
      },
      "correction": "grade = int(input(\"Grade (0-20): \"))\nwhile grade < 0 or grade > 20:\n    print(\"Invalid grade\")\n    grade = int(input(\"Grade (0-20): \"))\nprint(\"Grade saved:\", grade)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Combien de lignes affiche ce programme ?",
          "ar": "كم سطرا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`3`",
          "`2`",
          "`4`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`count` vaut 0, 1 puis 2 : 3 tours. À 3, la condition devient fausse.",
          "ar": "`count` تساوي 0 ثم 1 ثم 2: 3 دورات. عند 3 يصبح الشرط خاطئا."
        },
        "code": "count = 0\nwhile count < 3:\n    print(count)\n    count = count + 1"
      },
      {
        "question": {
          "fr": "Que fait `break` ?",
          "ar": "ماذا تفعل `break`؟"
        },
        "choix": [
          {
            "fr": "Sort immédiatement de la boucle",
            "ar": "تخرج من الحلقة فورا"
          },
          {
            "fr": "Arrête tout le programme",
            "ar": "توقف البرنامج كله"
          },
          {
            "fr": "Passe au tour suivant",
            "ar": "تنتقل إلى الدورة التالية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Après `break`, le programme continue à la première ligne après la boucle.",
          "ar": "بعد `break`، يواصل البرنامج من أول سطر بعد الحلقة."
        }
      },
      {
        "question": {
          "fr": "Que se passe-t-il si la variable testée par `while` ne change jamais ?",
          "ar": "ماذا يحدث إذا لم يتغير المتغير الذي تختبره `while` أبدا؟"
        },
        "choix": [
          {
            "fr": "La boucle ne s'arrête jamais",
            "ar": "لا تتوقف الحلقة أبدا"
          },
          {
            "fr": "Python la répète 100 fois",
            "ar": "تكرّرها بايثون 100 مرة"
          },
          {
            "fr": "Une erreur s'affiche",
            "ar": "يظهر خطأ"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "C'est une boucle infinie : il faut l'arrêter à la main.",
          "ar": "إنها حلقة لانهائية: يجب إيقافها يدويا."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Le programme redemande sans fin, même avec une bonne note.",
          "ar": "يعيد البرنامج السؤال بلا نهاية، حتى مع نقطة صحيحة."
        },
        "solution": {
          "fr": "La nouvelle saisie est rangée dans une autre variable : dans la boucle, il faut `grade = int(input(...))`.",
          "ar": "الإدخال الجديد يُخزَّن في متغير آخر: داخل الحلقة يجب كتابة `grade = int(input(...))`."
        }
      },
      {
        "probleme": {
          "fr": "Condition écrite `grade < 0 and grade > 20`.",
          "ar": "الشرط مكتوب `grade < 0 and grade > 20`."
        },
        "solution": {
          "fr": "Une note ne peut pas être les deux à la fois : il faut `or`.",
          "ar": "لا يمكن أن تكون النقطة الأمرين معا: يجب استعمال `or`."
        }
      }
    ]
  },
  {
    "id": "py-listes",
    "niveau": 2,
    "ordre": 5,
    "emoji": "📋",
    "duree": 40,
    "titre": {
      "fr": "Les listes",
      "ar": "القوائم"
    },
    "resume": {
      "fr": "Ranger plusieurs valeurs dans une seule variable, les parcourir et calculer avec : notes, prix, mesures…",
      "ar": "تخزين عدة قيم في متغير واحد، والمرور عليها والحساب بها: نقط، أثمنة، قياسات…"
    },
    "parties": [
      {
        "titre": {
          "fr": "Créer une liste",
          "ar": "إنشاء قائمة"
        },
        "texte": {
          "fr": [
            "Une liste s'écrit entre crochets, avec des virgules : `[12, 15, 9, 17]`. Chaque élément a un **index** (sa position), qui commence à **0**.",
            "`grades[0]` est le premier élément, `grades[-1]` le dernier, et `len(grades)` le nombre d'éléments."
          ],
          "ar": [
            "تُكتب القائمة بين معقوفين مع فواصل: `[12, 15, 9, 17]`. لكل عنصر **فهرس** (موقعه) يبدأ من **0**.",
            "`grades[0]` هو العنصر الأول، و`grades[-1]` الأخير، و`len(grades)` عدد العناصر."
          ]
        },
        "code": "grades = [12, 15, 9, 17]\nprint(grades)\nprint(grades[0])\nprint(grades[-1])\nprint(len(grades))",
        "sortie": "[12, 15, 9, 17]\n12\n17\n4"
      },
      {
        "titre": {
          "fr": "Ajouter et modifier",
          "ar": "الإضافة والتعديل"
        },
        "texte": {
          "fr": [
            "`append()` ajoute un élément à la fin. On change un élément en lui donnant une nouvelle valeur par son index."
          ],
          "ar": [
            "`append()` تضيف عنصرا في النهاية. ونغيّر عنصرا بإعطائه قيمة جديدة عبر فهرسه."
          ]
        },
        "code": "fruits = [\"apple\", \"orange\"]\nfruits.append(\"banana\")\nfruits[0] = \"dates\"\nprint(fruits)\nprint(len(fruits))",
        "sortie": "['dates', 'orange', 'banana']\n3"
      },
      {
        "titre": {
          "fr": "Parcourir une liste",
          "ar": "المرور على قائمة"
        },
        "texte": {
          "fr": [
            "`for p in prices:` donne chaque élément à tour de rôle. `sum()`, `max()` et `min()` calculent la somme, le plus grand et le plus petit élément."
          ],
          "ar": [
            "`for p in prices:` تعطي كل عنصر بالتناوب. و`sum()` و`max()` و`min()` تحسب المجموع وأكبر عنصر وأصغره."
          ]
        },
        "code": "prices = [5, 12, 3.5, 20]\nfor p in prices:\n    print(p, \"DH\")\nprint(\"Total:\", sum(prices))\nprint(\"Max:\", max(prices))\nprint(\"Min:\", min(prices))",
        "sortie": "5 DH\n12 DH\n3.5 DH\n20 DH\nTotal: 40.5\nMax: 20\nMin: 3.5"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Écris un programme qui demande d'abord **combien** de notes il y a, puis demande chaque note (nombre à virgule) et la range dans une liste.",
          "À la fin, affiche la moyenne arrondie à 2 chiffres (`round(..., 2)`) et la meilleure note, exactement comme dans la sortie attendue."
        ],
        "ar": [
          "اكتب برنامجا يطلب أولا **عدد** النقط، ثم يطلب كل نقطة (عددا عشريا) ويخزّنها في قائمة.",
          "في النهاية، اعرض المعدّل مقرَّبا إلى رقمين (`round(..., 2)`) وأحسن نقطة، تماما كما في النتيجة المنتظرة."
        ]
      },
      "depart": "count = int(input(\"How many grades? \"))\ngrades = []\n# Ask each grade and add it to the list\n\n# Display the average and the best grade\n",
      "tests": [
        {
          "entrees": [
            "3",
            "12",
            "15",
            "9"
          ],
          "attendu": "Average: 12.0\nBest: 15.0"
        },
        {
          "entrees": [
            "2",
            "14.5",
            "16"
          ],
          "attendu": "Average: 15.25\nBest: 16.0"
        },
        {
          "entrees": [
            "4",
            "10",
            "11",
            "13",
            "17.5"
          ],
          "attendu": "Average: 12.88\nBest: 17.5"
        }
      ],
      "indice": {
        "fr": [
          "Dans `for i in range(count):`, fais `grades.append(float(input(...)))`. Moyenne : `sum(grades) / len(grades)`."
        ],
        "ar": [
          "داخل `for i in range(count):` اكتب `grades.append(float(input(...)))`. المعدّل: `sum(grades) / len(grades)`."
        ]
      },
      "correction": "count = int(input(\"How many grades? \"))\ngrades = []\nfor i in range(count):\n    grades.append(float(input(\"Grade: \")))\n\naverage = sum(grades) / len(grades)\nprint(\"Average:\", round(average, 2))\nprint(\"Best:\", max(grades))"
    },
    "quiz": [
      {
        "question": {
          "fr": "Que vaut `grades[1]` ?",
          "ar": "ما قيمة `grades[1]`؟"
        },
        "choix": [
          "`15`",
          "`12`",
          "`9`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "L'index commence à 0 : `grades[0]` vaut 12, `grades[1]` vaut 15.",
          "ar": "الفهرس يبدأ من 0: `grades[0]` تساوي 12، و`grades[1]` تساوي 15."
        },
        "code": "grades = [12, 15, 9]"
      },
      {
        "question": {
          "fr": "Que vaut `len([])` ?",
          "ar": "ما قيمة `len([])`؟"
        },
        "choix": [
          "`0`",
          "`1`",
          {
            "fr": "Une erreur",
            "ar": "خطأ"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une liste vide a 0 élément.",
          "ar": "القائمة الفارغة فيها 0 عنصر."
        }
      },
      {
        "question": {
          "fr": "Qu'affiche ce programme ?",
          "ar": "ماذا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`['a', 'b', 'c']`",
          "`['c', 'a', 'b']`",
          "`['a', 'b']`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`append` ajoute à la **fin** de la liste.",
          "ar": "`append` تضيف في **نهاية** القائمة."
        },
        "code": "letters = [\"a\", \"b\"]\nletters.append(\"c\")\nprint(letters)"
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`IndexError: list index out of range`.",
          "ar": "`IndexError: list index out of range`."
        },
        "solution": {
          "fr": "On demande un index qui n'existe pas : une liste de 3 éléments va de 0 à 2.",
          "ar": "نطلب فهرسا غير موجود: قائمة من 3 عناصر فهارسها من 0 إلى 2."
        }
      },
      {
        "probleme": {
          "fr": "`ZeroDivisionError` quand on tape 0 note.",
          "ar": "`ZeroDivisionError` عند كتابة 0 نقطة."
        },
        "solution": {
          "fr": "`len(grades)` vaut 0 : on peut tester `if len(grades) > 0:` avant de diviser.",
          "ar": "`len(grades)` تساوي 0: يمكن اختبار `if len(grades) > 0:` قبل القسمة."
        }
      }
    ]
  },
  {
    "id": "py-fonctions",
    "niveau": 3,
    "ordre": 1,
    "emoji": "🧩",
    "duree": 40,
    "titre": {
      "fr": "Les fonctions",
      "ar": "الدوال"
    },
    "resume": {
      "fr": "Donner un nom à un morceau de code pour le réutiliser : def, paramètres et return.",
      "ar": "إعطاء اسم لجزء من الشفرة لإعادة استعماله: def والمعاملات وreturn."
    },
    "parties": [
      {
        "titre": {
          "fr": "Créer une fonction",
          "ar": "إنشاء دالة"
        },
        "texte": {
          "fr": [
            "`def` crée une fonction : un bloc de code avec un nom. Le code de la fonction ne s'exécute **que quand on l'appelle**, en écrivant son nom suivi de parenthèses.",
            "On peut l'appeler autant de fois qu'on veut : c'est le principe « écrire une fois, utiliser partout »."
          ],
          "ar": [
            "`def` تنشئ دالة: كتلة شفرة لها اسم. لا تُنفَّذ شفرة الدالة **إلا عندما نستدعيها**، بكتابة اسمها متبوعا بقوسين.",
            "يمكن استدعاؤها عدد المرات الذي نريد: هذا هو مبدأ «نكتب مرة ونستعمل في كل مكان»."
          ]
        },
        "code": "def say_hello():\n    print(\"Hello!\")\n    print(\"Welcome to RoboLab\")\n\nsay_hello()\nsay_hello()",
        "sortie": "Hello!\nWelcome to RoboLab\nHello!\nWelcome to RoboLab"
      },
      {
        "titre": {
          "fr": "Les paramètres",
          "ar": "المعاملات"
        },
        "texte": {
          "fr": [
            "Les **paramètres** sont des variables qui reçoivent les valeurs données à l'appel. Ici, `name` vaut \"Sara\" au premier appel, puis \"Amine\"."
          ],
          "ar": [
            "**المعاملات** متغيرات تستقبل القيم المعطاة عند الاستدعاء. هنا، `name` تساوي \"Sara\" في الاستدعاء الأول، ثم \"Amine\"."
          ]
        },
        "code": "def greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Sara\")\ngreet(\"Amine\")",
        "sortie": "Hello Sara\nHello Amine"
      },
      {
        "titre": {
          "fr": "Renvoyer un résultat avec return",
          "ar": "إرجاع نتيجة بـ return"
        },
        "texte": {
          "fr": [
            "`return` renvoie un résultat à celui qui a appelé la fonction : on peut alors le ranger dans une variable ou l'utiliser dans un calcul.",
            "Différence importante : `print` **montre** une valeur à l'écran, `return` la **donne** au reste du programme. Une fonction sans `return` renvoie `None`."
          ],
          "ar": [
            "`return` تُرجع نتيجة إلى من استدعى الدالة: يمكن عندئذ تخزينها في متغير أو استعمالها في حساب.",
            "فرق مهم: `print` **تُظهر** القيمة على الشاشة، و`return` **تعطيها** لباقي البرنامج. والدالة بدون `return` تُرجع `None`."
          ]
        },
        "code": "def area(length, width):\n    return length * width\n\na = area(5, 3)\nprint(a)\nprint(area(10, 2) + 1)",
        "sortie": "15\n21"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Complète la fonction `mention(grade)` pour qu'elle **renvoie** (avec `return`, pas `print`) la mention d'une note sur 20 :",
          "16 et plus → `Very good` ; 14 et plus → `Good` ; 12 et plus → `Fairly good` ; 10 et plus → `Pass` ; sinon `Fail`. Les `print` en bas du code ne doivent pas être modifiés."
        ],
        "ar": [
          "أكمل الدالة `mention(grade)` لكي **تُرجع** (بـ `return` وليس `print`) ميزة نقطة على 20:",
          "16 فما فوق ← `Very good`؛ 14 فما فوق ← `Good`؛ 12 فما فوق ← `Fairly good`؛ 10 فما فوق ← `Pass`؛ وإلا `Fail`. لا تغيّر أسطر `print` في أسفل الشفرة."
        ]
      },
      "depart": "def mention(grade):\n    # return the right text\n    return \"?\"\n\n\nprint(mention(17))\nprint(mention(14))\nprint(mention(12.5))\nprint(mention(10))\nprint(mention(6))\n",
      "tests": [
        {
          "attendu": "Very good\nGood\nFairly good\nPass\nFail"
        }
      ],
      "indice": {
        "fr": [
          "Reprends les `if / elif / else` de la leçon « elif », mais remplace chaque `print(...)` par `return ...`."
        ],
        "ar": [
          "أعد استعمال `if / elif / else` من درس «elif»، لكن عوّض كل `print(...)` بـ `return ...`."
        ]
      },
      "correction": "def mention(grade):\n    if grade >= 16:\n        return \"Very good\"\n    elif grade >= 14:\n        return \"Good\"\n    elif grade >= 12:\n        return \"Fairly good\"\n    elif grade >= 10:\n        return \"Pass\"\n    else:\n        return \"Fail\"\n\n\nprint(mention(17))\nprint(mention(14))\nprint(mention(12.5))\nprint(mention(10))\nprint(mention(6))"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quel mot sert à créer une fonction ?",
          "ar": "ما الكلمة التي تُستعمل لإنشاء دالة؟"
        },
        "choix": [
          "`def`",
          "`function`",
          "`return`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "En Python, une fonction commence par `def nom():`.",
          "ar": "في بايثون، تبدأ الدالة بـ `def nom():`."
        }
      },
      {
        "question": {
          "fr": "Qu'affiche ce programme ?",
          "ar": "ماذا يعرض هذا البرنامج؟"
        },
        "choix": [
          "`6` puis `None`",
          "`6` puis `6`",
          "`None`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "La fonction affiche 6 avec `print`, mais ne renvoie rien : `x` vaut `None`.",
          "ar": "الدالة تعرض 6 بـ `print`، لكنها لا تُرجع شيئا: `x` تساوي `None`."
        },
        "code": "def double(n):\n    print(n * 2)\n\nx = double(3)\nprint(x)"
      },
      {
        "question": {
          "fr": "Quand le code d'une fonction s'exécute-t-il ?",
          "ar": "متى تُنفَّذ شفرة الدالة؟"
        },
        "choix": [
          {
            "fr": "À chaque appel de la fonction",
            "ar": "عند كل استدعاء للدالة"
          },
          {
            "fr": "Quand Python lit la ligne def",
            "ar": "عندما تقرأ بايثون سطر def"
          },
          {
            "fr": "Une seule fois au début",
            "ar": "مرة واحدة في البداية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`def` ne fait que définir la fonction ; elle s'exécute quand on l'appelle.",
          "ar": "`def` تعرّف الدالة فقط؛ وتُنفَّذ عندما نستدعيها."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "La sortie contient `None` sous chaque mention.",
          "ar": "تحتوي النتيجة على `None` تحت كل ميزة."
        },
        "solution": {
          "fr": "La fonction utilise `print` au lieu de `return` : le `print` du bas affiche alors `None`.",
          "ar": "الدالة تستعمل `print` بدل `return`: فتعرض `print` السفلى `None`."
        }
      },
      {
        "probleme": {
          "fr": "`NameError` en appelant la fonction.",
          "ar": "`NameError` عند استدعاء الدالة."
        },
        "solution": {
          "fr": "La fonction est appelée avant sa définition, ou son nom est mal écrit.",
          "ar": "تم استدعاء الدالة قبل تعريفها، أو كُتب اسمها بشكل خاطئ."
        }
      }
    ]
  },
  {
    "id": "py-modules",
    "niveau": 3,
    "ordre": 2,
    "emoji": "🎲",
    "duree": 30,
    "titre": {
      "fr": "Modules : math et random",
      "ar": "الوحدات: math وrandom"
    },
    "resume": {
      "fr": "Utiliser du code déjà écrit avec import : des fonctions mathématiques et le hasard pour tes jeux.",
      "ar": "استعمال شفرة مكتوبة مسبقا بواسطة import: دوال رياضية والعشوائية لألعابك."
    },
    "parties": [
      {
        "titre": {
          "fr": "Importer un module",
          "ar": "استيراد وحدة"
        },
        "texte": {
          "fr": [
            "Un **module** est une boîte à outils de fonctions prêtes à l'emploi. `import math` donne accès à `math.sqrt()` (racine carrée), `math.pi`, etc.",
            "On écrit le nom du module, un point, puis le nom de la fonction."
          ],
          "ar": [
            "**الوحدة** صندوق أدوات فيه دوال جاهزة للاستعمال. `import math` تعطي الوصول إلى `math.sqrt()` (الجذر المربع) و`math.pi` وغيرها.",
            "نكتب اسم الوحدة، ثم نقطة، ثم اسم الدالة."
          ]
        },
        "code": "import math\n\nprint(math.sqrt(16))\nprint(round(math.pi, 2))\nprint(math.floor(7.8))",
        "sortie": "4.0\n3.14\n7"
      },
      {
        "titre": {
          "fr": "Le hasard avec random",
          "ar": "العشوائية بـ random"
        },
        "texte": {
          "fr": [
            "`random.randint(1, 6)` donne un entier au hasard entre 1 et 6 (**les deux inclus**), comme un dé. `random.choice(liste)` choisit un élément au hasard.",
            "Le résultat change à chaque exécution : clique plusieurs fois sur « Exécuter l'exemple »."
          ],
          "ar": [
            "`random.randint(1, 6)` تعطي عددا صحيحا عشوائيا بين 1 و6 (**بما فيهما**)، مثل النرد. و`random.choice(liste)` تختار عنصرا عشوائيا.",
            "تتغير النتيجة عند كل تشغيل: اضغط عدة مرات على «شغّل المثال»."
          ]
        },
        "code": "import random\n\ndice = random.randint(1, 6)\nprint(\"Dice:\", dice)\n\ncolors = [\"red\", \"green\", \"blue\"]\nprint(\"Color:\", random.choice(colors))"
      },
      {
        "titre": {
          "fr": "from … import",
          "ar": "from … import"
        },
        "texte": {
          "fr": [
            "On peut aussi importer une seule fonction : on l'utilise alors sans le nom du module devant."
          ],
          "ar": [
            "يمكن أيضا استيراد دالة واحدة فقط: نستعملها حينئذ دون اسم الوحدة قبلها."
          ]
        },
        "code": "from math import sqrt\n\nprint(sqrt(81))",
        "sortie": "9.0"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Simule **5 lancers de dé** avec `random.randint(1, 6)`. Affiche chaque lancer (`Throw 1: 4`), puis le total (`Total: 17`).",
          "Pour pouvoir vérifier ton programme, RoboLab « fixe » le hasard pendant la vérification : utilise bien `random.randint(1, 6)`, une fois par lancer."
        ],
        "ar": [
          "حاكِ **5 رميات نرد** بواسطة `random.randint(1, 6)`. اعرض كل رمية (`Throw 1: 4`)، ثم المجموع (`Total: 17`).",
          "للتمكن من التحقق من برنامجك، «يثبّت» روبولاب العشوائية أثناء التحقق: استعمل `random.randint(1, 6)` مرة واحدة لكل رمية."
        ]
      },
      "depart": "import random\n\ntotal = 0\n# 5 throws: display each one, then the total\n",
      "tests": [
        {
          "graine": 1,
          "attendu": "Throw 1: 2\nThrow 2: 5\nThrow 3: 1\nThrow 4: 3\nThrow 5: 1\nTotal: 12"
        },
        {
          "graine": 2,
          "attendu": "Throw 1: 1\nThrow 2: 1\nThrow 3: 1\nThrow 4: 3\nThrow 5: 2\nTotal: 8"
        },
        {
          "graine": 2026,
          "attendu": "Throw 1: 1\nThrow 2: 3\nThrow 3: 5\nThrow 4: 5\nThrow 5: 6\nTotal: 20"
        }
      ],
      "exemple": {
        "sortie": "Throw 1: 2\nThrow 2: 5\nThrow 3: 1\nThrow 4: 3\nThrow 5: 1\nTotal: 12"
      },
      "indice": {
        "fr": [
          "Dans `for i in range(1, 6):`, tire le dé, affiche `f\"Throw {i}: {dice}\"` et ajoute `dice` au total."
        ],
        "ar": [
          "داخل `for i in range(1, 6):` ارمِ النرد، واعرض `f\"Throw {i}: {dice}\"` وأضف `dice` إلى المجموع."
        ]
      },
      "correction": "import random\n\ntotal = 0\nfor i in range(1, 6):\n    dice = random.randint(1, 6)\n    print(f\"Throw {i}: {dice}\")\n    total = total + dice\nprint(\"Total:\", total)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quelles valeurs peut donner `random.randint(1, 6)` ?",
          "ar": "ما القيم التي يمكن أن تعطيها `random.randint(1, 6)`؟"
        },
        "choix": [
          {
            "fr": "1, 2, 3, 4, 5 ou 6",
            "ar": "1 أو 2 أو 3 أو 4 أو 5 أو 6"
          },
          {
            "fr": "1 à 5 seulement",
            "ar": "من 1 إلى 5 فقط"
          },
          {
            "fr": "N'importe quel nombre à virgule",
            "ar": "أي عدد عشري"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Avec `randint`, les deux bornes sont incluses.",
          "ar": "مع `randint`، الحدّان محسوبان."
        }
      },
      {
        "question": {
          "fr": "Que donne `math.sqrt(25)` ?",
          "ar": "ماذا تعطي `math.sqrt(25)`؟"
        },
        "choix": [
          "`5.0`",
          "`625`",
          "`12.5`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "C'est la racine carrée, renvoyée sous forme de `float`.",
          "ar": "إنه الجذر المربع، ويُرجَع على شكل `float`."
        }
      },
      {
        "question": {
          "fr": "Qu'est-ce qui manque pour que `math.sqrt(9)` fonctionne ?",
          "ar": "ما الذي ينقص لكي تعمل `math.sqrt(9)`؟"
        },
        "choix": [
          "`import math`",
          "`def math():`",
          "`print(math)`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans `import math`, Python ne connaît pas `math` (`NameError`).",
          "ar": "بدون `import math`، لا تعرف بايثون `math` (`NameError`)."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`NameError: name 'random' is not defined`.",
          "ar": "`NameError: name 'random' is not defined`."
        },
        "solution": {
          "fr": "Ajouter `import random` en haut du programme.",
          "ar": "أضف `import random` في أعلى البرنامج."
        }
      },
      {
        "probleme": {
          "fr": "La vérification échoue alors que le programme semble juste.",
          "ar": "يفشل التحقق رغم أن البرنامج يبدو صحيحا."
        },
        "solution": {
          "fr": "Le hasard est fixé pour la vérification : il faut exactement un `random.randint(1, 6)` par lancer, sans autre tirage au hasard.",
          "ar": "العشوائية مثبَّتة أثناء التحقق: يجب استعمال `random.randint(1, 6)` مرة واحدة بالضبط لكل رمية، دون سحب عشوائي آخر."
        }
      }
    ]
  },
  {
    "id": "py-devinette",
    "niveau": 3,
    "ordre": 3,
    "emoji": "🔢",
    "type": "projet",
    "duree": 45,
    "titre": {
      "fr": "Projet : le jeu de devinette",
      "ar": "مشروع: لعبة التخمين"
    },
    "resume": {
      "fr": "L'ordinateur choisit un nombre secret entre 1 et 100 : à toi de le trouver avec ses indices « trop petit » / « trop grand ».",
      "ar": "يختار الحاسوب عددا سريا بين 1 و100: عليك أن تجده بمساعدة تلميحاته «أصغر من اللازم» / «أكبر من اللازم»."
    },
    "parties": [
      {
        "titre": {
          "fr": "Le principe du jeu",
          "ar": "مبدأ اللعبة"
        },
        "texte": {
          "fr": [
            "Avant de coder, on écrit l'**algorithme** : la liste des étapes, en français."
          ],
          "ar": [
            "قبل البرمجة، نكتب **الخوارزمية**: لائحة المراحل بلغتنا."
          ]
        },
        "liste": {
          "fr": [
            "Choisir un nombre secret au hasard entre 1 et 100 (`random.randint`).",
            "Tant que le joueur n'a pas trouvé (`while`) : lui demander un nombre (`input`) et compter l'essai.",
            "Comparer (`if / elif`) : afficher « Too small » ou « Too big ».",
            "Quand il a trouvé : le féliciter et afficher le nombre d'essais."
          ],
          "ar": [
            "اختيار عدد سري عشوائي بين 1 و100 (`random.randint`).",
            "ما دام اللاعب لم يجده (`while`): نطلب منه عددا (`input`) ونحسب المحاولة.",
            "المقارنة (`if / elif`): نعرض «Too small» أو «Too big».",
            "عندما يجده: نهنّئه ونعرض عدد المحاولات."
          ]
        }
      },
      {
        "titre": {
          "fr": "Le code complet",
          "ar": "الشفرة الكاملة"
        },
        "texte": {
          "fr": [
            "Exécute le jeu et joue une partie. Chaque morceau vient d'une leçon précédente : repère-les !"
          ],
          "ar": [
            "شغّل اللعبة والعب جولة. كل جزء يأتي من درس سابق: تعرّف عليها!"
          ]
        },
        "code": "import random\n\nsecret = random.randint(1, 100)\nattempts = 0\nguess = 0\n\nwhile guess != secret:\n    guess = int(input(\"Your guess (1-100)? \"))\n    attempts = attempts + 1\n    if guess < secret:\n        print(\"Too small\")\n    elif guess > secret:\n        print(\"Too big\")\n\nprint(f\"Well done! Found in {attempts} attempts.\")\n"
      },
      {
        "titre": {
          "fr": "La meilleure stratégie",
          "ar": "أفضل استراتيجية"
        },
        "texte": {
          "fr": [
            "Propose toujours le **milieu** de l'intervalle possible : 50, puis 25 ou 75, etc. À chaque essai, on élimine la moitié des nombres.",
            "Avec cette méthode (la **dichotomie**), on trouve n'importe quel nombre entre 1 et 100 en **7 essais au maximum**. Les ordinateurs l'utilisent pour chercher très vite dans de grandes listes."
          ],
          "ar": [
            "اقترح دائما **منتصف** المجال الممكن: 50، ثم 25 أو 75، وهكذا. في كل محاولة نستبعد نصف الأعداد.",
            "بهذه الطريقة (**التنصيف**)، نجد أي عدد بين 1 و100 في **7 محاولات على الأكثر**. وتستعملها الحواسيب للبحث بسرعة كبيرة في القوائم الكبيرة."
          ]
        },
        "code": "low = 1\nhigh = 100\nsteps = 0\nwhile low <= high:\n    middle = (low + high) // 2\n    steps = steps + 1\n    print(\"Try\", middle)\n    if middle == 73:\n        break\n    elif middle < 73:\n        low = middle + 1\n    else:\n        high = middle - 1\nprint(\"Found 73 in\", steps, \"steps\")",
        "sortie": "Try 50\nTry 75\nTry 62\nTry 68\nTry 71\nTry 73\nFound 73 in 6 steps"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Améliore le jeu : le joueur n'a plus que **7 essais**. S'il trouve, le programme affiche le même message qu'avant. S'il a utilisé ses 7 essais sans trouver, il affiche `Lost! The number was 42.` (avec le nombre secret).",
          "La vérification joue plusieurs parties avec un nombre secret fixé à l'avance. Garde les messages `Too small`, `Too big` et `Well done! Found in 6 attempts.` exactement comme ils sont."
        ],
        "ar": [
          "حسّن اللعبة: لم يعد للاعب إلا **7 محاولات**. إذا وجد العدد، يعرض البرنامج نفس الرسالة السابقة. وإذا استعمل محاولاته السبع دون أن يجده، يعرض `Lost! The number was 42.` (مع العدد السري).",
          "يلعب التحقق عدة جولات بعدد سري محدد مسبقا. احتفظ بالرسائل `Too small` و`Too big` و`Well done! Found in 6 attempts.` كما هي تماما."
        ]
      },
      "depart": "import random\n\nsecret = random.randint(1, 100)\nattempts = 0\nguess = 0\n\nwhile guess != secret:\n    guess = int(input(\"Your guess (1-100)? \"))\n    attempts = attempts + 1\n    if guess < secret:\n        print(\"Too small\")\n    elif guess > secret:\n        print(\"Too big\")\n\nprint(f\"Well done! Found in {attempts} attempts.\")\n",
      "tests": [
        {
          "graine": 7,
          "entrees": [
            "50",
            "25",
            "37",
            "43",
            "40",
            "42"
          ],
          "attendu": "Too big\nToo small\nToo small\nToo big\nToo small\nWell done! Found in 6 attempts."
        },
        {
          "graine": 2026,
          "entrees": [
            "50",
            "30",
            "20",
            "10",
            "15",
            "17",
            "18"
          ],
          "attendu": "Too big\nToo big\nToo big\nToo small\nToo small\nToo big\nToo big\nLost! The number was 16."
        },
        {
          "graine": 5,
          "entrees": [
            "80"
          ],
          "attendu": "Well done! Found in 1 attempts."
        }
      ],
      "indice": {
        "fr": [
          "Ajoute une deuxième condition au `while` : `while guess != secret and attempts < 7:`.",
          "Après la boucle, il y a deux cas : `if guess == secret:` (gagné) sinon perdu."
        ],
        "ar": [
          "أضف شرطا ثانيا إلى `while`: `while guess != secret and attempts < 7:`.",
          "بعد الحلقة توجد حالتان: `if guess == secret:` (ربح) وإلا خسارة."
        ]
      },
      "correction": "import random\n\nsecret = random.randint(1, 100)\nattempts = 0\nguess = 0\n\nwhile guess != secret and attempts < 7:\n    guess = int(input(\"Your guess (1-100)? \"))\n    attempts = attempts + 1\n    if guess < secret:\n        print(\"Too small\")\n    elif guess > secret:\n        print(\"Too big\")\n\nif guess == secret:\n    print(f\"Well done! Found in {attempts} attempts.\")\nelse:\n    print(f\"Lost! The number was {secret}.\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "À quoi sert la ligne `attempts = attempts + 1` ?",
          "ar": "ما فائدة السطر `attempts = attempts + 1`؟"
        },
        "choix": [
          {
            "fr": "Compter les essais du joueur",
            "ar": "حساب محاولات اللاعب"
          },
          {
            "fr": "Changer le nombre secret",
            "ar": "تغيير العدد السري"
          },
          {
            "fr": "Arrêter la boucle",
            "ar": "إيقاف الحلقة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "À chaque tour de boucle, on ajoute 1 au compteur d'essais.",
          "ar": "في كل دورة نضيف 1 إلى عدّاد المحاولات."
        }
      },
      {
        "question": {
          "fr": "Pourquoi le jeu utilise-t-il `while` et pas `for` ?",
          "ar": "لماذا تستعمل اللعبة `while` وليس `for`؟"
        },
        "choix": [
          {
            "fr": "On ne sait pas à l'avance combien d'essais il faudra",
            "ar": "لا نعرف مسبقا عدد المحاولات اللازمة"
          },
          {
            "fr": "for ne fonctionne pas avec input()",
            "ar": "for لا تعمل مع input()"
          },
          {
            "fr": "while est plus rapide",
            "ar": "while أسرع"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La boucle continue tant que le nombre n'est pas trouvé, peu importe le nombre de tours.",
          "ar": "تستمر الحلقة ما دام العدد لم يُوجد، مهما كان عدد الدورات."
        }
      },
      {
        "question": {
          "fr": "Avec la dichotomie, combien d'essais faut-il au maximum pour un nombre entre 1 et 100 ?",
          "ar": "بطريقة التنصيف، كم محاولة نحتاج على الأكثر لعدد بين 1 و100؟"
        },
        "choix": [
          "`7`",
          "`10`",
          "`50`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "On divise par 2 à chaque essai : 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1.",
          "ar": "نقسم على 2 في كل محاولة: 100 ← 50 ← 25 ← 13 ← 7 ← 4 ← 2 ← 1."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "« Lost » s'affiche même quand le joueur gagne au 7e essai.",
          "ar": "تظهر «Lost» حتى عندما يربح اللاعب في المحاولة السابعة."
        },
        "solution": {
          "fr": "Après la boucle, il faut tester `guess == secret`, et non `attempts == 7`.",
          "ar": "بعد الحلقة يجب اختبار `guess == secret` وليس `attempts == 7`."
        }
      },
      {
        "probleme": {
          "fr": "`EOFError` pendant la vérification.",
          "ar": "`EOFError` أثناء التحقق."
        },
        "solution": {
          "fr": "Le programme demande plus de 7 nombres : la limite d'essais ne fonctionne pas.",
          "ar": "البرنامج يطلب أكثر من 7 أعداد: حدّ المحاولات لا يعمل."
        }
      }
    ]
  },
  {
    "id": "py-calculatrice",
    "niveau": 3,
    "ordre": 4,
    "emoji": "🧮",
    "type": "projet",
    "duree": 40,
    "titre": {
      "fr": "Projet : la calculatrice",
      "ar": "مشروع: الآلة الحاسبة"
    },
    "resume": {
      "fr": "Une calculatrice qui demande deux nombres et une opération, et qui ne plante pas quand on se trompe.",
      "ar": "آلة حاسبة تطلب عددين وعملية، ولا تتعطل عندما نخطئ."
    },
    "parties": [
      {
        "titre": {
          "fr": "Le plan",
          "ar": "الخطة"
        },
        "texte": {
          "fr": [
            "La calculatrice demande un premier nombre, une opération (`+`, `-`, `*` ou `/`), puis un second nombre. Elle choisit le calcul avec `if / elif`."
          ],
          "ar": [
            "تطلب الآلة الحاسبة عددا أول، وعملية (`+` أو `-` أو `*` أو `/`)، ثم عددا ثانيا. وتختار الحساب بواسطة `if / elif`."
          ]
        }
      },
      {
        "titre": {
          "fr": "Le code de départ",
          "ar": "الشفرة الأولية"
        },
        "texte": {
          "fr": [
            "Exécute-le avec `6`, `*`, `7`. Puis essaie `5`, `/`, `0`, et enfin `3`, `%`, `2` : que se passe-t-il ?"
          ],
          "ar": [
            "شغّلها بـ `6` و`*` و`7`. ثم جرّب `5` و`/` و`0`، وأخيرا `3` و`%` و`2`: ماذا يحدث؟"
          ]
        },
        "code": "a = float(input(\"First number: \"))\nop = input(\"Operator (+ - * /): \")\nb = float(input(\"Second number: \"))\n\nif op == \"+\":\n    result = a + b\nelif op == \"-\":\n    result = a - b\nelif op == \"*\":\n    result = a * b\nelif op == \"/\":\n    result = a / b\n\nprint(\"Result:\", result)\n"
      },
      {
        "titre": {
          "fr": "Prévoir les erreurs",
          "ar": "توقّع الأخطاء"
        },
        "texte": {
          "fr": [
            "Un bon programme ne s'arrête pas sur une erreur quand l'utilisateur se trompe. Avec `5 / 0`, Python s'arrête (`ZeroDivisionError`). Avec `%`, la variable `result` n'existe pas (`NameError`).",
            "La solution : **tester avant de calculer**, et afficher un message clair à la place."
          ],
          "ar": [
            "البرنامج الجيد لا يتوقف بسبب خطأ عندما يخطئ المستخدم. مع `5 / 0` تتوقف بايثون (`ZeroDivisionError`). ومع `%` لا يوجد المتغير `result` (`NameError`).",
            "الحل: **الاختبار قبل الحساب**، وعرض رسالة واضحة بدل الخطأ."
          ]
        },
        "code": "b = 0\nif b == 0:\n    print(\"Error: division by zero\")\nelse:\n    print(\"Result:\", 10 / b)",
        "sortie": "Error: division by zero"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Améliore la calculatrice : division par zéro → affiche `Error: division by zero` ; opérateur inconnu → affiche `Error: unknown operator`. Dans les autres cas, le résultat s'affiche comme avant (`Result: 42.0`)."
        ],
        "ar": [
          "حسّن الآلة الحاسبة: القسمة على صفر ← اعرض `Error: division by zero`؛ وعملية غير معروفة ← اعرض `Error: unknown operator`. وفي باقي الحالات تُعرض النتيجة كما في السابق (`Result: 42.0`)."
        ]
      },
      "depart": "a = float(input(\"First number: \"))\nop = input(\"Operator (+ - * /): \")\nb = float(input(\"Second number: \"))\n\nif op == \"+\":\n    result = a + b\nelif op == \"-\":\n    result = a - b\nelif op == \"*\":\n    result = a * b\nelif op == \"/\":\n    result = a / b\n\nprint(\"Result:\", result)\n",
      "tests": [
        {
          "entrees": [
            "6",
            "*",
            "7"
          ],
          "attendu": "Result: 42.0"
        },
        {
          "entrees": [
            "10",
            "/",
            "4"
          ],
          "attendu": "Result: 2.5"
        },
        {
          "entrees": [
            "5",
            "/",
            "0"
          ],
          "attendu": "Error: division by zero"
        },
        {
          "entrees": [
            "3",
            "%",
            "2"
          ],
          "attendu": "Error: unknown operator"
        },
        {
          "entrees": [
            "8",
            "-",
            "11"
          ],
          "attendu": "Result: -3.0"
        },
        {
          "entrees": [
            "2.5",
            "+",
            "4"
          ],
          "attendu": "Result: 6.5"
        }
      ],
      "indice": {
        "fr": [
          "Dans le cas `/`, ajoute un `if b == 0:`. Pour l'opérateur inconnu, ajoute un `else:` à la fin des `elif`. Attention : n'affiche « Result » que si le calcul a été fait."
        ],
        "ar": [
          "في حالة `/`، أضف `if b == 0:`. وللعملية غير المعروفة، أضف `else:` في نهاية `elif`. انتبه: لا تعرض «Result» إلا إذا أُنجز الحساب."
        ]
      },
      "correction": "a = float(input(\"First number: \"))\nop = input(\"Operator (+ - * /): \")\nb = float(input(\"Second number: \"))\n\nif op == \"+\":\n    print(\"Result:\", a + b)\nelif op == \"-\":\n    print(\"Result:\", a - b)\nelif op == \"*\":\n    print(\"Result:\", a * b)\nelif op == \"/\":\n    if b == 0:\n        print(\"Error: division by zero\")\n    else:\n        print(\"Result:\", a / b)\nelse:\n    print(\"Error: unknown operator\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Que se passe-t-il avec `5 / 0` en Python ?",
          "ar": "ماذا يحدث مع `5 / 0` في بايثون؟"
        },
        "choix": [
          {
            "fr": "Le programme s'arrête avec ZeroDivisionError",
            "ar": "يتوقف البرنامج مع ZeroDivisionError"
          },
          {
            "fr": "Le résultat est 0",
            "ar": "النتيجة 0"
          },
          {
            "fr": "Le résultat est l'infini",
            "ar": "النتيجة ما لا نهاية"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La division par zéro est impossible : Python s'arrête si on ne l'a pas prévue.",
          "ar": "القسمة على صفر مستحيلة: تتوقف بايثون إذا لم نتوقعها."
        }
      },
      {
        "question": {
          "fr": "Pourquoi `input()` pour l'opérateur n'est-il pas converti avec `float()` ?",
          "ar": "لماذا لا نحوّل `input()` الخاصة بالعملية بواسطة `float()`؟"
        },
        "choix": [
          {
            "fr": "Car `+` ou `*` est un texte, pas un nombre",
            "ar": "لأن `+` أو `*` نص وليس عددا"
          },
          {
            "fr": "Car float() est trop lent",
            "ar": "لأن float() بطيئة جدا"
          },
          {
            "fr": "C'est un oubli",
            "ar": "إنه سهو"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "On compare l'opérateur à des textes : `op == \"+\"`.",
          "ar": "نقارن العملية بنصوص: `op == \"+\"`."
        }
      },
      {
        "question": {
          "fr": "Quel bloc s'exécute si aucun `if` ni `elif` n'est vrai ?",
          "ar": "أي كتلة تُنفَّذ إذا لم يكن أي `if` أو `elif` صحيحا؟"
        },
        "choix": [
          "`else`",
          "`elif`",
          {
            "fr": "Aucun, Python s'arrête",
            "ar": "لا شيء، تتوقف بايثون"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`else` attrape tous les cas qui n'ont pas été prévus avant.",
          "ar": "`else` تلتقط كل الحالات غير المتوقعة قبلها."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`Result:` s'affiche aussi après le message d'erreur.",
          "ar": "تظهر `Result:` أيضا بعد رسالة الخطأ."
        },
        "solution": {
          "fr": "Le `print(\"Result:\", ...)` final est exécuté dans tous les cas : afficher le résultat dans chaque branche, comme dans la correction.",
          "ar": "السطر الأخير `print(\"Result:\", ...)` يُنفَّذ في كل الحالات: اعرض النتيجة داخل كل فرع، كما في الحل."
        }
      },
      {
        "probleme": {
          "fr": "`ValueError` si on tape une lettre au lieu d'un nombre.",
          "ar": "`ValueError` إذا كتبنا حرفا بدل عدد."
        },
        "solution": {
          "fr": "Normal à ce niveau. Pour aller plus loin : `try` / `except ValueError`.",
          "ar": "أمر عادي في هذا المستوى. للتعمق: `try` / `except ValueError`."
        }
      }
    ]
  },
  {
    "id": "py-quiz",
    "niveau": 3,
    "ordre": 5,
    "emoji": "❓",
    "type": "projet",
    "duree": 40,
    "titre": {
      "fr": "Projet : ton propre quiz",
      "ar": "مشروع: اختبارك الخاص"
    },
    "resume": {
      "fr": "Un jeu de questions-réponses avec un score, que tu peux remplir avec tes propres questions.",
      "ar": "لعبة أسئلة وأجوبة مع نتيجة، يمكنك ملؤها بأسئلتك الخاصة."
    },
    "parties": [
      {
        "titre": {
          "fr": "Deux listes qui vont ensemble",
          "ar": "قائمتان متلازمتان"
        },
        "texte": {
          "fr": [
            "On range les questions dans une liste et les réponses dans une autre, **dans le même ordre** : la question n° `i` a pour réponse `answers[i]`."
          ],
          "ar": [
            "نخزّن الأسئلة في قائمة والأجوبة في أخرى، **بنفس الترتيب**: السؤال رقم `i` جوابه `answers[i]`."
          ]
        },
        "code": "questions = [\"Capital of Morocco?\", \"5 x 6 = ?\"]\nanswers = [\"rabat\", \"30\"]\nprint(questions[1], \"->\", answers[1])",
        "sortie": "5 x 6 = ? -> 30"
      },
      {
        "titre": {
          "fr": "Le jeu complet",
          "ar": "اللعبة الكاملة"
        },
        "texte": {
          "fr": [
            "La boucle `for i in range(len(questions)):` pose chaque question. `reply.strip().lower()` enlève les espaces en trop et met tout en minuscules : « Rabat », « rabat » et « RABAT » sont acceptés."
          ],
          "ar": [
            "الحلقة `for i in range(len(questions)):` تطرح كل سؤال. و`reply.strip().lower()` تحذف المسافات الزائدة وتحوّل كل شيء إلى حروف صغيرة: تُقبل «Rabat» و«rabat» و«RABAT»."
          ]
        },
        "code": "questions = [\"Capital of Morocco?\", \"5 x 6 = ?\", \"Extension of a Python file?\"]\nanswers = [\"rabat\", \"30\", \".py\"]\nscore = 0\n\nfor i in range(len(questions)):\n    reply = input(questions[i] + \" \")\n    if reply.strip().lower() == answers[i]:\n        print(\"Correct!\")\n        score = score + 1\n    else:\n        print(\"Wrong, the answer was\", answers[i])\n\nprint(f\"Score: {score}/{len(questions)}\")\n"
      },
      {
        "titre": {
          "fr": "Ajouter des questions",
          "ar": "إضافة أسئلة"
        },
        "texte": {
          "fr": [
            "Pour ajouter une question, il suffit d'ajouter un élément à **chacune** des deux listes. Le reste du programme s'adapte tout seul grâce à `len(questions)`."
          ],
          "ar": [
            "لإضافة سؤال، يكفي إضافة عنصر إلى **كل** قائمة من القائمتين. وباقي البرنامج يتكيّف وحده بفضل `len(questions)`."
          ]
        }
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Transforme ce quiz en **ton** quiz : choisis un thème (sport, sciences, ta ville…) et teste-le avec un camarade."
        ],
        "ar": [
          "حوّل هذا الاختبار إلى اختبار**ك** الخاص: اختر موضوعا (الرياضة، العلوم، مدينتك…) وجرّبه مع زميل."
        ]
      },
      "taches": {
        "fr": [
          "Remplace les questions par au moins **5 questions** de ton thème (réponses en minuscules dans la liste).",
          "À la fin, affiche un message selon le score : tout juste → `Perfect!` ; au moins la moitié → `Good job!` ; sinon → `Keep practicing!`.",
          "Bonus : affiche le score en pourcentage."
        ],
        "ar": [
          "عوّض الأسئلة بـ **5 أسئلة** على الأقل من موضوعك (الأجوبة بحروف صغيرة في القائمة).",
          "في النهاية، اعرض رسالة حسب النتيجة: كلها صحيحة ← `Perfect!`؛ النصف على الأقل ← `Good job!`؛ وإلا ← `Keep practicing!`.",
          "إضافة: اعرض النتيجة بالنسبة المئوية."
        ]
      },
      "depart": "questions = [\"Capital of Morocco?\", \"5 x 6 = ?\", \"Extension of a Python file?\"]\nanswers = [\"rabat\", \"30\", \".py\"]\nscore = 0\n\nfor i in range(len(questions)):\n    reply = input(questions[i] + \" \")\n    if reply.strip().lower() == answers[i]:\n        print(\"Correct!\")\n        score = score + 1\n    else:\n        print(\"Wrong, the answer was\", answers[i])\n\nprint(f\"Score: {score}/{len(questions)}\")\n",
      "correction": "questions = [\"Capital of Morocco?\", \"5 x 6 = ?\", \"Extension of a Python file?\",\n             \"How many legs does a spider have?\", \"Largest planet?\"]\nanswers = [\"rabat\", \"30\", \".py\", \"8\", \"jupiter\"]\nscore = 0\n\nfor i in range(len(questions)):\n    reply = input(questions[i] + \" \")\n    if reply.strip().lower() == answers[i]:\n        print(\"Correct!\")\n        score = score + 1\n    else:\n        print(\"Wrong, the answer was\", answers[i])\n\ntotal = len(questions)\nprint(f\"Score: {score}/{total}\")\nprint(f\"That is {round(score / total * 100)}%\")\n\nif score == total:\n    print(\"Perfect!\")\nelif score >= total / 2:\n    print(\"Good job!\")\nelse:\n    print(\"Keep practicing!\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Que donne `\"  Rabat \".strip().lower()` ?",
          "ar": "ماذا تعطي `\"  Rabat \".strip().lower()`؟"
        },
        "choix": [
          "`\"rabat\"`",
          "`\"Rabat\"`",
          "`\"  rabat \"`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`strip()` enlève les espaces au début et à la fin, `lower()` met en minuscules.",
          "ar": "`strip()` تحذف المسافات في البداية والنهاية، و`lower()` تحوّل إلى حروف صغيرة."
        }
      },
      {
        "question": {
          "fr": "Si on ajoute une question sans ajouter sa réponse, que se passe-t-il ?",
          "ar": "إذا أضفنا سؤالا دون إضافة جوابه، ماذا يحدث؟"
        },
        "choix": [
          {
            "fr": "Une erreur IndexError à la dernière question",
            "ar": "خطأ IndexError عند السؤال الأخير"
          },
          {
            "fr": "La question est ignorée",
            "ar": "يتم تجاهل السؤال"
          },
          {
            "fr": "Toutes les réponses sont fausses",
            "ar": "تصبح كل الأجوبة خاطئة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "`answers[i]` n'existe pas pour la dernière question.",
          "ar": "`answers[i]` غير موجودة بالنسبة للسؤال الأخير."
        }
      },
      {
        "question": {
          "fr": "Pourquoi utiliser `len(questions)` plutôt que `range(3)` ?",
          "ar": "لماذا نستعمل `len(questions)` بدل `range(3)`؟"
        },
        "choix": [
          {
            "fr": "Le programme marche quel que soit le nombre de questions",
            "ar": "يعمل البرنامج مهما كان عدد الأسئلة"
          },
          {
            "fr": "C'est plus court à écrire",
            "ar": "كتابتها أقصر"
          },
          {
            "fr": "range(3) ne fonctionne pas",
            "ar": "range(3) لا تعمل"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Si on ajoute des questions, la boucle s'adapte toute seule.",
          "ar": "إذا أضفنا أسئلة، تتكيّف الحلقة وحدها."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Une bonne réponse est comptée fausse.",
          "ar": "جواب صحيح يُحسب خاطئا."
        },
        "solution": {
          "fr": "La réponse dans la liste contient une majuscule ou un espace : l'écrire en minuscules, sans espace.",
          "ar": "الجواب في القائمة يحتوي على حرف كبير أو مسافة: اكتبه بحروف صغيرة ودون مسافات."
        }
      },
      {
        "probleme": {
          "fr": "Les questions et les réponses sont décalées.",
          "ar": "الأسئلة والأجوبة غير متطابقة."
        },
        "solution": {
          "fr": "Les deux listes doivent être dans le même ordre et avoir la même longueur.",
          "ar": "يجب أن تكون القائمتان بنفس الترتيب ونفس الطول."
        }
      }
    ]
  },
  {
    "id": "py-robot",
    "niveau": 3,
    "ordre": 6,
    "emoji": "🤖",
    "duree": 40,
    "titre": {
      "fr": "De Python à la robotique",
      "ar": "من بايثون إلى الروبوتيك"
    },
    "resume": {
      "fr": "Comment pense un robot : une boucle qui lit ses capteurs, décide et agit. On le simule en Python, puis on compare avec Arduino.",
      "ar": "كيف يفكر الروبوت: حلقة تقرأ المستشعرات، وتقرر، ثم تتصرف. نحاكيه ببايثون، ثم نقارن مع الأردوينو."
    },
    "parties": [
      {
        "titre": {
          "fr": "Un robot, c'est une boucle",
          "ar": "الروبوت حلقة"
        },
        "texte": {
          "fr": [
            "Tous les robots RoboLab fonctionnent de la même façon, **en boucle, pour toujours** : 1) **lire** les capteurs (distance, lumière, bouton…) ; 2) **décider** avec des conditions ; 3) **agir** (moteurs, LED, buzzer).",
            "Sur Arduino, cette boucle s'appelle `loop()`. En MicroPython, c'est simplement `while True:`."
          ],
          "ar": [
            "كل روبوتات روبولاب تعمل بنفس الطريقة، **في حلقة إلى الأبد**: 1) **قراءة** المستشعرات (المسافة، الضوء، الزر…)؛ 2) **القرار** بواسطة الشروط؛ 3) **الفعل** (المحركات، المصابيح، الطنان).",
            "في الأردوينو تُسمّى هذه الحلقة `loop()`. وفي MicroPython هي ببساطة `while True:`."
          ]
        }
      },
      {
        "titre": {
          "fr": "Simuler le cerveau du robot",
          "ar": "محاكاة دماغ الروبوت"
        },
        "texte": {
          "fr": [
            "Sans carte, on peut déjà écrire le « cerveau » d'un robot qui évite les obstacles : une fonction qui reçoit la distance mesurée et **renvoie** l'action à faire.",
            "La liste `readings` remplace le capteur : ce sont des distances mesurées l'une après l'autre."
          ],
          "ar": [
            "دون بطاقة، يمكننا كتابة «دماغ» روبوت يتفادى العوائق: دالة تستقبل المسافة المقيسة و**تُرجع** الفعل المطلوب.",
            "القائمة `readings` تعوّض المستشعر: إنها مسافات مقيسة الواحدة تلو الأخرى."
          ]
        },
        "code": "def decide(distance):\n    if distance < 10:\n        return \"stop\"\n    elif distance < 30:\n        return \"turn\"\n    else:\n        return \"forward\"\n\n\nreadings = [80, 45, 25, 12, 8, 50]\nfor d in readings:\n    print(d, \"cm ->\", decide(d))",
        "sortie": "80 cm -> forward\n45 cm -> forward\n25 cm -> turn\n12 cm -> turn\n8 cm -> stop\n50 cm -> forward"
      },
      {
        "titre": {
          "fr": "Même logique, autre langage",
          "ar": "نفس المنطق، لغة أخرى"
        },
        "texte": {
          "fr": [
            "Voici la même décision dans un programme Arduino (C++). Les idées sont identiques, seule l'écriture change :"
          ],
          "ar": [
            "هذا نفس القرار في برنامج أردوينو (C++). الأفكار نفسها، والكتابة فقط هي التي تتغير:"
          ]
        },
        "liste": {
          "fr": [
            "Python utilise l'**indentation** ; C++ utilise des **accolades** `{ }` et des `;` en fin de ligne.",
            "`def decide(distance):` ↔ `String decide(int distance) {` : en C++, on indique les types.",
            "`while True:` ↔ `void loop() { }`.",
            "`time.sleep(0.1)` (en secondes) ↔ `delay(100)` (en millisecondes)."
          ],
          "ar": [
            "بايثون تستعمل **الإزاحة**؛ وC++ تستعمل **المعقوفتين** `{ }` و`;` في نهاية السطر.",
            "`def decide(distance):` ↔ `String decide(int distance) {`: في C++ نحدد الأنواع.",
            "`while True:` ↔ `void loop() { }`.",
            "`time.sleep(0.1)` (بالثواني) ↔ `delay(100)` (بالأجزاء من الألف من الثانية)."
          ]
        },
        "code": "String decide(int distance) {\n  if (distance < 10) {\n    return \"stop\";\n  } else if (distance < 30) {\n    return \"turn\";\n  } else {\n    return \"forward\";\n  }\n}\n\nvoid loop() {\n  int d = readDistance();\n  Serial.println(decide(d));\n  delay(100);\n}",
        "langage": "cpp",
        "fichier": "robot.ino",
        "executable": false
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Le robot a maintenant une **batterie**. Complète `decide(distance, battery)` :",
          "batterie sous 20 % → `charge` (priorité absolue) ; sinon obstacle à moins de 10 cm → `stop` ; moins de 30 cm → `turn` ; sinon `forward`. Ne modifie pas la fin du programme."
        ],
        "ar": [
          "أصبحت للروبوت **بطارية**. أكمل `decide(distance, battery)`:",
          "البطارية أقل من 20% ← `charge` (أولوية مطلقة)؛ وإلا عائق على أقل من 10 سم ← `stop`؛ أقل من 30 سم ← `turn`؛ وإلا `forward`. لا تغيّر نهاية البرنامج."
        ]
      },
      "depart": "def decide(distance, battery):\n    # Return \"charge\", \"stop\", \"turn\" or \"forward\"\n    return \"forward\"\n\n\ndistances = [80, 25, 8, 50, 5]\nbatteries = [90, 85, 70, 15, 10]\n\nfor i in range(len(distances)):\n    action = decide(distances[i], batteries[i])\n    print(f\"{distances[i]} cm, {batteries[i]}% -> {action}\")\n",
      "tests": [
        {
          "attendu": "80 cm, 90% -> forward\n25 cm, 85% -> turn\n8 cm, 70% -> stop\n50 cm, 15% -> charge\n5 cm, 10% -> charge"
        }
      ],
      "indice": {
        "fr": [
          "Le test de la batterie doit être **le premier** `if`, puisqu'il est prioritaire."
        ],
        "ar": [
          "يجب أن يكون اختبار البطارية **أول** `if`، لأنه ذو أولوية."
        ]
      },
      "correction": "def decide(distance, battery):\n    if battery < 20:\n        return \"charge\"\n    elif distance < 10:\n        return \"stop\"\n    elif distance < 30:\n        return \"turn\"\n    else:\n        return \"forward\"\n\n\ndistances = [80, 25, 8, 50, 5]\nbatteries = [90, 85, 70, 15, 10]\n\nfor i in range(len(distances)):\n    action = decide(distances[i], batteries[i])\n    print(f\"{distances[i]} cm, {batteries[i]}% -> {action}\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Quel est l'équivalent MicroPython de `loop()` sur Arduino ?",
          "ar": "ما هو مقابل `loop()` الأردوينو في MicroPython؟"
        },
        "choix": [
          "`while True:`",
          "`for i in range(10):`",
          "`def loop:`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "`while True:` répète son bloc pour toujours, comme `loop()`.",
          "ar": "`while True:` تكرر كتلتها إلى الأبد، مثل `loop()`."
        }
      },
      {
        "question": {
          "fr": "Avec la fonction `decide(distance)` de la leçon, que renvoie `decide(25)` ?",
          "ar": "بالدالة `decide(distance)` من الدرس، ماذا تُرجع `decide(25)`؟"
        },
        "choix": [
          "`\"turn\"`",
          "`\"stop\"`",
          "`\"forward\"`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "25 n'est pas < 10, mais 25 < 30.",
          "ar": "25 ليست أصغر من 10، لكنها أصغر من 30."
        }
      },
      {
        "question": {
          "fr": "Dans quel ordre travaille un robot, à chaque tour de boucle ?",
          "ar": "بأي ترتيب يعمل الروبوت في كل دورة؟"
        },
        "choix": [
          {
            "fr": "Lire les capteurs, décider, agir",
            "ar": "قراءة المستشعرات، القرار، الفعل"
          },
          {
            "fr": "Agir, puis lire les capteurs",
            "ar": "الفعل، ثم قراءة المستشعرات"
          },
          {
            "fr": "Décider une seule fois au démarrage",
            "ar": "القرار مرة واحدة عند التشغيل"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le robot réagit en permanence à ce que mesurent ses capteurs.",
          "ar": "الروبوت يتفاعل باستمرار مع ما تقيسه مستشعراته."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "`50 cm, 15% -> forward` au lieu de `charge`.",
          "ar": "`50 cm, 15% -> forward` بدل `charge`."
        },
        "solution": {
          "fr": "La batterie est testée après la distance : la mettre en premier.",
          "ar": "تُختبر البطارية بعد المسافة: ضعها أولا."
        }
      },
      {
        "probleme": {
          "fr": "Confusion entre secondes et millisecondes.",
          "ar": "خلط بين الثواني والأجزاء من الألف."
        },
        "solution": {
          "fr": "`time.sleep()` prend des secondes ; `delay()` d'Arduino des millisecondes.",
          "ar": "`time.sleep()` تأخذ ثواني؛ و`delay()` في الأردوينو تأخذ أجزاء من الألف من الثانية."
        }
      }
    ]
  },
  {
    "id": "py-mp-thonny",
    "niveau": 4,
    "ordre": 1,
    "emoji": "🛠️",
    "type": "carte",
    "duree": 45,
    "titre": {
      "fr": "Installer MicroPython avec Thonny",
      "ar": "تثبيت MicroPython بواسطة Thonny"
    },
    "resume": {
      "fr": "Mettre Python sur la carte ESP32 : installer Thonny, flasher le firmware MicroPython et parler à la carte.",
      "ar": "وضع بايثون على بطاقة ESP32: تثبيت Thonny، وتحميل البرنامج الثابت MicroPython، والتحاور مع البطاقة."
    },
    "materiel": [
      {
        "id": "esp32",
        "quantite": 1
      }
    ],
    "parties": [
      {
        "titre": {
          "fr": "MicroPython, c'est quoi ?",
          "ar": "ما هو MicroPython؟"
        },
        "texte": {
          "fr": [
            "**MicroPython** est une version de Python faite pour les petites cartes électroniques comme l'**ESP32**. On écrit exactement le même Python que dans les leçons précédentes, avec en plus des modules pour l'électronique : `machine` (les broches) et `time` (les pauses).",
            "Au lieu de l'IDE Arduino, on utilise **Thonny**, un éditeur Python simple qui sait envoyer le code à la carte. Une seule fois au départ, il faut installer MicroPython sur l'ESP32 : c'est le **firmware**."
          ],
          "ar": [
            "**MicroPython** نسخة من بايثون مخصّصة للبطاقات الإلكترونية الصغيرة مثل **ESP32**. نكتب نفس بايثون التي تعلّمناها في الدروس السابقة، مع وحدات إضافية للإلكترونيك: `machine` (المنافذ) و`time` (فترات الانتظار).",
            "بدل بيئة الأردوينو، نستعمل **Thonny**، وهو محرر بايثون بسيط يستطيع إرسال الشفرة إلى البطاقة. ومرة واحدة في البداية، يجب تثبيت MicroPython على ESP32: إنه **البرنامج الثابت (firmware)**."
          ]
        }
      },
      {
        "titre": {
          "fr": "Installer Thonny",
          "ar": "تثبيت Thonny"
        },
        "texte": {
          "fr": [
            "Thonny est gratuit et existe pour Windows, macOS et Linux."
          ],
          "ar": [
            "Thonny مجاني ومتوفر لويندوز وmacOS ولينكس."
          ]
        },
        "liste": {
          "fr": [
            "Va sur `thonny.org` et télécharge la version pour Windows.",
            "Lance l'installation en gardant les options proposées, puis ouvre Thonny.",
            "Branche l'ESP32 au PC avec un câble USB **de données** (certains câbles servent seulement à charger et ne marchent pas)."
          ],
          "ar": [
            "ادخل إلى `thonny.org` وحمّل النسخة الخاصة بويندوز.",
            "شغّل التثبيت مع الإبقاء على الخيارات المقترحة، ثم افتح Thonny.",
            "صِل ESP32 بالحاسوب بكابل USB **للبيانات** (بعض الكابلات تصلح للشحن فقط ولا تعمل)."
          ]
        }
      },
      {
        "titre": {
          "fr": "Installer le firmware MicroPython",
          "ar": "تثبيت البرنامج الثابت MicroPython"
        },
        "texte": {
          "fr": [
            "À faire une seule fois par carte :"
          ],
          "ar": [
            "يُنجز مرة واحدة فقط لكل بطاقة:"
          ]
        },
        "liste": {
          "fr": [
            "Dans Thonny : menu **Tools → Options → Interpreter**, choisis **MicroPython (ESP32)**.",
            "Clique en bas sur **Install or update MicroPython (esptool)**.",
            "Choisis le **port** de la carte (par exemple `COM3`), la famille **ESP32**, la variante **Espressif • ESP32 / WROOM**, puis la dernière version proposée.",
            "Clique sur **Install** et attends 100 %. Si l'écriture reste bloquée sur « Connecting… », maintiens le bouton **BOOT** de la carte appuyé quelques secondes.",
            "Ferme la fenêtre, vérifie que le port est bien choisi dans **Interpreter**, puis clique sur **OK**."
          ],
          "ar": [
            "في Thonny: القائمة **Tools ← Options ← Interpreter**، واختر **MicroPython (ESP32)**.",
            "اضغط في الأسفل على **Install or update MicroPython (esptool)**.",
            "اختر **منفذ** البطاقة (مثلا `COM3`)، والعائلة **ESP32**، والنوع **Espressif • ESP32 / WROOM**، ثم آخر نسخة مقترحة.",
            "اضغط على **Install** وانتظر 100%. إذا بقيت الكتابة متوقفة عند «Connecting…»، اضغط باستمرار على زر **BOOT** في البطاقة لبضع ثوان.",
            "أغلق النافذة، وتأكد من اختيار المنفذ في **Interpreter**، ثم اضغط على **OK**."
          ]
        },
        "astuce": {
          "fr": [
            "Aucun port n'apparaît ? Installe le pilote de la puce USB de ta carte : **CP210x** ou **CH340** (le nom est écrit sur la petite puce près du connecteur USB)."
          ],
          "ar": [
            "لا يظهر أي منفذ؟ ثبّت تعريف شريحة USB في بطاقتك: **CP210x** أو **CH340** (الاسم مكتوب على الشريحة الصغيرة قرب منفذ USB)."
          ]
        }
      },
      {
        "titre": {
          "fr": "Parler à la carte",
          "ar": "التحاور مع البطاقة"
        },
        "texte": {
          "fr": [
            "En bas de Thonny, la fenêtre **Shell** affiche `>>>` : c'est la carte qui t'écoute (on l'appelle le **REPL**). Tape une ligne de Python et appuie sur Entrée : c'est l'ESP32 qui l'exécute !",
            "Pour qu'un programme démarre **tout seul** à chaque mise sous tension, enregistre-le sur la carte sous le nom `main.py` : **File → Save as… → MicroPython device**. Le bouton rouge **Stop** arrête le programme en cours."
          ],
          "ar": [
            "في أسفل Thonny، تعرض نافذة **Shell** العلامة `>>>`: إنها البطاقة التي تستمع إليك (نسميها **REPL**). اكتب سطر بايثون واضغط على مفتاح Enter: إنها ESP32 التي تنفّذه!",
            "لكي يشتغل البرنامج **وحده** عند كل تشغيل للبطاقة، احفظه على البطاقة باسم `main.py`: **File ← Save as… ← MicroPython device**. والزر الأحمر **Stop** يوقف البرنامج الجاري."
          ]
        },
        "code": "print(\"Hello ESP32\")\nimport machine\nprint(machine.freq())",
        "fichier": "Shell"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Prépare ta carte : à la fin, elle doit afficher un message toute seule quand on appuie sur son bouton **EN** (redémarrage)."
        ],
        "ar": [
          "جهّز بطاقتك: في النهاية، يجب أن تعرض رسالة وحدها عند الضغط على زرها **EN** (إعادة التشغيل)."
        ]
      },
      "taches": {
        "fr": [
          "Installe Thonny et le firmware MicroPython sur ton ESP32.",
          "Dans le Shell, tape `print(\"Hello ESP32\")` et vérifie la réponse de la carte.",
          "Écris un programme de 3 lignes de `print()` (ton nom, ta classe, un message) et enregistre-le sur la carte sous le nom `main.py`.",
          "Appuie sur le bouton **EN** de la carte : ton message doit s'afficher dans le Shell."
        ],
        "ar": [
          "ثبّت Thonny والبرنامج الثابت MicroPython على ESP32.",
          "في Shell، اكتب `print(\"Hello ESP32\")` وتحقّق من جواب البطاقة.",
          "اكتب برنامجا من 3 أسطر `print()` (اسمك، قسمك، رسالة) واحفظه على البطاقة باسم `main.py`.",
          "اضغط على زر **EN** في البطاقة: يجب أن تظهر رسالتك في Shell."
        ]
      },
      "correction": "print(\"Name: Sara\")\nprint(\"Class: 1st year\")\nprint(\"My ESP32 speaks Python!\")"
    },
    "quiz": [
      {
        "question": {
          "fr": "Qu'est-ce que le firmware MicroPython ?",
          "ar": "ما هو البرنامج الثابت MicroPython؟"
        },
        "choix": [
          {
            "fr": "Le programme installé une fois sur la carte pour qu'elle comprenne Python",
            "ar": "البرنامج الذي يُثبَّت مرة واحدة على البطاقة لكي تفهم بايثون"
          },
          {
            "fr": "Un câble USB spécial",
            "ar": "كابل USB خاص"
          },
          {
            "fr": "Un module pour PyCharm",
            "ar": "وحدة لـ PyCharm"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans firmware MicroPython, l'ESP32 ne sait pas exécuter de Python.",
          "ar": "بدون البرنامج الثابت MicroPython، لا تستطيع ESP32 تنفيذ بايثون."
        }
      },
      {
        "question": {
          "fr": "Quel nom donner au fichier pour qu'il démarre tout seul ?",
          "ar": "ما الاسم الذي نعطيه للملف لكي يشتغل وحده؟"
        },
        "choix": [
          "`main.py`",
          "`start.py`",
          "`hello.ino`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Au démarrage, MicroPython exécute automatiquement `main.py`.",
          "ar": "عند التشغيل، تنفّذ MicroPython الملف `main.py` تلقائيا."
        }
      },
      {
        "question": {
          "fr": "Que signifie `>>>` dans le Shell de Thonny ?",
          "ar": "ماذا تعني `>>>` في Shell الخاص بـ Thonny؟"
        },
        "choix": [
          {
            "fr": "La carte attend une instruction Python",
            "ar": "البطاقة تنتظر تعليمة بايثون"
          },
          {
            "fr": "Une erreur",
            "ar": "خطأ"
          },
          {
            "fr": "La carte est éteinte",
            "ar": "البطاقة مطفأة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "C'est l'invite du REPL : la carte exécute chaque ligne qu'on tape.",
          "ar": "إنها علامة REPL: تنفّذ البطاقة كل سطر نكتبه."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Aucun port COM n'apparaît.",
          "ar": "لا يظهر أي منفذ COM."
        },
        "solution": {
          "fr": "Câble USB de charge seulement, ou pilote CP210x / CH340 manquant.",
          "ar": "كابل USB للشحن فقط، أو تعريف CP210x / CH340 غير مثبّت."
        }
      },
      {
        "probleme": {
          "fr": "« Device is busy or does not respond ».",
          "ar": "«Device is busy or does not respond»."
        },
        "solution": {
          "fr": "Un programme tourne déjà : cliquer sur **Stop** (ou Ctrl+C dans le Shell), et fermer l'IDE Arduino s'il utilise le même port.",
          "ar": "برنامج يشتغل مسبقا: اضغط على **Stop** (أو Ctrl+C في Shell)، وأغلق بيئة الأردوينو إن كانت تستعمل نفس المنفذ."
        }
      }
    ]
  },
  {
    "id": "py-mp-led",
    "niveau": 4,
    "ordre": 2,
    "emoji": "💡",
    "type": "carte",
    "duree": 40,
    "titre": {
      "fr": "Faire clignoter une LED",
      "ar": "جعل مصباح LED يومض"
    },
    "resume": {
      "fr": "Ton premier programme MicroPython sur l'ESP32 : allumer, éteindre et faire clignoter une LED.",
      "ar": "أول برنامج MicroPython لك على ESP32: إشعال مصباح LED، وإطفاؤه، وجعله يومض."
    },
    "materiel": [
      {
        "id": "esp32",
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
    "images": {
      "cablage": "assets/images/python/py-mp-led/cablage.svg"
    },
    "connexions": [
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح LED"
        },
        "brocheComposant": "Anode",
        "brocheNom": {
          "fr": "Anode (+), patte longue",
          "ar": "الأنود (+)، الرجل الطويلة"
        },
        "brocheCarte": "GPIO 23",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 Ω"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح LED"
        },
        "brocheComposant": "Cathode",
        "brocheNom": {
          "fr": "Cathode (-), patte courte",
          "ar": "الكاثود (-)، الرجل القصيرة"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "wokwi": "py-mp-led",
    "wokwiUrl": "https://wokwi.com/projects/new/micropython-esp32",
    "projetLie": "led-clignotante",
    "parties": [
      {
        "titre": {
          "fr": "Le montage",
          "ar": "التركيب"
        },
        "texte": {
          "fr": [
            "C'est le même montage que le projet « LED clignotante », mais sur l'ESP32 : la patte longue de la LED va à la broche **GPIO 23** à travers une résistance de 220 Ω, la patte courte va à **GND**.",
            "Sur la carte, la broche est souvent marquée `D23` ou simplement `23`. Beaucoup de cartes ont aussi une petite LED intégrée sur **GPIO 2** : tu peux l'utiliser pour un premier essai sans câbler."
          ],
          "ar": [
            "إنه نفس تركيب مشروع «المصباح الوامض»، لكن على ESP32: الرجل الطويلة للمصباح تُوصل بالمنفذ **GPIO 23** عبر مقاومة 220 Ω، والرجل القصيرة بـ **GND**.",
            "على البطاقة، يُكتب المنفذ غالبا `D23` أو `23` فقط. وفي كثير من البطاقات مصباح صغير مدمج على **GPIO 2**: يمكنك استعماله لتجربة أولى دون توصيل."
          ]
        }
      },
      {
        "titre": {
          "fr": "Le code",
          "ar": "الشفرة"
        },
        "texte": {
          "fr": [
            "`Pin(23, Pin.OUT)` prépare la broche 23 en **sortie** (comme `pinMode` sur Arduino). `led.on()` et `led.off()` allument et éteignent (comme `digitalWrite`).",
            "`time.sleep(0.5)` attend une demi-seconde : avec MicroPython, la durée est en **secondes**. La boucle `while True:` répète pour toujours, comme `loop()`."
          ],
          "ar": [
            "`Pin(23, Pin.OUT)` تهيّئ المنفذ 23 **كمخرج** (مثل `pinMode` في الأردوينو). و`led.on()` و`led.off()` تشعل وتطفئ (مثل `digitalWrite`).",
            "`time.sleep(0.5)` تنتظر نصف ثانية: في MicroPython المدة **بالثواني**. والحلقة `while True:` تكرّر إلى الأبد، مثل `loop()`."
          ]
        },
        "code": "from machine import Pin\nimport time\n\nled = Pin(23, Pin.OUT)\n\nwhile True:\n    led.on()\n    time.sleep(0.5)\n    led.off()\n    time.sleep(0.5)\n"
      },
      {
        "titre": {
          "fr": "Comparer avec Arduino",
          "ar": "المقارنة مع الأردوينو"
        },
        "texte": {
          "fr": [
            "Le même programme en C++ pour Arduino. Repère les équivalences : `Pin(..., Pin.OUT)` ↔ `pinMode`, `led.on()` ↔ `digitalWrite(..., HIGH)`, `time.sleep(0.5)` ↔ `delay(500)`."
          ],
          "ar": [
            "نفس البرنامج بـ C++ للأردوينو. تعرّف على المقابلات: `Pin(..., Pin.OUT)` ↔ `pinMode`، و`led.on()` ↔ `digitalWrite(..., HIGH)`، و`time.sleep(0.5)` ↔ `delay(500)`."
          ]
        },
        "code": "void setup() {\n  pinMode(23, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(23, HIGH);\n  delay(500);\n  digitalWrite(23, LOW);\n  delay(500);\n}",
        "langage": "cpp",
        "fichier": "led.ino"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Crée un signal lumineux : la LED clignote **3 fois rapidement** (0,2 s allumée, 0,2 s éteinte), puis reste éteinte **2 secondes**, et ainsi de suite."
        ],
        "ar": [
          "أنشئ إشارة ضوئية: يومض المصباح **3 مرات بسرعة** (0.2 ث مشتعلا، 0.2 ث مطفأ)، ثم يبقى مطفأ **ثانيتين**، وهكذا دواليك."
        ]
      },
      "taches": {
        "fr": [
          "Câble la LED sur GPIO 23 et teste le code de la leçon.",
          "Modifie le programme avec une boucle `for` pour les 3 clignotements, puis une pause de 2 s.",
          "Bonus : envoie **SOS** en morse (3 courts, 3 longs, 3 courts)."
        ],
        "ar": [
          "صِل المصباح بـ GPIO 23 وجرّب شفرة الدرس.",
          "عدّل البرنامج بحلقة `for` للومضات الثلاث، ثم انتظار ثانيتين.",
          "إضافة: أرسل **SOS** بشفرة مورس (3 قصيرة، 3 طويلة، 3 قصيرة)."
        ]
      },
      "correction": "from machine import Pin\nimport time\n\nled = Pin(23, Pin.OUT)\n\nwhile True:\n    for i in range(3):\n        led.on()\n        time.sleep(0.2)\n        led.off()\n        time.sleep(0.2)\n    time.sleep(2)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Que fait `Pin(23, Pin.OUT)` ?",
          "ar": "ماذا تفعل `Pin(23, Pin.OUT)`؟"
        },
        "choix": [
          {
            "fr": "Elle prépare la broche 23 en sortie",
            "ar": "تهيّئ المنفذ 23 كمخرج"
          },
          {
            "fr": "Elle allume la LED",
            "ar": "تشعل المصباح"
          },
          {
            "fr": "Elle lit la broche 23",
            "ar": "تقرأ المنفذ 23"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "C'est l'équivalent de `pinMode(23, OUTPUT)`.",
          "ar": "إنها مقابل `pinMode(23, OUTPUT)`."
        }
      },
      {
        "question": {
          "fr": "`time.sleep(0.5)` en MicroPython correspond à quoi sur Arduino ?",
          "ar": "`time.sleep(0.5)` في MicroPython تقابل ماذا في الأردوينو؟"
        },
        "choix": [
          "`delay(500)`",
          "`delay(0.5)`",
          "`delay(5)`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "0,5 seconde = 500 millisecondes.",
          "ar": "0.5 ثانية = 500 جزء من الألف من الثانية."
        }
      },
      {
        "question": {
          "fr": "Pourquoi met-on une résistance de 220 Ω avec la LED ?",
          "ar": "لماذا نضع مقاومة 220 Ω مع المصباح؟"
        },
        "choix": [
          {
            "fr": "Pour limiter le courant et protéger la LED et la carte",
            "ar": "لتحديد التيار وحماية المصباح والبطاقة"
          },
          {
            "fr": "Pour que la LED clignote",
            "ar": "لكي يومض المصباح"
          },
          {
            "fr": "Ce n'est pas utile sur l'ESP32",
            "ar": "لا فائدة منها في ESP32"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans résistance, le courant est trop fort.",
          "ar": "بدون مقاومة، يكون التيار قويا جدا."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "La LED ne s'allume jamais.",
          "ar": "المصباح لا يشتعل أبدا."
        },
        "solution": {
          "fr": "LED à l'envers (patte longue vers GPIO 23), mauvaise broche, ou programme pas lancé (bouton ▶ de Thonny).",
          "ar": "المصباح مقلوب (الرجل الطويلة نحو GPIO 23)، أو منفذ خاطئ، أو البرنامج لم يُشغَّل (زر ▶ في Thonny)."
        }
      },
      {
        "probleme": {
          "fr": "`ImportError: no module named 'machine'`.",
          "ar": "`ImportError: no module named 'machine'`."
        },
        "solution": {
          "fr": "Le code a été lancé sur le PC et non sur la carte : en bas à droite de Thonny, choisir l'interpréteur MicroPython (ESP32).",
          "ar": "شُغّلت الشفرة على الحاسوب وليس على البطاقة: في أسفل يمين Thonny، اختر المفسّر MicroPython (ESP32)."
        }
      }
    ]
  },
  {
    "id": "py-mp-bouton",
    "niveau": 4,
    "ordre": 3,
    "emoji": "🔘",
    "type": "carte",
    "duree": 45,
    "titre": {
      "fr": "Lire un bouton",
      "ar": "قراءة زر"
    },
    "resume": {
      "fr": "Lire l'état d'un bouton poussoir avec la résistance de tirage interne, allumer une LED et compter les appuis.",
      "ar": "قراءة حالة زر ضاغط بواسطة مقاومة السحب الداخلية، وإشعال مصباح، وعدّ الضغطات."
    },
    "materiel": [
      {
        "id": "esp32",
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
    "images": {
      "cablage": "assets/images/python/py-mp-bouton/cablage.svg"
    },
    "connexions": [
      {
        "composant": "Bouton",
        "nom": {
          "fr": "Bouton poussoir",
          "ar": "الزر الضاغط"
        },
        "brocheComposant": "Patte 1",
        "brocheNom": {
          "fr": "Patte 1",
          "ar": "الرجل 1"
        },
        "brocheCarte": "GPIO 4",
        "couleur": "#2563eb",
        "via": null
      },
      {
        "composant": "Bouton",
        "nom": {
          "fr": "Bouton poussoir",
          "ar": "الزر الضاغط"
        },
        "brocheComposant": "Patte 2",
        "brocheNom": {
          "fr": "Patte 2 (en diagonale)",
          "ar": "الرجل 2 (قطريا)"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح LED"
        },
        "brocheComposant": "Anode",
        "brocheNom": {
          "fr": "Anode (+), patte longue",
          "ar": "الأنود (+)، الرجل الطويلة"
        },
        "brocheCarte": "GPIO 23",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 Ω"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح LED"
        },
        "brocheComposant": "Cathode",
        "brocheNom": {
          "fr": "Cathode (-), patte courte",
          "ar": "الكاثود (-)، الرجل القصيرة"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "wokwi": "py-mp-bouton",
    "wokwiUrl": "https://wokwi.com/projects/new/micropython-esp32",
    "projetLie": "bouton-interrupteur",
    "parties": [
      {
        "titre": {
          "fr": "Le montage et la résistance de tirage",
          "ar": "التركيب ومقاومة السحب"
        },
        "texte": {
          "fr": [
            "Le bouton relie **GPIO 4** à **GND** quand on appuie. Pour que la broche ne « flotte » pas quand le bouton est relâché, on active la résistance de tirage interne de l'ESP32 : `Pin.PULL_UP`.",
            "Conséquence : la lecture est **inversée**. Bouton relâché → `1` ; bouton appuyé → `0`. Revois la fiche [Bases : résistance pull-up](#/bases/pull-up) si besoin."
          ],
          "ar": [
            "يصل الزر **GPIO 4** بـ **GND** عند الضغط عليه. ولكي لا يبقى المنفذ «عائما» عندما يكون الزر محرَّرا، نفعّل مقاومة السحب الداخلية في ESP32: `Pin.PULL_UP`.",
            "النتيجة: القراءة **معكوسة**. الزر محرَّر ← `1`؛ الزر مضغوط ← `0`. راجع بطاقة [الأساسيات: مقاومة pull-up](#/bases/pull-up) عند الحاجة."
          ]
        }
      },
      {
        "titre": {
          "fr": "Allumer la LED quand on appuie",
          "ar": "إشعال المصباح عند الضغط"
        },
        "texte": {
          "fr": [
            "`Pin(4, Pin.IN, Pin.PULL_UP)` prépare la broche 4 en **entrée** avec le tirage. `button.value()` lit l'état : 0 ou 1.",
            "La petite pause de 0,01 s évite de lire le bouton des milliers de fois par seconde pour rien."
          ],
          "ar": [
            "`Pin(4, Pin.IN, Pin.PULL_UP)` تهيّئ المنفذ 4 **كمدخل** مع السحب. و`button.value()` تقرأ الحالة: 0 أو 1.",
            "الانتظار القصير 0.01 ث يتفادى قراءة الزر آلاف المرات في الثانية بلا فائدة."
          ]
        },
        "code": "from machine import Pin\nimport time\n\nbutton = Pin(4, Pin.IN, Pin.PULL_UP)\nled = Pin(23, Pin.OUT)\n\nwhile True:\n    if button.value() == 0:\n        led.on()\n    else:\n        led.off()\n    time.sleep(0.01)\n"
      },
      {
        "titre": {
          "fr": "Compter les appuis",
          "ar": "عدّ الضغطات"
        },
        "texte": {
          "fr": [
            "Pour compter, on ne regarde pas si le bouton **est** appuyé, mais s'il **vient d'être** appuyé : l'état précédent était 1 et l'état actuel est 0.",
            "La pause de 0,02 s sert d'**anti-rebond** : au moment du contact, le bouton « rebondit » et donnerait plusieurs appuis."
          ],
          "ar": [
            "للعدّ، لا ننظر هل الزر **مضغوط**، بل هل **ضُغط للتو**: الحالة السابقة كانت 1 والحالة الحالية 0.",
            "الانتظار 0.02 ث يُستعمل **ضد الارتداد**: عند التلامس «يرتد» الزر فيعطي عدة ضغطات."
          ]
        },
        "code": "from machine import Pin\nimport time\n\nbutton = Pin(4, Pin.IN, Pin.PULL_UP)\ncount = 0\nprevious = 1\n\nwhile True:\n    state = button.value()\n    if previous == 1 and state == 0:\n        count = count + 1\n        print(\"Presses:\", count)\n    previous = state\n    time.sleep(0.02)"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Transforme le montage en **télérupteur** : un appui allume la LED, l'appui suivant l'éteint, et ainsi de suite (comme l'interrupteur d'une lampe)."
        ],
        "ar": [
          "حوّل التركيب إلى **مفتاح تبديل**: ضغطة تشعل المصباح، والضغطة التالية تطفئه، وهكذا (مثل مفتاح المصباح)."
        ]
      },
      "taches": {
        "fr": [
          "Câble le bouton et la LED, puis teste les deux exemples de la leçon.",
          "Reprends la détection d'un nouvel appui (`previous == 1 and state == 0`).",
          "À chaque nouvel appui, inverse la LED : `led.value(not led.value())`.",
          "Affiche dans le Shell `LED on` ou `LED off` à chaque changement."
        ],
        "ar": [
          "صِل الزر والمصباح، ثم جرّب مثالي الدرس.",
          "أعد استعمال كشف الضغطة الجديدة (`previous == 1 and state == 0`).",
          "عند كل ضغطة جديدة، اعكس حالة المصباح: `led.value(not led.value())`.",
          "اعرض في Shell `LED on` أو `LED off` عند كل تغيير."
        ]
      },
      "correction": "from machine import Pin\nimport time\n\nbutton = Pin(4, Pin.IN, Pin.PULL_UP)\nled = Pin(23, Pin.OUT)\nprevious = 1\n\nwhile True:\n    state = button.value()\n    if previous == 1 and state == 0:\n        led.value(not led.value())\n        if led.value() == 1:\n            print(\"LED on\")\n        else:\n            print(\"LED off\")\n    previous = state\n    time.sleep(0.02)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Avec `Pin.PULL_UP`, que renvoie `button.value()` quand on appuie ?",
          "ar": "مع `Pin.PULL_UP`، ماذا تُرجع `button.value()` عند الضغط؟"
        },
        "choix": [
          "`0`",
          "`1`",
          "`True`"
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le bouton relie la broche à GND : elle passe à 0.",
          "ar": "الزر يصل المنفذ بـ GND: فيصبح 0."
        }
      },
      {
        "question": {
          "fr": "À quoi sert la pause de 0,02 s quand on compte les appuis ?",
          "ar": "ما فائدة الانتظار 0.02 ث عند عدّ الضغطات؟"
        },
        "choix": [
          {
            "fr": "Éviter de compter les rebonds du bouton",
            "ar": "تفادي عدّ ارتدادات الزر"
          },
          {
            "fr": "Laisser refroidir la carte",
            "ar": "ترك البطاقة تبرد"
          },
          {
            "fr": "Rien, on peut l'enlever",
            "ar": "لا شيء، يمكن حذفه"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Un bouton mécanique rebondit pendant quelques millisecondes.",
          "ar": "الزر الميكانيكي يرتد لبضعة أجزاء من الألف من الثانية."
        }
      },
      {
        "question": {
          "fr": "Que fait `Pin.PULL_UP` ?",
          "ar": "ماذا تفعل `Pin.PULL_UP`؟"
        },
        "choix": [
          {
            "fr": "Elle active une résistance interne qui tire la broche à 1",
            "ar": "تفعّل مقاومة داخلية تسحب المنفذ إلى 1"
          },
          {
            "fr": "Elle allume la LED",
            "ar": "تشعل المصباح"
          },
          {
            "fr": "Elle met la broche en sortie",
            "ar": "تجعل المنفذ مخرجا"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans elle, la broche serait « flottante » et lirait n'importe quoi.",
          "ar": "بدونها يكون المنفذ «عائما» ويقرأ قيما عشوائية."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "La LED s'allume quand on **relâche** le bouton.",
          "ar": "يشتعل المصباح عندما **نحرّر** الزر."
        },
        "solution": {
          "fr": "La lecture est inversée avec PULL_UP : tester `== 0` pour « appuyé ».",
          "ar": "القراءة معكوسة مع PULL_UP: اختبر `== 0` لحالة «مضغوط»."
        }
      },
      {
        "probleme": {
          "fr": "Le compteur augmente de 2 ou 3 à chaque appui.",
          "ar": "يزيد العدّاد بـ 2 أو 3 عند كل ضغطة."
        },
        "solution": {
          "fr": "Rebonds : garder la pause anti-rebond et ne compter que le passage de 1 à 0.",
          "ar": "ارتدادات: احتفظ بالانتظار ضد الارتداد ولا تعدّ إلا الانتقال من 1 إلى 0."
        }
      }
    ]
  },
  {
    "id": "py-mp-ultrason",
    "niveau": 4,
    "ordre": 4,
    "emoji": "📏",
    "type": "carte",
    "duree": 45,
    "titre": {
      "fr": "Lire le capteur ultrason",
      "ar": "قراءة مستشعر الموجات فوق الصوتية"
    },
    "resume": {
      "fr": "Mesurer une distance avec le HC-SR04 et une fonction measure_cm(), en protégeant l'ESP32 avec un pont diviseur.",
      "ar": "قياس مسافة بالمستشعر HC-SR04 ودالة measure_cm()، مع حماية ESP32 بمقسّم جهد."
    },
    "materiel": [
      {
        "id": "esp32",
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
        "id": "resistances",
        "quantite": 2
      },
      {
        "id": "fils-dupont",
        "quantite": 6
      }
    ],
    "images": {
      "cablage": "assets/images/python/py-mp-ultrason/cablage.svg"
    },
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
        "brocheCarte": "VIN (5V)",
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
        "brocheCarte": "GPIO 5",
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
        "brocheCarte": "GPIO 18",
        "couleur": "#16a34a",
        "via": {
          "fr": "pont diviseur 1 kΩ / 2 kΩ",
          "ar": "مقسّم جهد 1 kΩ / 2 kΩ"
        }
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
    "precaution": {
      "fr": [
        "L'ESP32 fonctionne en **3,3 V** : la broche **Echo** du HC-SR04 envoie 5 V et peut abîmer la carte. Relie Echo à GPIO 18 par un **pont diviseur** : Echo → résistance 1 kΩ → GPIO 18, et GPIO 18 → résistance 2 kΩ → GND (ou deux résistances de 1 kΩ en série pour faire 2 kΩ). Le HC-SR04 est alimenté par **VIN** (5 V de l'USB)."
      ],
      "ar": [
        "تعمل ESP32 بـ **3.3 V**: الرجل **Echo** في HC-SR04 ترسل 5 V وقد تتلف البطاقة. صِل Echo بـ GPIO 18 عبر **مقسّم جهد**: Echo ← مقاومة 1 kΩ ← GPIO 18، وGPIO 18 ← مقاومة 2 kΩ ← GND (أو مقاومتان 1 kΩ على التوالي لتكوين 2 kΩ). ويُغذّى HC-SR04 من **VIN** (5 V من USB)."
      ]
    },
    "wokwi": "py-mp-ultrason",
    "wokwiUrl": "https://wokwi.com/projects/new/micropython-esp32",
    "projetLie": "telemetre-lcd",
    "parties": [
      {
        "titre": {
          "fr": "Le principe",
          "ar": "المبدأ"
        },
        "texte": {
          "fr": [
            "Le HC-SR04 envoie un « cri » ultrason quand on met **Trig** à 1 pendant 10 microsecondes. La broche **Echo** reste ensuite à 1 pendant le temps de l'aller-retour du son.",
            "Le son parcourt 0,0343 cm par microseconde. Comme il fait l'aller **et** le retour, on divise par 2 : `distance = durée × 0,0343 / 2`. Ce calcul est du Python normal : tu peux l'exécuter ici."
          ],
          "ar": [
            "يرسل HC-SR04 «صيحة» فوق صوتية عندما نجعل **Trig** يساوي 1 لمدة 10 أجزاء من المليون من الثانية. ثم يبقى **Echo** يساوي 1 طوال مدة ذهاب الصوت وإيابه.",
            "يقطع الصوت 0.0343 سم في كل جزء من المليون من الثانية. وبما أنه يذهب **ويعود**، نقسم على 2: `المسافة = المدة × 0.0343 / 2`. هذا الحساب بايثون عادية: يمكنك تشغيله هنا."
          ]
        },
        "code": "for duration in [583, 1166, 2915]:\n    distance = duration * 0.0343 / 2\n    print(duration, \"us ->\", round(distance, 1), \"cm\")",
        "executable": true,
        "sortie": "583 us -> 10.0 cm\n1166 us -> 20.0 cm\n2915 us -> 50.0 cm"
      },
      {
        "titre": {
          "fr": "Le code pour la carte",
          "ar": "الشفرة الخاصة بالبطاقة"
        },
        "texte": {
          "fr": [
            "`time_pulse_us(echo, 1, 30000)` mesure combien de microsecondes Echo reste à 1 (au maximum 30 000 µs, soit environ 5 m). Elle renvoie un nombre négatif si rien n'est revenu.",
            "On range tout dans une fonction `measure_cm()` : on pourra la réutiliser telle quelle dans d'autres programmes, comme l'alarme de la leçon suivante."
          ],
          "ar": [
            "`time_pulse_us(echo, 1, 30000)` تقيس عدد الأجزاء من المليون من الثانية التي يبقى فيها Echo يساوي 1 (30000 كحد أقصى، أي حوالي 5 م). وتُرجع عددا سالبا إذا لم يعد أي صدى.",
            "نضع كل شيء في دالة `measure_cm()`: سنعيد استعمالها كما هي في برامج أخرى، مثل إنذار الدرس التالي."
          ]
        },
        "code": "from machine import Pin, time_pulse_us\nimport time\n\ntrig = Pin(5, Pin.OUT)\necho = Pin(18, Pin.IN)\n\ndef measure_cm():\n    trig.off()\n    time.sleep_us(2)\n    trig.on()\n    time.sleep_us(10)\n    trig.off()\n    duration = time_pulse_us(echo, 1, 30000)\n    if duration < 0:\n        return -1\n    return duration * 0.0343 / 2\n\n\nwhile True:\n    d = measure_cm()\n    if d < 0:\n        print(\"Out of range\")\n    else:\n        print(\"Distance:\", round(d, 1), \"cm\")\n    time.sleep(0.5)\n"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Rends la mesure plus fiable et plus parlante."
        ],
        "ar": [
          "اجعل القياس أكثر دقة ووضوحا."
        ]
      },
      "taches": {
        "fr": [
          "Câble le HC-SR04 **avec le pont diviseur** sur Echo, puis teste le code de la leçon en approchant ta main.",
          "Écris une fonction `average_cm()` qui fait 3 mesures (avec 0,05 s entre elles) et renvoie leur moyenne.",
          "Affiche `Obstacle!` quand la distance moyenne est inférieure à 20 cm, sinon `Free`."
        ],
        "ar": [
          "صِل HC-SR04 **مع مقسّم الجهد** على Echo، ثم جرّب شفرة الدرس بتقريب يدك.",
          "اكتب دالة `average_cm()` تقوم بـ 3 قياسات (مع 0.05 ث بينها) وتُرجع معدّلها.",
          "اعرض `Obstacle!` عندما يكون معدّل المسافة أقل من 20 سم، وإلا `Free`."
        ]
      },
      "correction": "from machine import Pin, time_pulse_us\nimport time\n\ntrig = Pin(5, Pin.OUT)\necho = Pin(18, Pin.IN)\n\ndef measure_cm():\n    trig.off()\n    time.sleep_us(2)\n    trig.on()\n    time.sleep_us(10)\n    trig.off()\n    duration = time_pulse_us(echo, 1, 30000)\n    if duration < 0:\n        return -1\n    return duration * 0.0343 / 2\n\n\ndef average_cm():\n    total = 0\n    for i in range(3):\n        total = total + measure_cm()\n        time.sleep(0.05)\n    return total / 3\n\n\nwhile True:\n    d = average_cm()\n    if 0 < d < 20:\n        print(\"Obstacle!\", round(d), \"cm\")\n    else:\n        print(\"Free\")\n    time.sleep(0.3)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi divise-t-on par 2 dans le calcul de la distance ?",
          "ar": "لماذا نقسم على 2 في حساب المسافة؟"
        },
        "choix": [
          {
            "fr": "Le son fait l'aller et le retour",
            "ar": "الصوت يذهب ويعود"
          },
          {
            "fr": "Le capteur a deux yeux",
            "ar": "للمستشعر عينان"
          },
          {
            "fr": "Pour convertir en mètres",
            "ar": "للتحويل إلى أمتار"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "La durée mesurée correspond à l'aller-retour : la distance est la moitié du trajet.",
          "ar": "المدة المقيسة تقابل الذهاب والإياب: المسافة نصف المسار."
        }
      },
      {
        "question": {
          "fr": "Pourquoi ajoute-t-on un pont diviseur sur Echo ?",
          "ar": "لماذا نضيف مقسّم جهد على Echo؟"
        },
        "choix": [
          {
            "fr": "Echo envoie 5 V alors que l'ESP32 accepte 3,3 V",
            "ar": "Echo ترسل 5 V بينما تقبل ESP32 فقط 3.3 V"
          },
          {
            "fr": "Pour mesurer plus loin",
            "ar": "لقياس مسافة أبعد"
          },
          {
            "fr": "Pour faire du bruit",
            "ar": "لإحداث صوت"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Le pont diviseur ramène les 5 V à environ 3,3 V.",
          "ar": "مقسّم الجهد يخفض 5 V إلى حوالي 3.3 V."
        }
      },
      {
        "question": {
          "fr": "Que renvoie `time_pulse_us` si aucun écho ne revient ?",
          "ar": "ماذا تُرجع `time_pulse_us` إذا لم يعد أي صدى؟"
        },
        "choix": [
          {
            "fr": "Un nombre négatif",
            "ar": "عددا سالبا"
          },
          {
            "fr": "0 cm",
            "ar": "0 سم"
          },
          {
            "fr": "Une erreur qui arrête la carte",
            "ar": "خطأ يوقف البطاقة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "C'est pour cela que `measure_cm()` renvoie -1 dans ce cas.",
          "ar": "لهذا تُرجع `measure_cm()` القيمة -1 في هذه الحالة."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Toujours « Out of range ».",
          "ar": "دائما «Out of range»."
        },
        "solution": {
          "fr": "Vérifier Trig sur GPIO 5, Echo sur GPIO 18 (via le pont diviseur), et l'alimentation 5 V sur VIN.",
          "ar": "تحقّق من Trig على GPIO 5، وEcho على GPIO 18 (عبر مقسّم الجهد)، والتغذية 5 V على VIN."
        }
      },
      {
        "probleme": {
          "fr": "Mesures qui sautent beaucoup.",
          "ar": "قياسات تتغير كثيرا."
        },
        "solution": {
          "fr": "Viser une surface plate et dure, faire la moyenne de plusieurs mesures.",
          "ar": "صوّب نحو سطح مستوٍ وصلب، واحسب معدّل عدة قياسات."
        }
      }
    ]
  },
  {
    "id": "py-mp-alarme",
    "niveau": 4,
    "ordre": 5,
    "emoji": "🚨",
    "type": "carte",
    "duree": 50,
    "titre": {
      "fr": "Mini-projet : l'alarme de proximité",
      "ar": "مشروع صغير: إنذار الاقتراب"
    },
    "resume": {
      "fr": "Tout assembler : le capteur ultrason déclenche une LED et un buzzer quand quelqu'un approche.",
      "ar": "جمع كل شيء: مستشعر الموجات فوق الصوتية يشغّل مصباحا وطنانا عندما يقترب شخص ما."
    },
    "materiel": [
      {
        "id": "esp32",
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
        "id": "buzzer",
        "quantite": 1
      },
      {
        "id": "resistances",
        "quantite": 3
      },
      {
        "id": "fils-dupont",
        "quantite": 10
      }
    ],
    "images": {
      "cablage": "assets/images/python/py-mp-alarme/cablage.svg"
    },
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
        "brocheCarte": "VIN (5V)",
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
        "brocheCarte": "GPIO 5",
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
        "brocheCarte": "GPIO 18",
        "couleur": "#16a34a",
        "via": {
          "fr": "pont diviseur 1 kΩ / 2 kΩ",
          "ar": "مقسّم جهد 1 kΩ / 2 kΩ"
        }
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
          "ar": "المصباح LED"
        },
        "brocheComposant": "Anode",
        "brocheNom": {
          "fr": "Anode (+), patte longue",
          "ar": "الأنود (+)، الرجل الطويلة"
        },
        "brocheCarte": "GPIO 23",
        "couleur": "#f97316",
        "via": {
          "fr": "résistance 220 Ω",
          "ar": "مقاومة 220 Ω"
        }
      },
      {
        "composant": "LED",
        "nom": {
          "fr": "LED",
          "ar": "المصباح LED"
        },
        "brocheComposant": "Cathode",
        "brocheNom": {
          "fr": "Cathode (-), patte courte",
          "ar": "الكاثود (-)، الرجل القصيرة"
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
          "fr": "Patte +",
          "ar": "الرجل +"
        },
        "brocheCarte": "GPIO 19",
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
          "fr": "Patte -",
          "ar": "الرجل -"
        },
        "brocheCarte": "GND",
        "couleur": "#334155",
        "via": null
      }
    ],
    "precaution": {
      "fr": [
        "L'ESP32 fonctionne en **3,3 V** : la broche **Echo** du HC-SR04 envoie 5 V et peut abîmer la carte. Relie Echo à GPIO 18 par un **pont diviseur** : Echo → résistance 1 kΩ → GPIO 18, et GPIO 18 → résistance 2 kΩ → GND (ou deux résistances de 1 kΩ en série pour faire 2 kΩ). Le HC-SR04 est alimenté par **VIN** (5 V de l'USB)."
      ],
      "ar": [
        "تعمل ESP32 بـ **3.3 V**: الرجل **Echo** في HC-SR04 ترسل 5 V وقد تتلف البطاقة. صِل Echo بـ GPIO 18 عبر **مقسّم جهد**: Echo ← مقاومة 1 kΩ ← GPIO 18، وGPIO 18 ← مقاومة 2 kΩ ← GND (أو مقاومتان 1 kΩ على التوالي لتكوين 2 kΩ). ويُغذّى HC-SR04 من **VIN** (5 V من USB)."
      ]
    },
    "wokwi": "py-mp-alarme",
    "wokwiUrl": "https://wokwi.com/projects/new/micropython-esp32",
    "projetLie": "alarme-proximite",
    "parties": [
      {
        "titre": {
          "fr": "Le montage",
          "ar": "التركيب"
        },
        "texte": {
          "fr": [
            "On réunit les montages des leçons précédentes : le HC-SR04 (Trig GPIO 5, Echo GPIO 18 avec le pont diviseur), la LED sur GPIO 23 et le buzzer sur GPIO 19.",
            "Le buzzer est piloté en **PWM** : la broche oscille très vite à la fréquence choisie (1000 Hz), ce qui produit un son. Ça marche aussi bien avec un buzzer actif que passif."
          ],
          "ar": [
            "نجمع تركيبات الدروس السابقة: HC-SR04 (Trig على GPIO 5، وEcho على GPIO 18 مع مقسّم الجهد)، والمصباح على GPIO 23، والطنان على GPIO 19.",
            "يُتحكَّم في الطنان بتقنية **PWM**: يتذبذب المنفذ بسرعة كبيرة بالتردد المختار (1000 Hz)، فيصدر صوتا. وهذا يعمل مع الطنان النشيط والسلبي على حد سواء."
          ]
        }
      },
      {
        "titre": {
          "fr": "Le programme",
          "ar": "البرنامج"
        },
        "texte": {
          "fr": [
            "On réutilise `measure_cm()` sans rien changer, et on ajoute une fonction `alarm(on)` qui allume ou éteint la LED et le buzzer d'un coup.",
            "`LIMIT` en majuscules est une **constante** : la distance de déclenchement, facile à régler en haut du programme."
          ],
          "ar": [
            "نعيد استعمال `measure_cm()` دون أي تغيير، ونضيف دالة `alarm(on)` تشعل أو تطفئ المصباح والطنان دفعة واحدة.",
            "`LIMIT` بحروف كبيرة **ثابت**: مسافة التشغيل، ويسهل ضبطها في أعلى البرنامج."
          ]
        },
        "code": "from machine import Pin, PWM, time_pulse_us\nimport time\n\ntrig = Pin(5, Pin.OUT)\necho = Pin(18, Pin.IN)\nled = Pin(23, Pin.OUT)\nbuzzer = PWM(Pin(19))\nbuzzer.duty_u16(0)\n\nLIMIT = 20\n\ndef measure_cm():\n    trig.off()\n    time.sleep_us(2)\n    trig.on()\n    time.sleep_us(10)\n    trig.off()\n    duration = time_pulse_us(echo, 1, 30000)\n    if duration < 0:\n        return -1\n    return duration * 0.0343 / 2\n\n\ndef alarm(on):\n    if on:\n        led.on()\n        buzzer.freq(1000)\n        buzzer.duty_u16(32768)\n    else:\n        led.off()\n        buzzer.duty_u16(0)\n\n\nwhile True:\n    d = measure_cm()\n    if 0 < d < LIMIT:\n        print(\"ALARM!\", round(d), \"cm\")\n        alarm(True)\n    else:\n        alarm(False)\n    time.sleep(0.2)\n"
      },
      {
        "titre": {
          "fr": "Un bip qui accélère",
          "ar": "صفير يتسارع"
        },
        "texte": {
          "fr": [
            "Comme le radar de recul d'une voiture, le bip peut accélérer quand on s'approche : la pause entre deux bips est proportionnelle à la distance.",
            "Teste le calcul ici, dans le navigateur, avant de l'utiliser sur la carte."
          ],
          "ar": [
            "مثل رادار الرجوع في السيارة، يمكن أن يتسارع الصفير عندما نقترب: مدة الانتظار بين صفيرين تتناسب مع المسافة.",
            "جرّب الحساب هنا في المتصفح، قبل استعماله على البطاقة."
          ]
        },
        "code": "for d in [50, 30, 20, 10, 5]:\n    pause = d / 100\n    print(d, \"cm -> beep every\", pause, \"s\")",
        "executable": true,
        "sortie": "50 cm -> beep every 0.5 s\n30 cm -> beep every 0.3 s\n20 cm -> beep every 0.2 s\n10 cm -> beep every 0.1 s\n5 cm -> beep every 0.05 s"
      }
    ],
    "exercice": {
      "consigne": {
        "fr": [
          "Crée une alarme à **trois zones**, comme un radar de recul."
        ],
        "ar": [
          "أنشئ إنذارا بـ **ثلاث مناطق**، مثل رادار الرجوع."
        ]
      },
      "taches": {
        "fr": [
          "Plus de 30 cm : silence, LED éteinte.",
          "Entre 10 et 30 cm : bips de plus en plus rapides (pause = distance / 100 secondes).",
          "Moins de 10 cm : son continu et LED allumée.",
          "Affiche la zone dans le Shell (`far`, `near`, `danger`)."
        ],
        "ar": [
          "أكثر من 30 سم: صمت، والمصباح مطفأ.",
          "بين 10 و30 سم: صفير يتسارع (الانتظار = المسافة / 100 ثانية).",
          "أقل من 10 سم: صوت متواصل والمصباح مشتعل.",
          "اعرض المنطقة في Shell (`far` و`near` و`danger`)."
        ]
      },
      "correction": "from machine import Pin, PWM, time_pulse_us\nimport time\n\ntrig = Pin(5, Pin.OUT)\necho = Pin(18, Pin.IN)\nled = Pin(23, Pin.OUT)\nbuzzer = PWM(Pin(19))\nbuzzer.freq(1000)\nbuzzer.duty_u16(0)\n\ndef measure_cm():\n    trig.off()\n    time.sleep_us(2)\n    trig.on()\n    time.sleep_us(10)\n    trig.off()\n    duration = time_pulse_us(echo, 1, 30000)\n    if duration < 0:\n        return -1\n    return duration * 0.0343 / 2\n\n\ndef beep(on):\n    buzzer.duty_u16(32768 if on else 0)\n\n\nwhile True:\n    d = measure_cm()\n    if d < 0 or d > 30:\n        print(\"far\")\n        beep(False)\n        led.off()\n        time.sleep(0.2)\n    elif d > 10:\n        print(\"near\")\n        led.off()\n        beep(True)\n        time.sleep(0.05)\n        beep(False)\n        time.sleep(d / 100)\n    else:\n        print(\"danger\")\n        led.on()\n        beep(True)\n        time.sleep(0.1)"
    },
    "quiz": [
      {
        "question": {
          "fr": "Pourquoi mettre `LIMIT = 20` en haut du programme ?",
          "ar": "لماذا نضع `LIMIT = 20` في أعلى البرنامج؟"
        },
        "choix": [
          {
            "fr": "Pour régler la distance à un seul endroit",
            "ar": "لضبط المسافة في مكان واحد"
          },
          {
            "fr": "Python l'exige",
            "ar": "بايثون تفرض ذلك"
          },
          {
            "fr": "Pour que le buzzer sonne plus fort",
            "ar": "لكي يكون صوت الطنان أقوى"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Une constante évite de chercher le nombre partout dans le code.",
          "ar": "الثابت يغني عن البحث عن العدد في كل مكان من الشفرة."
        }
      },
      {
        "question": {
          "fr": "Que fait `buzzer.duty_u16(0)` ?",
          "ar": "ماذا تفعل `buzzer.duty_u16(0)`؟"
        },
        "choix": [
          {
            "fr": "Coupe le son",
            "ar": "توقف الصوت"
          },
          {
            "fr": "Met le son au maximum",
            "ar": "تجعل الصوت في أقصاه"
          },
          {
            "fr": "Change la fréquence",
            "ar": "تغيّر التردد"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Avec un rapport cyclique de 0, la broche reste à 0 : aucun son.",
          "ar": "مع نسبة تشغيل 0، يبقى المنفذ عند 0: لا صوت."
        }
      },
      {
        "question": {
          "fr": "Pourquoi la condition est-elle `0 < d < LIMIT` et pas seulement `d < LIMIT` ?",
          "ar": "لماذا الشرط هو `0 < d < LIMIT` وليس فقط `d < LIMIT`؟"
        },
        "choix": [
          {
            "fr": "measure_cm() renvoie -1 quand il n'y a pas d'écho",
            "ar": "measure_cm() تُرجع -1 عندما لا يوجد صدى"
          },
          {
            "fr": "Les distances négatives sont plus proches",
            "ar": "المسافات السالبة أقرب"
          },
          {
            "fr": "C'est une faute de frappe",
            "ar": "إنه خطأ في الكتابة"
          }
        ],
        "bonne": 0,
        "explication": {
          "fr": "Sans `0 <`, l'alarme sonnerait à chaque mesure ratée.",
          "ar": "بدون `0 <`، سيرنّ الإنذار عند كل قياس فاشل."
        }
      }
    ],
    "erreurs": [
      {
        "probleme": {
          "fr": "Le buzzer siffle en permanence dès le démarrage.",
          "ar": "يصفر الطنان باستمرار منذ التشغيل."
        },
        "solution": {
          "fr": "Oubli de `buzzer.duty_u16(0)` au début, ou mauvais branchement du buzzer.",
          "ar": "نسيان `buzzer.duty_u16(0)` في البداية، أو توصيل خاطئ للطنان."
        }
      },
      {
        "probleme": {
          "fr": "`AttributeError: 'PWM' object has no attribute 'duty_u16'`.",
          "ar": "`AttributeError: 'PWM' object has no attribute 'duty_u16'`."
        },
        "solution": {
          "fr": "Firmware MicroPython trop ancien : le mettre à jour avec Thonny, ou utiliser `buzzer.duty(512)` / `buzzer.duty(0)`.",
          "ar": "البرنامج الثابت MicroPython قديم: حدّثه بواسطة Thonny، أو استعمل `buzzer.duty(512)` / `buzzer.duty(0)`."
        }
      }
    ]
  }
];
