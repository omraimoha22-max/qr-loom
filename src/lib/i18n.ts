export const SITE_NAME = "QRLoom";

export const LANGS = [
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
  { code: "ru", label: "Русский", dir: "ltr" },
  { code: "de", label: "Deutsch", dir: "ltr" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];

export const DEFAULT_LANG: Lang = "ar";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && LANGS.some((l) => l.code === value);
}

export function resolveLang(value: unknown): Lang {
  return isLang(value) ? value : DEFAULT_LANG;
}

export function isRtl(lang: Lang): boolean {
  return lang === "ar";
}

export type Article = { title: string; paragraphs: string[] };

export type Dict = {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  tagline: string;
  languageLabel: string;
  themeToLight: string;
  themeToDark: string;
  heroTitle: string;
  heroSubtitle: string;
  goToReading: string;
  goToQr: string;
  readingTitle: string;
  readingIntro: string;
  chooseText: string;
  fontSize: string;
  sizeSmall: string;
  sizeMedium: string;
  sizeLarge: string;
  wordsLabel: string;
  readingTimeLabel: string;
  minutesShort: string;
  qrTitle: string;
  qrIntro: string;
  inputLabel: string;
  inputPlaceholder: string;
  generate: string;
  quickLabel: string;
  quickFromText: string;
  quickFromPage: string;
  codeColor: string;
  backgroundColor: string;
  download: string;
  previewLabel: string;
  previewEmpty: string;
  qrAlt: string;
  errorEmpty: string;
  errorTooLong: string;
  tabCreate: string;
  tabScan: string;
  scanIntro: string;
  uploadButton: string;
  uploadHint: string;
  readingImage: string;
  cameraBack: string;
  cameraFront: string;
  cameraStop: string;
  cameraStarting: string;
  cameraHint: string;
  resultLabel: string;
  resultEmpty: string;
  copyResult: string;
  copied: string;
  openLink: string;
  errorNoQr: string;
  errorFileType: string;
  errorCameraDenied: string;
  errorCameraUnavailable: string;
  errorCopy: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  installButton: string;
  installTitle: string;
  installIntro: string;
  installNow: string;
  installClose: string;
  installOfflineNote: string;
  installGuides: { title: string; steps: string[] }[];
  footer: string;
  articles: Article[];
};

export const translations: Record<Lang, Dict> = {
  ar: {
    metaTitle: "QRLoom — قراءة مريحة ومولّد رمز QR مجاني",
    metaDescription:
      "موقع مجاني في صفحة واحدة يجمع بين قراءة مريحة للعين ومولّد رموز QR: أنشئ رمز QR لأي رابط أو نص، اختر ألوانه، وحمّله كصورة PNG فوراً.",
    metaKeywords:
      "مولد رمز QR, إنشاء QR مجاني, رمز الاستجابة السريعة, تحميل QR PNG, قراءة مريحة, وضع داكن, QR code generator",
    tagline: "اقرأ بهدوء، وشارك بمسحة واحدة",
    languageLabel: "اللغة",
    themeToLight: "الوضع الفاتح",
    themeToDark: "الوضع الداكن",
    heroTitle: "مساحة هادئة للقراءة، ومولّد رمز QR مجاني",
    heroSubtitle:
      "اقرأ نصوصاً قصيرة بخط مريح للعين، ثم حوّل أي رابط أو نص إلى رمز QR بألوانك المفضلة وحمّله كصورة في ثوانٍ.",
    goToReading: "ابدأ القراءة",
    goToQr: "أنشئ رمز QR",
    readingTitle: "ركن القراءة",
    readingIntro: "اختر نصاً، واضبط حجم الخط بما يناسب عينيك.",
    chooseText: "اختر النص",
    fontSize: "حجم الخط",
    sizeSmall: "صغير",
    sizeMedium: "متوسط",
    sizeLarge: "كبير",
    wordsLabel: "عدد الكلمات",
    readingTimeLabel: "وقت القراءة التقريبي",
    minutesShort: "د",
    qrTitle: "مولّد رمز QR",
    qrIntro: "اكتب رابطاً أو نصاً، واضغط الزر ليظهر الرمز فوراً.",
    inputLabel: "الرابط أو النص",
    inputPlaceholder: "مثال: https://example.com أو أي نص تريده",
    generate: "توليد الرمز",
    quickLabel: "تحويل سريع بنقرة واحدة",
    quickFromText: "نص القراءة إلى QR",
    quickFromPage: "رابط هذه الصفحة إلى QR",
    codeColor: "لون الرمز",
    backgroundColor: "لون الخلفية",
    download: "تحميل PNG",
    previewLabel: "معاينة الرمز",
    previewEmpty: "سيظهر رمز QR هنا بعد التوليد.",
    qrAlt: "رمز QR الذي تم توليده",
    errorEmpty: "اكتب رابطاً أو نصاً أولاً.",
    errorTooLong: "النص طويل جداً ليتحول إلى رمز QR. جرّب نصاً أقصر.",
    tabCreate: "إنشاء QR",
    tabScan: "مسح / قراءة QR",
    scanIntro: "ارفع صورة رمز QR أو امسحه بالكاميرا لقراءة محتواه فوراً.",
    uploadButton: "اختيار صورة QR",
    uploadHint: "PNG أو JPG أو WEBP، من الهاتف أو الكمبيوتر، دون كاميرا.",
    readingImage: "جارٍ قراءة الصورة…",
    cameraBack: "مسح بالكاميرا الخلفية",
    cameraFront: "مسح بالكاميرا الأمامية",
    cameraStop: "إيقاف الكاميرا",
    cameraStarting: "جارٍ تشغيل الكاميرا…",
    cameraHint: "وجّه الكاميرا نحو رمز QR حتى يظهر داخل الإطار.",
    resultLabel: "النتيجة",
    resultEmpty: "سيظهر هنا النص أو الرابط المستخرج من الرمز.",
    copyResult: "نسخ النتيجة",
    copied: "تم النسخ",
    openLink: "فتح الرابط",
    errorNoQr: "لم نعثر على رمز QR صالح في هذه الصورة. جرّب صورة أوضح.",
    errorFileType: "نوع الملف غير مدعوم. اختر صورة بصيغة PNG أو JPG أو WEBP.",
    errorCameraDenied: "لم يُسمح باستخدام الكاميرا. اسمح بها من إعدادات المتصفح ثم حاول مجدداً.",
    errorCameraUnavailable:
      "تعذّر تشغيل الكاميرا على هذا الجهاز. يمكنك رفع صورة للرمز بدلاً من ذلك.",
    errorCopy: "تعذّر النسخ. حدّد النص وانسخه يدوياً.",
    aboutTitle: "لماذا تستخدم مولّد رمز QR المجاني؟",
    aboutParagraphs: [
      "مولّد رمز QR المجاني يحوّل أي رابط أو نص إلى رمز يمكن مسحه بكاميرا الهاتف خلال ثوانٍ، دون تسجيل حساب ودون تثبيت أي برنامج. يُنشأ الرمز مباشرة داخل متصفحك، فلا تُرسل بياناتك إلى أي خادم.",
      "استخدمه لمشاركة موقعك الإلكتروني، قائمة مطعمك، حساباتك على شبكات التواصل، بيانات الاتصال أو رسالة قصيرة. يمكنك اختيار لون الرمز ولون الخلفية ليتناسب مع هويتك البصرية، ثم تحميله كصورة PNG عالية الوضوح جاهزة للطباعة على البطاقات والملصقات والمنشورات.",
    ],
    installButton: "تثبيت التطبيق",
    installTitle: "تثبيت التطبيق",
    installIntro:
      "ثبّت QRLoom على الشاشة الرئيسية أو سطح المكتب وافتحه كأي تطبيق، مجاناً ودون متجر تطبيقات.",
    installNow: "ثبّت الآن",
    installClose: "إغلاق",
    installOfflineNote: "بعد أول زيارة يفتح التطبيق حتى دون اتصال بالإنترنت.",
    installGuides: [
      {
        title: "Chrome و Edge على الكمبيوتر",
        steps: [
          "افتح الموقع في Chrome أو Edge.",
          "اضغط أيقونة التثبيت في نهاية شريط العنوان، أو افتح قائمة المتصفح (⋮ أو ⋯).",
          "اختر «تثبيت QRLoom»، وفي Edge: «التطبيقات» ثم «تثبيت هذا الموقع كتطبيق».",
          "أكّد بالضغط على «تثبيت»، فيظهر التطبيق على سطح المكتب.",
        ],
      },
      {
        title: "Chrome على Android",
        steps: [
          "افتح الموقع في Chrome.",
          "اضغط القائمة ⋮ في أعلى الشاشة.",
          "اختر «إضافة إلى الشاشة الرئيسية» ثم «تثبيت».",
        ],
      },
      {
        title: "Safari على iPhone و iPad",
        steps: [
          "افتح الموقع في Safari.",
          "اضغط زر المشاركة (مربع يخرج منه سهم إلى الأعلى).",
          "اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».",
        ],
      },
      {
        title: "Safari على Mac",
        steps: [
          "افتح الموقع في Safari.",
          "افتح قائمة «ملف» أو زر المشاركة.",
          "اختر «إضافة إلى Dock».",
        ],
      },
    ],
    footer: "موقع مجاني للقراءة وتوليد رموز QR. يعمل كل شيء داخل متصفحك.",
    articles: [
      {
        title: "فنّ القراءة المتأنّية",
        paragraphs: [
          "القراءة ببطء ليست علامة ضعف، بل هي طريقة لمنح الكلمات الوقت الذي تستحقه. حين نتمهّل تكشف الجمل عن إيقاعها، وتستقرّ الأفكار في الذهن بهدوء بدل أن تمرّ مسرعة كالمشاهد من نافذة قطار.",
          "اختر ركناً هادئاً، وخفّف سطوع الشاشة، واضبط حجم الخط بما يريح عينيك. عشر دقائق هادئة كل يوم تكفي لتتحوّل القراءة من واجب إلى متعة يومية صغيرة.",
        ],
      },
      {
        title: "قصة قصيرة عن رمز QR",
        paragraphs: [
          "اختُرع رمز QR في اليابان سنة 1994 لتتبّع قطع السيارات على خطوط الإنتاج. تستطيع مربعاته الصغيرة السوداء والبيضاء أن تحمل معلومات أكثر بكثير من الباركود التقليدي، ويمكن للكاميرا قراءتها من أي زاوية تقريباً.",
          "اليوم نجد هذه الرموز في كل مكان: على قوائم المطاعم والتذاكر وبطاقات العمل والملصقات. مسحة واحدة تفتح رابطاً أو تشارك نصاً أو تتصل بشبكة، دون كتابة أي شيء.",
        ],
      },
    ],
  },
  fr: {
    metaTitle: "QRLoom — Lecture confortable et générateur de code QR gratuit",
    metaDescription:
      "Un site gratuit en une seule page qui réunit une lecture reposante pour les yeux et un générateur de codes QR : créez un code QR pour un lien ou un texte, choisissez ses couleurs et téléchargez-le en PNG.",
    metaKeywords:
      "générateur de code QR, créer QR code gratuit, QR code PNG, QR code couleur, lecture confortable, mode sombre, QR code generator",
    tagline: "Lisez au calme, partagez en un scan",
    languageLabel: "Langue",
    themeToLight: "Mode clair",
    themeToDark: "Mode sombre",
    heroTitle: "Un espace calme pour lire, et un générateur de code QR gratuit",
    heroSubtitle:
      "Lisez de courts textes dans une typographie reposante, puis transformez n'importe quel lien ou texte en code QR à vos couleurs et téléchargez-le en quelques secondes.",
    goToReading: "Commencer la lecture",
    goToQr: "Créer un code QR",
    readingTitle: "Coin lecture",
    readingIntro: "Choisissez un texte et réglez la taille de police qui convient à vos yeux.",
    chooseText: "Choisir le texte",
    fontSize: "Taille de police",
    sizeSmall: "Petite",
    sizeMedium: "Moyenne",
    sizeLarge: "Grande",
    wordsLabel: "Nombre de mots",
    readingTimeLabel: "Temps de lecture estimé",
    minutesShort: "min",
    qrTitle: "Générateur de code QR",
    qrIntro:
      "Saisissez un lien ou un texte, puis appuyez sur le bouton : le code apparaît aussitôt.",
    inputLabel: "Lien ou texte",
    inputPlaceholder: "Exemple : https://example.com ou le texte de votre choix",
    generate: "Générer le code",
    quickLabel: "Conversion rapide en un clic",
    quickFromText: "Texte de lecture en QR",
    quickFromPage: "Lien de cette page en QR",
    codeColor: "Couleur du code",
    backgroundColor: "Couleur de fond",
    download: "Télécharger en PNG",
    previewLabel: "Aperçu du code",
    previewEmpty: "Votre code QR apparaîtra ici une fois généré.",
    qrAlt: "Code QR généré",
    errorEmpty: "Saisissez d'abord un lien ou un texte.",
    errorTooLong: "Ce texte est trop long pour un code QR. Essayez un texte plus court.",
    tabCreate: "Créer un QR",
    tabScan: "Scanner / lire un QR",
    scanIntro:
      "Importez l'image d'un code QR ou scannez-le avec la caméra pour lire son contenu aussitôt.",
    uploadButton: "Choisir une image de QR",
    uploadHint: "PNG, JPG ou WEBP, depuis le téléphone ou l'ordinateur, sans caméra.",
    readingImage: "Lecture de l'image…",
    cameraBack: "Scanner avec la caméra arrière",
    cameraFront: "Scanner avec la caméra avant",
    cameraStop: "Arrêter la caméra",
    cameraStarting: "Démarrage de la caméra…",
    cameraHint: "Dirigez la caméra vers le code QR jusqu'à ce qu'il apparaisse dans le cadre.",
    resultLabel: "Résultat",
    resultEmpty: "Le texte ou le lien extrait du code apparaîtra ici.",
    copyResult: "Copier le résultat",
    copied: "Copié",
    openLink: "Ouvrir le lien",
    errorNoQr:
      "Aucun code QR valide n'a été trouvé dans cette image. Essayez une image plus nette.",
    errorFileType: "Type de fichier non pris en charge. Choisissez une image PNG, JPG ou WEBP.",
    errorCameraDenied:
      "L'accès à la caméra a été refusé. Autorisez-le dans les réglages du navigateur, puis réessayez.",
    errorCameraUnavailable:
      "Impossible de démarrer la caméra sur cet appareil. Vous pouvez importer une image du code à la place.",
    errorCopy: "La copie a échoué. Sélectionnez le texte et copiez-le manuellement.",
    aboutTitle: "Pourquoi utiliser ce générateur de code QR gratuit ?",
    aboutParagraphs: [
      "Ce générateur de code QR gratuit transforme n'importe quel lien ou texte en un code lisible par l'appareil photo d'un téléphone, en quelques secondes, sans inscription et sans logiciel à installer. Le code est créé directement dans votre navigateur : vos données ne sont envoyées à aucun serveur.",
      "Utilisez-le pour partager votre site web, le menu de votre restaurant, vos profils sur les réseaux sociaux, vos coordonnées ou un court message. Vous pouvez choisir la couleur du code et celle du fond pour l'accorder à votre identité visuelle, puis le télécharger en image PNG haute définition, prête à être imprimée sur des cartes, des affiches ou des dépliants.",
    ],
    installButton: "Installer l'application",
    installTitle: "Installer l'application",
    installIntro:
      "Installez QRLoom sur votre écran d'accueil ou votre bureau et ouvrez-le comme une application, gratuitement et sans boutique d'applications.",
    installNow: "Installer maintenant",
    installClose: "Fermer",
    installOfflineNote:
      "Après une première visite, l'application s'ouvre même sans connexion Internet.",
    installGuides: [
      {
        title: "Chrome et Edge sur ordinateur",
        steps: [
          "Ouvrez le site dans Chrome ou Edge.",
          "Cliquez sur l'icône d'installation au bout de la barre d'adresse, ou ouvrez le menu du navigateur (⋮ ou ⋯).",
          "Choisissez « Installer QRLoom » ; dans Edge : « Applications » puis « Installer ce site en tant qu'application ».",
          "Confirmez avec « Installer » : l'application apparaît sur votre bureau.",
        ],
      },
      {
        title: "Chrome sur Android",
        steps: [
          "Ouvrez le site dans Chrome.",
          "Appuyez sur le menu ⋮ en haut de l'écran.",
          "Choisissez « Ajouter à l'écran d'accueil », puis « Installer ».",
        ],
      },
      {
        title: "Safari sur iPhone et iPad",
        steps: [
          "Ouvrez le site dans Safari.",
          "Appuyez sur le bouton Partager (un carré avec une flèche vers le haut).",
          "Choisissez « Sur l'écran d'accueil », puis « Ajouter ».",
        ],
      },
      {
        title: "Safari sur Mac",
        steps: [
          "Ouvrez le site dans Safari.",
          "Ouvrez le menu « Fichier » ou le bouton Partager.",
          "Choisissez « Ajouter au Dock ».",
        ],
      },
    ],
    footer:
      "Site gratuit de lecture et de création de codes QR. Tout fonctionne dans votre navigateur.",
    articles: [
      {
        title: "L'art tranquille de la lecture lente",
        paragraphs: [
          "Lire lentement n'est pas un signe de faiblesse ; c'est une manière d'accorder aux mots le temps qu'ils méritent. Quand on ralentit, les phrases révèlent leur rythme et les idées se déposent doucement dans l'esprit au lieu de défiler comme un paysage derrière la vitre d'un train.",
          "Choisissez un coin calme, baissez la luminosité de l'écran et réglez une taille de police agréable pour vos yeux. Dix minutes paisibles par jour suffisent pour que la lecture cesse d'être une tâche et devienne un petit plaisir quotidien.",
        ],
      },
      {
        title: "Petite histoire du code QR",
        paragraphs: [
          "Le code QR a été inventé au Japon en 1994 pour suivre les pièces automobiles sur les chaînes de montage. Ses petits carrés noirs et blancs peuvent contenir bien plus d'informations qu'un code-barres classique, et une caméra peut les lire sous presque n'importe quel angle.",
          "Aujourd'hui, ces codes sont partout : sur les menus des restaurants, les billets, les cartes de visite et les affiches. Un seul scan ouvre un lien, partage un texte ou connecte à un réseau, sans rien avoir à saisir.",
        ],
      },
    ],
  },
  en: {
    metaTitle: "QRLoom — Comfortable Reading and a Free QR Code Generator",
    metaDescription:
      "A free one-page site that pairs easy-on-the-eyes reading with a QR code generator: create a QR code for any link or text, pick its colours and download it as a PNG instantly.",
    metaKeywords:
      "QR code generator, free QR code, create QR code, QR code PNG download, custom colour QR code, comfortable reading, dark mode",
    tagline: "Read calmly, share with one scan",
    languageLabel: "Language",
    themeToLight: "Light mode",
    themeToDark: "Dark mode",
    heroTitle: "A quiet place to read, and a free QR code generator",
    heroSubtitle:
      "Read short texts in type that is gentle on the eyes, then turn any link or text into a QR code in your own colours and download it in seconds.",
    goToReading: "Start reading",
    goToQr: "Create a QR code",
    readingTitle: "Reading corner",
    readingIntro: "Pick a text and set the font size that suits your eyes.",
    chooseText: "Choose the text",
    fontSize: "Font size",
    sizeSmall: "Small",
    sizeMedium: "Medium",
    sizeLarge: "Large",
    wordsLabel: "Word count",
    readingTimeLabel: "Estimated reading time",
    minutesShort: "min",
    qrTitle: "QR code generator",
    qrIntro: "Type a link or some text, press the button and the code appears at once.",
    inputLabel: "Link or text",
    inputPlaceholder: "Example: https://example.com or any text you like",
    generate: "Generate code",
    quickLabel: "One-click quick convert",
    quickFromText: "Reading text to QR",
    quickFromPage: "This page's link to QR",
    codeColor: "Code colour",
    backgroundColor: "Background colour",
    download: "Download PNG",
    previewLabel: "Code preview",
    previewEmpty: "Your QR code will appear here once generated.",
    qrAlt: "Generated QR code",
    errorEmpty: "Enter a link or some text first.",
    errorTooLong: "This text is too long for a QR code. Try a shorter one.",
    tabCreate: "Create QR",
    tabScan: "Scan / read QR",
    scanIntro:
      "Upload a picture of a QR code or scan it with the camera to read its content at once.",
    uploadButton: "Choose a QR image",
    uploadHint: "PNG, JPG or WEBP, from your phone or computer, no camera needed.",
    readingImage: "Reading the image…",
    cameraBack: "Scan with the back camera",
    cameraFront: "Scan with the front camera",
    cameraStop: "Stop camera",
    cameraStarting: "Starting the camera…",
    cameraHint: "Point the camera at the QR code until it appears inside the frame.",
    resultLabel: "Result",
    resultEmpty: "The text or link read from the code will appear here.",
    copyResult: "Copy result",
    copied: "Copied",
    openLink: "Open link",
    errorNoQr: "No valid QR code was found in this image. Try a clearer picture.",
    errorFileType: "Unsupported file type. Choose a PNG, JPG or WEBP image.",
    errorCameraDenied:
      "Camera access was not allowed. Allow it in your browser settings, then try again.",
    errorCameraUnavailable:
      "The camera could not be started on this device. You can upload a picture of the code instead.",
    errorCopy: "Copying failed. Select the text and copy it manually.",
    aboutTitle: "Why use this free QR code generator?",
    aboutParagraphs: [
      "This free QR code generator turns any link or text into a code that a phone camera can scan within seconds, with no account to create and no software to install. The code is made right inside your browser, so your data is never sent to a server.",
      "Use it to share your website, your restaurant menu, your social media profiles, your contact details or a short message. You can choose the colour of the code and of its background to match your visual identity, then download it as a high-resolution PNG image, ready to print on cards, posters and flyers.",
    ],
    installButton: "Install the app",
    installTitle: "Install the app",
    installIntro:
      "Put QRLoom on your home screen or desktop and open it like any app, free and with no app store.",
    installNow: "Install now",
    installClose: "Close",
    installOfflineNote:
      "After your first visit, the app opens even without an internet connection.",
    installGuides: [
      {
        title: "Chrome and Edge on a computer",
        steps: [
          "Open the site in Chrome or Edge.",
          "Click the install icon at the end of the address bar, or open the browser menu (⋮ or ⋯).",
          "Choose “Install QRLoom”; in Edge: “Apps”, then “Install this site as an app”.",
          "Confirm with “Install” and the app appears on your desktop.",
        ],
      },
      {
        title: "Chrome on Android",
        steps: [
          "Open the site in Chrome.",
          "Tap the ⋮ menu at the top of the screen.",
          "Choose “Add to Home screen”, then “Install”.",
        ],
      },
      {
        title: "Safari on iPhone and iPad",
        steps: [
          "Open the site in Safari.",
          "Tap the Share button (a square with an arrow pointing up).",
          "Choose “Add to Home Screen”, then “Add”.",
        ],
      },
      {
        title: "Safari on Mac",
        steps: [
          "Open the site in Safari.",
          "Open the “File” menu or the Share button.",
          "Choose “Add to Dock”.",
        ],
      },
    ],
    footer: "A free site for reading and creating QR codes. Everything runs in your browser.",
    articles: [
      {
        title: "The Quiet Art of Slow Reading",
        paragraphs: [
          "Reading slowly is not a sign of weakness; it is a way of giving words the time they deserve. When we slow down, sentences reveal their rhythm and ideas settle gently in the mind instead of rushing past like scenery through a train window.",
          "Choose a calm corner, lower the brightness of your screen and pick a font size that suits your eyes. Ten unhurried minutes a day are enough to turn reading from a task into a small daily pleasure.",
        ],
      },
      {
        title: "A Short History of the QR Code",
        paragraphs: [
          "The QR code was invented in Japan in 1994 to track car parts on factory lines. Its small black and white squares can hold far more information than a traditional barcode, and a camera can read them from almost any angle.",
          "Today these codes are everywhere: on restaurant menus, tickets, business cards and posters. A single scan opens a link, shares a text or connects to a network, with nothing to type.",
        ],
      },
    ],
  },
  es: {
    metaTitle: "QRLoom — Lectura cómoda y generador de códigos QR gratis",
    metaDescription:
      "Un sitio gratuito de una sola página que une una lectura descansada para la vista con un generador de códigos QR: crea un código QR para cualquier enlace o texto, elige sus colores y descárgalo en PNG al instante.",
    metaKeywords:
      "generador de código QR, crear código QR gratis, código QR PNG, código QR de colores, lectura cómoda, modo oscuro, QR code generator",
    tagline: "Lee con calma, comparte con un escaneo",
    languageLabel: "Idioma",
    themeToLight: "Modo claro",
    themeToDark: "Modo oscuro",
    heroTitle: "Un lugar tranquilo para leer y un generador de códigos QR gratis",
    heroSubtitle:
      "Lee textos breves con una tipografía amable con la vista y convierte después cualquier enlace o texto en un código QR con tus colores para descargarlo en segundos.",
    goToReading: "Empezar a leer",
    goToQr: "Crear un código QR",
    readingTitle: "Rincón de lectura",
    readingIntro: "Elige un texto y ajusta el tamaño de letra que mejor le vaya a tus ojos.",
    chooseText: "Elegir el texto",
    fontSize: "Tamaño de letra",
    sizeSmall: "Pequeño",
    sizeMedium: "Mediano",
    sizeLarge: "Grande",
    wordsLabel: "Número de palabras",
    readingTimeLabel: "Tiempo de lectura aproximado",
    minutesShort: "min",
    qrTitle: "Generador de códigos QR",
    qrIntro: "Escribe un enlace o un texto, pulsa el botón y el código aparece al momento.",
    inputLabel: "Enlace o texto",
    inputPlaceholder: "Ejemplo: https://example.com o el texto que quieras",
    generate: "Generar código",
    quickLabel: "Conversión rápida con un clic",
    quickFromText: "Texto de lectura a QR",
    quickFromPage: "Enlace de esta página a QR",
    codeColor: "Color del código",
    backgroundColor: "Color de fondo",
    download: "Descargar PNG",
    previewLabel: "Vista previa del código",
    previewEmpty: "Tu código QR aparecerá aquí cuando lo generes.",
    qrAlt: "Código QR generado",
    errorEmpty: "Escribe primero un enlace o un texto.",
    errorTooLong: "Este texto es demasiado largo para un código QR. Prueba con uno más corto.",
    tabCreate: "Crear QR",
    tabScan: "Escanear / leer QR",
    scanIntro:
      "Sube la imagen de un código QR o escanéalo con la cámara para leer su contenido al instante.",
    uploadButton: "Elegir imagen de QR",
    uploadHint: "PNG, JPG o WEBP, desde el teléfono o el ordenador, sin cámara.",
    readingImage: "Leyendo la imagen…",
    cameraBack: "Escanear con la cámara trasera",
    cameraFront: "Escanear con la cámara frontal",
    cameraStop: "Detener la cámara",
    cameraStarting: "Iniciando la cámara…",
    cameraHint: "Apunta la cámara al código QR hasta que aparezca dentro del marco.",
    resultLabel: "Resultado",
    resultEmpty: "Aquí aparecerá el texto o el enlace extraído del código.",
    copyResult: "Copiar resultado",
    copied: "Copiado",
    openLink: "Abrir enlace",
    errorNoQr:
      "No se encontró ningún código QR válido en esta imagen. Prueba con una imagen más nítida.",
    errorFileType: "Tipo de archivo no compatible. Elige una imagen PNG, JPG o WEBP.",
    errorCameraDenied:
      "No se permitió el acceso a la cámara. Permítelo en los ajustes del navegador y vuelve a intentarlo.",
    errorCameraUnavailable:
      "No se pudo iniciar la cámara en este dispositivo. Puedes subir una imagen del código en su lugar.",
    errorCopy: "No se pudo copiar. Selecciona el texto y cópialo manualmente.",
    aboutTitle: "¿Por qué usar este generador de códigos QR gratis?",
    aboutParagraphs: [
      "Este generador de códigos QR gratis convierte cualquier enlace o texto en un código que la cámara de un teléfono puede escanear en segundos, sin crear una cuenta y sin instalar ningún programa. El código se crea directamente en tu navegador, por lo que tus datos no se envían a ningún servidor.",
      "Úsalo para compartir tu sitio web, la carta de tu restaurante, tus perfiles en redes sociales, tus datos de contacto o un mensaje breve. Puedes elegir el color del código y el del fondo para que combinen con tu identidad visual y descargarlo después como imagen PNG de alta resolución, lista para imprimir en tarjetas, carteles y folletos.",
    ],
    installButton: "Instalar la aplicación",
    installTitle: "Instalar la aplicación",
    installIntro:
      "Pon QRLoom en tu pantalla de inicio o en tu escritorio y ábrelo como cualquier aplicación, gratis y sin tienda de aplicaciones.",
    installNow: "Instalar ahora",
    installClose: "Cerrar",
    installOfflineNote:
      "Después de la primera visita, la aplicación se abre incluso sin conexión a Internet.",
    installGuides: [
      {
        title: "Chrome y Edge en el ordenador",
        steps: [
          "Abre el sitio en Chrome o Edge.",
          "Haz clic en el icono de instalación al final de la barra de direcciones, o abre el menú del navegador (⋮ o ⋯).",
          "Elige «Instalar QRLoom»; en Edge: «Aplicaciones» y luego «Instalar este sitio como una aplicación».",
          "Confirma con «Instalar» y la aplicación aparecerá en tu escritorio.",
        ],
      },
      {
        title: "Chrome en Android",
        steps: [
          "Abre el sitio en Chrome.",
          "Toca el menú ⋮ en la parte superior de la pantalla.",
          "Elige «Añadir a pantalla de inicio» y luego «Instalar».",
        ],
      },
      {
        title: "Safari en iPhone y iPad",
        steps: [
          "Abre el sitio en Safari.",
          "Toca el botón Compartir (un cuadrado con una flecha hacia arriba).",
          "Elige «Añadir a pantalla de inicio» y luego «Añadir».",
        ],
      },
      {
        title: "Safari en Mac",
        steps: [
          "Abre el sitio en Safari.",
          "Abre el menú «Archivo» o el botón Compartir.",
          "Elige «Añadir al Dock».",
        ],
      },
    ],
    footer: "Sitio gratuito para leer y crear códigos QR. Todo funciona en tu navegador.",
    articles: [
      {
        title: "El arte tranquilo de leer despacio",
        paragraphs: [
          "Leer despacio no es una señal de debilidad; es una forma de dar a las palabras el tiempo que merecen. Cuando bajamos el ritmo, las frases revelan su cadencia y las ideas se asientan con suavidad en la mente en lugar de pasar de largo como el paisaje por la ventanilla de un tren.",
          "Elige un rincón tranquilo, baja el brillo de la pantalla y ajusta un tamaño de letra cómodo para tus ojos. Diez minutos sin prisa al día bastan para que la lectura deje de ser una tarea y se convierta en un pequeño placer cotidiano.",
        ],
      },
      {
        title: "Breve historia del código QR",
        paragraphs: [
          "El código QR se inventó en Japón en 1994 para rastrear piezas de automóviles en las cadenas de montaje. Sus pequeños cuadrados blancos y negros pueden guardar mucha más información que un código de barras tradicional, y una cámara puede leerlos desde casi cualquier ángulo.",
          "Hoy estos códigos están en todas partes: en las cartas de los restaurantes, las entradas, las tarjetas de visita y los carteles. Un solo escaneo abre un enlace, comparte un texto o conecta con una red, sin tener que escribir nada.",
        ],
      },
    ],
  },
  ru: {
    metaTitle: "QRLoom — комфортное чтение и бесплатный генератор QR-кодов",
    metaDescription:
      "Бесплатный одностраничный сайт, где удобное для глаз чтение сочетается с генератором QR-кодов: создайте QR-код для любой ссылки или текста, выберите цвета и сразу скачайте его в формате PNG.",
    metaKeywords:
      "генератор QR-кодов, создать QR-код бесплатно, QR-код PNG, цветной QR-код, комфортное чтение, тёмная тема, QR code generator",
    tagline: "Читайте спокойно, делитесь одним сканированием",
    languageLabel: "Язык",
    themeToLight: "Светлая тема",
    themeToDark: "Тёмная тема",
    heroTitle: "Тихое место для чтения и бесплатный генератор QR-кодов",
    heroSubtitle:
      "Читайте короткие тексты, набранные приятным для глаз шрифтом, а затем превратите любую ссылку или текст в QR-код своих цветов и скачайте его за несколько секунд.",
    goToReading: "Начать чтение",
    goToQr: "Создать QR-код",
    readingTitle: "Уголок чтения",
    readingIntro: "Выберите текст и подберите размер шрифта, удобный для ваших глаз.",
    chooseText: "Выбрать текст",
    fontSize: "Размер шрифта",
    sizeSmall: "Мелкий",
    sizeMedium: "Средний",
    sizeLarge: "Крупный",
    wordsLabel: "Количество слов",
    readingTimeLabel: "Примерное время чтения",
    minutesShort: "мин",
    qrTitle: "Генератор QR-кодов",
    qrIntro: "Введите ссылку или текст, нажмите кнопку — и код появится сразу.",
    inputLabel: "Ссылка или текст",
    inputPlaceholder: "Например: https://example.com или любой текст",
    generate: "Создать код",
    quickLabel: "Быстрое преобразование в один клик",
    quickFromText: "Текст для чтения в QR",
    quickFromPage: "Ссылку на эту страницу в QR",
    codeColor: "Цвет кода",
    backgroundColor: "Цвет фона",
    download: "Скачать PNG",
    previewLabel: "Предпросмотр кода",
    previewEmpty: "Здесь появится ваш QR-код после создания.",
    qrAlt: "Созданный QR-код",
    errorEmpty: "Сначала введите ссылку или текст.",
    errorTooLong: "Этот текст слишком длинный для QR-кода. Попробуйте текст покороче.",
    tabCreate: "Создать QR",
    tabScan: "Сканировать / прочитать QR",
    scanIntro:
      "Загрузите изображение QR-кода или отсканируйте его камерой, чтобы сразу прочитать содержимое.",
    uploadButton: "Выбрать изображение QR",
    uploadHint: "PNG, JPG или WEBP — с телефона или компьютера, без камеры.",
    readingImage: "Читаем изображение…",
    cameraBack: "Сканировать задней камерой",
    cameraFront: "Сканировать фронтальной камерой",
    cameraStop: "Остановить камеру",
    cameraStarting: "Запускаем камеру…",
    cameraHint: "Наведите камеру на QR-код так, чтобы он оказался в рамке.",
    resultLabel: "Результат",
    resultEmpty: "Здесь появится текст или ссылка, извлечённые из кода.",
    copyResult: "Скопировать результат",
    copied: "Скопировано",
    openLink: "Открыть ссылку",
    errorNoQr:
      "На этом изображении не найден действительный QR-код. Попробуйте более чёткий снимок.",
    errorFileType: "Неподдерживаемый тип файла. Выберите изображение PNG, JPG или WEBP.",
    errorCameraDenied:
      "Доступ к камере не разрешён. Разрешите его в настройках браузера и повторите попытку.",
    errorCameraUnavailable:
      "Не удалось запустить камеру на этом устройстве. Вместо этого можно загрузить изображение кода.",
    errorCopy: "Не удалось скопировать. Выделите текст и скопируйте его вручную.",
    aboutTitle: "Зачем нужен этот бесплатный генератор QR-кодов?",
    aboutParagraphs: [
      "Этот бесплатный генератор QR-кодов превращает любую ссылку или текст в код, который камера телефона считывает за несколько секунд, — без регистрации и без установки программ. Код создаётся прямо в вашем браузере, поэтому ваши данные не отправляются ни на какой сервер.",
      "Используйте его, чтобы поделиться своим сайтом, меню ресторана, страницами в социальных сетях, контактными данными или коротким сообщением. Вы можете выбрать цвет кода и цвет фона под свой фирменный стиль, а затем скачать изображение PNG высокого разрешения, готовое к печати на визитках, афишах и листовках.",
    ],
    installButton: "Установить приложение",
    installTitle: "Установить приложение",
    installIntro:
      "Добавьте QRLoom на главный экран или рабочий стол и открывайте его как обычное приложение — бесплатно и без магазина приложений.",
    installNow: "Установить сейчас",
    installClose: "Закрыть",
    installOfflineNote:
      "После первого посещения приложение открывается даже без подключения к интернету.",
    installGuides: [
      {
        title: "Chrome и Edge на компьютере",
        steps: [
          "Откройте сайт в Chrome или Edge.",
          "Нажмите значок установки в конце адресной строки или откройте меню браузера (⋮ или ⋯).",
          "Выберите «Установить QRLoom»; в Edge: «Приложения», затем «Установить этот сайт как приложение».",
          "Подтвердите кнопкой «Установить» — приложение появится на рабочем столе.",
        ],
      },
      {
        title: "Chrome на Android",
        steps: [
          "Откройте сайт в Chrome.",
          "Нажмите меню ⋮ в верхней части экрана.",
          "Выберите «Добавить на главный экран», затем «Установить».",
        ],
      },
      {
        title: "Safari на iPhone и iPad",
        steps: [
          "Откройте сайт в Safari.",
          "Нажмите кнопку «Поделиться» (квадрат со стрелкой вверх).",
          "Выберите «На экран „Домой“», затем «Добавить».",
        ],
      },
      {
        title: "Safari на Mac",
        steps: [
          "Откройте сайт в Safari.",
          "Откройте меню «Файл» или кнопку «Поделиться».",
          "Выберите «Добавить в Dock».",
        ],
      },
    ],
    footer: "Бесплатный сайт для чтения и создания QR-кодов. Всё работает в вашем браузере.",
    articles: [
      {
        title: "Тихое искусство медленного чтения",
        paragraphs: [
          "Читать медленно — не признак слабости, а способ дать словам то время, которого они заслуживают. Когда мы замедляемся, фразы раскрывают свой ритм, а мысли спокойно укладываются в голове, вместо того чтобы проноситься мимо, как пейзаж за окном поезда.",
          "Выберите тихий уголок, убавьте яркость экрана и подберите удобный для глаз размер шрифта. Десяти неспешных минут в день достаточно, чтобы чтение перестало быть обязанностью и стало маленьким ежедневным удовольствием.",
        ],
      },
      {
        title: "Краткая история QR-кода",
        paragraphs: [
          "QR-код изобрели в Японии в 1994 году, чтобы отслеживать автомобильные детали на сборочных линиях. Его маленькие чёрные и белые квадраты вмещают гораздо больше информации, чем обычный штрихкод, а камера считывает их почти под любым углом.",
          "Сегодня такие коды встречаются повсюду: в меню ресторанов, на билетах, визитках и афишах. Одно сканирование открывает ссылку, передаёт текст или подключает к сети — ничего не нужно набирать.",
        ],
      },
    ],
  },
  de: {
    metaTitle: "QRLoom — Angenehmes Lesen und kostenloser QR-Code-Generator",
    metaDescription:
      "Eine kostenlose Ein-Seiten-Website, die augenschonendes Lesen mit einem QR-Code-Generator verbindet: Erstellen Sie einen QR-Code für jeden Link oder Text, wählen Sie die Farben und laden Sie ihn sofort als PNG herunter.",
    metaKeywords:
      "QR-Code-Generator, QR-Code kostenlos erstellen, QR-Code PNG, farbiger QR-Code, angenehmes Lesen, Dunkelmodus, QR code generator",
    tagline: "In Ruhe lesen, mit einem Scan teilen",
    languageLabel: "Sprache",
    themeToLight: "Heller Modus",
    themeToDark: "Dunkler Modus",
    heroTitle: "Ein ruhiger Ort zum Lesen und ein kostenloser QR-Code-Generator",
    heroSubtitle:
      "Lesen Sie kurze Texte in einer augenfreundlichen Schrift und verwandeln Sie anschließend jeden Link oder Text in einen QR-Code in Ihren Farben, den Sie in Sekunden herunterladen.",
    goToReading: "Mit dem Lesen beginnen",
    goToQr: "QR-Code erstellen",
    readingTitle: "Leseecke",
    readingIntro:
      "Wählen Sie einen Text und stellen Sie die Schriftgröße ein, die Ihren Augen guttut.",
    chooseText: "Text auswählen",
    fontSize: "Schriftgröße",
    sizeSmall: "Klein",
    sizeMedium: "Mittel",
    sizeLarge: "Groß",
    wordsLabel: "Wortanzahl",
    readingTimeLabel: "Geschätzte Lesezeit",
    minutesShort: "Min.",
    qrTitle: "QR-Code-Generator",
    qrIntro:
      "Geben Sie einen Link oder Text ein, drücken Sie die Schaltfläche, und der Code erscheint sofort.",
    inputLabel: "Link oder Text",
    inputPlaceholder: "Beispiel: https://example.com oder ein beliebiger Text",
    generate: "Code erzeugen",
    quickLabel: "Schnellumwandlung mit einem Klick",
    quickFromText: "Lesetext in QR",
    quickFromPage: "Link dieser Seite in QR",
    codeColor: "Farbe des Codes",
    backgroundColor: "Hintergrundfarbe",
    download: "PNG herunterladen",
    previewLabel: "Vorschau des Codes",
    previewEmpty: "Hier erscheint Ihr QR-Code, sobald er erzeugt wurde.",
    qrAlt: "Erzeugter QR-Code",
    errorEmpty: "Geben Sie zuerst einen Link oder Text ein.",
    errorTooLong: "Dieser Text ist zu lang für einen QR-Code. Versuchen Sie es mit einem kürzeren.",
    tabCreate: "QR erstellen",
    tabScan: "QR scannen / lesen",
    scanIntro:
      "Laden Sie ein Bild eines QR-Codes hoch oder scannen Sie ihn mit der Kamera, um den Inhalt sofort zu lesen.",
    uploadButton: "QR-Bild auswählen",
    uploadHint: "PNG, JPG oder WEBP, vom Handy oder Computer, ganz ohne Kamera.",
    readingImage: "Bild wird gelesen…",
    cameraBack: "Mit der Rückkamera scannen",
    cameraFront: "Mit der Frontkamera scannen",
    cameraStop: "Kamera stoppen",
    cameraStarting: "Kamera wird gestartet…",
    cameraHint: "Richten Sie die Kamera auf den QR-Code, bis er im Rahmen erscheint.",
    resultLabel: "Ergebnis",
    resultEmpty: "Hier erscheint der Text oder Link, der aus dem Code gelesen wurde.",
    copyResult: "Ergebnis kopieren",
    copied: "Kopiert",
    openLink: "Link öffnen",
    errorNoQr:
      "In diesem Bild wurde kein gültiger QR-Code gefunden. Versuchen Sie es mit einem schärferen Bild.",
    errorFileType: "Nicht unterstützter Dateityp. Wählen Sie ein PNG-, JPG- oder WEBP-Bild.",
    errorCameraDenied:
      "Der Kamerazugriff wurde nicht erlaubt. Erlauben Sie ihn in den Browsereinstellungen und versuchen Sie es erneut.",
    errorCameraUnavailable:
      "Die Kamera konnte auf diesem Gerät nicht gestartet werden. Sie können stattdessen ein Bild des Codes hochladen.",
    errorCopy: "Kopieren fehlgeschlagen. Markieren Sie den Text und kopieren Sie ihn manuell.",
    aboutTitle: "Warum diesen kostenlosen QR-Code-Generator nutzen?",
    aboutParagraphs: [
      "Dieser kostenlose QR-Code-Generator verwandelt jeden Link oder Text in einen Code, den eine Handykamera in Sekunden scannen kann – ohne Anmeldung und ohne Installation einer Software. Der Code entsteht direkt in Ihrem Browser, Ihre Daten werden also an keinen Server gesendet.",
      "Nutzen Sie ihn, um Ihre Website, Ihre Speisekarte, Ihre Profile in sozialen Netzwerken, Ihre Kontaktdaten oder eine kurze Nachricht zu teilen. Sie können die Farbe des Codes und des Hintergrunds passend zu Ihrem Erscheinungsbild wählen und ihn anschließend als hochauflösendes PNG-Bild herunterladen, fertig zum Drucken auf Karten, Plakaten und Flyern.",
    ],
    installButton: "App installieren",
    installTitle: "App installieren",
    installIntro:
      "Legen Sie QRLoom auf Ihren Startbildschirm oder Desktop und öffnen Sie es wie jede App – kostenlos und ohne App-Store.",
    installNow: "Jetzt installieren",
    installClose: "Schließen",
    installOfflineNote: "Nach dem ersten Besuch öffnet sich die App auch ohne Internetverbindung.",
    installGuides: [
      {
        title: "Chrome und Edge am Computer",
        steps: [
          "Öffnen Sie die Website in Chrome oder Edge.",
          "Klicken Sie auf das Installationssymbol am Ende der Adressleiste oder öffnen Sie das Browsermenü (⋮ oder ⋯).",
          "Wählen Sie „QRLoom installieren“; in Edge: „Apps“ und dann „Diese Website als App installieren“.",
          "Bestätigen Sie mit „Installieren“ – die App erscheint auf Ihrem Desktop.",
        ],
      },
      {
        title: "Chrome auf Android",
        steps: [
          "Öffnen Sie die Website in Chrome.",
          "Tippen Sie oben auf das Menü ⋮.",
          "Wählen Sie „Zum Startbildschirm hinzufügen“ und dann „Installieren“.",
        ],
      },
      {
        title: "Safari auf iPhone und iPad",
        steps: [
          "Öffnen Sie die Website in Safari.",
          "Tippen Sie auf die Teilen-Taste (ein Quadrat mit Pfeil nach oben).",
          "Wählen Sie „Zum Home-Bildschirm“ und dann „Hinzufügen“.",
        ],
      },
      {
        title: "Safari auf dem Mac",
        steps: [
          "Öffnen Sie die Website in Safari.",
          "Öffnen Sie das Menü „Ablage“ oder die Teilen-Taste.",
          "Wählen Sie „Zum Dock hinzufügen“.",
        ],
      },
    ],
    footer:
      "Kostenlose Website zum Lesen und Erstellen von QR-Codes. Alles läuft in Ihrem Browser.",
    articles: [
      {
        title: "Die stille Kunst des langsamen Lesens",
        paragraphs: [
          "Langsam zu lesen ist kein Zeichen von Schwäche, sondern eine Art, den Wörtern die Zeit zu geben, die sie verdienen. Wenn wir das Tempo drosseln, zeigen die Sätze ihren Rhythmus, und die Gedanken setzen sich ruhig im Kopf fest, statt vorbeizuziehen wie die Landschaft am Zugfenster.",
          "Suchen Sie sich eine ruhige Ecke, verringern Sie die Helligkeit des Bildschirms und wählen Sie eine Schriftgröße, die Ihren Augen guttut. Zehn entspannte Minuten am Tag genügen, damit das Lesen von einer Pflicht zu einem kleinen täglichen Vergnügen wird.",
        ],
      },
      {
        title: "Eine kurze Geschichte des QR-Codes",
        paragraphs: [
          "Der QR-Code wurde 1994 in Japan erfunden, um Autoteile in der Fertigung zu verfolgen. Seine kleinen schwarzen und weißen Quadrate speichern weit mehr Informationen als ein herkömmlicher Strichcode, und eine Kamera kann sie aus fast jedem Winkel lesen.",
          "Heute begegnen uns diese Codes überall: auf Speisekarten, Tickets, Visitenkarten und Plakaten. Ein einziger Scan öffnet einen Link, teilt einen Text oder verbindet mit einem Netzwerk – ganz ohne Tippen.",
        ],
      },
    ],
  },
};
