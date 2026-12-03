// Catégories du matériel
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_CATEGORIES = {
  "carte": {
    "ar": "البطاقات الإلكترونية",
    "fr": "Cartes"
  },
  "base": {
    "ar": "المكونات الأساسية",
    "fr": "Composants de base"
  },
  "capteur": {
    "ar": "المستشعرات",
    "fr": "Capteurs"
  },
  "actionneur": {
    "ar": "المشغلات",
    "fr": "Actionneurs"
  },
  "module": {
    "ar": "الوحدات",
    "fr": "Modules"
  },
  "mecanique": {
    "ar": "الهيكل والتغذية",
    "fr": "Mécanique et alimentation"
  }
};

// Catalogue du matériel
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_MATERIEL = [
  {
    "id": "arduino-uno",
    "categorie": "carte",
    "nom": {
      "fr": "Arduino Uno",
      "ar": "أردوينو أونو"
    },
    "role": {
      "fr": "La carte programmable la plus utilisée pour débuter : elle lit des capteurs et commande des actionneurs.",
      "ar": "البطاقة القابلة للبرمجة الأكثر استعمالا للمبتدئين: تقرأ المستشعرات وتتحكم في المشغلات."
    },
    "broches": [
      "D0 à D13 : entrées/sorties numériques",
      "~3, ~5, ~6, ~9, ~10, ~11 : PWM",
      "A0 à A5 : entrées analogiques",
      "5V, 3.3V, GND, VIN",
      "Prise USB type B : programmation et alimentation"
    ],
    "precautions": {
      "fr": "Ne jamais dépasser 40 mA par broche. Ne jamais relier 5V directement à GND. Pour la programmer, utiliser un câble USB A vers B (câble d'imprimante).",
      "ar": "لا تتجاوز 40 ميلي أمبير في كل منفذ. لا تربط أبدا 5V مباشرة بـ GND. لبرمجتها استعمل كابل USB من نوع A إلى B (كابل الطابعة)."
    },
    "image": "assets/images/materiel/arduino-uno.svg",
    "photo": "assets/images/materiel/arduino-uno.jpg"
  },
  {
    "id": "arduino-nano",
    "categorie": "carte",
    "nom": {
      "fr": "Arduino Nano",
      "ar": "أردوينو نانو"
    },
    "role": {
      "fr": "Version miniature de l'Arduino Uno, idéale pour les petits robots car elle se plante directement dans la breadboard.",
      "ar": "نسخة صغيرة من أردوينو أونو، مثالية للروبوتات الصغيرة لأنها تُغرس مباشرة في لوحة التجارب."
    },
    "broches": [
      "D0 à D13 : entrées/sorties numériques",
      "A0 à A7 : entrées analogiques",
      "5V, 3V3, GND, VIN"
    ],
    "precautions": {
      "fr": "Les clones utilisent souvent la puce CH340 : installer son pilote si la carte n'est pas reconnue.",
      "ar": "النسخ المقلدة تستعمل غالبا شريحة CH340: ثبّت تعريفها إذا لم يتعرف الحاسوب على البطاقة."
    },
    "image": "assets/images/materiel/arduino-nano.svg",
    "photo": "assets/images/materiel/arduino-nano.jpg"
  },
  {
    "id": "esp32",
    "categorie": "carte",
    "nom": {
      "fr": "ESP32 DevKit",
      "ar": "بطاقة ESP32"
    },
    "role": {
      "fr": "Carte puissante avec WiFi et Bluetooth intégrés, pour les projets connectés (IoT) et la commande par téléphone.",
      "ar": "بطاقة قوية مزودة بالواي فاي والبلوتوث، لمشاريع إنترنت الأشياء والتحكم عبر الهاتف."
    },
    "broches": [
      "GPIO 0 à 39",
      "GPIO 34 à 39 : entrées uniquement",
      "3V3, GND, VIN (5V)"
    ],
    "precautions": {
      "fr": "Fonctionne en 3,3 V : ne jamais envoyer 5 V sur une broche GPIO.",
      "ar": "تشتغل بـ 3,3 فولت: لا ترسل أبدا 5 فولت إلى منفذ GPIO."
    },
    "image": "assets/images/materiel/esp32.svg",
    "photo": "assets/images/materiel/esp32.jpg"
  },
  {
    "id": "breadboard",
    "categorie": "base",
    "nom": {
      "fr": "Breadboard (plaque d'essai)",
      "ar": "لوحة التجارب"
    },
    "role": {
      "fr": "Plaque qui permet de réaliser des circuits sans soudure : les trous d'une même rangée sont reliés entre eux.",
      "ar": "لوحة تسمح بإنجاز الدارات بدون لحام: ثقوب الصف الواحد متصلة فيما بينها."
    },
    "broches": [
      "Rangées verticales de 5 trous reliés",
      "Lignes d'alimentation + et - sur les côtés"
    ],
    "precautions": {
      "fr": "Vérifier que les lignes d'alimentation sont bien continues sur toute la longueur (certaines sont coupées au milieu).",
      "ar": "تأكد من أن خطوط التغذية متصلة على طول اللوحة، فبعضها مقطوع في الوسط."
    },
    "image": "assets/images/materiel/breadboard.svg",
    "photo": "assets/images/materiel/breadboard.jpg"
  },
  {
    "id": "fils-dupont",
    "categorie": "base",
    "nom": {
      "fr": "Fils Dupont",
      "ar": "أسلاك دوبونت"
    },
    "role": {
      "fr": "Fils de connexion pour relier les composants à la carte et à la breadboard.",
      "ar": "أسلاك توصيل لربط المكونات بالبطاقة وبلوحة التجارب."
    },
    "broches": [
      "Mâle-mâle",
      "Mâle-femelle",
      "Femelle-femelle"
    ],
    "precautions": {
      "fr": "Utiliser des couleurs logiques : rouge pour +, noir pour GND.",
      "ar": "استعمل ألوانا منطقية: الأحمر للموجب والأسود للأرضي GND."
    },
    "image": "assets/images/materiel/fils-dupont.svg",
    "photo": "assets/images/materiel/fils-dupont.jpg"
  },
  {
    "id": "led",
    "categorie": "base",
    "nom": {
      "fr": "LED",
      "ar": "صمام ثنائي باعث للضوء LED"
    },
    "role": {
      "fr": "Petite lampe qui s'allume quand le courant la traverse dans le bon sens.",
      "ar": "مصباح صغير يضيء عندما يمر فيه التيار في الاتجاه الصحيح."
    },
    "broches": [
      "Anode (+) : patte longue",
      "Cathode (-) : patte courte, côté plat"
    ],
    "precautions": {
      "fr": "Toujours ajouter une résistance (220 Ω) en série, sinon la LED grille.",
      "ar": "أضف دائما مقاومة (220 أوم) على التوالي، وإلا ستحترق LED."
    },
    "image": "assets/images/materiel/led.svg",
    "photo": "assets/images/materiel/led.jpg"
  },
  {
    "id": "resistances",
    "categorie": "base",
    "nom": {
      "fr": "Résistances",
      "ar": "المقاومات"
    },
    "role": {
      "fr": "Composant qui limite le courant pour protéger les autres composants.",
      "ar": "مكون يحدّ من شدة التيار لحماية المكونات الأخرى."
    },
    "broches": [
      "220 Ω (rouge, rouge, marron) : pour les LED",
      "1 kΩ (marron, noir, rouge) : usage général",
      "10 kΩ (marron, noir, orange) : pour les boutons et la LDR"
    ],
    "precautions": {
      "fr": "Une résistance n'a pas de sens de branchement. On lit sa valeur grâce aux anneaux de couleur : les deux premiers donnent les chiffres, le troisième le nombre de zéros.",
      "ar": "المقاومة ليس لها اتجاه ربط. نقرأ قيمتها بواسطة الحلقات الملونة: الحلقتان الأوليان تعطيان الرقمين، والثالثة عدد الأصفار."
    },
    "image": "assets/images/materiel/resistances.svg",
    "photo": "assets/images/materiel/resistances.jpg"
  },
  {
    "id": "bouton",
    "categorie": "base",
    "nom": {
      "fr": "Bouton poussoir",
      "ar": "زر ضغاط"
    },
    "role": {
      "fr": "Interrupteur qui ferme le circuit tant qu'on appuie dessus.",
      "ar": "قاطع يغلق الدارة ما دمنا نضغط عليه."
    },
    "broches": [
      "4 pattes reliées 2 par 2"
    ],
    "precautions": {
      "fr": "Utiliser INPUT_PULLUP dans le code pour éviter une valeur instable.",
      "ar": "استعمل INPUT_PULLUP في البرنامج لتجنب قيمة غير مستقرة."
    },
    "image": "assets/images/materiel/bouton.svg",
    "photo": "assets/images/materiel/bouton.jpg"
  },
  {
    "id": "potentiometre",
    "categorie": "base",
    "nom": {
      "fr": "Potentiomètre",
      "ar": "مقياس الجهد"
    },
    "role": {
      "fr": "Bouton rotatif qui donne une valeur variable (0 à 1023) sur une entrée analogique.",
      "ar": "زر دوّار يعطي قيمة متغيرة (من 0 إلى 1023) في مدخل تماثلي."
    },
    "broches": [
      "Patte gauche : 5V",
      "Patte du milieu : signal (A0)",
      "Patte droite : GND"
    ],
    "precautions": {
      "fr": "La patte du milieu va toujours sur une entrée analogique.",
      "ar": "الرِّجل الوسطى تُربط دائما بمدخل تماثلي."
    },
    "image": "assets/images/materiel/potentiometre.svg",
    "photo": "assets/images/materiel/potentiometre.jpg"
  },
  {
    "id": "interrupteur",
    "categorie": "base",
    "nom": {
      "fr": "Interrupteur",
      "ar": "قاطع التيار"
    },
    "role": {
      "fr": "Garde le circuit ouvert ou fermé, même quand on le lâche. Sert surtout à allumer ou éteindre l'alimentation du robot.",
      "ar": "يُبقي الدارة مفتوحة أو مغلقة حتى بعد تركه. يُستعمل خاصة لتشغيل أو إطفاء تغذية الروبوت."
    },
    "broches": [
      "Patte du milieu : commune",
      "Pattes des côtés : position 0 ou I"
    ],
    "precautions": {
      "fr": "À placer sur le fil rouge (+) de la batterie. Différence avec le bouton poussoir : le bouton revient seul à sa place, l'interrupteur garde sa position.",
      "ar": "يوضع على السلك الأحمر (+) للبطارية. الفرق مع الزر الضغاط: الزر يعود وحده إلى مكانه، أما القاطع فيحافظ على وضعيته."
    },
    "image": "assets/images/materiel/interrupteur.svg",
    "photo": "assets/images/materiel/interrupteur.jpg"
  },
  {
    "id": "buzzer",
    "categorie": "actionneur",
    "nom": {
      "fr": "Buzzer",
      "ar": "طنان"
    },
    "role": {
      "fr": "Petit haut-parleur qui émet des bips. Il en existe deux sortes : actif et passif.",
      "ar": "مكبر صوت صغير يصدر صفيرا. يوجد منه نوعان: نشيط وخامل."
    },
    "broches": [
      "+ (patte longue) : broche numérique",
      "- : GND"
    ],
    "precautions": {
      "fr": "Buzzer actif : il contient son propre oscillateur, il sonne dès qu'on lui donne du courant (digitalWrite HIGH). Il ne joue qu'une seule note. Buzzer passif : il n'a pas d'oscillateur, il faut lui envoyer une fréquence avec tone(). Il peut jouer des mélodies. Astuce : un buzzer actif bipe tout seul sur 5V, un passif reste muet.",
      "ar": "الطنان النشيط: يحتوي على مذبذب خاص به، فيصدر الصوت بمجرد تزويده بالتيار (digitalWrite HIGH). لا يعزف إلا نغمة واحدة. الطنان الخامل: ليس له مذبذب، يجب أن نرسل له ترددا بالدالة tone(). يمكنه عزف الألحان. حيلة: الطنان النشيط يصفر وحده عند ربطه بـ 5V، أما الخامل فيبقى صامتا."
    },
    "image": "assets/images/materiel/buzzer.svg",
    "photo": "assets/images/materiel/buzzer.jpg"
  },
  {
    "id": "ldr",
    "categorie": "capteur",
    "nom": {
      "fr": "Photorésistance (LDR)",
      "ar": "مقاومة ضوئية LDR"
    },
    "role": {
      "fr": "Capteur de lumière : sa résistance diminue quand la lumière augmente.",
      "ar": "مستشعر الضوء: تنخفض مقاومتها كلما زاد الضوء."
    },
    "broches": [
      "Montée en pont diviseur avec une résistance de 10 kΩ",
      "Signal sur une entrée analogique"
    ],
    "precautions": {
      "fr": "La LDR n'a pas de sens de branchement, mais il faut toujours la résistance de 10 kΩ.",
      "ar": "ليس للمقاومة الضوئية اتجاه، لكن يجب دائما إضافة مقاومة 10 كيلو أوم."
    },
    "image": "assets/images/materiel/ldr.svg",
    "photo": "assets/images/materiel/ldr.jpg"
  },
  {
    "id": "hc-sr04",
    "categorie": "capteur",
    "nom": {
      "fr": "Capteur ultrason HC-SR04",
      "ar": "مستشعر الموجات فوق الصوتية HC-SR04"
    },
    "role": {
      "fr": "Mesure la distance d'un obstacle (2 cm à 4 m) grâce à un écho ultrasonore, comme une chauve-souris.",
      "ar": "يقيس المسافة إلى عائق (من 2 سم إلى 4 م) بواسطة صدى الموجات فوق الصوتية، مثل الخفاش."
    },
    "broches": [
      "VCC : 5V",
      "Trig : broche numérique (émission)",
      "Echo : broche numérique (réception)",
      "GND"
    ],
    "precautions": {
      "fr": "Avec l'ESP32, la broche Echo envoie 5 V : utiliser un pont diviseur de tension.",
      "ar": "مع ESP32، المنفذ Echo يرسل 5 فولت: استعمل مقسم توتر."
    },
    "image": "assets/images/materiel/hc-sr04.svg",
    "photo": "assets/images/materiel/hc-sr04.jpg"
  },
  {
    "id": "capteur-ir",
    "categorie": "capteur",
    "nom": {
      "fr": "Capteur infrarouge TCRT5000 (suiveur de ligne)",
      "ar": "مستشعر الأشعة تحت الحمراء TCRT5000 (تتبع الخط)"
    },
    "role": {
      "fr": "Envoie de la lumière infrarouge et mesure ce qui revient : une surface blanche renvoie beaucoup de lumière, une surface noire l'absorbe. Sert à suivre une ligne ou à compter des passages.",
      "ar": "يرسل ضوءا تحت أحمر ويقيس ما يرتد منه: السطح الأبيض يعكس الكثير من الضوء، والسطح الأسود يمتصه. يُستعمل لتتبع خط أو لعدّ المرور."
    },
    "broches": [
      "VCC : 5V",
      "GND",
      "DO : sortie numérique (0 ou 1)",
      "AO : sortie analogique (0 à 1023)"
    ],
    "precautions": {
      "fr": "Régler le seuil de la sortie DO avec le potentiomètre bleu du module. Placer le capteur entre 5 et 10 mm de la surface. Le soleil et les lampes fortes perturbent la mesure.",
      "ar": "اضبط عتبة المخرج DO بواسطة مقياس الجهد الأزرق الموجود على الوحدة. ضع المستشعر على بعد 5 إلى 10 مم من السطح. ضوء الشمس والمصابيح القوية تشوش القياس."
    },
    "image": "assets/images/materiel/capteur-ir.svg",
    "photo": "assets/images/materiel/capteur-ir.jpg"
  },
  {
    "id": "dht11",
    "categorie": "capteur",
    "nom": {
      "fr": "Capteur DHT11",
      "ar": "مستشعر DHT11"
    },
    "role": {
      "fr": "Mesure la température et l'humidité de l'air.",
      "ar": "يقيس درجة الحرارة ورطوبة الهواء."
    },
    "broches": [
      "VCC : 5V",
      "DATA : broche numérique",
      "GND"
    ],
    "precautions": {
      "fr": "Lire au maximum une mesure toutes les 2 secondes. Installer la bibliothèque « DHT sensor library ».",
      "ar": "اقرأ قياسا واحدا كل ثانيتين على الأكثر. ثبّت مكتبة « DHT sensor library »."
    },
    "image": "assets/images/materiel/dht11.svg",
    "photo": "assets/images/materiel/dht11.jpg"
  },
  {
    "id": "servo-sg90",
    "categorie": "actionneur",
    "nom": {
      "fr": "Servomoteur SG90",
      "ar": "محرك سيرفو SG90"
    },
    "role": {
      "fr": "Moteur qui tourne à un angle précis entre 0° et 180°.",
      "ar": "محرك يدور إلى زاوية محددة بين 0 و180 درجة."
    },
    "broches": [
      "Marron : GND",
      "Rouge : 5V",
      "Orange : signal (broche PWM)"
    ],
    "precautions": {
      "fr": "Un seul petit servo peut être alimenté par l'Arduino ; au-delà, prévoir une alimentation externe.",
      "ar": "يمكن تغذية سيرفو صغير واحد من الأردوينو؛ أكثر من ذلك يحتاج إلى تغذية خارجية."
    },
    "image": "assets/images/materiel/servo-sg90.svg",
    "photo": "assets/images/materiel/servo-sg90.jpg"
  },
  {
    "id": "moteur-dc",
    "categorie": "actionneur",
    "nom": {
      "fr": "Moteur DC avec réducteur (TT)",
      "ar": "محرك تيار مستمر مع مخفض (TT)"
    },
    "role": {
      "fr": "Moteur jaune 3 à 6 V avec un réducteur 1:48 : il tourne moins vite mais avec plus de force. Il fait tourner les roues du robot ; le sens dépend du sens du courant.",
      "ar": "محرك أصفر من 3 إلى 6 فولط مع مخفض 1:48: يدور ببطء أكبر لكن بقوة أكبر. يُدير عجلات الروبوت، واتجاه الدوران يتعلق باتجاه التيار."
    },
    "broches": [
      "2 fils, sans polarité imposée",
      "Tension : 3 à 6 V"
    ],
    "precautions": {
      "fr": "Ne jamais brancher un moteur directement sur une broche Arduino : passer par le L298N.",
      "ar": "لا تربط المحرك أبدا مباشرة بمنفذ الأردوينو: استعمل وحدة L298N."
    },
    "image": "assets/images/materiel/moteur-dc.svg",
    "photo": "assets/images/materiel/moteur-dc.jpg"
  },
  {
    "id": "l298n",
    "categorie": "module",
    "nom": {
      "fr": "Driver moteur L298N",
      "ar": "وحدة التحكم في المحركات L298N"
    },
    "role": {
      "fr": "Module qui commande 2 moteurs DC (vitesse et sens) à partir des signaux de l'Arduino.",
      "ar": "وحدة تتحكم في محركين (السرعة والاتجاه) انطلاقا من إشارات الأردوينو."
    },
    "broches": [
      "IN1, IN2 : sens moteur A",
      "IN3, IN4 : sens moteur B",
      "ENA, ENB : vitesse (PWM)",
      "12V, GND, 5V",
      "OUT1-OUT2 : moteur A, OUT3-OUT4 : moteur B"
    ],
    "precautions": {
      "fr": "Relier obligatoirement le GND du L298N au GND de l'Arduino (masse commune).",
      "ar": "يجب ربط GND الخاص بـ L298N بـ GND الخاص بالأردوينو (أرضي مشترك)."
    },
    "image": "assets/images/materiel/l298n.svg",
    "photo": "assets/images/materiel/l298n.jpg"
  },
  {
    "id": "chassis-robot",
    "categorie": "mecanique",
    "nom": {
      "fr": "Châssis robot 2 roues",
      "ar": "هيكل روبوت بعجلتين"
    },
    "role": {
      "fr": "Base du robot mobile : plateau, 2 moteurs, 2 roues et une roue folle.",
      "ar": "قاعدة الروبوت المتحرك: لوحة، محركان، عجلتان وعجلة حرة."
    },
    "broches": [
      "Plateau acrylique",
      "2 moteurs TT + 2 roues",
      "Roue folle (roulette libre)",
      "Entretoises, vis et écrous papillon",
      "Support d'accus"
    ],
    "precautions": {
      "fr": "Bien serrer les vis des moteurs pour que le robot roule droit. Monter la roue folle avec ses entretoises pour que le plateau reste horizontal.",
      "ar": "اربط براغي المحركات جيدا حتى يسير الروبوت بشكل مستقيم. ركّب العجلة الحرة مع دعاماتها حتى تبقى اللوحة أفقية."
    },
    "image": "assets/images/materiel/chassis-robot.svg",
    "photo": "assets/images/materiel/chassis-robot.jpg"
  },
  {
    "id": "batterie",
    "categorie": "mecanique",
    "nom": {
      "fr": "Batterie / support d'accus",
      "ar": "بطارية / حامل البطاريات"
    },
    "role": {
      "fr": "Alimentation autonome du robot : par exemple 2 accus lithium 18650 dans un support, rechargeables avec leur chargeur. Une prise jack DC permet aussi d'alimenter l'Arduino.",
      "ar": "تغذية مستقلة للروبوت: مثلا بطاريتان من نوع 18650 من الليثيوم في حامل، قابلتان للشحن بشاحنهما. ويمكن أيضا تغذية الأردوينو بواسطة مقبس DC."
    },
    "broches": [
      "Fil rouge : +",
      "Fil noir : -",
      "Prise jack DC : vers l'Arduino"
    ],
    "precautions": {
      "fr": "Accus lithium : ne jamais les court-circuiter, les percer ou les chauffer. Les recharger uniquement avec leur chargeur, sous surveillance. Respecter le sens + et - dans le support. Débrancher la batterie avant de modifier le câblage.",
      "ar": "بطاريات الليثيوم: لا تقم أبدا بتماس قصير لها ولا تثقبها ولا تسخنها. اشحنها فقط بشاحنها وتحت المراقبة. احترم اتجاه + و - في الحامل. افصل البطارية قبل تغيير الأسلاك."
    },
    "image": "assets/images/materiel/batterie.svg",
    "photo": "assets/images/materiel/batterie.jpg"
  },
  {
    "id": "pince-robot",
    "categorie": "mecanique",
    "nom": {
      "fr": "Pince robotique",
      "ar": "ملقط روبوتي"
    },
    "role": {
      "fr": "Petite pince qui s'ouvre et se ferme grâce à un servomoteur SG90. Elle permet d'attraper des objets légers, seule ou au bout d'un bras robotisé.",
      "ar": "ملقط صغير ينفتح وينغلق بواسطة محرك سيرفو SG90. يسمح بالإمساك بأشياء خفيفة، وحده أو في طرف ذراع روبوتية."
    },
    "broches": [
      "Se monte sur un servo SG90",
      "Servo : marron GND, rouge 5V, orange signal"
    ],
    "precautions": {
      "fr": "Tester d'abord les angles d'ouverture et de fermeture sans objet : si la pince force en butée, le servo chauffe. Limiter l'angle dans le code.",
      "ar": "جرّب أولا زاويتي الفتح والإغلاق دون أي شيء: إذا ضغط الملقط عند نهاية حركته، يسخن السيرفو. حدّد الزاوية في البرنامج."
    },
    "image": "assets/images/materiel/pince-robot.svg",
    "photo": "assets/images/materiel/pince-robot.jpg"
  },
  {
    "id": "hc-05",
    "categorie": "module",
    "nom": {
      "fr": "Module Bluetooth HC-05",
      "ar": "وحدة البلوتوث HC-05"
    },
    "role": {
      "fr": "Ajoute le Bluetooth à un Arduino Uno pour le commander depuis un téléphone.",
      "ar": "تضيف البلوتوث إلى أردوينو أونو للتحكم فيه من الهاتف."
    },
    "broches": [
      "VCC : 5V",
      "GND",
      "TX : vers RX Arduino",
      "RX : vers TX Arduino (via pont diviseur)"
    ],
    "precautions": {
      "fr": "Mot de passe par défaut : 1234 ou 0000. L'ESP32 n'en a pas besoin (Bluetooth intégré).",
      "ar": "كلمة السر الافتراضية: 1234 أو 0000. بطاقة ESP32 لا تحتاجها (البلوتوث مدمج)."
    },
    "image": "assets/images/materiel/hc-05.svg",
    "photo": "assets/images/materiel/hc-05.jpg"
  },
  {
    "id": "lcd-i2c",
    "categorie": "module",
    "nom": {
      "fr": "Écran LCD 16x2 I2C",
      "ar": "شاشة LCD 16x2 بواجهة I2C"
    },
    "role": {
      "fr": "Affiche du texte sur 2 lignes de 16 caractères, avec seulement 4 fils.",
      "ar": "تعرض نصا على سطرين من 16 حرفا، بأربعة أسلاك فقط."
    },
    "broches": [
      "VCC : 5V",
      "GND",
      "SDA : A4 (Uno)",
      "SCL : A5 (Uno)"
    ],
    "precautions": {
      "fr": "Installer la bibliothèque « LiquidCrystal I2C ». L'adresse est souvent 0x27 ou 0x3F. Si rien ne s'affiche, tourner la vis du contraste au dos du module. L'écran n'affiche pas les lettres accentuées : écrire « Temperature » et non « Température ».",
      "ar": "ثبّت المكتبة « LiquidCrystal I2C ». العنوان غالبا 0x27 أو 0x3F. إذا لم يظهر شيء، أدر برغي التباين خلف الوحدة. الشاشة لا تعرض الحروف العربية ولا الحروف الفرنسية المنبورة: اكتب النص بحروف لاتينية بسيطة."
    },
    "image": "assets/images/materiel/lcd-i2c.svg",
    "photo": "assets/images/materiel/lcd-i2c.jpg"
  },
  {
    "id": "relais",
    "categorie": "module",
    "nom": {
      "fr": "Module relais",
      "ar": "وحدة المرحّل"
    },
    "role": {
      "fr": "Interrupteur commandé par l'Arduino pour allumer un appareil plus puissant (pompe, lampe).",
      "ar": "قاطع يتحكم فيه الأردوينو لتشغيل جهاز أقوى (مضخة، مصباح)."
    },
    "broches": [
      "VCC : 5V",
      "GND",
      "IN : broche numérique",
      "COM, NO, NC : côté appareil"
    ],
    "precautions": {
      "fr": "Interdit aux élèves : ne jamais brancher le 220 V du secteur. Utiliser uniquement des appareils basse tension.",
      "ar": "ممنوع على التلاميذ: لا تربط أبدا تيار 220 فولت. استعمل فقط أجهزة ذات توتر منخفض."
    },
    "image": "assets/images/materiel/relais.svg",
    "photo": "assets/images/materiel/relais.jpg"
  }
];

// Kit de la formation (bouton « Kit de la formation » de la page Matériel)
// Fichier généré : modifiable à la main, garder la même structure.
window.ROBOLAB_KIT_FORMATION = [
  "arduino-uno",
  "breadboard",
  "fils-dupont",
  "led",
  "resistances",
  "bouton",
  "interrupteur",
  "potentiometre",
  "buzzer",
  "ldr",
  "hc-sr04",
  "capteur-ir",
  "servo-sg90",
  "pince-robot",
  "moteur-dc",
  "l298n",
  "chassis-robot",
  "batterie",
  "lcd-i2c"
];
