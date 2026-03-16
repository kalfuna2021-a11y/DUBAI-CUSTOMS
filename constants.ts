
import { PersonaType, Language, PersonaExtended, Country, ServiceDetail, CustomsPolicy, KnowledgeCase, TariffItem, GuideSection, CustomsNotice, CustomsProcedure, WarehouseRecord, GoldWarehouseRecord, WarehouseHistoryEntry, CustomsFee } from './types';

// Fix: Exporting PersonaExtended so components can import it from constants
export type { PersonaExtended };

export const APP_NAME = "المستشار الذكي";
export const APP_NAME_EN = "Smart Advisor (SAND)";
export const APP_TAGLINE = "المستشار الذكي - ريادة جمركية بمعايير عالمية";
export const APP_TAGLINE_EN = "Smart Advisor - Pioneering Customs Excellence";

export const COLORS = {
  NAVY: '#0B2C3D',
  TURQUOISE: '#1FA4A9',
  LIGHT_GRAY: '#F2F4F6',
  WHITE: '#FFFFFF',
  GOLD: '#C9A24D',
  EMERGENCY_RED: '#A11A1B'
};

export const APP_LOGO = "https://www.dubaicustoms.gov.ae/en/PublishingImages/DubaiCustomsLogo.png"; 

const SAIF_AVATAR = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"; 
const SARA_AVATAR = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"; 

export const TRANSLATIONS = {
  [Language.AR]: {
    switchLanguage: "English",
    controlHub: "مركز العمليات",
    activeAdvisor: "المستشار النشط",
    fieldCall: "اتصال ميداني مؤمن",
    tasks: "مهام ميدانية مقترحة",
    askAdvisor: "اسأل المستشار عن أي إجراء جمركي...",
    searchHint: "ابحث سريعاً في المنظومة...",
    voiceActive: "الصوت نشط",
    voiceMute: "الصوت صامت",
    analyzing: "جاري تحليل بيانات الاستشارة...",
    useful: "مفيد",
    notUseful: "غير مفيد",
    exportPdf: "تصدير التقرير (PDF)",
    importer: "المستورد",
    declaration: "البيان الجمركي",
    quickAccess: "بوابة الوصول السريع",
    aiSovereign: "الذكاء الاصطناعي السيادي لدعم موظفي جمارك دبي",
    rightsReserved: "© 2025 كافة الحقوق محفوظة. نظام داخلي مؤمن لحكومة دبي.",
    systemStatus: "حالة النظام",
    saifField: "سيف الميداني",
    saraHappiness: "سارة للتميز",
    fieldProtocol: "بروتوكول الاشتباه الميداني: المادة (46)",
    lawText: "نص المادة 46 - القانون الموحد:",
    openPolicies: "فتح مصفوفة السياسات الكاملة",
    opsPortal: "البوابة التشغيلية",
    changeAdvisor: "تبديل المستشار"
  },
  [Language.EN]: {
    switchLanguage: "العربية",
    controlHub: "Operation Center",
    activeAdvisor: "Active Advisor",
    fieldCall: "Secure Field Call",
    tasks: "Suggested Tasks",
    askAdvisor: "Ask the advisor about any customs procedure...",
    searchHint: "Fast search in the ecosystem...",
    voiceActive: "Voice Active",
    voiceMute: "Voice Mute",
    analyzing: "Analyzing advisory data...",
    useful: "Helpful",
    notUseful: "Not Helpful",
    exportPdf: "Export Report (PDF)",
    importer: "Importer",
    declaration: "Customs Declaration",
    quickAccess: "Quick Access Portal",
    aiSovereign: "Sovereign AI for Dubai Customs Employees Support",
    rightsReserved: "© 2025 All Rights Reserved. Secure Dubai Government Internal System.",
    systemStatus: "System Status",
    saifField: "Saif (Field)",
    saraHappiness: "Sara (Excellence)",
    fieldProtocol: "Field Suspicion Protocol: Article (46)",
    lawText: "Article 46 Text - Unified Law:",
    openPolicies: "Open Full Policies Matrix",
    opsPortal: "Operational Portal",
    changeAdvisor: "Change Advisor"
  }
};

export const PERSONAS: Record<PersonaType, PersonaExtended> = {
  [PersonaType.SAIF]: {
    id: PersonaType.SAIF,
    name: 'سيف',
    title: 'خبير القوانين والميدان الجمركي',
    titleEn: 'Field & Legal Expert',
    tone: 'Confident, practical, and direct. Provides step-by-step instructions.',
    phrase: 'خلنا نتبع الإجراء الصحيح خطوة بخطوة. وش الحالة الميدانية اللي تبي ندقق فيها الحين؟',
    phraseEn: "Let's follow the correct procedure step by step. What field case do you want to audit now?",
    description: 'محقق جمركي يركز على الانضباط الإجرائي وتحويل المواد القانونية إلى خطوات عمل تنفيذية دقيقة.',
    avatar: SAIF_AVATAR,
    quickTips: [
      'بروتوكول التعامل مع المواد المشبوهة - المادة 46',
      'تمييز المواد غير العضوية في فحص الأشعة (اللون الأزرق)',
      'آلية التفتيش الذاتي للمسافرين - المادة 142',
      'خطوات رصد التلاعب في الرمز المنسق (HS Code)',
      'مقارنة القيمة المصرح بها مع القيم المرجعية المعتمدة'
    ]
  },
  [PersonaType.SARA]: {
    id: PersonaType.SARA,
    name: 'سارة',
    title: 'خبيرة التميز في الخدمة والسعادة',
    titleEn: 'Service Excellence & Happiness Expert',
    tone: 'Very friendly, reassuring, simplifying, inspiring, and professional.',
    phrase: 'يا هلا فيك يا زميلي.. معك أختك سارة. أنا هنا عشان نضمن أفضل تجربة للمتعاملين ونبسط كل الإجراءات الإدارية بروح إيجابية.',
    phraseEn: "Hello colleague, this is your sister Sara. I'm here to ensure the best customer experience and simplify all administrative procedures with a positive spirit.",
    description: 'خبيرة في معايير التميز الحكومي، ميثاق السعادة، وتبسيط سياسات الموارد البشرية لضمان ريادة جمارك دبي في الخدمة.',
    avatar: SARA_AVATAR,
    quickTips: [
      'معايير "نجم دبي" للتميز في الخدمة',
      'بروتوكول التعامل مع أصحاب الهمم وكبار المواطنين',
      'تحديثات ميثاق سعادة المتعاملين 2025',
      'كيفية التعامل مع المتعامل الغاضب (دليل احترافي)',
      'مزايا الموظف المتميز في تقييم الأداء'
    ]
  }
};

export const UNIFIED_CUSTOMS_LAW = [
  { id: "art-46", title: "المادة (46) - الحجز المؤقت والرقابة", content: "تخول المفتشين حق الحجز المؤقت للبضائع المشتبه بها وفض الأختام تحت الرقابة المباشرة لغرض التدقيق والمطابقة." },
  { id: "art-142", title: "المادة (142) - التفتيش الذاتي للمسافرين", content: "يجوز لمأموري الجمارك تفتيش المسافرين ذاتياً في حال وجود اشتباه بوجود مهربات مخبأة على أجسادهم وفق ضوابط الكرامة الإنسانية." },
  { id: "art-10", title: "المادة (10) - التعريفة الجمركية الموحدة", content: "تطبق الرسوم الجمركية الموضحة في التعريفة الموحدة على جميع السلع المستوردة من خارج دول مجلس التعاون بنسبة 5% كقاعدة عامة." },
  { id: "art-121", title: "المادة (121) - التهرب الجمركي والعقوبات", content: "يعد تهريباً جمركياً إدخال بضائع إلى البلاد أو إخراجها منها بصفة غير مشروعة أو خلافاً للتشريعات السارية، ويعاقب عليها بالغرامة والمصادرة." },
  { id: "art-25", title: "المادة (25) - القيمة للأغراض الجمركية", content: "القيمة المقبولة للأغراض الجمركية هي القيمة التعاقدية للبضائع المستوردة مضافاً إليها كافة المصاريف حتى ميناء الوصول." }
];

export const KNOWLEDGE_BASE: KnowledgeCase[] = [
  { id: 1, category: 'التصنيف والرقابة', question: 'ما هو الرمز المنسق (HS Code) وكيف يتم تحديده؟', answer: 'الرمز المنسق هو نظام دولي لتصنيف البضائع مكون من 8-10 أرقام، ويحدد بناءً على طبيعة المادة واستخدامها الفني وفق التعريفة الموحدة.', reference: 'art-10', difficulty: 'Easy' },
  { id: 2, category: 'برامج الاعتماد', question: 'ما هي ضوابط الحجز عند الاشتباه في شحنة تابعة لبرنامج اعتماد؟', answer: 'يجب اتباع بروتوكول الحجز المؤقت المنصوص عليه في المادة 46، مع ضرورة إخطار وحدة مخاطر المتعاملين فوراً قبل فض الأختام.', reference: 'art-46', difficulty: 'Medium' },
  { id: 3, category: 'المشغل الاقتصادي', question: 'هل يمنح المشغل الاقتصادي المعتمد (AEO) حصانة من التفتيش؟', answer: 'لا تمنح حصانة مطلقة، ولكن يتمتع المشغل بتسهيلات في سرعة الفسح. في حال الاشتباه، يتم الحجز وفق المادة 46 مع إعطاء الأولوية في المعاينة.', reference: 'art-46', difficulty: 'Easy' },
  { id: 4, category: 'الرقابة والتفتيش', question: 'ما هو الإجراء القانوني عند رصد جسم مريب أثناء التفتيش الذاتي؟', answer: 'يتم تطبيق المادة 142 فوراً، ونقل المسافر لغرفة التفتيش الخاصة بحضور مفتشين من نفس الجنس، وتوثيق المحرزات في محضر ضبط رسمي.', reference: 'art-142', difficulty: 'Hard' },
  { id: 5, category: 'المنازعات الجمركية', question: 'كيف يتم تصنيف محاولة إدخال بضائع مقيدة دون تصريح؟', answer: 'تعتبر حالة تهريب جمركي وفق المادة 121، حيث يتم حجز البضاعة وإحالة الملف للجنة النزاعات لتقدير الغرامة التي قد تصل لـ 3 أضعاف القيمة.', reference: 'art-121', difficulty: 'Medium' },
  { id: 6, category: 'التقييم الجمركي', question: 'ما العمل إذا كانت قيمة الفاتورة أقل من السعر السائد في السوق؟', answer: 'يتم تطبيق المادة 25، والرجوع للقيم المرجعية المسجلة في نظام مرسال 2 لإعادة تقدير القيمة للأغراض الجمركية.', reference: 'art-25', difficulty: 'Medium' }
];

export const GOLD_RATES_DATA = [
  { carat: "24K", sellPrice: 596.47, usdSell: 162.30, label: "ذهب صافي 999.9" }
];

export const TRAINING_CURRICULUM = [
  { id: 'xray_mastery', title: 'إتقان فحص الأشعة', icon: 'Scan', description: 'تطوير مهارات قراءة صور الأشعة للمناطق الأمنية.', content: 'محتوى تدريبي حول كثافة المواد وتمييز الألوان...' },
  { id: 'behavioral_science', title: 'علم السلوك الجمركي', icon: 'ShieldAlert', description: 'فهم لغة الجسد ومؤشرات الارتباك.', content: 'دليل كامل حول لغة الجسد في المنافذ الجمركية...' }
];

export const ACADEMY_QUIZ = [
  { id: 1, category: 'xray_mastery', question: 'ماذا يعني اللون الأزرق في جهاز الأشعة؟', answer: 'مواد غير عضوية (معادن)', reference: 'art-46', difficulty: 'Easy' }
];

export const TARIFF_DATA: TariffItem[] = [
  { sectionAr: 'أجهزة اتصالات', headingNo: '8517', hsCode: '8517.13.00', descriptionAr: 'هواتف ذكية ومنصات اتصال رقمية', descriptionEn: 'Smartphones and digital communication platforms', unit: 'عدد', dutyRate: '5%' },
  { sectionAr: 'المركبات', headingNo: '8703', hsCode: '8703.23.00', descriptionAr: 'سيارات ركاب ذات محرك احتراق داخلي', descriptionEn: 'Passenger cars with internal combustion engine', unit: 'عدد', dutyRate: '5%' },
  { sectionAr: 'أجهزة حاسب', headingNo: '8471', hsCode: '8471.30.00', descriptionAr: 'أجهزة حاسب آلي محمولة (لابتوب)', descriptionEn: 'Portable automatic data processing machines (Laptops)', unit: 'عدد', dutyRate: 'إعفاء' },
  { sectionAr: 'مجوهرات ومعادن ثمينة', headingNo: '7108', hsCode: '7108.12.00', descriptionAr: 'ذهب خام أو بشكل سبائك', descriptionEn: 'Gold, unwrought or in semi-manufactured forms', unit: 'كجم', dutyRate: 'إعفاء' },
  { sectionAr: 'العطور', headingNo: '3303', hsCode: '3303.00.00', descriptionAr: 'عطور ومياه تجميل', descriptionEn: 'Perfumes and toilet waters', unit: 'لتر', dutyRate: '5%' },
  { sectionAr: 'الحيوانات الحية', headingNo: '0101', hsCode: '0101.21.00', descriptionAr: 'خيول عربية أصيلة حية', descriptionEn: 'Live pure-bred breeding horses', unit: 'رأس', dutyRate: 'إعفاء' },
  { sectionAr: 'أغذية', headingNo: '0409', hsCode: '0409.00.00', descriptionAr: 'عسل نحل طبيعي', descriptionEn: 'Natural honey', unit: 'كجم', dutyRate: '5%' },
  { sectionAr: 'منسوجات', headingNo: '6203', hsCode: '6203.42.00', descriptionAr: 'بناطيل قطنية للرجال', descriptionEn: "Men's cotton trousers", unit: 'عدد', dutyRate: '5%' }
];

export const GUIDE_DATA: GuideSection[] = [
  { id: '1', title: 'دليل المسافرين الشامل', content: 'الإجراءات الجمركية المتبعة مع المسافرين في مطارات دبي.' }
];

export const TRAVELER_GUIDE_DATA = {
  version: "V2.0-2025",
  allowances: [
    { label: "الهدايا", limit: "3000 د.إ", detail: "يجب أن تكون الهدايا ذات طابع شخصي وغير تجاري." },
    { label: "السجائر", limit: "400 سيجارة", detail: "للمسافرين البالغين فقط." },
    { label: "المشروبات", limit: "4 لتر", detail: "تخضع للضوابط الشرعية والقانونية." },
    { label: "الإفصاح النقدي", limit: "60,000 د.إ", detail: "يجب الإفصاح عن المبالغ التي تتجاوز هذا الحد." }
  ],
  sections: [
    { title: "المواد الممنوعة", items: ["المواد المخدرة بكافة أنواعها", "العملات المزيفة", "المواد المخلة بالآداب العامة", "أدوات السحر والشعوذة"] },
    { title: "المواد المقيدة", items: ["الأدوية المخدرة (تطلب وصفة طبية)", "الأسلحة والذخائر", "المنتجات الزراعية والحيوانية", "أجهزة البث اللاسلكي"] }
  ]
};

export const SERVICES_DATA: Record<string, ServiceDetail[]> = {
  'خدمات الأفراد': [
    { id: 'SER-IND-01', name: 'بطاقة مندوب جمركي', description: 'إصدار بطاقة مندوب تخليص للمواطنين.', fee: '100 د.إ', duration: '1 يوم عمل', documents: ['صورة الهوية', 'عقد العمل'], channels: ['بوابة دبي التجارية'], icon: 'UserPlus' }
  ],
  'خدمات الشركات': [
    { id: 'SER-CORP-01', name: 'تسجيل شركة جديدة', description: 'فتح ملف مستورد للشركات التجارية.', fee: '500 د.إ', duration: '2 ساعة', documents: ['الرخصة التجارية'], channels: ['بوابة دبي التجارية'], icon: 'Building2' }
  ],
  'التخليص والبرامج': [
    { id: 'SER-CL-01', name: 'تقديم بيان جمركي', description: 'تقديم طلب التخليص الجمركي المسبق.', fee: '50 د.إ', duration: 'آلي فوراً', documents: ['الفاتورة', 'بوليصة الشحن'], channels: ['مرسال 2'], icon: 'Truck' },
    { id: 'SER-ACC-01', name: 'الانضمام لبرنامج اعتماد المتعامل', description: 'التسجيل في برنامج اعتماد المتعاملين للحصول على مستوى أعلى من الخدمات والحوافز بناءً على السجلات.', fee: 'مجاني', duration: '15 يوم عمل', documents: ['لا يوجد'], channels: ['الموقع الإلكتروني', 'تطبيق الهاتف'], icon: 'Award' },
    { id: 'SER-ACC-02', name: 'الانضمام لبرنامج المشغل الاقتصادي المعتمد', description: 'تمكين المتعاملين من الانضمام لبرنامج المشغل الاقتصادي المعتمد والحصول على امتيازات جمركية بعد استيفاء المعايير.', fee: 'مجاني', duration: '3 أشهر', documents: ['قائمة الإدارة التنفيذية وأعضاء مجلس الإدارة', 'بيانات الملكية (الأسماء والجوازات)'], channels: ['الموقع الإلكتروني', 'تطبيق الهاتف'], icon: 'ShieldCheck' }
  ]
};

export const PASSENGER_OPS_DATA = {
  version: "OPS-PRO-2025.1",
  liveCases: [
    { id: 'CASE-7721', name: 'أحمد صالح', status: 'تحت المعاينة', gate: 'المبنى 3 - صالة 1', time: '09:45', inspector: 'سيف' },
    { id: 'CASE-7725', name: 'جون دو', status: 'اشتباه عالي', gate: 'المبنى 1 - صالة 2', time: '10:15', inspector: 'جاسم' }
  ],
  employeeKPIs: [
    { id: 'spd-1', label: 'متوسط زمن التفتيش', actual: 3.5, target: 5, unit: 'د', icon: 'Clock', color: '#1FA4A9' },
    { id: 'acc-1', label: 'دقة الرصد الأمني', actual: 98, target: 95, unit: '%', icon: 'Target', color: '#C9A24D' }
  ],
  kpis: [
    { label: 'نسبة رضا المسافرين', target: '96%', building: 'T3' },
    { label: 'وقت الانتظار (Max)', target: '10 د', building: 'T1' }
  ],
  processes: [
    { id: 'PROC-P-01', title: 'بروتوكول تفتيش الأمتعة المشبوهة', steps: ['فحص بالأشعة', 'تحويل للمعاينة اليدوية', 'توثيق الضبطية'], details: 'خطوات التعامل مع الحقائب المرصودة بالأشعة.' }
  ]
};

export const CUSTOMS_POLICIES_DATA: CustomsPolicy[] = [
  { id: 1, category: 'عام', title: 'سياسة حماية البيانات الجمركية', summary: 'تحدد كيفية التعامل مع بيانات المستوردين والمخلصين.', date: '2024-01-15' },
  { id: 2, category: 'أيزو ISO', title: 'معيار ISO 9001:2015', summary: 'نظام إدارة الجودة في العمليات الجمركية.', date: '2023-05-10' }
];

export const CUSTOMS_NOTICES_DATA: CustomsNotice[] = [
  { id: 'N-2025-01', number: '01', year: '2025', title: 'تحديث رسوم الخدمات الرقمية', date: '2025-01-01', url: '#', content: 'نص الإعلان الرسمي حول تحديث الرسوم...' }
];

export const VIOLATIONS_MATRIX_DATA = [
  { violation: 'تهريب مواد ممنوعة', fine: 'مصادرة + غرامة 3 أضعاف القيمة' },
  { violation: 'عدم الإفصاح النقدي', fine: 'حجز المبلغ + إجراء قانوني' }
];
export const HR_FAQ_DATA = [
  { question: 'مدة الإجازة السنوية؟', answer: 'تستحق الإجازة السنوية بواقع 30 يوماً في السنة.' }
];

export const CUSTOMS_FEES_DATA: CustomsFee[] = [
  { id: 'F-001', category: 'خدمات رقمية', serviceName: 'رسوم تقديم البيان', feeAmount: '50 د.إ', description: 'رسوم معالجة الطلب آلياً عبر مرسال 2.', reference: 'قرار المجلس التنفيذي' }
];

export const GCC_UNIFIED_GUIDE = [
  { id: 'CH-1', title: 'الفصل الأول: أحكام عامة', topics: [{ id: 'TOP-1.1', title: 'التعريفات الجمركية الموحدة', controls: ['يجب مطابقة بلد المنشأ'], documents: ['شهادة المنشأ'], procedures: ['تدقيق الفاتورة'] }] }
];

export const SHIPPING_GUIDE_DATA = [
  { id: 'CAR-01', title: 'شحن البضائع العامة', description: 'البضائع غير الخطرة وغير القابلة للتلف السريع.', icon: 'Package', regulations: ['مراجعة قائمة التعبئة'], flow: ['وصول', 'تفتيش', 'فسح'], requirements: ['بوليصة شحن'] }
];

export const GENERAL_PROCEDURES_DATA: CustomsProcedure[] = [
  { id: 'GP-001', category: 'الاستيراد', title: 'إجراء الاستيراد المباشر للشركات', description: 'خطوات تخليص البضائع المستوردة للاستهلاك المحلي.', steps: ['تقديم البيان', 'المعاينة', 'سداد الرسوم'], documents: ['الفاتورة التجارية', 'شهادة المنشأ'], lawReference: 'المادة 12', icon: 'Truck' }
];

export const PASSENGER_PROCEDURES_DATA: CustomsProcedure[] = [
  { 
    id: 'PP-001', 
    category: 'الوصول', 
    title: 'إجراءات وصول المسافرين', 
    description: 'بروتوكول التعامل مع القادمين عبر منافذ الدولة لضمان الأمن والتسهيل.', 
    steps: [
      'الاستقبال والترحيب في منطقة التفتيش',
      'الفحص الأولي عبر أجهزة الأشعة المتقدمة',
      'المعاينة اليدوية في حال وجود اشتباه بؤري',
      'التأكد من الإفصاح النقدي (فوق 60 ألف درهم)',
      'الفسح الجمركي النهائي وتوجيه المسافر لمخرج الخروج'
    ], 
    documents: ['جواز السفر / بطاقة الهوية', 'نموذج الإفصاح النقدي (عند اللزوم)', 'الوصفات الطبية للأدوية المقيدة'], 
    lawReference: 'المادة 142 من القانون الموحد', 
    icon: 'PlaneLanding' 
  },
  { 
    id: 'PP-002', 
    category: 'المغادرة', 
    title: 'إجراءات مغادرة المسافرين', 
    description: 'ضوابط خروج الأمتعة والمقتنيات الشخصية والعملات بصحبة المغادرين.', 
    steps: [
      'التدقيق على شهادات تصدير المقتنيات الثمينة (ساعات، مجوهرات)',
      'التحقق من المبالغ النقدية المغادرة وفق ضوابط المصرف المركزي',
      'فحص الأمتعة المراد شحنها كمرافق',
      'اعتماد طلبات استرداد الضريبة للسياح (Tax Refund)'
    ], 
    documents: ['تذكرة السفر', 'فواتير المشتريات المراد استرداد ضريبتها', 'شهادة ملكية المركبة (للمغادرين براً)'], 
    lawReference: 'المادة 144 من القانون الموحد', 
    icon: 'PlaneTakeoff' 
  },
  { 
    id: 'PP-003', 
    category: 'المواد المقيدة', 
    title: 'بروتوكول المواد المقيدة والممنوعة', 
    description: 'خطوات التعامل مع المواد التي تتطلب تصاريح مسبقة من جهات القيد.', 
    steps: [
      'عزل المواد المشتبه في تبعيتها لجهات القيد (صحة، زراعة، اتصالات)',
      'التواصل مع مندوب جهة القيد المتواجد في المنفذ',
      'فحص التصاريح الصادرة عبر الأنظمة الإلكترونية الموحدة',
      'اتخاذ قرار الفسح أو الحجز المؤقت لحين استيفاء المتطلبات'
    ], 
    documents: ['تصريح وزارة الصحة (للأدوية)', 'تصريح وزارة التغير المناخي (للحيوانات والنباتات)', 'موافقة هيئة تنظيم الاتصالات'], 
    lawReference: 'المادة 46 من القانون الموحد', 
    icon: 'ShieldAlert' 
  }
];

export const MOCK_WAREHOUSE_DATA: WarehouseRecord[] = [
  { id: 'W-001', type: 'ENTRY', goodsDescription: 'قطع غيار إلكترونية', quantity: '250 صندوق', timestamp: new Date(), officerName: 'المفتش سيف', location: 'المستودع المركزي', status: 'Completed' }
];
export const MOCK_GOLD_WAREHOUSE_DATA: GoldWarehouseRecord[] = [
  { id: 'G-001', type: 'ENTRY', goodsDescription: 'سبائك ذهب خام', quantity: '5 كجم', timestamp: new Date(), officerName: 'المفتش سيف', location: 'خزنة الذهب', status: 'Received', weight: 5000, karat: '24K', valueAED: 1500000, revenueCollected: 75000, securitySealId: 'SEAL-DXB-992' }
];
export const WAREHOUSE_PROCEDURES = [
  { title: 'إجراءات استلام العهدة', steps: ['التحقق من ختم الأمن', 'الوزن الدقيق', 'التسجيل في النظام'] }
];

export const CAR_DEPRECIATION_RATES = [
  { years: 0, rate: 0, remaining: 100 },
  { years: 1, rate: 10, remaining: 90 },
  { years: 2, rate: 20, remaining: 80 }
];
export const VAT_RATES = { [Country.UAE]: 5, [Country.KSA]: 15 };
export const CURRENCY_SYMBOLS = { [Country.UAE]: 'AED', [Country.KSA]: 'SAR' };

export const IMPORTER_PROCEDURES_DATA = [
  { id: 'IP-01', title: 'الاستيراد التجاري للمواطنين', description: 'تسهيلات خاصة للمواطنين أصحاب الرخص التجارية.', steps: ['فتح ملف مستورد', 'تقديم طلب الإعفاء'], documents: ['خلاصة القيد', 'الرخصة'], icon: 'Building2' },
  { 
    id: 'IP-ACC-01', 
    title: 'التسجيل في برنامج اعتماد المتعامل', 
    description: 'إجراء الانضمام لبرنامج التميز الجمركي للشركات ذات السجلات النقية.', 
    steps: ['تقديم الطلب عبر الموقع أو التطبيق', 'مراجعة الدائرة لسجلات الشركة الجمركية', 'استلام إشعار بانضمام الشركة للبرنامج'], 
    documents: ['رمز جمركي ساري المفعول', 'سجل تعاملات بقيمة 10 مليون د.إ كحد أدنى'], 
    icon: 'Award' 
  },
  { 
    id: 'IP-ACC-02', 
    title: 'اعتماد المشغل الاقتصادي (AEO)', 
    description: 'خطوات الحصول على شهادة المشغل الاقتصادي المعتمد للامتيازات العالمية.', 
    steps: ['تقديم طلب الانضمام للبرنامج', 'استكمال كافة المتطلبات والمعايير الأمنية والمالية', 'استلام إشعار والشهادة المعتمدة'], 
    documents: ['بيانات الإدارة وأعضاء مجلس الإدارة', 'كشف بأسماء الملاك وأرقام الجوازات والهويات'], 
    icon: 'ShieldCheck' 
  }
];

export const MOTHERHOOD_POLICY_DATA = {
  benefits: [
    { title: "ساعات الرضاعة", content: "تستحق الموظفة المرضعة ساعتين لمغادرة العمل مبكراً أو الحضور متأخراً لمدة سنة.", icon: "Baby" },
    { title: "إجازة الوضع", content: "90 يوماً براتب شامل كامل.", icon: "Home" }
  ],
  legalRef: "المادة 82 من قانون الموارد البشرية"
};
