export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  individualContribution: string;
  technologyChoices: string;
  keyFeatures: string[];
  challengesAndSolutions: { challenge: string; solution: string }[];
  securityAndTesting: string;
  statusAndLimitations: string;
}

export interface ProjectLocalized {
  title: string;
  headline: string;
  description: string;
  caseStudy: ProjectCaseStudy;
}

export interface ProjectHighlight {
  rank: number;
  focus: string;
  reason: string;
  ar: {
    focus: string;
    reason: string;
  };
}

export interface ProjectEvidence {
  decision: string;
  result: string;
  limit: string;
  artifacts: { path: string; label: string; labelAr: string }[];
  revision: string;
  ar: { decision: string; result: string; limit: string };
}

export interface Project {
  id: string;
  title: string;
  category: "Backend & APIs" | "Full-Stack Web" | "Embedded & IoT" | "Systems & C++" | "Cryptography";
  headline: string;
  description: string;
  technologies: string[];
  status: "Production Ready" | "Verified Prototype" | "Active Case Study" | "Engineering Prototype" | "Educational Tool";
  githubUrl: string;
  requestServiceId?: string;
  evidence?: ProjectEvidence;
  liveUrl?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  author?: { type: "Person" | "Organization"; name: string; url?: string };
  isPrivateRepo?: boolean;
  highlight?: ProjectHighlight;
  caseStudy: ProjectCaseStudy;
  ar: ProjectLocalized;
}

const projectCatalog: Project[] = [
  {
    id: "troy-firebot",
    requestServiceId: "embedded-iot",
    title: "Troy FireBot — Autonomous IoT Firefighting Robot",
    category: "Embedded & IoT",
    headline: "Autonomous embedded line-tracking robot with flame telemetry, ESP32-CAM stream, and WebSocket telemetry control room.",
    description: "An integrated robotics and IoT platform that combines Arduino microcontroller motor drivers, infrared flame sensors, ultrasonic obstacle avoidance, ESP32-CAM optical streaming, and a Node.js WebSocket dashboard.",
    technologies: ["Arduino Uno/Mega", "ESP32-CAM", "Node.js", "WebSockets", "C/C++", "PWM", "Sensors"],
    status: "Active Case Study",
    githubUrl: "https://github.com/HossamAhmedSoft/arduino-robotics-and-embedded-systems",
    thumbnailUrl: "/projects/firebot/04-control-room.png",
    caseStudy: {
      problem: "Traditional industrial firefighting in high-risk chemical storage and automated facilities exposes human responders to toxic smoke and structural collapse hazards. A robotic solution requires real-time telemetry, low-latency video feed, and autonomous pathing under extreme conditions.",
      architecture: "Three-tier architecture: (1) Hardware edge execution on Arduino Mega running real-time sensor loops and PID motor controls; (2) Telemetry and optical streaming bridge via ESP32-CAM transmitting JPEG frames over HTTP/MJPEG; (3) Central command station powered by Node.js, Express, and WebSockets for live parameter calibration and manual override.",
      individualContribution: "Engineered microcontroller firmware (sensor polling, flame triangulation, line sensor thresholding, relay-driven water pump triggers) and integrated the WebSocket communication pipeline bridging serial data to the browser interface.",
      technologyChoices: "Selected Arduino C++ for predictable deterministic execution of sensor interrupts, and Node.js with WebSockets for bidirectional low-latency telemetry exchange between the robot's hardware bridge and browser control room.",
      keyFeatures: [
        "Autonomous line navigation using calibrated infrared reflectance sensors",
        "Ultrasonic proximity scanning for dynamic obstacle deflection",
        "Multi-angle flame sensor array with priority direction orientation",
        "ESP32-CAM video streamer for remote visual confirmation",
        "Browser-based control room with live telemetry dials, battery monitors, and manual joystick override",
        "Relay-driven water pump suppression mechanism"
      ],
      challengesAndSolutions: [
        {
          challenge: "Hardware sensor noise caused erratic line-following behavior under fluctuating ambient lighting.",
          solution: "Implemented moving-average software filtering and dynamic threshold calibration directly in microcontroller RAM."
        },
        {
          challenge: "High latency and frame dropping when streaming video alongside bidirectional sensor telemetry.",
          solution: "Decoupled video streaming (direct MJPEG socket) from telemetry (compact WebSocket JSON payload), preventing telemetry starvation."
        }
      ],
      securityAndTesting: "Hardware tested on physical obstacle courses during RoboCup MICA 2023. Telemetry endpoints authenticated via session tokens in private network deployments.",
      statusAndLimitations: "Autonomous line tracking and obstacle avoidance are physically verified on hardware. The AI computer vision object-detection module is an experimental prototype operating in controlled test simulations."
    },
    ar: {
      title: "روبوت الإطفاء الذكي المتصل بالسحاب (Troy FireBot)",
      headline: "روبوت مدمج ذاتي الحركة لتتبع المسار وكشف اللهب، مزود ببث فيديو ESP32-CAM وغرفة تحكم لحظية عبر WebSockets.",
      description: "منصة روبوتية متكاملة تجمع بين متحكمات Arduino الدقيقة، وحساسات اللهب بالأشعة تحت الحمراء، وتفادي العوائق بالموجات فوق الصوتية، وبث الفيديو عبر ESP32-CAM، ولوحة تحكم لحظية مبنية على Node.js و WebSockets.",
      caseStudy: {
        problem: "إطفاء الحرائق في المخازن الكيميائية والمنشآت الصناعية المؤتمتة يعرض فرق الإنقاذ لمخاطر الدخان السام والانهيارات الإنشائية. يتطلب الحل الروبوتي قياساً حرارياً لحظياً، وبثاً مرئياً منخفض التأخير، وتنقلًا ذاتياً في البيئات الخطرة.",
        architecture: "بنية معمارية من 3 طبقات: (1) طبقة التنفيذ الفيزيائي على Arduino Mega لمعالجة الحساسات بالزمن الحقيقي والتحكم بالمحركات؛ (2) جسر البث البصري عبر ESP32-CAM لنقل إطارات MJPEG عبر HTTP؛ (3) غرفة قيادة مركزية تعمل بـ Node.js و Express و WebSockets للمعايرة الحية والتحكم اليدوي.",
        individualContribution: "برمجة فيرموير المتحكم الدقيق (قراءة الحساسات، تحديد زاوية اللهب، معايرة حساسات المسار، وتشغيل مضخة المياه عبر الريلاي) وبناء خط الاتصال عبر WebSockets لربط بيانات المنفذ التسلسلي بواجهة المتصفح.",
        technologyChoices: "اختيار لغة C++ على Arduino لضمان استجابة لحظية حتمية للحساسات، مع Node.js و WebSockets لتبادل القياسات ثنائية الاتجاه بأقل زمن تأخير.",
        keyFeatures: [
          "تنقل ذاتي على المسار باستخدام حساسات انعكاس الأشعة تحت الحمراء المعايرة",
          "مسح المسافات بالموجات فوق الصوتية لتفادي العوائق ديناميكياً",
          "مصفوفة حساسات لهب متعددة الزوايا لتحديد اتجاه البؤرة بدقة",
          "بث فيديو مباشر عبر كاميرا ESP32-CAM للتأكيد البصري عن بُعد",
          "غرفة تحكم عبر المتصفح تعرض مؤشرات القياس الحية، وحالة البطارية، والتحكم اليدوي",
          "آلية إخماد حريق بمضخة مياه غاطسة محكومة عبر الريلاي"
        ],
        challengesAndSolutions: [
          {
            challenge: "تشويش قراءات الحساسات الضوئية بسبب تغير الإضاءة المحيطة أثناء تتبع المسار.",
            solution: "تطبيق فلترة برمجية بالمتوسط المتحرك (Moving Average) ومعايرة ديناميكية للعتبات داخل ذاكرة المتحكم."
          },
          {
            challenge: "ارتفاع زمن التأخير وسقوط الإطارات عند دمج بث الفيديو مع بيانات الحساسات اللحظية.",
            solution: "فصل مسار بث الفيديو المباشر (MJPEG Socket) عن قناة بيانات القياس الخفيفة (WebSocket JSON)."
          }
        ],
        securityAndTesting: "تم اختبار العتاد فعلياً في حلبات مسابقة RoboCup MICA 2023، وتأمين جلسات التحكم عبر الشبكة المحلية.",
        statusAndLimitations: "تتبع المسار الذاتي وتفادي العوائق موثقان عملياً على العتاد الفيزيائي. وحدة الرؤية الحاسوبية بالذكاء الاصطناعي هي نموذج أولي تجريبي للتقييم."
      }
    }
  },
  {
    id: "hr-management-platform",
    requestServiceId: "management-systems",
    evidence: {
      revision: "99335c2f5e8200ef11dcb8c0183625bd645a100c",
      decision: "Keep member points scoped to the selected member and offer reports as downloadable data and printable views.",
      result: "The source includes member operations, points-isolation verification code, and CSV / JSON / browser-print reporting. The dashboard screenshot shows the interface; it does not prove deployed behavior.",
      limit: "Recorded test results have not been rerun here. Live availability and database policy enforcement require separate checks; no production outcome is claimed.",
      artifacts: [
        { path: "src/lib/tests/points-isolation-verification.ts", label: "Points isolation verification source", labelAr: "مصدر التحقق من عزل النقاط" },
        { path: "src/app/[locale]/reports/page.tsx", label: "Report implementation", labelAr: "تنفيذ التقارير" },
        { path: "docs/TEST_RESULTS.md", label: "Recorded test results", labelAr: "نتائج اختبارات مسجلة" },
      ],
      ar: {
        decision: "تقييد نقاط العضو بالعضو المختار وإتاحة التقارير كبيانات قابلة للتنزيل وعروض للطباعة.",
        result: "يتضمن المصدر عمليات الأعضاء وكود التحقق من عزل النقاط وتقارير CSV وJSON والطباعة من المتصفح. تعرض لقطة لوحة التحكم الواجهة ولا تثبت سلوك نسخة منشورة.",
        limit: "لم تُشغّل نتائج الاختبارات المسجلة مجددًا هنا. يلزم فحص مستقل لتوافر النشر وتطبيق سياسات قاعدة البيانات، دون ادعاء نتائج إنتاجية.",
      },
    },
    highlight: {
      rank: 1,
      focus: "Full-stack operations",
      reason: "The broadest web application in the collection: member operations, performance tracking, reporting, and a database-backed interface.",
      ar: {
        focus: "تطبيق ويب متكامل",
        reason: "أوسع تطبيق ويب في المجموعة؛ يجمع إدارة الأعضاء ومتابعة الأداء والتقارير وواجهة مرتبطة بقاعدة بيانات."
      }
    },
    title: "GDG Operations & Member Performance Platform",
    category: "Full-Stack Web",
    headline: "A bilingual operations platform for GDG NCTU with member performance tracking, reporting, and 17 documented operational modules.",
    description: "A full-stack case study for university developer-community operations, bringing together member records, role-aware screens, points ledgers, printable reports, and smart reminders.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Radix UI", "Print / CSV / JSON Reports"],
    status: "Active Case Study",
    githubUrl: "https://github.com/HossamAhmedSoft/hr-management-platform",
    thumbnailUrl: "/projects/hr-management-platform/dashboard.jpg",
    caseStudy: {
      problem: "Community organizations with multiple technical tracks (AI, Mobile, Web, DevOps) often struggle with fragmented spreadsheets for tracking attendance, member engagement points, and project milestones.",
      architecture: "Next.js App Router application with interactive operational screens, Supabase integration, PostgreSQL schema and RLS policy definitions, plus an internal/local-storage fallback. The manifest declares Next.js 16.4.0 and React 19.3.0, with TypeScript strict mode configured.",
      individualContribution: "Built operational modules for members, attendance, tasks, and evaluations; implemented member-points tracking, executive reporting, smart reminders, and responsive Arabic and English screens.",
      technologyChoices: "Uses Next.js and TypeScript for the web application, Supabase and PostgreSQL for database integration, and Radix UI with Tailwind CSS for the interface. Reports support CSV and JSON downloads and browser print / Save as PDF.",
      keyFeatures: [
        "17 comprehensive modules covering member onboarding, task tracking, evaluations, and attendance",
        "Individual member points ledgers with committee-aware filtering and dedicated verification sources",
        "Executive reports with CSV / JSON export and browser print / Save as PDF",
        "Smart reminder engine flagging inactive members and approaching milestone deadlines",
        "Full bilingual support (English & Arabic) aligned with Egyptian calendar guidelines",
        "Strict TypeScript configuration and test sources for points, roles, registration, and smart features"
      ],
      challengesAndSolutions: [
        {
          challenge: "Keeping member and committee points separate across operational views.",
          solution: "Added member-scoped points filtering and verification sources for isolation logic; deployed database enforcement still requires separate validation."
        },
        {
          challenge: "Making operational reports usable outside the application.",
          solution: "Provided CSV and JSON downloads and printable report views using the browser print workflow."
        }
      ],
      securityAndTesting: "The repository contains role-policy definitions, RLS migrations, and dedicated test sources. Its test-results document records prior checks; these were not rerun in this review. Source-level filtering and local test results do not establish the security of a deployed database.",
      statusAndLimitations: "Active full-stack case study. The source supports database integration and a local fallback. The advertised deployments returned HTTP 404 during the portfolio review, so no working live demo or current production deployment is claimed."
    },
    ar: {
      title: "منصة إدارة العمليات وتقييم الأداء لمجتمع GDG NCTU",
      headline: "منصة عمليات بالعربية والإنجليزية لمجتمع GDG NCTU، تضم متابعة أداء الأعضاء والتقارير و17 وحدة تشغيلية موثقة.",
      description: "دراسة حالة لتطبيق ويب متكامل لإدارة مجتمع المطورين الجامعي، يجمع سجلات الأعضاء وشاشات مرتبطة بالأدوار وسجلات النقاط وتقارير قابلة للطباعة وتذكيرات ذكية.",
      caseStudy: {
        problem: "تعاني المجتمعات الطلابية ذات المسارات التقنية المتعددة من تشتت البيانات في جداول تقليدية عند متابعة الحضور ونقاط التفاعل وتسليم المهام.",
        architecture: "تطبيق Next.js App Router بشاشات تشغيل تفاعلية وتكامل Supabase ومخططات PostgreSQL وتعريفات سياسات RLS، مع وضع بديل يعتمد على قاعدة داخلية والتخزين المحلي. يحدد ملف الحزم Next.js 16.4.0 وReact 19.3.0، مع تفعيل نمط TypeScript الصارم.",
        individualContribution: "بناء وحدات الأعضاء والحضور والمهام والتقييمات، ومتابعة نقاط الأعضاء، والتقارير التنفيذية، والتذكيرات الذكية، وواجهات متجاوبة بالعربية والإنجليزية.",
        technologyChoices: "استخدام Next.js وTypeScript للتطبيق، وSupabase وPostgreSQL لتكامل قاعدة البيانات، وRadix UI وTailwind CSS للواجهة. تدعم التقارير تنزيل CSV وJSON والطباعة أو الحفظ بصيغة PDF من المتصفح.",
        keyFeatures: [
          "17 وحدة تشغيلية شاملة تغطي تأهيل الأعضاء، وتتبع المهام، والتقييمات، والحضور",
          "سجلات نقاط فردية مع تصفية مرتبطة باللجان ومصادر تحقق مخصصة",
          "تقارير تنفيذية تدعم CSV وJSON والطباعة أو الحفظ بصيغة PDF من المتصفح",
          "محرك تذكيرات ذكي لرصد الأعضاء غير النشطين والتنبيه بالمواعيد النهائية",
          "دعم كامل للغتين العربية والإنجليزية متوافق مع التقويم الأكاديمي المصري",
          "إعداد TypeScript صارم ومصادر اختبارات للنقاط والأدوار والتسجيل والميزات الذكية"
        ],
        challengesAndSolutions: [
          {
            challenge: "فصل نقاط الأعضاء واللجان عبر شاشات التشغيل.",
            solution: "إضافة تصفية للنقاط حسب العضو ومصادر تحقق لمنطق العزل، مع بقاء التحقق من تطبيق العزل في قاعدة البيانات المنشورة خطوة مستقلة."
          },
          {
            challenge: "إتاحة استخدام تقارير التشغيل خارج التطبيق.",
            solution: "توفير تنزيل CSV وJSON وعروض تقارير قابلة للطباعة عبر المتصفح."
          }
        ],
        securityAndTesting: "يتضمن المستودع تعريفات للأدوار وسياسات RLS ومصادر اختبارات مخصصة. يوثق ملف نتائج الاختبارات فحوصات سابقة لم تُشغّل مجددًا في هذه المراجعة. لا تثبت تصفية المصدر والاختبارات المحلية أمان قاعدة بيانات منشورة.",
        statusAndLimitations: "دراسة حالة نشطة لتطبيق ويب متكامل يدعم قاعدة بيانات ووضع تخزين محلي بديل. أعادت روابط النشر المعلنة HTTP 404 أثناء مراجعة البورتفوليو، لذلك لا يُدّعى وجود عرض مباشر يعمل أو نشر إنتاجي حالي."
      }
    }
  },
  {
    id: "student-information-system-cli",
    requestServiceId: "management-systems",
    title: "University Student Information System (SIS)",
    category: "Systems & C++",
    headline: "High-performance C++17 object-oriented enterprise terminal ERP with multi-portal access and file persistence.",
    description: "An educational ERP platform architected in modern C++ featuring dedicated portals for Students, Professors, and Administrators, with automated GPA calculations, course prerequisites, and attendance tracking.",
    technologies: ["C++17", "Object-Oriented Architecture", "STL Containers", "File I/O Streams", "MSVC"],
    status: "Verified Prototype",
    githubUrl: "https://github.com/HossamAhmedSoft/student-information-system-cli",
    thumbnailUrl: "/projects/student-information-system-cli/terminal.jpg",
    caseStudy: {
      problem: "Academic institutions require robust data management systems that model complex relationships between students, faculty, course catalogs, grade calculations, and prerequisite validations without web framework overhead.",
      architecture: "Polymorphic object-oriented architecture in C++: Abstract base `User` class inherited by `Student`, `Professor`, and `Admin`; centralized `UniversityDatabase` manager orchestrating relational mappings in memory with persistent disk serialization.",
      individualContribution: "Designed complete class hierarchy, implemented credit-weighted cumulative GPA algorithms, wrote prerequisite verification logic, and structured binary/text file serialization.",
      technologyChoices: "Selected C++17 for high execution speed, strict type safety, deterministic memory allocation, and zero-overhead abstraction.",
      keyFeatures: [
        "Three role-isolated portals: Student (records, enrollment), Professor (grading, attendance), Admin (catalogs, accounts)",
        "Cumulative GPA engine supporting 4.0 grading scale with credit-hour weighting",
        "Dynamic course catalog with strict prerequisite checking and seat availability counters",
        "Lecture hall and section schedule clash detection",
        "Robust file serialization guaranteeing session persistence across restarts"
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing memory leaks and circular pointer references between Students and Enrolled Courses.",
          solution: "Applied modern C++ RAII principles and smart pointers (`std::shared_ptr`, `std::weak_ptr`) for lifecycle management."
        },
        {
          challenge: "Handling corrupted or missing data files gracefully on startup.",
          solution: "Implemented schema validation on file deserialization with automatic rollback to safe default state."
        }
      ],
      securityAndTesting: "Rigorous compilation with MSVC (Visual Studio 2022) with zero warnings under `/W4`. Input validation blocks buffer overflows and invalid numeric entries.",
      statusAndLimitations: "Complete terminal CLI ERP. Codebase is structured modularly for easy binding to a graphical front-end."
    },
    ar: {
      title: "نظام معلومات الطلاب الجامعي (University SIS)",
      headline: "نظام ERP جامعي عالي الأداء عبر الطرفية مبني بلغة C++17 الحديثة والبرمجة كائنية التوجه مع حفظ مستمر للبيانات.",
      description: "منصة إدارة تعليمية مبنية بلغة C++ الحديثة تضم ثلاث بوابات مستقلة (للطلاب، والأساتذة، والإدارة)، مع حساب آلي للمعدل التراكمي GPA، والتحقق من المتطلبات السابقة للمقررات، ورصد الحضور.",
      caseStudy: {
        problem: "تحتاج المؤسسات الأكاديمية إلى أنظمة إدارة بيانات سريعة وموثوقة لنمذجة العلاقات المعقدة بين الطلاب وأعضاء هيئة التدريس والمقررات وحسابات الدرجات دون عبء أطر العمل الثقيلة.",
        architecture: "معمارية كائنية التوجه متعددة الأشكال (Polymorphic OOP) في C++: فئة أساسية مجردة `User` ترثها فئات `Student` و `Professor` و `Admin`، مع مدير قاعدة بيانات مركزي يدير العلاقات في الذاكرة ويحفظها على القرص.",
        individualContribution: "تصميم الهيكل الكامل للفئات، وتنفيذ خوارزميات حساب المعدل التراكمي الموزون بالساعات المعتمدة، وبناء منطق فحص المتطلبات السابقة وحفظ الملفات.",
        technologyChoices: "اختيار C++17 لسرعة التنفيذ الفائقة، والتحكم الدقيق بالذاكرة، والتجريد البرمجي بدون تكلفة أداء إضافية.",
        keyFeatures: [
          "ثلاث بوابات معزولة الصلاحيات: الطالب (التسجيل والسجل الأكاديمي)، الأستاذ (رصد الدرجات والحضور)، المسؤول (إدارة المقررات والحسابات)",
          "محرك حساب المعدل التراكمي (GPA) بمقياس 4.0 موزون بالساعات المعتمدة",
          "دليل مقررات ديناميكي مع فحص صارم للمتطلبات السابقة وعداد للمقاعد المتاحة",
          "كشف تعارضات جداول المحاضرات والقاعات الدراسية",
          "حفظ واسترجاع متين للبيانات عبر الملفات يضمن استمرارية الجلسات"
        ],
        challengesAndSolutions: [
          {
            challenge: "منع تسرب الذاكرة والمراجع الدائرية للمؤشرات بين كائنات الطلاب والمقررات المسجلة.",
            solution: "تطبيق مبادئ RAII في C++ الحديثة والمؤشرات الذكية (`std::shared_ptr`, `std::weak_ptr`) لإدارة دورة حياة الكائنات."
          },
          {
            challenge: "التعامل الآمن مع ملفات البيانات التالفة أو المفقودة عند بدء التشغيل.",
            solution: "إضافة تحقق من صحة هيكل البيانات عند القراءة مع استعادة تلقائية للحالة الآمنة."
          }
        ],
        securityAndTesting: "ترجمة برمجية صارمة عبر مترجم MSVC (Visual Studio 2022) بصفر تحذيرات تحت مستوى `/W4`، مع تنقية المدخلات لمنع أخطاء التدفق.",
        statusAndLimitations: "نظام ERP مكتمل عبر الطرفية (CLI) ومصمم بهيكلية معيارية تسهل ربطه بواجهة رسومية."
      }
    }
  },
  {
    id: "classical-cryptography-toolkit",
    requestServiceId: "ai-assisted-consulting",
    evidence: {
      revision: "f3bc2dd1bcf09554ed39fe8ef821ee7d16d5679d",
      decision: "Separate cipher algorithms and alphabet handling from the GUI and CLI so the core transformations can be tested independently.",
      result: "The repository provides Caesar, Vigenère, and Rail Fence modules, Arabic / English alphabet handling, and dedicated test sources. Its README records a passing core test run.",
      limit: "No fresh test execution is claimed. The supplied runner omits the separate multilingual module. Classical ciphers are educational and unsuitable for protecting sensitive information.",
      artifacts: [
        { path: "ciphers/alphabets.py", label: "Arabic and English alphabet handling", labelAr: "معالجة الأبجديتين العربية والإنجليزية" },
        { path: "tests/test_multilang.py", label: "Multilingual test source", labelAr: "مصدر اختبارات اللغات" },
        { path: "tests/run_tests.py", label: "Core test runner", labelAr: "مشغّل الاختبارات الأساسية" },
        { path: "README.md", label: "Usage and recorded test result", labelAr: "الاستخدام ونتيجة الاختبارات المسجلة" },
      ],
      ar: {
        decision: "فصل خوارزميات التشفير ومعالجة الحروف عن الواجهتين الرسومية والطرفية لاختبار التحويلات الأساسية بصورة مستقلة.",
        result: "يوفر المستودع وحدات Caesar وVigenère وRail Fence ومعالجة الحروف العربية والإنجليزية ومصادر اختبارات مخصصة. يسجل README نتيجة سابقة ناجحة للاختبارات الأساسية.",
        limit: "لا يُدّعى تشغيل اختبارات جديد. لا يشمل المشغّل المرفق وحدة اختبارات اللغات المنفصلة. الشفرات الكلاسيكية تعليمية ولا تصلح لحماية المعلومات الحساسة.",
      },
    },
    highlight: {
      rank: 3,
      focus: "Algorithms & testing",
      reason: "Readable cipher modules, Arabic and English support, GUI and CLI entry points, and dedicated automated tests.",
      ar: {
        focus: "الخوارزميات والاختبارات",
        reason: "وحدات خوارزميات واضحة، ودعم للعربية والإنجليزية، وواجهتان رسومية وطرفية، واختبارات آلية مخصصة."
      }
    },
    title: "Classical Cryptography & Cipher Solver Suite",
    category: "Cryptography",
    headline: "Bilingual Python cryptography workbench with Caesar, Vigenère, and Rail Fence ciphers, GUI and CLI tools, and an automated unittest suite.",
    description: "A comprehensive cryptography toolkit featuring visual graphical interfaces (Tkinter) and command-line solvers, complete with Tabula Recta lookup tables, brute-force frequency analysis, and bilingual support (Arabic & English).",
    technologies: ["Python 3", "Tkinter", "unittest", "Modular Arithmetic", "Algorithms"],
    status: "Educational Tool",
    githubUrl: "https://github.com/HossamAhmedSoft/classical-cryptography-toolkit",
    thumbnailUrl: "/projects/classical-cryptography-toolkit/gui.jpg",
    caseStudy: {
      problem: "Understanding foundational cryptographic principles requires hands-on exploration of polyalphabetic and transposition ciphers, visual representation of keystreams, and empirical validation through automated mathematical tests.",
      architecture: "Cipher implementations live in `ciphers/`, separate from the Tkinter presentation layer in `gui/` and the command-line interface in `cli.py`. Core algorithms use modular transformations and the Python standard library.",
      individualContribution: "Implemented cipher algorithms, Tabula Recta visualization, brute-force key exploration, Arabic and English character handling, and automated unittest cases for encryption, decryption, and validation.",
      technologyChoices: "Selected Python 3 for readable algorithmic implementations, Tkinter for the desktop interface, and unittest for round-trip, boundary, key-validation, and bilingual test cases.",
      keyFeatures: [
        "Caesar Cipher with arbitrary shift offsets and automated brute-force key recovery",
        "Vigenère Cipher with key expansion, Tabula Recta visualization, and polyalphabetic mapping",
        "Rail Fence Transposition Cipher with configurable rail counts and zigzag traversal",
        "Bilingual alphabet support: English (26 characters) and Arabic (28 characters)",
        "69 core unittest cases plus 24 additional multilingual test methods in the public source"
      ],
      challengesAndSolutions: [
        {
          challenge: "Handling Unicode Arabic character ordering and letter normalization during modular arithmetic shifts.",
          solution: "Constructed dedicated Arabic character offset tables mapping Unicode codepoints to normalized modular integer domains."
        },
        {
          challenge: "Boundary conditions in Rail Fence cipher when message length is shorter than key rails.",
          solution: "Implemented matrix boundary clamps and validated with edge-case parameter test fixtures."
        }
      ],
      securityAndTesting: "The public source defines 69 core unittest cases and 24 additional multilingual test methods. The included runner loads the three core modules; test discovery is needed to include the multilingual module. The README records a 69-test passing run; no fresh execution or timing is claimed here.",
      statusAndLimitations: "Educational algorithm workbench with GUI and CLI interfaces. These classical ciphers are for learning and academic reference, not protection of sensitive data or modern transport security."
    },
    ar: {
      title: "حزمة أدوات التشفير الكلاسيكي وكسر الشفرات (Cryptography Suite)",
      headline: "بيئة تشفير تعليمية بالعربية والإنجليزية بلغة Python، تضم خوارزميات Caesar و Vigenère و Rail Fence وواجهتين رسومية وطرفية واختبارات unittest.",
      description: "مجموعة أدوات تشفير شاملة تضم واجهة رسومية تفاعلية (Tkinter) وأدوات سطر أوامر، مع جداول Tabula Recta المرئية، وكسر الشفرات بالقوة الغاشمة، ودعم كامل للأبجديتين العربية والإنجليزية.",
      caseStudy: {
        problem: "يتطلب إتقان المبادئ الرياضية للتشفير استكشافاً عملياً لخوارزميات الإبدال المتعدد والتبديل الموضعي، وتمثيلاً بصرياً لتدفق المفاتيح، وتحققاً رياضياً عبر اختبارات مؤتمتة.",
        architecture: "تنفيذ الخوارزميات داخل `ciphers/` منفصل عن واجهة Tkinter داخل `gui/` وأداة سطر الأوامر `cli.py`، مع اعتماد النواة على الحساب المعياري ومكتبة Python القياسية.",
        individualContribution: "تنفيذ خوارزميات التشفير وفك التشفير، وعرض Tabula Recta، وتجربة المفاتيح بالقوة الغاشمة، ومعالجة الحروف العربية والإنجليزية، واختبارات unittest للتحقق من النتائج والمدخلات.",
        technologyChoices: "اختيار Python 3 لوضوح الخوارزميات، وTkinter للواجهة المكتبية، وunittest لاختبارات التشفير وفك التشفير والحالات الحدية والمفاتيح ودعم اللغتين.",
        keyFeatures: [
          "شفرة قيصر (Caesar Cipher) مع إزاحات مخصصة واسترجاع آلي للمفتاح بالقوة الغاشمة",
          "شفرة فيجينير (Vigenère Cipher) مع تمديد المفاتيح وعرض جدول Tabula Recta التفاعلي",
          "شفرة سياج السكة الحديدية (Rail Fence) بعدد مسارات قابل للتخصيص ومسح متعرج",
          "دعم ثنائي اللغة للأبجدية الإنجليزية (26 حرفاً) والأبجدية العربية (28 حرفاً)",
          "69 اختبار unittest أساسيًا و24 دالة اختبار إضافية لدعم اللغات في المصدر العام"
        ],
        challengesAndSolutions: [
          {
            challenge: "معالجة ترتيب حروف اليونيكود العربية وتوحيد أشكال الحروف أثناء عمليات الإزاحة الحسابية المعيارية.",
            solution: "بناء جداول فهرسة مخصصة للحروف العربية تربط نقاط Unicode بنطاقات أعداد صحيحة معيارية."
          },
          {
            challenge: "معالجة الحالات الحدية في خوارزمية Rail Fence عندما يكون طول النص أقصر من عدد المسارات.",
            solution: "تطبيق قيود حدودية للمصفوفات والتحقق منها عبر اختبارات الحالات الحدية."
          }
        ],
        securityAndTesting: "يحتوي المصدر العام على 69 اختبار unittest أساسيًا و24 دالة اختبار إضافية للغات. يشغّل الملف المرفق الوحدات الأساسية الثلاث؛ وإدراج اختبارات اللغات يتطلب اكتشاف جميع الاختبارات. يوثّق README نتيجة سابقة ناجحة لـ69 اختبارًا، دون ادعاء تشغيل أو قياس زمن جديد هنا.",
        statusAndLimitations: "بيئة خوارزمية وتعليمية مكتملة وموثقة؛ الخوارزميات كلاسيكية مخصصة للمرجعية الأكاديمية."
      }
    }
  },
  {
    id: "crypto-desktop-suite",
    requestServiceId: "ai-assisted-consulting",
    title: "Java Cryptography & Security Desktop Suite",
    category: "Cryptography",
    headline: "Modern Java Swing desktop workbench implementing AES-CBC, RSA key generation (512–2048 bit), and SHA hashing with FlatLaf UI.",
    description: "A visual cryptographic desktop application utilizing the Java Cryptography Architecture (JCA) for symmetric AES encryption, asymmetric RSA key generation, and SHA cryptographic hashing.",
    technologies: ["Java SE", "Java Swing", "FlatLaf Theme", "JCA (JCE)", "AES-CBC", "RSA", "SHA-1/256"],
    status: "Verified Prototype",
    githubUrl: "https://github.com/HossamAhmedSoft/crypto-desktop-suite",
    thumbnailUrl: "/projects/crypto-desktop-suite/desktop.jpg",
    caseStudy: {
      problem: "Developers and students need an intuitive visual tool to inspect cryptographic transformations, examine raw ciphertext hexadecimal/Base64 encodings, and understand initialization vector (IV) behavior.",
      architecture: "Event-driven Java desktop application utilizing FlatLaf modern UI engine. Cryptographic operations utilize standard `javax.crypto` and `java.security` providers on background worker threads.",
      individualContribution: "Designed the modern dark UI layout, implemented AES-128/192/256-bit CBC encryption pipelines with PKCS5 padding, and built RSA key generation interfaces.",
      technologyChoices: "Selected Java Cryptography Architecture (JCA) for standards compliance and hardware-accelerated AES instruction support.",
      keyFeatures: [
        "Symmetric encryption workbench supporting AES in CBC and ECB modes with customizable keys and IVs",
        "Asymmetric RSA key pair generator with selectable bit lengths (512, 1024, 2048-bit)",
        "Cryptographic hash digest calculator with instant multi-algorithm checksums",
        "Modern FlatLaf dark theme interface with custom typography and SVG vector icons",
        "Raw hexadecimal and Base64 format conversion utilities"
      ],
      challengesAndSolutions: [
        {
          challenge: "Preventing Swing UI freezing during computational generation of 2048-bit RSA prime key pairs.",
          solution: "Offloaded prime generation and cryptographic calculations to `SwingWorker` background threads."
        }
      ],
      securityAndTesting: "Uses standard secure random (`SecureRandom`) generators for IV and key creation. Verified compilation with standard `javac` on Java SE.",
      statusAndLimitations: "Java desktop learning project. Legacy options include ECB, SHA-1, and small RSA keys; their presence is educational, not a recommendation for production security. No deployed backend, security audit, or fresh runtime verification is claimed."
    },
    ar: {
      title: "حزمة تطبيقات التشفير وأمن المعلومات المكتبية بلغة Java",
      headline: "تطبيق سطح مكتب حديث بـ Java Swing وواجهة FlatLaf يدعم تشفير AES-CBC وتوليد مفاتيح RSA (512–2048 bit) وخوارزميات التجزئة SHA.",
      description: "تطبيق مكتبي بصري يعتمد على معمارية التشفير في جافا (JCA) للتشفير التماثلي AES، وتوليد المفاتيح غير التماثلية RSA، وحساب البصمات التشفيرية SHA.",
      caseStudy: {
        problem: "يحتاج المطورون وطلاب أمن المعلومات إلى أداة بصرية تفاعلية لفحص التحويلات التشفيرية، ومعاينة النصوص المشفرة بصيغ Hex/Base64، وفهم سلوك متجهات التهيئة (IV).",
        architecture: "تطبيق مكتبي مبني بـ Java Swing ومحرك الواجهات الحديث FlatLaf، ينفذ العمليات التشفيرية عبر مكتبات `javax.crypto` و `java.security` القياسية على خيوط معالجة خلفية.",
        individualContribution: "تصميم الواجهة الليلية الحديثة، وتنفيذ مسارات تشفير AES-128/192/256-bit بنمط CBC وحشو PKCS5، وبناء واجهات توليد مفاتيح RSA.",
        technologyChoices: "اختيار معمارية التشفير القياسية في جافا (JCA) للتوافق مع المعايير الأمنية ودعم تسريع العتاد لخوارزمية AES.",
        keyFeatures: [
          "منصة تشفير تماثلي تدعم AES بنمطي CBC و ECB مع تخصيص المفاتيح ومتجه التهيئة IV",
          "مولد أزواج مفاتيح RSA غير التماثلية بأطوال بت قابلة للاختيار (512، 1024، 2048 بت)",
          "حاسبة بصمات التجزئة التشفيرية (SHA) للتحقق الفوري من سلامة البيانات",
          "واجهة مستخدم حديثة بالوضع الليلي عبر FlatLaf مع أيقونات متجهة وتنسيق واضح",
          "أدوات تحويل فوري بين الصيغ الست عشرية (Hexadecimal) و Base64"
        ],
        challengesAndSolutions: [
          {
            challenge: "منع تجمد واجهة المستخدم الرسومية أثناء العمليات الحسابية الثقيلة لتوليد مفاتيح RSA بطول 2048 بت.",
            solution: "فصل عمليات توليد الأعداد الأولية والحسابات التشفيرية في خيوط خلفية مستقلة (`SwingWorker`)."
          }
        ],
        securityAndTesting: "اعتماد مولدات الأرقام العشوائية الآمنة (`SecureRandom`) لتوليد المفاتيح ومتجهات التهيئة، مع التحقق من سلامة الترجمة عبر `javac`.",
        statusAndLimitations: "مشروع Java مكتبي للتعلم. تتضمن الخيارات القديمة ECB وSHA-1 ومفاتيح RSA صغيرة لأغراض تعليمية وليست توصية لأمان الإنتاج. لا يُدّعى وجود خادم منشور أو تدقيق أمني أو تحقق جديد أثناء التشغيل."
      }
    }
  },
  {
    id: "mdboutique-ecommerce-pwa",
    requestServiceId: "website-development",
    evidence: {
      revision: "eb4e1d4810596270be59395c845b3d3600be00cb",
      decision: "Use browser-side cart persistence and a network-first service worker with cached fallback for the storefront.",
      result: "The source contains product browsing, cart and checkout screens, a web app manifest, and service-worker caching. Existing storefront screenshots document the interface.",
      limit: "This is a commerce prototype. Payment processing, deployed admin authorization, and reconciled database policies are not established. No automated test result or sales metric is claimed.",
      artifacts: [
        { path: "cart.html", label: "Cart implementation", labelAr: "تنفيذ سلة التسوق" },
        { path: "checkout.html", label: "Checkout screen source", labelAr: "مصدر شاشة إتمام الطلب" },
        { path: "sw.js", label: "Caching strategy", labelAr: "استراتيجية التخزين المؤقت" },
        { path: "supabase/full-schema.sql", label: "Database schema source", labelAr: "مصدر مخطط قاعدة البيانات" },
      ],
      ar: {
        decision: "حفظ السلة داخل المتصفح واستخدام Service Worker يجلب من الشبكة أولًا ويرجع للمحتوى المخزن عند توافره.",
        result: "يتضمن المصدر تصفح المنتجات وشاشات السلة وإتمام الطلب وملف تعريف تطبيق الويب والتخزين المؤقت. توثق لقطات المتجر الموجودة الواجهة.",
        limit: "نموذج أولي للتجارة؛ لم تثبت معالجة الدفع أو صلاحيات الإدارة المنشورة أو توحيد سياسات قاعدة البيانات. لا يُدّعى نجاح اختبارات آلية أو مقاييس مبيعات.",
      },
    },
    highlight: {
      rank: 2,
      focus: "Commerce & web platform",
      reason: "An end-to-end storefront case study with catalog browsing, a persistent cart, checkout screens, and progressive web app assets.",
      ar: {
        focus: "التجارة الإلكترونية والويب",
        reason: "دراسة حالة لمتجر يجمع تصفح المنتجات وسلة مستمرة وشاشات إتمام الطلب وأصول تطبيق ويب تقدمي."
      }
    },
    title: "MDBoutique Luxury Retail Platform & PWA",
    category: "Full-Stack Web",
    headline: "Responsive luxury retail storefront and Progressive Web App with service worker caching, live catalog filtering, and persistent cart.",
    description: "A responsive commerce case study built with Vanilla JavaScript ES6+, a persistent cart, checkout and admin screens, progressive web app assets, and Supabase database integration sources.",
    technologies: ["HTML5", "CSS3", "JavaScript ES6+", "Service Workers (PWA)", "LocalStorage", "Supabase", "Responsive Design"],
    status: "Engineering Prototype",
    githubUrl: "https://github.com/HossamAhmedSoft/mdboutique-ecommerce-pwa",
    thumbnailUrl: "/projects/mdboutique/storefront.png",
    caseStudy: {
      problem: "Modern web retail demands fast initial render times, offline resilience, and intuitive client-side catalog navigation without heavy front-end framework overhead.",
      architecture: "A web-standards storefront with browser-side cart state, checkout and admin pages, and Supabase database schema sources. Its service worker (`sw.js`) attempts network requests first and falls back to cached responses when available.",
      individualContribution: "Built product catalog rendering engine, designed responsive CSS layouts with glassmorphic cards, implemented cart persistence, and engineered service worker caching strategy.",
      technologyChoices: "Selected native HTML, CSS, and JavaScript for direct control over storefront behavior, service workers for cached fallback, localStorage for cart persistence, and Supabase integration sources for database-backed workflows.",
      keyFeatures: [
        "Web app manifest and service-worker assets for installation and cached fallback",
        "Real-time instant client-side catalog search and category filtering",
        "Persistent shopping cart with live quantity manipulation and price calculation",
        "Checkout screens with an order-summary workflow",
        "Admin interface and Supabase database schema sources alongside the storefront"
      ],
      challengesAndSolutions: [
        {
          challenge: "Balancing current storefront assets with a fallback when the network is unavailable.",
          solution: "Implemented network-first service-worker fetching with cached-response fallback."
        }
      ],
      securityAndTesting: "The repository contains database schema and policy scripts, but their access rules differ and need reconciliation before deployment. No automated test suite was found in the reviewed tree. Payment integration and deployed admin authorization are not verified.",
      statusAndLimitations: "Commerce and PWA engineering prototype. Storefront and checkout interfaces are available in the source; production payment processing, database access rules, and a working live deployment remain outside the verified scope."
    },
    ar: {
      title: "منصة التجارة الإلكترونية وتطبيق الويب التقدمي (MDBoutique PWA)",
      headline: "متجر إلكتروني متجاوب وتطبيق ويب تقدمي (PWA) مع تخزين مؤقت عبر Service Worker، وتصفية فورية للمنتجات، وسلة تسوق مستمرة.",
      description: "دراسة حالة لمتجر متجاوب مبني بـJavaScript ES6+، يضم سلة مستمرة وشاشات إتمام الطلب والإدارة وأصول تطبيق ويب تقدمي ومصادر تكامل قاعدة بيانات Supabase.",
      caseStudy: {
        problem: "تتطلب منصات التجزئة الحديثة سرعة تحميل فائقة في اللحظة الأولى، وقدرة على العمل دون اتصال (Offline)، وتصفحاً سلساً للفهرس دون عبء الحزم البرمجية الضخمة.",
        architecture: "متجر مبني بمعايير الويب القياسية مع حالة للسلة داخل المتصفح وصفحات للطلب والإدارة ومصادر مخطط قاعدة Supabase. يحاول Service Worker في `sw.js` جلب الطلبات من الشبكة أولًا ثم يرجع إلى النسخة المخزنة عند توافرها.",
        individualContribution: "بناء محرك عرض فهرس المنتجات، وتصميم التخطيطات المتجاوبة، وبرمجة استمرارية سلة التسوق، وهندسة استراتيجية التخزين المؤقت عبر Service Worker.",
        technologyChoices: "اختيار HTML وCSS وJavaScript للتحكم المباشر في المتجر، وService Worker للرجوع إلى النسخة المخزنة، وlocalStorage لاستمرارية السلة، ومصادر تكامل Supabase لمسارات البيانات.",
        keyFeatures: [
          "ملف Web App Manifest وService Worker لدعم التثبيت والرجوع إلى المحتوى المخزن",
          "بحث فوري وتصفية لحظية للمنتجات حسب الفئات من جهة العميل",
          "سلة تسوق مستمرة مع تعديل حي للكميات وحساب تلقائي للأسعار",
          "شاشات لإتمام الشراء ومسار لعرض ملخص الطلب",
          "واجهة إدارة ومصادر مخطط قاعدة بيانات Supabase إلى جانب المتجر"
        ],
        challengesAndSolutions: [
          {
            challenge: "الموازنة بين تحديث أصول المتجر وإتاحة بديل عند تعذر الاتصال.",
            solution: "تنفيذ استراتيجية جلب من الشبكة أولًا عبر Service Worker، مع الرجوع إلى الاستجابة المخزنة عند الحاجة."
          }
        ],
        securityAndTesting: "يتضمن المستودع مخططات وسياسات قاعدة بيانات تختلف قواعد الوصول بينها وتحتاج إلى توحيد قبل النشر. لم تظهر حزمة اختبارات آلية في الشجرة المراجعة، ولم يُتحقق من تكامل الدفع أو صلاحيات الإدارة المنشورة.",
        statusAndLimitations: "نموذج هندسي للتجارة الإلكترونية وتطبيقات الويب التقدمية. تتوافر واجهات المتجر وإتمام الطلب في المصدر، بينما تظل معالجة الدفع الإنتاجية وقواعد الوصول لقاعدة البيانات والعرض المباشر العامل خارج النطاق المتحقق منه."
      }
    }
  },
  {
    id: "student-care",
    requestServiceId: "fullstack-applications",
    title: "StudentCare — University Student Platform",
    category: "Full-Stack Web",
    headline: "A university platform for admissions, campus activities, attendance, participation points, and student follow-up.",
    description: "StudentCare brings admission review, student profiles, complaints, activities, events, volunteering, points, and reporting into one Arabic–English university application.",
    technologies: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL / Supabase", "NestJS / Socket.IO", "Zod"],
    status: "Active Case Study",
    githubUrl: "https://github.com/HossamAhmedSoft/StudentCare",
    thumbnailUrl: "/projects/student-care/cover.svg",
    thumbnailAlt: "Illustrated StudentCare project cover showing admissions, activities, attendance, and documents",
    author: { type: "Organization", name: "StudentCare Team" },
    caseStudy: {
      problem: "Students and university staff need a connected way to follow admission applications, participation, complaints, and activity records instead of tracking each process separately.",
      architecture: "An npm-workspaces monorepo with a Next.js web application containing the main HTTP API, Prisma data access, and PostgreSQL/Supabase persistence. The secondary NestJS application is retained as an optional Socket.IO realtime gateway. Shared packages contain types and validation, and the interface provides Arabic and English content.",
      individualContribution: "Project scope: student-facing workflows and staff tools for admission review, complaints, activities, events, volunteering, participation records, and reporting. The repository credits the StudentCare Team; individual responsibilities are not separately attributed in the inspected source.",
      technologyChoices: "The web application uses Next.js, React, and TypeScript, with Tailwind CSS for styling, Prisma for database access, and Zod validation schemas. PostgreSQL/Supabase stores university records. NestJS and Socket.IO support the optional realtime gateway alongside the web API.",
      keyFeatures: [
        "Admission application review and student-profile listings",
        "Complaints and suggestions with replies, attachments, and status filtering",
        "Activity registration and attendance using expiring QR tokens",
        "Free event tickets and immediate club membership",
        "Volunteer applications, status updates, and credited hours",
        "Participation-point records, reward redemption, and scoped reporting dashboards",
        "Certificate identities and a public certificate-verification endpoint"
      ],
      challengesAndSolutions: [
        {
          challenge: "Keeping activity registrations within capacity when several people register at once.",
          solution: "The registration code uses serializable transactions with retries and checks eligibility, deadlines, duplicate registrations, and available capacity. Concurrent database behavior was not exercised for this portfolio entry."
        },
        {
          challenge: "Keeping attendance points, reward balances, stock, and volunteer hours consistent across related changes.",
          solution: "The inspected workflows group related changes in transactions, guard reward balance and stock updates, and adjust credited volunteer hours by the change in entitlement. They also record audit and queued realtime intent; delivery was not tested."
        }
      ],
      securityAndTesting: "Selected source handlers contain authorization, student-owned query scoping, and input validation. The manifests configure Node-based web tests and Jest API tests; these suites were not run for this portfolio addition. This is a scoped source review, not a full security audit or proof of deployed database enforcement.",
      statusAndLimitations: "Source-reviewed case study for one university. No live demo, production readiness, performance result, or end-to-end runtime verification is claimed here. Paid event checkout is unsupported. Removed student-affairs service requests, operations, and delegations are not presented as active features; admission applications remain separate. The cover is an illustration, not an application screenshot."
    },
    ar: {
      title: "StudentCare — منصة لرعاية الطلاب والأنشطة الجامعية",
      headline: "منصة جامعية للقبول والأنشطة والحضور ونقاط المشاركة ومتابعة الطلاب.",
      description: "تجمع StudentCare مراجعة طلبات الالتحاق وملفات الطلاب والشكاوى والأنشطة والفعاليات والتطوع والنقاط والتقارير في تطبيق جامعي واحد بالعربية والإنجليزية.",
      caseStudy: {
        problem: "يحتاج الطلاب والموظفون لطريقة مترابطة لمتابعة طلبات الالتحاق والمشاركة والشكاوى وسجلات الأنشطة بدلًا من متابعة كل إجراء بشكل منفصل.",
        architecture: "مستودع متعدد التطبيقات باستخدام npm workspaces؛ يضم تطبيق Next.js للواجهة والـHTTP API الأساسي، وPrisma للوصول للبيانات المحفوظة في PostgreSQL/Supabase. يُحتفظ بتطبيق NestJS كبوابة اختيارية للتحديث الفوري عبر Socket.IO، مع حزم مشتركة للأنواع والتحقق وواجهة بمحتوى عربي وإنجليزي.",
        individualContribution: "نطاق المشروع: إجراءات الطلاب وأدوات الموظفين لمراجعة القبول والشكاوى والأنشطة والفعاليات والتطوع وسجلات المشاركة والتقارير. ينسب المستودع العمل إلى فريق StudentCare، ولا توزع المصادر المفحوصة المسؤوليات على أفراد بعينهم.",
        technologyChoices: "استخدام Next.js وReact وTypeScript لتطبيق الويب، وTailwind CSS للتنسيق، وPrisma للوصول للبيانات، ومخططات Zod للتحقق. تُحفظ السجلات في PostgreSQL/Supabase، مع NestJS وSocket.IO لبوابة التحديث الفوري الاختيارية إلى جانب واجهات الويب البرمجية.",
        keyFeatures: [
          "مراجعة طلبات الالتحاق وعرض ملفات الطلاب",
          "شكاوى ومقترحات مع الردود والمرفقات وتصفية الحالات",
          "التسجيل في الأنشطة وإثبات الحضور برموز QR محددة الصلاحية",
          "تذاكر للفعاليات المجانية وانضمام مباشر للأندية",
          "طلبات التطوع وتحديث حالاتها واحتساب الساعات المستحقة",
          "سجلات نقاط المشاركة واستبدال المكافآت ولوحات تقارير محددة النطاق",
          "هويات للشهادات ومسار برمجي عام للتحقق منها"
        ],
        challengesAndSolutions: [
          {
            challenge: "الالتزام بسعة النشاط عند تسجيل عدة أشخاص في الوقت نفسه.",
            solution: "يستخدم كود التسجيل معاملات تسلسلية مع إعادة المحاولة، ويفحص الأهلية والمواعيد والتكرار والسعة المتاحة. لم يُختبر التزامن على قاعدة البيانات ضمن إضافة البورتفوليو."
          },
          {
            challenge: "الحفاظ على اتساق نقاط الحضور وأرصدة المكافآت والمخزون وساعات التطوع عند التحديث.",
            solution: "تجمع الإجراءات المفحوصة التغييرات المترابطة في معاملات، وتضبط تحديث الرصيد والمخزون، وتعدّل ساعات التطوع وفق فرق الاستحقاق، مع سجلات تدقيق وأحداث تحديث مؤجلة لم يُختبر تسليمها."
          }
        ],
        securityAndTesting: "تتضمن المسارات المفحوصة فحص الصلاحيات وتقييد استعلامات الطالب ببياناته والتحقق من المدخلات. تحدد ملفات الحزم اختبارات ويب تعمل بـNode واختبارات API بـJest، ولم تُشغّل هذه الحزم ضمن إضافة المشروع. المراجعة محددة النطاق وليست تدقيقًا أمنيًا كاملًا أو إثباتًا لتطبيق الحماية على قاعدة بيانات منشورة.",
        statusAndLimitations: "دراسة حالة راجعنا مصدرها لتطبيق يخص جامعة واحدة. لا يُدّعى هنا وجود عرض مباشر عامل أو جاهزية إنتاجية أو نتائج أداء أو تحقق شامل أثناء التشغيل. الدفع لتذاكر الفعاليات غير مدعوم. لا تُعرض طلبات خدمات شؤون الطلاب والعمليات والتفويضات المحذوفة كخصائص نشطة؛ وتظل طلبات الالتحاق مستقلة عنها. الغلاف رسم توضيحي وليس لقطة من التطبيق."
      }
    }
  }
];

// Keep every case study; lead with the projects selected from the GitHub review.
export const featuredProjects: Project[] = [...projectCatalog].sort(
  (a, b) => (a.highlight?.rank ?? 99) - (b.highlight?.rank ?? 99)
);

export const selectedProjectCount = featuredProjects.filter((project) => project.highlight).length;

/** Explicit mapping only: unmapped projects still carry their reference without a guessed service. */
export function projectRequestHref(project: Project): string {
  const query = new URLSearchParams();
  if (project.requestServiceId) query.set("service", project.requestServiceId);
  query.set("project", project.id);
  return `/services/request?${query.toString()}`;
}

export function referenceProjectId(value: unknown): string | undefined {
  return typeof value === "string" && featuredProjects.some((project) => project.id === value) ? value : undefined;
}
