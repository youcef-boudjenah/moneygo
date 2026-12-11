(function () {
  "use strict";

  const APK_DOWNLOAD_URL =
    "https://github.com/youcef-boudjenah/moneygo/releases/latest/download/MoneyGo-v1.0.0.apk";

  // Verified 37x37 ISO-18004 Version 5-L QR matrix encoding APK_DOWNLOAD_URL
  const QR_ROWS = [
    "1111111000100111011110110111001111111",
    "1000001001000001001101111011101000001",
    "1011101010010000100000011010001011101",
    "1011101001001101111100111011001011101",
    "1011101001001111011100010011001011101",
    "1000001000111011111110011101001000001",
    "1111111010101010101010101010101111111",
    "0000000010010001011101110110000000000",
    "1110111110001000110011101101111000100",
    "1001010000011100100010001000111101101",
    "1011001010111010110001000010110110001",
    "1100110001001110111011111101101011001",
    "1110101110010011110111001110111000001",
    "1001000011110010000010001000101000101",
    "1011111101100100110010001100000101011",
    "1000100001010001010111011111100011010",
    "1110101110101000010111011100011000001",
    "1011000111111100010011001000111000101",
    "1110111000011010100010100000010101011",
    "1000100011001110111011111110101100010",
    "0001011111110011110111001101111000011",
    "1101010110010010001011101000101000001",
    "1101001011000100101000001100111001011",
    "0100000110110001011011000110000010010",
    "1111011111101000000001000100111000011",
    "0000110100011100010011001000111101101",
    "1000001011111010110000000100001001111",
    "0101110011101110111011101101101100010",
    "1010111111110011110111011101111111000",
    "0000000010110010000011100101100010011",
    "1111111010000100010011100001101010111",
    "1000001011010001011111101111100010001",
    "1011101011001000011011011100111110011",
    "1011101001111100000011101011100111100",
    "1011101010111010100000000011100110111",
    "1000001010001110111011001111100000010",
    "1111111011110010010111101101111111011",
  ];

  const I18N = {
    en: {
      nav_features: "Features",
      nav_calculator: "Savings Calculator",
      nav_plans: "Free vs Pro",
      nav_faq: "FAQ",
      nav_get_app: "Download APK",
      hero_title: "See where every coin goes in seconds.",
      hero_lead:
        "Log an expense in 3 seconds, read plain-English answers to \"Where Did My Money Go?\", and hit your savings goals — completely offline and private on Android.",
      cta_get_it: "Direct Install • v1.0.0 (15.8 MB)",
      cta_google_play: "Download Android APK",
      cta_qr: "Scan QR on Phone",
      install_note: "Open the downloaded APK and allow install once • Google Play Store coming soon",
      trust_offline: "100% offline-first • No bank logins",
      trust_langs: "EN • FR • AR (RTL) • ES • DE",
      trust_size: "Android 9+ • Signed APK 15.8 MB",
      sim_spent_month: "Spent this month",
      sim_budget_left: "left in budget",
      sim_quicklog_title: "Try 3-second expense entry right here:",
      sim_save_btn: "Add Expense",
      sim_recent_title: "Recent activity",
      sim_tab_home: "Home",
      sim_tab_diary: "Diary",
      sim_tab_goals: "Goals",
      sim_goal_name: "Emergency Reserve",
      sim_goal_add: "Top up goal",
      sim_caption: "Interactive preview — tap categories or add an expense to watch budgets and insights recalculate live.",
      proof_1_val: "3 sec",
      proof_1_lbl: "Built-in numpad expense entry",
      proof_2_val: "5 locales",
      proof_2_lbl: "Native English, French, Arabic RTL, Spanish & German",
      proof_3_val: "0 servers",
      proof_3_lbl: "Your ledger stays private on your device",
      proof_4_val: "16 KB ready",
      proof_4_lbl: "Engineered for Android 16 & modern devices",
      sec_features_title: "Built for daily life, not spreadsheets.",
      sec_features_desc:
        "Most finance apps feel overwhelming after week one. MoneyGo strips away friction so tracking stays effortless.",
      f1_title: "Three taps from pocket to logged.",
      f1_body:
        "Open Add Expense and your large amount display, built-in tactile numpad, and smart category chips appear immediately. No waiting for keyboards or slow menus.",
      f1_b1: "Instant math keypad (+, -, clean decimal support)",
      f1_b2: "Multi-currency wallets with live and manual exchange rates",
      f1_b3: "Home-screen widgets & Quick Settings tile for instant logging",
      f2_title: "Money Diary tells the story behind your balance.",
      f2_body:
        "Instead of drowning you in complex wall-street charts, MoneyGo groups expenses day by day and explains top spending drivers locally on your phone.",
      f2_b1: "Local rule-based insights highlight budget risks early",
      f2_b2: "Previous-month comparisons across weekly, monthly & yearly views",
      f2_b3: "One-tap privacy-safe text review ready to share without leaking balances",
      f3_title: "Savings Goals, Budget Guard & full local ownership.",
      f3_body:
        "Set dedicated jars for your emergency fund or upcoming trip, configure alerts at 70%, 80%, or 90% of any budget, and export clean CSV or ZIP archives anytime.",
      f3_b1: "Custom recurring bills & subscriptions reminders",
      f3_b2: "Biometric lock & one-tap hide balances on Home",
      f3_b3: "Zero account signup required — works offline anywhere",
      diary_today: "Today",
      diary_yesterday: "Yesterday",
      diary_food: "Food",
      diary_transport: "Transport",
      diary_shopping: "Shopping",
      calc_title: "How much silently slips away each year?",
      calc_desc:
        "Tiny untracked coffees, impulse delivery fees, and forgotten subscriptions add up quietly. Slide to estimate what clarity puts back in your pocket.",
      calc_daily_lbl: "Daily small untracked spending",
      calc_subs_lbl: "Unused subscriptions / monthly leaks",
      calc_out_label: "Estimated annual savings potential",
      calc_cta: "Start tracking with MoneyGo",
      plans_title: "Everything you need to start, free forever.",
      plans_desc:
        "All core budgeting, wallets, Money Diary, and offline privacy features work free. Upgrade to MoneyGo Premium whenever you want zero ads and full exports.",
      tbl_feature: "Capability",
      tbl_free: "MoneyGo Free",
      tbl_pro: "MoneyGo Premium",
      row1_f: "3-second expense, income & transfer logging",
      row1_free: "Unlimited",
      row1_pro: "Unlimited",
      row2_f: "Money Diary & Where Did My Money Go insights",
      row2_free: "Included",
      row2_pro: "Included + Deep Comparisons",
      row3_f: "Wallets, Budgets & Savings Goals",
      row3_free: "Core limits",
      row3_pro: "Unlimited wallets, goals & custom categories",
      row4_f: "Ads & privacy experience",
      row4_free: "Non-intrusive, consent-based (or 24h Rewarded Ad-Free)",
      row4_pro: "100% Ad-Free everywhere",
      row5_f: "Full CSV / ZIP & Financial Reports Export",
      row5_free: "ZIP Backup",
      row5_pro: "Full CSV + Advanced Reports",
      faq_title: "Common questions before you install",
      q1: "Do I need to link my bank account or create a cloud profile?",
      a1: "No. MoneyGo is built offline-first. You never share bank passwords or register an account—everything is stored safely on your Android phone.",
      q2: "Which currencies and languages are supported?",
      a2: "MoneyGo supports world currencies (EUR, USD, DZD, GBP, SAR, AED, MAD, JPY, and more) with custom exchange rates and full localization in English, French, Arabic (full RTL), Spanish, and German.",
      q3: "How does MoneyGo make money without annoying users?",
      a3: "Ads never appear during transaction entry or budget editing. Free users can also watch one optional short video for a 24-hour ad-free pass, or subscribe to MoneyGo Premium monthly/yearly on Google Play.",
      q4: "Can I export or erase all my data anytime?",
      a4: "Yes. Export your full ledger to CSV or ZIP backup, or permanently delete all local data in one tap under Profile → Privacy & Data.",
      banner_title: "Ready to know where your money goes?",
      banner_desc: "Install MoneyGo on Android and log your first expense in under 5 seconds.",
      footer_product: "Product",
      footer_legal: "Compliance & Trust",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Service",
      footer_delete: "Data Deletion",
      footer_support: "Help & Support",
      footer_copy: "© 2026 MoneyGo • Crafted by Youcef Boudjenah",
      modal_title: "Install MoneyGo on Android",
      modal_desc: "Scan this QR code with your phone camera to download MoneyGo-v1.0.0.apk directly (Google Play coming soon).",
      modal_open: "Download APK",
      modal_copy: "Copy Link",
      modal_copied: "Copied!",
      cat_food: "Food",
      cat_coffee: "Coffee",
      cat_transport: "Transport",
      cat_shopping: "Shopping",
      step_badge: "Verified Signed APK • v1.0.0 (15.8 MB)",
      step1_txt: "Tap Download APK to save MoneyGo-v1.0.0.apk",
      step2_txt: "Open the file and allow install from browser once",
      step3_txt: "Launch MoneyGo offline — zero login needed",
      sticky_sub: "15.8 MB • Offline & Free",
      sim_saved_toast: "Saved in 0.3s! Budget updated.",
      download_toast: "Downloading MoneyGo-v1.0.0.apk (15.8 MB) — tap the file when done to install.",
    },
    fr: {
      nav_features: "Fonctionnalités",
      nav_calculator: "Calculateur",
      nav_plans: "Gratuit vs Pro",
      nav_faq: "FAQ",
      nav_get_app: "Télécharger APK",
      hero_title: "Voyez où part votre argent en quelques secondes.",
      hero_lead:
        "Enregistrez une dépense en 3 secondes, obtenez des réponses claires à « Où est passé mon argent ? » et atteignez vos objectifs d'épargne — 100 % hors ligne sur Android.",
      cta_get_it: "Installation directe • v1.0.0 (15,8 Mo)",
      cta_google_play: "Télécharger l'APK Android",
      cta_qr: "Scanner le QR Code",
      install_note: "Ouvrez l'APK téléchargé puis autorisez l'installation • Google Play bientôt disponible",
      trust_offline: "100 % hors ligne • Aucun mot de passe bancaire",
      trust_langs: "FR • EN • AR (RTL) • ES • DE",
      trust_size: "Android 9+ • APK signé 15,8 Mo",
      sim_spent_month: "Dépensé ce mois-ci",
      sim_budget_left: "restant sur le budget",
      sim_quicklog_title: "Testez la saisie en 3 secondes ici :",
      sim_save_btn: "Ajouter",
      sim_recent_title: "Activité récente",
      sim_tab_home: "Accueil",
      sim_tab_diary: "Journal",
      sim_tab_goals: "Objectifs",
      sim_goal_name: "Fonds d'urgence",
      sim_goal_add: "Alimenter",
      sim_caption: "Aperçu interactif — touchez une catégorie ou ajoutez une dépense pour voir le budget et les analyses changer en direct.",
      proof_1_val: "3 sec",
      proof_1_lbl: "Pavé numérique tactile intégré",
      proof_2_val: "5 langues",
      proof_2_lbl: "Français, Anglais, Arabe RTL, Espagnol et Allemand",
      proof_3_val: "0 serveur",
      proof_3_lbl: "Vos données financières restent sur votre téléphone",
      proof_4_val: "Android 16",
      proof_4_lbl: "Optimisé pour les derniers appareils et tablettes",
      sec_features_title: "Conçu pour le quotidien, pas pour les tableurs.",
      sec_features_desc:
        "La plupart des applications financières fatiguent après une semaine. MoneyGo supprime chaque friction.",
      f1_title: "Trois appuis entre votre poche et votre suivi.",
      f1_body:
        "Ouvrez Ajouter une dépense : montant géant, pavé numérique tactile et catégories rapides apparaissent immédiatement.",
      f1_b1: "Calculatrice intégrée (+, -, décimales exactes)",
      f1_b2: "Portefeuilles multi-devises avec taux automatiques ou manuels",
      f1_b3: "Widgets d'écran d'accueil et raccourci rapide",
      f2_title: "Money Diary raconte l'histoire de votre solde.",
      f2_body:
        "Au lieu de graphiques compliqués, MoneyGo regroupe vos achats jour par jour et explique vos postes principaux localement.",
      f2_b1: "Alertes locales avant de dépasser un budget",
      f2_b2: "Comparaison avec le mois précédent (semaine, mois, année)",
      f2_b3: "Partage de résumé sans exposer vos soldes sensibles",
      f3_title: "Objectifs d'épargne, Garde-budget et contrôle total.",
      f3_body:
        "Créez des cagnottes dédiées, activez les alertes à 70 %, 80 % ou 90 % du budget et exportez vos archives CSV ou ZIP à tout moment.",
      f3_b1: "Suivi des factures et abonnements récurrents",
      f3_b2: "Verrouillage biométrique et masquage des soldes en un clic",
      f3_b3: "Aucune inscription requise — fonctionne partout hors ligne",
      diary_today: "Aujourd'hui",
      diary_yesterday: "Hier",
      diary_food: "Alimentation",
      diary_transport: "Transport",
      diary_shopping: "Achats",
      calc_title: "Combien s'échappe discrètement chaque année ?",
      calc_desc:
        "Petits achats non suivis et abonnements oubliés s'accumulent vite. Estimez ce que la visibilité vous fait économiser.",
      calc_daily_lbl: "Petites dépenses quotidiennes non suivies",
      calc_subs_lbl: "Abonnements / fuites mensuelles évitables",
      calc_out_label: "Potentiel d'épargne annuel estimé",
      calc_cta: "Commencer avec MoneyGo",
      plans_title: "Tout l'essentiel gratuit, pour toujours.",
      plans_desc:
        "La saisie, les budgets, le Money Diary et le stockage hors ligne sont gratuits. Passez à Premium pour supprimer toute publicité et débloquer tous les exports.",
      tbl_feature: "Fonction",
      tbl_free: "MoneyGo Gratuit",
      tbl_pro: "MoneyGo Premium",
      row1_f: "Saisie dépenses, revenus et transferts en 3 s",
      row1_free: "Illimitée",
      row1_pro: "Illimitée",
      row2_f: "Money Diary & analyses locales",
      row2_free: "Inclus",
      row2_pro: "Inclus + Comparaisons avancées",
      row3_f: "Portefeuilles, Budgets & Objectifs",
      row3_free: "Limites de base",
      row3_pro: "Portefeuilles et objectifs illimités",
      row4_f: "Expérience publicitaire",
      row4_free: "Discrète (ou 24h sans pub via vidéo optionnelle)",
      row4_pro: "100 % sans publicité",
      row5_f: "Export CSV / ZIP & rapports",
      row5_free: "Sauvegarde ZIP",
      row5_pro: "Export CSV complet + Rapports avancés",
      faq_title: "Questions fréquentes avant l'installation",
      q1: "Dois-je lier ma banque ou créer un compte ?",
      a1: "Non. MoneyGo fonctionne hors ligne : aucun identifiant bancaire ni compte cloud requis.",
      q2: "Quelles devises et langues sont prises en charge ?",
      a2: "EUR, USD, DZD, GBP, MAD, SAR, etc. avec taux de change manuels et interface complète en français, anglais, arabe (RTL), espagnol et allemand.",
      q3: "Les publicités sont-elles gênantes ?",
      a3: "Jamais pendant la saisie ou la modification de budget. Vous pouvez aussi activer un pass 24h sans pub ou choisir MoneyGo Premium.",
      q4: "Puis-je exporter ou supprimer mes données ?",
      a4: "Oui, à tout moment depuis Profil → Confidentialité et données (export CSV/ZIP ou suppression complète en un clic).",
      banner_title: "Prêt à savoir où va votre argent ?",
      banner_desc: "Installez MoneyGo sur Android et saisissez votre première dépense en moins de 5 secondes.",
      footer_product: "Produit",
      footer_legal: "Conformité et aide",
      footer_privacy: "Confidentialité",
      footer_terms: "Conditions d'utilisation",
      footer_delete: "Suppression des données",
      footer_support: "Aide et support",
      footer_copy: "© 2026 MoneyGo • Créé par Youcef Boudjenah",
      modal_title: "Installer MoneyGo sur Android",
      modal_desc: "Scannez ce QR code pour télécharger MoneyGo-v1.0.0.apk directement (bientôt sur Google Play).",
      modal_open: "Télécharger APK",
      modal_copy: "Copier le lien",
      modal_copied: "Copié !",
      cat_food: "Repas",
      cat_coffee: "Café",
      cat_transport: "Transport",
      cat_shopping: "Achats",
      step_badge: "APK signé et vérifié • v1.0.0 (15,8 Mo)",
      step1_txt: "Touchez Télécharger APK pour enregistrer MoneyGo-v1.0.0.apk",
      step2_txt: "Ouvrez le fichier et autorisez l'installation depuis le navigateur",
      step3_txt: "Lancez MoneyGo hors ligne — sans compte requis",
      sticky_sub: "15,8 Mo • Hors ligne & Gratuit",
      sim_saved_toast: "Enregistré en 0,3 s ! Budget mis à jour.",
      download_toast: "Téléchargement de MoneyGo-v1.0.0.apk (15,8 Mo) — ouvrez le fichier pour installer.",
    },
    ar: {
      nav_features: "المميزات",
      nav_calculator: "حاسبة التوفير",
      nav_plans: "مجاني وبريميوم",
      nav_faq: "الأسئلة",
      nav_get_app: "تحميل APK",
      hero_title: "اعرف أين يذهب كل قرش في ثوانٍ.",
      hero_lead:
        "سجّل مصروفك في 3 ثوانٍ، احصل على إجابات واضحة لسؤال «أين ذهبت أموالي؟»، وحقّق أهداف ادخارك — بخصوصية كاملة دون اتصال بالإنترنت.",
      cta_get_it: "تحميل مباشر • v1.0.0 (15.8 MB)",
      cta_google_play: "تحميل تطبيق أندرويد APK",
      cta_qr: "مسح رمز QR بالهاتف",
      install_note: "افتح ملف APK بعد التحميل واسمح بالتثبيت مرة واحدة • قريباً على Google Play",
      trust_offline: "100% محلي دون اتصال • بدون ربط بنكي",
      trust_langs: "العربية (RTL) • الإنجليزية • الفرنسية • الإسبانية • الألمانية",
      trust_size: "Android 9+ • ملف APK موثق 15.8 MB",
      sim_spent_month: "المصروف هذا الشهر",
      sim_budget_left: "متبقي من الميزانية",
      sim_quicklog_title: "جرّب تسجيل مصروف في 3 ثوانٍ هنا:",
      sim_save_btn: "حفظ المصروف",
      sim_recent_title: "أحدث المعاملات",
      sim_tab_home: "الرئيسية",
      sim_tab_diary: "اليوميات",
      sim_tab_goals: "الأهداف",
      sim_goal_name: "صندوق الطوارئ",
      sim_goal_add: "إضافة دفعة",
      sim_caption: "معاينة تفاعلية — اختر تصنيفاً أو أضف مصروفاً لتشاهد الميزانية والتحليل يتحدثان فوراً.",
      proof_1_val: "3 ثوانٍ",
      proof_1_lbl: "لوحة أرقام مدمجة للتسجيل الفوري",
      proof_2_val: "5 لغات",
      proof_2_lbl: "العربية الكاملة من اليمين لليسار مع 4 لغات عالمية",
      proof_3_val: "0 خوادم",
      proof_3_lbl: "بياناتك المالية تبقى محلياً على هاتفك فقط",
      proof_4_val: "Android 16",
      proof_4_lbl: "متوافق مع أحدث الأجهزة ومعايير Google Play",
      sec_features_title: "مصمم لحياتك اليومية، لا لجداول البيانات المعقدة.",
      sec_features_desc:
        "معظم تطبيقات المصاريف تسبب الملل خلال أسبوع. MoneyGo يزيل التعقيد لتصبح المتابعة عادة سهلة.",
      f1_title: "ثلاث لمسات فقط من جيبك إلى السجل.",
      f1_b1: "آلة حاسبة سريعة مدمجة (+ و - والكسور)",
      f1_b2: "محافظ متعددة العملات مع أسعار صرف تلقائية ويدوية",
      f1_b3: "ودجت للشاشة الرئيسية واختصار سريع من شريط الإشعارات",
      f1_body:
        "افتح شاشة إضافة المصروف لتجد الأرقام الكبيرة ولوحة المفاتيح المدمجة وأزرار التصنيفات جاهزة أمامك فوراً.",
      f2_title: "يوميّات المال تشرح لك القصة وراء رصيدك.",
      f2_b1: "تحليلات ذكية محلية تنبّهك قبل تجاوز الميزانية",
      f2_b2: "مقارنة مع الشهر السابق عبر عرض أسبوعي وشهري وسنوي",
      f2_b3: "مشاركة ملخص مالي آمن دون كشف الأرصدة الحساسة",
      f2_body:
        "بدلاً من الرسوم البيانية المربكة، يرتب MoneyGo مصروفاتك يومياً ويخبرك بأكثر الفئات استهلاكاً لمالك.",
      f3_title: "أهداف الادخار، حارس الميزانية، وملكية كاملة لبياناتك.",
      f3_b1: "تذكير بالفواتير والاشتراكات الشهرية المتكررة",
      f3_b2: "قفل بالبصمة وإخفاء الأرصدة بنقرة واحدة",
      f3_b3: "بدون إنشاء حساب — يعمل دون إنترنت في أي مكان",
      f3_body:
        "أنشئ حصالات لأهدافك، فعّل تنبيهات 70% و80% و90% من الميزانية، وصدّر نسخاً احتياطية بصيغة CSV أو ZIP في أي وقت.",
      diary_today: "اليوم",
      diary_yesterday: "أمس",
      diary_food: "الطعام",
      diary_transport: "المواصلات",
      diary_shopping: "التسوق",
      calc_title: "كم يتسرب من مالك بصمت كل عام؟",
      calc_desc:
        "المصاريف الصغيرة اليومية والاشتراكات المنسية تتراكم بسرعة. حرّك المؤشر لتعرف كم يمكنك توفيره.",
      calc_daily_lbl: "مصروفات يومية صغيرة غير متابعة",
      calc_subs_lbl: "اشتراكات أو مصاريف شهرية يمكن تقليصها",
      calc_out_label: "إجمالي التوفير السنوي المتوقع",
      calc_cta: "ابدأ التتبع مع MoneyGo",
      plans_title: "كل الأساسيات مجانية للأبد.",
      plans_desc:
        "تسجيل المعاملات والميزانيات ويوميات المال والخصوصية المحلية كلها مجانية. يمكنك الترقية إلى بريميوم لإزالة الإعلانات وفتح جميع التقارير.",
      tbl_feature: "الميزة",
      tbl_free: "MoneyGo مجاني",
      tbl_pro: "MoneyGo بريميوم",
      row1_f: "تسجيل المصاريف والدخل والتحويلات في 3 ثوانٍ",
      row1_free: "غير محدود",
      row1_pro: "غير محدود",
      row2_f: "يوميات المال وتحليل أين ذهبت أموالي",
      row2_free: "مشمول",
      row2_pro: "مشمول + مقارنات متقدمة",
      row3_f: "المحافظ والميزانيات وأهداف الادخار",
      row3_free: "حدود أساسية",
      row3_pro: "محافظ وأهداف وتصنيفات غير محدودة",
      row4_f: "الإعلانات والخصوصية",
      row4_free: "غير مزعجة (أو 24 ساعة بدون إعلانات بمشاهدة فيديو اختياري)",
      row4_pro: "بدون إعلانات تماماً",
      row5_f: "تصدير CSV / ZIP والتقارير",
      row5_free: "نسخ احتياطي ZIP",
      row5_pro: "تصدير CSV كامل + تقارير متقدمة",
      faq_title: "أسئلة شائعة قبل التثبيت",
      q1: "هل أحتاج لربط حسابي البنكي أو التسجيل بحساب سحابي؟",
      a1: "لا إطلاقاً. MoneyGo يعمل محلياً دون اتصال بالإنترنت، ولا يطلب كلمات مرور بنكية أو إنشاء حساب.",
      q2: "ما العملات واللغات المدعومة؟",
      a2: "يدعم الدينار الجزائري واليورو والدولار والريال والدرهم ومعظم عملات العالم، مع واجهة عربية كاملة من اليمين لليسار إضافة للفرنسية والإنجليزية والإسبانية والألمانية.",
      q3: "كيف تبقى الإعلانات غير مزعجة؟",
      a3: "لا تظهر الإعلانات أبداً أثناء تسجيل المصاريف أو تعديل الميزانيات، ويمكنك تفعيل 24 ساعة بدون إعلانات اختيارياً أو الاشتراك في بريميوم.",
      q4: "هل يمكنني تصدير أو حذف بياناتي بالكامل؟",
      a4: "نعم. يمكنك تصدير سجلّك إلى CSV/ZIP أو مسح كل البيانات بلمسة واحدة من الملف الشخصي ← الخصوصية والبيانات.",
      banner_title: "جاهز لتعرف أين يذهب مالك؟",
      banner_desc: "ثبّت MoneyGo على أندرويد وسجّل أول مصروف لك في أقل من 5 ثوانٍ.",
      footer_product: "المنتج",
      footer_legal: "الخصوصية والدعم",
      footer_privacy: "سياسة الخصوصية",
      footer_terms: "شروط الاستخدام",
      footer_delete: "حذف البيانات",
      footer_support: "المساعدة والدعم",
      footer_copy: "© 2026 MoneyGo • تطوير يوسف بوجناح",
      modal_title: "تثبيت MoneyGo على أندرويد",
      modal_desc: "وجّه كاميرا هاتفك نحو الرمز لتحميل ملف MoneyGo-v1.0.0.apk مباشرة (قريباً على Google Play).",
      modal_open: "تحميل APK",
      modal_copy: "نسخ الرابط",
      modal_copied: "تم النسخ!",
      cat_food: "طعام",
      cat_coffee: "قهوة",
      cat_transport: "مواصلات",
      cat_shopping: "تسوق",
      step_badge: "ملف APK موثق وموقع • v1.0.0 (15.8 MB)",
      step1_txt: "اضغط تحميل APK لحفظ ملف MoneyGo-v1.0.0.apk",
      step2_txt: "افتح الملف واسمح بالتثبيت من المتصفح مرة واحدة",
      step3_txt: "ابدأ استخدام MoneyGo دون إنترنت وبدون تسجيل دخول",
      sticky_sub: "15.8 MB • مجاني ودون اتصال",
      sim_saved_toast: "تم الحفظ في 0.3 ثانية! تم تحديث الميزانية.",
      download_toast: "جاري تحميل MoneyGo-v1.0.0.apk (15.8 MB) — افتح الملف بعد الاكتمال للتثبيت.",
    },
  };

  const CURRENCIES = {
    EUR: { symbol: "€", scale: 1, budget: 1500 },
    USD: { symbol: "$", scale: 1.08, budget: 1620 },
    DZD: { symbol: "DZD", scale: 145, budget: 217500 },
  };

  const state = {
    lang: localStorage.getItem("moneygo_lang") || "en",
    theme:
      localStorage.getItem("moneygo_theme") ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    currency: "EUR",
    simTab: "home",
    selectedCat: "food",
    goalEur: 1420,
    goalTargetEur: 2500,
    txs: [
      { id: 1, cat: "food", names: { en: "Organic Market", fr: "Marché bio", ar: "سوق عضوي" }, baseEur: 42.5, day: "Today" },
      { id: 2, cat: "coffee", names: { en: "Morning Espresso", fr: "Café du matin", ar: "قهوة الصباح" }, baseEur: 3.8, day: "Today" },
      { id: 3, cat: "transport", names: { en: "City Metro Pass", fr: "Pass métro", ar: "بطاقة الميترو" }, baseEur: 28.0, day: "Yesterday" },
      { id: 4, cat: "food", names: { en: "Fresh Bakery & Lunch", fr: "Boulangerie & déjeuner", ar: "مخبز وغداء" }, baseEur: 19.4, day: "Yesterday" },
      { id: 5, cat: "shopping", names: { en: "Home Essentials", fr: "Achats maison", ar: "مستلزمات المنزل" }, baseEur: 64.0, day: "Yesterday" },
    ],
  };

  function txTitle(tx) {
    if (tx.names) return tx.names[state.lang] || tx.names.en;
    return tx.name || "";
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function formatMoney(eurAmount) {
    const cfg = CURRENCIES[state.currency];
    const scaled = eurAmount * cfg.scale;
    const digits = state.currency === "DZD" ? 0 : 2;
    const formatted = scaled.toLocaleString(state.lang === "ar" ? "ar-DZ" : undefined, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    return state.currency === "DZD" ? `${formatted} DZD` : `${cfg.symbol}${formatted}`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(state.theme === "dark"));
      themeBtn.innerHTML =
        state.theme === "dark"
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll(".compare-table tbody tr").forEach((tr) => {
      const cells = tr.querySelectorAll("td");
      if (cells[1]) cells[1].setAttribute("data-label", t("tbl_free"));
      if (cells[2]) cells[2].setAttribute("data-label", t("tbl_pro"));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });

    renderSimulator();
    updateCalculator();
  }

  let simToastTimer = null;
  function showSimToast(msg) {
    const el = document.getElementById("simToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(simToastTimer);
    simToastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  let dlToastTimer = null;
  function showDownloadToast() {
    const el = document.getElementById("downloadToast");
    if (!el) return;
    el.textContent = t("download_toast");
    el.classList.add("show");
    clearTimeout(dlToastTimer);
    dlToastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  function catLabel(cat) {
    return t("cat_" + cat);
  }

  function renderSimulator(animateTab = false) {
    const bodyEl = document.getElementById("simBody");
    if (!bodyEl) return;
    if (animateTab) {
      bodyEl.classList.remove("sim-pane-enter");
      void bodyEl.offsetWidth;
      bodyEl.classList.add("sim-pane-enter");
    }

    const totalBaseEur = 540 + state.txs.reduce((sum, tx) => sum + tx.baseEur, 0);
    const budgetEur = 1500;
    const pct = Math.min(100, Math.round((totalBaseEur / budgetEur) * 100));
    const remainingEur = Math.max(0, budgetEur - totalBaseEur);

    // Real category breakdown from transactions array
    const byCat = { food: 210, shopping: 165, transport: 110, coffee: 55 };
    state.txs.forEach((tx) => {
      byCat[tx.cat] = (byCat[tx.cat] || 0) + tx.baseEur;
    });
    const topCatEntry = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
    const topSharePct = Math.round((topCatEntry[1] / totalBaseEur) * 100);

    const insightText =
      state.lang === "fr"
        ? `${catLabel(topCatEntry[0])} représente ${topSharePct} % de vos dépenses ce mois-ci.`
        : state.lang === "ar"
        ? `يمثّل ${catLabel(topCatEntry[0])} نسبة ${topSharePct}% من إنفاقك هذا الشهر.`
        : `${catLabel(topCatEntry[0])} represented ${topSharePct}% of your spending this month.`;

    document.querySelectorAll(".curr-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-curr") === state.currency);
    });
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-sim-tab") === state.simTab);
    });

    if (state.simTab === "home") {
      bodyEl.innerHTML = `
        <div class="sim-hero-card">
          <div class="sim-hero-row">
            <span class="sim-caption">${t("sim_spent_month")}</span>
            <span class="sim-caption tnum">${pct}%</span>
          </div>
          <div class="sim-spent tnum">${formatMoney(totalBaseEur)}</div>
          <div class="sim-progress-track"><div class="sim-progress-fill" style="width:${pct}%"></div></div>
          <div class="sim-hero-foot">
            <span class="tnum">${formatMoney(remainingEur)} ${t("sim_budget_left")}</span>
            <span class="tnum">${formatMoney(budgetEur)}</span>
          </div>
        </div>
        <div class="sim-insight">${insightText}</div>
        <div class="sim-quicklog">
          <p class="sim-quicklog-title">${t("sim_quicklog_title")}</p>
          <div class="cat-pills">
            ${["food", "coffee", "transport", "shopping"]
              .map(
                (c) =>
                  `<button type="button" class="cat-pill ${state.selectedCat === c ? "active" : ""}" data-pick-cat="${c}">${catLabel(c)}</button>`
              )
              .join("")}
          </div>
          <div class="quicklog-row">
            <input id="simAmountInput" class="quicklog-input tnum" type="number" min="1" step="0.5" value="14.50" aria-label="Expense amount" />
            <button id="simAddBtn" type="button" class="quicklog-save">${t("sim_save_btn")}</button>
          </div>
        </div>
        <div class="sim-list">
          ${state.txs
            .slice(0, 2)
            .map(
              (tx) => `
            <div class="sim-tx">
              <div class="sim-tx-meta">
                <span class="sim-tx-name">${txTitle(tx)}</span>
                <span class="sim-tx-sub">${catLabel(tx.cat)}</span>
              </div>
              <span class="sim-tx-amount tnum">-${formatMoney(tx.baseEur)}</span>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (state.simTab === "diary") {
      const todayTxs = state.txs.filter((tx) => tx.day === "Today");
      const yestTxs = state.txs.filter((tx) => tx.day !== "Today");
      bodyEl.innerHTML = `
        <div class="sim-insight">${insightText}</div>
        <div class="sim-list">
          <div class="sim-tx" style="background:var(--surface-subtle);font-weight:700;">
            <span>${t("diary_today")}</span>
            <span class="tnum">${formatMoney(todayTxs.reduce((s, x) => s + x.baseEur, 0))}</span>
          </div>
          ${todayTxs
            .map(
              (tx) => `
            <div class="sim-tx">
              <div class="sim-tx-meta">
                <span class="sim-tx-name">${txTitle(tx)}</span>
                <span class="sim-tx-sub">${catLabel(tx.cat)}</span>
              </div>
              <span class="sim-tx-amount tnum">-${formatMoney(tx.baseEur)}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="sim-list">
          <div class="sim-tx" style="background:var(--surface-subtle);font-weight:700;">
            <span>${t("diary_yesterday")}</span>
            <span class="tnum">${formatMoney(yestTxs.reduce((s, x) => s + x.baseEur, 0))}</span>
          </div>
          ${yestTxs
            .map(
              (tx) => `
            <div class="sim-tx">
              <div class="sim-tx-meta">
                <span class="sim-tx-name">${txTitle(tx)}</span>
                <span class="sim-tx-sub">${catLabel(tx.cat)}</span>
              </div>
              <span class="sim-tx-amount tnum">-${formatMoney(tx.baseEur)}</span>
            </div>`
            )
            .join("")}
        </div>`;
    } else {
      const goalPct = Math.min(100, Math.round((state.goalEur / state.goalTargetEur) * 100));
      bodyEl.innerHTML = `
        <div class="sim-hero-card">
          <span class="sim-caption">${t("sim_tab_goals")}</span>
          <div class="sim-spent tnum">${formatMoney(state.goalEur)}</div>
          <div class="sim-hero-foot">
            <span>${goalPct}%</span>
            <span class="tnum">${formatMoney(state.goalTargetEur)}</span>
          </div>
        </div>
        <div class="sim-goal-card">
          <div class="sim-goal-top">
            <strong>${t("sim_goal_name")}</strong>
            <span class="tnum">${goalPct}%</span>
          </div>
          <div class="sim-goal-bar"><div class="sim-goal-fill" style="width:${goalPct}%"></div></div>
          <button id="simGoalTopUp" type="button" class="quicklog-save" style="width:100%">+ ${formatMoney(50)} • ${t("sim_goal_add")}</button>
        </div>
        <div class="sim-insight">${insightText}</div>`;
    }
  }

  function updateCalculator() {
    const dailySlider = document.getElementById("dailyLeakSlider");
    const subsSlider = document.getElementById("subsLeakSlider");
    const dailyOut = document.getElementById("dailyLeakVal");
    const subsOut = document.getElementById("subsLeakVal");
    const totalOut = document.getElementById("annualLeakVal");
    if (!dailySlider || !subsSlider || !totalOut) return;

    const daily = Number(dailySlider.value);
    const subs = Number(subsSlider.value);
    const annual = daily * 365 + subs * 12;

    if (dailyOut) dailyOut.textContent = formatMoney(daily);
    if (subsOut) subsOut.textContent = formatMoney(subs);
    totalOut.textContent = formatMoney(annual);

    const calcCta = document.getElementById("calcCtaBtn");
    if (calcCta) {
      const formattedAnnual = formatMoney(annual);
      calcCta.textContent =
        state.lang === "fr"
          ? `Économisez ${formattedAnnual}/an — Télécharger APK`
          : state.lang === "ar"
          ? `وفّر ${formattedAnnual}/سنة — حمّل APK`
          : `Keep ${formattedAnnual}/yr — Download APK`;
    }
  }

  function renderQrSvg() {
    const box = document.getElementById("qrContainer");
    if (!box) return;
    const size = QR_ROWS.length;
    const quiet = 2;
    const view = size + quiet * 2;
    let paths = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (QR_ROWS[r][c] === "1") {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    box.innerHTML = `<svg viewBox="0 0 ${view} ${view}" role="img" aria-label="QR Code to download MoneyGo Android APK"><rect width="${view}" height="${view}" fill="#ffffff"/><path d="${paths}" fill="#152B3C"/></svg>`;
  }

  function initEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        state.lang = langBtn.getAttribute("data-lang") || "en";
        localStorage.setItem("moneygo_lang", state.lang);
        applyTranslations();
        return;
      }

      if (e.target.closest("#themeToggle")) {
        state.theme = state.theme === "dark" ? "light" : "dark";
        localStorage.setItem("moneygo_theme", state.theme);
        applyTheme();
        return;
      }

      const currBtn = e.target.closest(".curr-btn");
      if (currBtn) {
        state.currency = currBtn.getAttribute("data-curr") || "EUR";
        renderSimulator();
        updateCalculator();
        return;
      }

      const dockBtn = e.target.closest(".dock-btn");
      if (dockBtn) {
        state.simTab = dockBtn.getAttribute("data-sim-tab") || "home";
        renderSimulator(true);
        return;
      }

      const catPill = e.target.closest("[data-pick-cat]");
      if (catPill) {
        state.selectedCat = catPill.getAttribute("data-pick-cat") || "food";
        renderSimulator();
        return;
      }

      if (e.target.closest("#simAddBtn")) {
        const input = document.getElementById("simAmountInput");
        const raw = Number(input ? input.value : 14.5);
        const amountEur = Math.max(0.5, isFinite(raw) ? raw / CURRENCIES[state.currency].scale : 10);
        const namesByCat = {
          food: { en: "Quick Lunch", fr: "Déjeuner rapide", ar: "غداء سريع" },
          coffee: { en: "Coffee Break", fr: "Pause café", ar: "قهوة سريعة" },
          transport: { en: "City Ride", fr: "Trajet ville", ar: "تنقل يومي" },
          shopping: { en: "Store Run", fr: "Achats divers", ar: "مشتريات" },
        };
        state.txs.unshift({
          id: Date.now(),
          cat: state.selectedCat,
          names: namesByCat[state.selectedCat] || { en: "Expense", fr: "Dépense", ar: "مصروف" },
          baseEur: amountEur,
          day: "Today",
        });
        renderSimulator();
        showSimToast(t("sim_saved_toast"));
        return;
      }

      if (e.target.closest("#simGoalTopUp")) {
        state.goalEur = Math.min(state.goalTargetEur, state.goalEur + 50);
        renderSimulator();
        showSimToast(t("sim_saved_toast"));
        return;
      }

      if (e.target.closest("#dismissStickyBar")) {
        state.stickyDismissed = true;
        const bar = document.getElementById("stickyInstallBar");
        if (bar) bar.classList.remove("visible");
        return;
      }

      if (e.target.closest(".apk-dl")) {
        showDownloadToast();
        return;
      }

      if (e.target.closest("#openQrModal") || e.target.closest("#openQrModalFooter")) {
        const modal = document.getElementById("qrModal");
        if (modal) modal.classList.add("open");
        return;
      }

      if (e.target.closest("#closeQrModal") || e.target.id === "qrModal") {
        const modal = document.getElementById("qrModal");
        if (modal) modal.classList.remove("open");
        return;
      }

      if (e.target.closest("#copyPlayLink")) {
        const btn = document.getElementById("copyPlayLink");
        if (navigator.clipboard) {
          navigator.clipboard.writeText(APK_DOWNLOAD_URL).catch(() => {});
        }
        if (btn) {
          btn.textContent = t("modal_copied");
          setTimeout(() => {
            btn.textContent = t("modal_copy");
          }, 1800);
        }
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "dailyLeakSlider" || e.target.id === "subsLeakSlider") {
        updateCalculator();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modal = document.getElementById("qrModal");
        if (modal) modal.classList.remove("open");
      }
    });
  }

  function initRevealAndStickyBar() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }

    const bar = document.getElementById("stickyInstallBar");
    if (bar) {
      const updateBar = () => {
        if (state.stickyDismissed) return;
        bar.classList.toggle("visible", window.scrollY > 420);
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    renderQrSvg();
    applyTranslations();
    initEvents();
    initRevealAndStickyBar();
  });
})();
