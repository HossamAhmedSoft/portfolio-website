interface Explanation {
  title: string;
  description: string;
}

interface ProjectExplanation extends Explanation {
  contribution: string;
  contributionLabel?: string;
}

interface Bilingual<T> {
  en: T;
  ar: T;
}

export const projectExplanations: Record<string, Bilingual<ProjectExplanation>> = {
  "student-care": {
    en: {
      title: "StudentCare — Student Life in One Place",
      description: "A university app for following admission applications, joining activities, recording attendance, and viewing participation points.",
      contributionLabel: "Project Scope",
      contribution: "Student screens and staff tools bring admissions, complaints, activities, volunteering, and participation records together.",
    },
    ar: {
      title: "StudentCare — حياة الطالب في مكان واحد",
      description: "تطبيق جامعي لمتابعة طلبات الالتحاق والاشتراك في الأنشطة وتسجيل الحضور ومعرفة نقاط المشاركة.",
      contributionLabel: "نطاق المشروع",
      contribution: "شاشات للطلاب وأدوات للموظفين تجمع القبول والشكاوى والأنشطة والتطوع وسجلات المشاركة.",
    },
  },
  "troy-firebot": {
    en: {
      title: "Troy FireBot — Firefighting Robot",
      description: "A robot prototype that follows a marked path, detects flames, and lets you monitor and control it through a web page.",
      contribution: "I wrote the code that reads the sensors and starts the water pump, and connected the robot to the control page.",
    },
    ar: {
      title: "Troy FireBot — روبوت إطفاء",
      description: "نموذج روبوت بيتبع مسار محدد ويكتشف اللهب، وتقدر تتابعه وتتحكم فيه من صفحة ويب.",
      contribution: "برمجت قراءة الحساسات وتشغيل مضخة المياه، وربطت بيانات الروبوت بصفحة التحكم.",
    },
  },
  "hr-management-platform": {
    en: {
      title: "GDG Member Management",
      description: "Helps a student developer community organize its member records, attendance, tasks, and points in one place.",
      contribution: "I built the member and task screens, attendance and points tracking, reports, and reminders with Arabic and English support.",
    },
    ar: {
      title: "إدارة أعضاء GDG",
      description: "بيساعد مجتمع مطورين طلابي ينظم بيانات الأعضاء والحضور والمهام والنقاط في مكان واحد.",
      contribution: "بنيت شاشات الأعضاء والمهام ومتابعة الحضور والنقاط والتقارير والتذكيرات، مع دعم العربي والإنجليزي.",
    },
  },
  "student-information-system-cli": {
    en: {
      title: "University Student Records",
      description: "Organizes student records, courses, grades, and attendance through text menus where you type your choice.",
      contribution: "I organized student and course records, added grade calculations and checks for required courses, and made records save to files.",
    },
    ar: {
      title: "إدارة بيانات طلاب الجامعة",
      description: "بينظم بيانات الطلاب والمقررات والدرجات والحضور من خلال قوائم مكتوبة بتكتب فيها اختيارك.",
      contribution: "نظمت بيانات الطلاب والمقررات، وضفت حساب المعدل التراكمي والتأكد من اجتياز المواد المطلوبة قبل التسجيل وحفظ البيانات في ملفات.",
    },
  },
  "classical-cryptography-toolkit": {
    en: {
      title: "Learn Classic Text Encryption",
      description: "Try historical ways to turn Arabic or English text into coded text and back. This is a learning tool; these methods do not protect sensitive information.",
      contribution: "I built the text conversion tools, added Arabic and English support and a visual reference table, and wrote automatic checks.",
    },
    ar: {
      title: "تعلّم طرق التشفير القديمة",
      description: "جرّب طرق قديمة لتحويل النص العربي أو الإنجليزي لرموز وترجيعه لنص مقروء. الأداة للتعلّم؛ الطرق دي ما بتحميش المعلومات الحساسة.",
      contribution: "برمجت التشفير وفكّه، وضفت دعم العربي والإنجليزي وجدول توضيحي واختبارات تلقائية للنتائج.",
    },
  },
  "crypto-desktop-suite": {
    en: {
      title: "Text Encryption Explorer",
      description: "A desktop learning tool for turning text into coded text and back, with options to create encryption keys.",
      contribution: "I designed the dark interface and built the text encryption and key creation features.",
    },
    ar: {
      title: "أداة لتجربة تشفير النصوص",
      description: "برنامج كمبيوتر للتعلّم والتجربة بيحوّل النص لرموز ويرجعه لنص مقروء، وبيتيح إنشاء مفاتيح التشفير.",
      contribution: "صممت الواجهة الداكنة، وبرمجت تشفير النصوص وإنشاء مفاتيح التشفير.",
    },
  },
  "mdboutique-ecommerce-pwa": {
    en: {
      title: "MDBoutique — Store Prototype",
      description: "A store prototype for browsing products, saving a shopping cart, and viewing an order summary on a checkout screen.",
      contribution: "I built the product display, made the layout fit different screen sizes, and kept cart items saved after the page closes.",
    },
    ar: {
      title: "MDBoutique — نموذج متجر",
      description: "نموذج متجر تقدر تتصفح فيه المنتجات، وتحفظ سلة المشتريات، وتشوف ملخص الطلب في شاشة إتمام الطلب.",
      contribution: "بنيت عرض المنتجات، وظبطت التصميم للموبايل والكمبيوتر، وخليت محتويات السلة محفوظة بعد قفل الصفحة.",
    },
  },
};

export const skillExplanations: Record<string, Bilingual<Explanation>> = {
  "Programming Languages": {
    en: { title: "Writing Programs", description: "I use different programming languages to build websites, computer apps, and programs that run on small devices." },
    ar: { title: "كتابة البرامج", description: "بستخدم لغات برمجة مختلفة لبناء مواقع وبرامج كمبيوتر وبرامج بتشتغل على أجهزة صغيرة." },
  },
  "Backend & Systems Architecture": {
    en: { title: "How an App Works Behind the Scenes", description: "I build the parts that process requests, manage sign-in, and connect the screens to stored information." },
    ar: { title: "تشغيل التطبيق من وراء الشاشة", description: "ببني الأجزاء اللي بتنفذ الطلبات وتدير تسجيل الدخول وتربط الشاشات بالبيانات المحفوظة." },
  },
  "Databases & Data Engineering": {
    en: { title: "Organizing Information", description: "I organize how information is stored, searched, updated, and turned into useful reports." },
    ar: { title: "تنظيم البيانات", description: "بنظم طريقة حفظ المعلومات والبحث فيها وتحديثها وتحويلها لتقارير مفيدة." },
  },
  "Frontend & Web Engineering": {
    en: { title: "Building Website Screens", description: "I build pages, forms, search tools, and shopping carts that fit phones and computers." },
    ar: { title: "بناء شاشات المواقع", description: "ببني صفحات ونماذج وبحث وسلال مشتريات تناسب الموبايل والكمبيوتر." },
  },
  "Embedded Systems, Hardware & IoT": {
    en: { title: "Connecting Software to Devices", description: "I write code that reads sensors, controls motors, and sends information from a robot to a web page." },
    ar: { title: "ربط البرامج بالأجهزة", description: "بكتب كود يقرأ الحساسات ويتحكم في المحركات وينقل بيانات الروبوت لصفحة ويب." },
  },
  "DevOps, Testing & Quality": {
    en: { title: "Checking and Improving Code", description: "I track changes, look for mistakes, and write checks to see whether a program behaves as expected." },
    ar: { title: "مراجعة الكود وتحسينه", description: "بتابع التعديلات وبدور على الأخطاء وبكتب اختبارات تساعدني أتأكد إن البرنامج بيعمل المطلوب." },
  },
  "AI-Assisted Development & Engineering": {
    en: { title: "Using AI While Building Software", description: "I use tools including OpenAI Codex and Claude Code, give coding agents clear tasks, and review their suggested changes and checks myself." },
    ar: { title: "استخدام الذكاء الاصطناعي في البرمجة", description: "بستخدم أدوات منها OpenAI Codex وClaude Code، وبحدد لوكلاء البرمجة مهام واضحة، وبراجع التعديلات والاختبارات المقترحة بنفسي." },
  },
};

export const aiExplanations: Record<string, Bilingual<Explanation>> = {
  "context-engineering": {
    en: { title: "Explain the Task Clearly", description: "I provide the relevant code and rules so the tool has the information it needs." },
    ar: { title: "أوضح المهمة", description: "بوفر الكود والقواعد المهمة علشان الأداة يبقى عندها المعلومات اللي محتاجاها." },
  },
  "task-planning": {
    en: { title: "Organize Work with AI Agents", description: "AI agents are coding assistants I give focused tasks. I split the work into small steps, define what may change, and review each result." },
    ar: { title: "أنظم الشغل مع وكلاء الذكاء الاصطناعي", description: "الـAI agents مساعدين برمجة بدي لكل واحد مهمة محددة. بقسم الشغل لخطوات صغيرة وبحدد المسموح يتغيّر وبراجع كل نتيجة." },
  },
  "codebase-reasoning": {
    en: { title: "Understand Existing Code", description: "I use AI to help trace how a project works before making changes." },
    ar: { title: "أفهم الكود الموجود", description: "بستعين بالذكاء الاصطناعي علشان أتتبع طريقة عمل المشروع قبل ما أعدّل عليه." },
  },
  "testing-debugging": {
    en: { title: "Look for Mistakes", description: "I ask for possible failure cases and test ideas, then check them against the code." },
    ar: { title: "أدور على الأخطاء", description: "بطلب أفكار للحالات اللي ممكن تفشل وطرق اختبارها، وبراجعها على الكود." },
  },
  "review-validation": {
    en: { title: "Review the Result Myself", description: "I inspect the suggested changes and run checks suited to the task." },
    ar: { title: "أراجع النتيجة بنفسي", description: "بفحص التعديلات المقترحة وبشغّل الفحوصات المناسبة للمهمة." },
  },
  "evidence-safety": {
    en: { title: "Set Clear Boundaries", description: "I define what may change, keep sensitive information out of prompts, and check claims against evidence." },
    ar: { title: "أحدد حدود واضحة", description: "بحدد المسموح يتغيّر، وببعد المعلومات الحساسة عن الأوامر، وبراجع الكلام على أدلة فعلية." },
  },
};

export const serviceExplanations: Record<string, Bilingual<Explanation>> = {
  "website-development": {
    en: { title: "A Website for Your Work", description: "A website that introduces you or your business, shows your work, and helps people contact you." },
    ar: { title: "موقع ليك أو لشغلك", description: "موقع يعرّف الناس بيك أو بنشاطك، ويعرض شغلك، ويسهّل عليهم التواصل معاك." },
  },
  "backend-development": {
    en: { title: "The Parts Behind Your App", description: "Build the parts that handle sign-in, process requests, and connect your app to its information." },
    ar: { title: "الأجزاء اللي بتشغّل تطبيقك", description: "بناء الأجزاء المسؤولة عن تسجيل الدخول وتنفيذ الطلبات وربط التطبيق ببياناته." },
  },
  "management-systems": {
    en: { title: "A System to Organize Your Work", description: "Keep records, tasks, attendance, and reports together in a system built around your daily work." },
    ar: { title: "نظام ينظم شغلك", description: "جمع السجلات والمهام والحضور والتقارير في نظام يناسب طريقة شغلك اليومية." },
  },
  "database-design": {
    en: { title: "Organize and Find Your Data", description: "Plan how your information is stored and connected, so it is easier to search and update." },
    ar: { title: "تنظيم بياناتك والوصول ليها", description: "تنظيم طريقة حفظ المعلومات وربطها ببعض، علشان البحث فيها وتحديثها يبقوا أوضح." },
  },
  "fullstack-applications": {
    en: { title: "A Complete Web App", description: "Build the screens people use and the parts behind them, including accounts, stored records, and reports." },
    ar: { title: "تطبيق ويب متكامل", description: "بناء الشاشات اللي الناس بتستخدمها والأجزاء اللي بتشغّلها، زي الحسابات والسجلات والتقارير." },
  },
  "embedded-iot": {
    en: { title: "Connect a Device to a Website", description: "Read sensors, control small devices, and show their information on a web page." },
    ar: { title: "ربط جهاز بموقع", description: "قراءة الحساسات والتحكم في أجهزة صغيرة وعرض بياناتها على صفحة ويب." },
  },
  "ai-assisted-consulting": {
    en: { title: "Help with Code and AI Tools", description: "Understand an existing project, plan improvements, and use AI tools with code review and tests." },
    ar: { title: "مساعدة في الكود وأدوات الذكاء الاصطناعي", description: "فهم مشروع موجود وتخطيط تحسيناته واستخدام أدوات الذكاء الاصطناعي مع مراجعة الكود واختباره." },
  },
};
