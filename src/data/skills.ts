export interface SkillCategory {
  category: string;
  categoryAr: string;
  description: string;
  descriptionAr: string;
  skills: {
    name: string;
    level: "Advanced" | "Proficient" | "Working Knowledge";
    projectEvidence: string;
    projectEvidenceAr: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    categoryAr: "لغات البرمجة الأساسية",
    description: "Core languages for backend applications, algorithms, desktop tools, and embedded firmware.",
    descriptionAr: "اللغات البرمجية المستخدمة في الأنظمة الخلفية، وبرمجة النظم، وفيرموير العتاد المدمج.",
    skills: [
      {
        name: "Java (JDK 17, 21 LTS, 25)",
        level: "Advanced",
        projectEvidence: "Microsoft MTA and Oracle Academy Java credentials; Java Swing cryptography desktop project",
        projectEvidenceAr: "شهادات Java من Microsoft MTA وOracle Academy ومشروع تشفير مكتبي بـJava Swing"
      },
      {
        name: "SQL (Oracle SQL & PostgreSQL)",
        level: "Advanced",
        projectEvidence: "Oracle Academy Awards (3x), JDBC persistence, Supabase schemas",
        projectEvidenceAr: "شهادات Oracle Academy (3x) والتخزين عبر JDBC وجداول Supabase"
      },
      {
        name: "TypeScript / JavaScript (ES6+)",
        level: "Proficient",
        projectEvidence: "GDG Operations Platform, MDBoutique PWA, Vanilla JS CRUD",
        projectEvidenceAr: "منصة إدارة عمليات GDG، متجر MDBoutique PWA، تطبيقات Vanilla JS"
      },
      {
        name: "C++ (C++17)",
        level: "Proficient",
        projectEvidence: "University Student Information System (SIS CLI)",
        projectEvidenceAr: "نظام معلومات الطلاب الجامعي (SIS CLI)"
      },
      {
        name: "Python 3",
        level: "Proficient",
        projectEvidence: "Cryptography algorithms, separate GUI / CLI layers, and unittest test sources",
        projectEvidenceAr: "خوارزميات التشفير مع فصل الواجهتين الرسومية والطرفية ومصادر اختبارات unittest"
      },
      {
        name: "Embedded C / Arduino C++",
        level: "Proficient",
        projectEvidence: "Troy FireBot Autonomous Firmware, Dual Robotics Suite, LCD Calculator",
        projectEvidenceAr: "فيرموير روبوت الإطفاء Troy FireBot، روبوتات تتبع المسار، الآلة الحاسبة المدمجة"
      },
      {
        name: "Unicode & Bilingual Text Processing",
        level: "Proficient",
        projectEvidence: "Arabic normalization, alphabet mapping, and English / Arabic cipher round trips in the Cryptography Toolkit",
        projectEvidenceAr: "تطبيع النص العربي وربط الحروف واختبارات التشفير والفك بالعربية والإنجليزية في حزمة التشفير"
      }
    ]
  },
  {
    category: "Backend & Systems Architecture",
    categoryAr: "الأنظمة الخلفية ومعمارية النظم",
    description: "Frameworks, protocols, and architectural patterns powering transactional backends and APIs.",
    descriptionAr: "أطر العمل والبروتوكولات والأنماط المعمارية لتشغيل الخوادم والواجهات البرمجية الآمنة.",
    skills: [
      {
        name: "Spring Boot",
        level: "Working Knowledge",
        projectEvidence: "Working knowledge of controllers, service logic, and persistence; selected public case studies do not establish a deployed Spring Boot service",
        projectEvidenceAr: "معرفة بالمتحكمات ومنطق الخدمات وحفظ البيانات؛ لا تثبت دراسات الحالة العامة المختارة نشر خدمة Spring Boot"
      },
      {
        name: "Spring Security & JWT",
        level: "Working Knowledge",
        projectEvidence: "Authentication and role concepts; production enforcement is not established by the selected work",
        projectEvidenceAr: "مفاهيم المصادقة والأدوار؛ تطبيق الحماية إنتاجيًا غير مثبت في الأعمال المختارة"
      },
      {
        name: "RESTful API Design",
        level: "Advanced",
        projectEvidence: "Standardized JSON Contracts, Global Exception Handlers, Status Codes",
        projectEvidenceAr: "عقود JSON قياسية، ومعالجة مركزية للاستثناءات وأكواد الحالة"
      },
      {
        name: "Node.js & Express",
        level: "Proficient",
        projectEvidence: "Troy FireBot Telemetry Server & WebSocket Relay",
        projectEvidenceAr: "خادم قياسات روبوت Troy FireBot وجسر اتصال WebSockets"
      },
      {
        name: "WebSockets & Serial I/O",
        level: "Proficient",
        projectEvidence: "Real-time bidirectional robot telemetry and serial control",
        projectEvidenceAr: "نقل القياسات الفوري ثنائي الاتجاه والتحكم عبر المنفذ التسلسلي"
      },
      {
        name: "Hibernate / JPA & HikariCP",
        level: "Proficient",
        projectEvidence: "Knowledge of entity mappings and persistence configuration; selected Java evidence is a desktop project",
        projectEvidenceAr: "معرفة بربط الكيانات وإعداد حفظ البيانات؛ دليل Java المختار مشروع مكتبي"
      },
      {
        name: "Layered Backend Design",
        level: "Proficient",
        projectEvidence: "Separate controllers, DTOs, services, and repositories with defined responsibilities",
        projectEvidenceAr: "فصل المتحكمات وDTOs والخدمات ومستودعات البيانات بمسؤوليات واضحة"
      },
      {
        name: "Request Validation & API Errors",
        level: "Proficient",
        projectEvidence: "DTO validation, centralized exception handling, and consistent HTTP responses",
        projectEvidenceAr: "التحقق من DTOs ومعالجة مركزية للاستثناءات واستجابات HTTP متسقة"
      }
    ]
  },
  {
    category: "Databases & Data Engineering",
    categoryAr: "قواعد البيانات وهندسة البيانات",
    description: "Relational schemas, SQL persistence, access-policy definitions, and reporting data.",
    descriptionAr: "تصميم الجداول العلائقية والتخزين بلغة SQL وتعريف سياسات الوصول وتجهيز بيانات التقارير.",
    skills: [
      {
        name: "Oracle Database (11g/19c/21c)",
        level: "Advanced",
        projectEvidence: "Oracle Academy Certifications, JDBC Thin Driver Persistence",
        projectEvidenceAr: "شهادات أكاديمية أوراكل المعتمدة، وربط قواعد البيانات عبر JDBC Thin"
      },
      {
        name: "PostgreSQL & Supabase",
        level: "Proficient",
        projectEvidence: "GDG schema and RLS policy definitions; deployed policy enforcement requires separate validation",
        projectEvidenceAr: "مخططات GDG وتعريف سياسات RLS؛ تطبيق السياسات في بيئة النشر يحتاج تحققًا منفصلًا"
      },
      {
        name: "MySQL / MariaDB",
        level: "Proficient",
        projectEvidence: "Equipment Maintenance Desktop System Database",
        projectEvidenceAr: "قاعدة بيانات نظام صيانة المعدات المكتبي"
      },
      {
        name: "Database Normalization (1NF–3NF)",
        level: "Advanced",
        projectEvidence: "Certified Oracle Database Design, Enterprise Schemas",
        projectEvidenceAr: "تصميم قواعد البيانات المعتمد من أوراكل ومخططات المؤسسات القياسية"
      },
      {
        name: "CSV / JSON Data Export",
        level: "Proficient",
        projectEvidence: "Member and committee reporting with CSV / JSON exports and browser-print views in the GDG platform",
        projectEvidenceAr: "تقارير الأعضاء واللجان وتصدير CSV وJSON وعروض الطباعة من المتصفح في منصة GDG"
      }
    ]
  },
  {
    category: "Frontend & Web Engineering",
    categoryAr: "هندسة الواجهات وتطبيقات الويب",
    description: "Modern, responsive, and accessible client-side architectures.",
    descriptionAr: "معماريات واجهات مستخدم حديثة، متجاوبة، وسريعة الأداء.",
    skills: [
      {
        name: "Next.js 14 / 16 (App Router)",
        level: "Proficient",
        projectEvidence: "GDG Operations Platform, Portfolio Website",
        projectEvidenceAr: "منصة عمليات مجتمع GDG، وموقع البورتفوليو الهندسي"
      },
      {
        name: "React 19 & Hooks",
        level: "Proficient",
        projectEvidence: "Server and Client Components, State Management",
        projectEvidenceAr: "مكونات الخادم والعميل (Server/Client Components) وإدارة الحالة"
      },
      {
        name: "Tailwind CSS & Radix UI",
        level: "Proficient",
        projectEvidence: "Accessible components, responsive grid design, dark/light themes",
        projectEvidenceAr: "مكونات متوافقة مع معايير الوصول، وتصميم متجاوب للوضع الليلي والنهاري"
      },
      {
        name: "Progressive Web Apps (PWA)",
        level: "Proficient",
        projectEvidence: "MDBoutique manifest and network-first service-worker caching with cached fallback",
        projectEvidenceAr: "ملف manifest وتخزين Service Worker باستراتيجية network-first والرجوع للمحتوى المخزن في MDBoutique"
      },
      {
        name: "HTML5 Semantic & Vanilla CSS",
        level: "Advanced",
        projectEvidence: "Standards-compliant layouts, accessible keyboard navigation",
        projectEvidenceAr: "تخطيطات قياسية متوافقة مع المعايير وتنقل كامل عبر لوحة المفاتيح"
      },
      {
        name: "Client-Side State & Persistence",
        level: "Proficient",
        projectEvidence: "Product search, category filters, quantity updates, and a persistent shopping cart in MDBoutique",
        projectEvidenceAr: "البحث في المنتجات وتصفية الفئات وتحديث الكميات وحفظ حالة سلة التسوق في MDBoutique"
      }
    ]
  },
  {
    category: "Embedded Systems, Hardware & IoT",
    categoryAr: "الأنظمة المدمجة والعتاد وإنترنت الأشياء",
    description: "Microcontroller programming, sensor telemetry, and hardware-software integration.",
    descriptionAr: "برمجة المتحكمات الدقيقة، وقراءة الحساسات، والتكامل بين العتاد والبرمجيات.",
    skills: [
      {
        name: "Arduino Uno & Mega 2560",
        level: "Proficient",
        projectEvidence: "RoboCup Line-Follower, Troy FireBot Firmware, Hardware Calculator",
        projectEvidenceAr: "روبوت تتبع المسار RoboCup، وفيرموير Troy FireBot، وحاسبة العتاد"
      },
      {
        name: "ESP32 & ESP32-CAM",
        level: "Proficient",
        projectEvidence: "MJPEG Video Streamer, Wi-Fi Telemetry Transmitter",
        projectEvidenceAr: "بث الفيديو المباشر MJPEG، وإرسال بيانات الحساسات عبر Wi-Fi"
      },
      {
        name: "Sensor Telemetry & Actuation",
        level: "Proficient",
        projectEvidence: "Ultrasonic, Infrared, Flame Arrays, PWM H-Bridge Motor Drivers, Relays",
        projectEvidenceAr: "حساسات المسافة، والأشعة تحت الحمراء، واللهب، ودرايفرات المحركات PWM والريلاي"
      },
      {
        name: "Hardware Displays & Peripherals",
        level: "Proficient",
        projectEvidence: "HD44780 16x2 Parallel LCD, 4x4 Matrix Keypad scanning",
        projectEvidenceAr: "شاشات العرض الكريستالية LCD 16x2، ولوحات المفاتيح المصفوفية 4x4"
      }
    ]
  },
  {
    category: "DevOps, Testing & Quality",
    categoryAr: "إدارة الإصدارات والاختبارات وجودة الكود",
    description: "Version control hygiene, automated testing, and development workflow.",
    descriptionAr: "إدارة المستودعات البرمجية، والاختبارات الآلية، وضبط جودة البناء.",
    skills: [
      {
        name: "Git & GitHub Administration",
        level: "Advanced",
        projectEvidence: "Public project repositories, source history, and artifact links in the portfolio case studies",
        projectEvidenceAr: "مستودعات المشاريع العامة وسجل المصدر وروابط الملفات في دراسات الحالة"
      },
      {
        name: "Automated Testing (unittest, JUnit)",
        level: "Proficient",
        projectEvidence: "Cryptography: 69 core + 24 multilingual unittest methods; familiarity with Java context-load testing",
        projectEvidenceAr: "التشفير: 69 دالة unittest أساسية و24 للغات، مع معرفة باختبارات تحميل السياق في Java"
      },
      {
        name: "TypeScript Strict Mode",
        level: "Proficient",
        projectEvidence: "Typed components and data contracts, compiler checks, and review of cross-file changes",
        projectEvidenceAr: "مكونات وعقود بيانات محددة الأنواع وفحوصات المترجم ومراجعة التعديلات المترابطة بين الملفات"
      },
      {
        name: "Apache Maven",
        level: "Proficient",
        projectEvidence: "Dependency lifecycle, plugin configuration, multi-module packaging",
        projectEvidenceAr: "إدارة دورة حياة الاعتماديات، وإعداد الإضافات وحزم البناء"
      },
      {
        name: "Boundary & Regression Test Design",
        level: "Proficient",
        projectEvidence: "Cipher round trips, invalid keys, edge-length inputs, and multilingual cases in the Cryptography Toolkit",
        projectEvidenceAr: "اختبارات التشفير والفك والمفاتيح غير الصالحة وأطوال المدخلات الحدية والنصوص متعددة اللغات في حزمة التشفير"
      },
      {
        name: "Code Review & Debugging",
        level: "Proficient",
        projectEvidence: "Trace logic across layers, inspect diffs, and validate changes with project-specific type, build, and test checks",
        projectEvidenceAr: "تتبع المنطق بين الطبقات وفحص فروق الملفات والتحقق من التعديلات بفحوصات الأنواع والبناء والاختبارات المناسبة"
      }
    ]
  },
  {
    category: "AI-Assisted Development & Engineering",
    categoryAr: "التطوير والهندسة المدعومة بالذكاء الاصطناعي",
    description: "OpenAI Codex, Claude Code, and existing AI development tools; context engineering, codebase reasoning, bounded agent tasks, and human-reviewed implementation.",
    descriptionAr: "استخدام OpenAI Codex وClaude Code وأدوات التطوير الذكية الحالية، مع هندسة السياق وفهم المشاريع وتنظيم مهام الوكلاء والتنفيذ المصحوب بمراجعة بشرية.",
    skills: [
      {
        name: "Cursor (AI Code Editor)",
        level: "Proficient",
        projectEvidence: "Semantic codebase indexing, symbol-aware refactoring, multi-file diffs",
        projectEvidenceAr: "الفهرسة الدلالية للمشاريع، وإعادة الهيكلة الذكية وتعديلات الملفات المتعددة"
      },
      {
        name: "Google Antigravity",
        level: "Proficient",
        projectEvidence: "Agentic task orchestration, multi-file execution & CLI workflows",
        projectEvidenceAr: "تنظيم المهام عبر الوكلاء الأذكياء وتنفيذ تعديلات متعددة الملفات والتحقق عبر التيرمينال"
      },
      {
        name: "Trae (Adaptive AI IDE)",
        level: "Proficient",
        projectEvidence: "Context-aware workspace exploration and rapid feature staging",
        projectEvidenceAr: "استكشاف مساحات العمل الواعي بالسياق وتجهيز الميزات البرمجية بسرعة"
      },
      {
        name: "Structured Prompt Engineering",
        level: "Advanced",
        projectEvidence: "Master Prompt Packages with context grounding, constraints & test guardrails",
        projectEvidenceAr: "بناء حزم أوامر هندسية متكاملة محددة بالسياق والقيود وضوابط الاختبار"
      },
      {
        name: "10-Stage Workflow Planning",
        level: "Advanced",
        projectEvidence: "Requirement decomposition, implementation planning, human review, and project-specific verification",
        projectEvidenceAr: "تفكيك المتطلبات وتخطيط التنفيذ والمراجعة البشرية والتحقق المناسب لكل مشروع"
      },
      {
        name: "Context Engineering",
        level: "Proficient",
        projectEvidence: "Ground tasks in relevant files, architecture, project conventions, constraints, and acceptance criteria",
        projectEvidenceAr: "تجهيز المهام بالملفات ذات الصلة والمعمارية وقواعد المشروع والقيود ومعايير القبول"
      },
      {
        name: "Codebase Reasoning & Multi-File Changes",
        level: "Proficient",
        projectEvidence: "Inspect existing responsibilities and guide related changes across typed components, backend layers, and data structures",
        projectEvidenceAr: "فهم مسؤوليات الكود القائم وتوجيه تعديلات مترابطة في المكونات والطبقات الخلفية وهياكل البيانات"
      },
      {
        name: "Agent Workflow Coordination",
        level: "Proficient",
        projectEvidence: "Define agent roles, file scope, task boundaries, and human review checkpoints before implementation",
        projectEvidenceAr: "تحديد أدوار الوكلاء ونطاق الملفات وحدود المهمة ونقاط المراجعة البشرية قبل التنفيذ"
      },
      {
        name: "AI-Assisted Testing & Debugging",
        level: "Proficient",
        projectEvidence: "Use AI to explore edge cases and test ideas, then review algorithm behavior and check the actual results",
        projectEvidenceAr: "الاستعانة بالذكاء الاصطناعي لاستكشاف الحالات الحدية وأفكار الاختبار ثم مراجعة سلوك الخوارزميات والنتائج الفعلية"
      }
    ]
  }
];
