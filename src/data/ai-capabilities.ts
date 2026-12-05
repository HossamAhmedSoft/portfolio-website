export interface AICapability {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  application: string;
  applicationAr: string;
}

export const aiCapabilities: AICapability[] = [
  {
    id: "context-engineering",
    title: "Context Engineering",
    titleAr: "هندسة السياق",
    description: "Give the agent relevant files, architecture, existing conventions, and explicit constraints so its suggestions fit the actual project.",
    descriptionAr: "تجهيز الوكيل بالملفات المهمة والمعمارية وقواعد المشروع والقيود الواضحة علشان اقتراحاته تناسب الكود الموجود فعلًا.",
    application: "Task briefs with repository context, target files, and acceptance criteria.",
    applicationAr: "وصف مهام يشمل سياق المستودع والملفات المستهدفة ومعايير القبول.",
  },
  {
    id: "task-planning",
    title: "Task Planning & AI Agent Coordination",
    titleAr: "تخطيط المهام وتنسيق وكلاء الذكاء الاصطناعي",
    description: "Break a feature into small steps, give AI coding agents focused roles and file boundaries, and place human review checkpoints before accepting changes.",
    descriptionAr: "تقسيم الميزة لخطوات صغيرة وتحديد أدوار مركزة لوكلاء البرمجة ونطاق الملفات ووضع نقاط مراجعة بشرية قبل اعتماد التعديلات.",
    application: "Agent task briefs covering the objective, relevant files, constraints, and expected checks, followed by review of the proposed changes.",
    applicationAr: "وصف مهام للوكلاء يشمل الهدف والملفات المهمة والقيود والفحوصات المطلوبة، وبعده مراجعة التعديلات المقترحة.",
  },
  {
    id: "codebase-reasoning",
    title: "Codebase Reasoning & Refactoring",
    titleAr: "فهم المشاريع وإعادة الهيكلة",
    description: "Trace responsibilities across the codebase and guide connected changes while preserving the project's architecture and existing behavior.",
    descriptionAr: "تتبع مسؤوليات أجزاء الكود وتوجيه التعديلات المترابطة مع الحفاظ على معمارية المشروع وسلوكه الحالي.",
    application: "GDG platform: assistance with TypeScript structures and database-policy scaffolding.",
    applicationAr: "منصة GDG: مساعدة في هياكل TypeScript وتجهيز تعريفات سياسات قاعدة البيانات.",
  },
  {
    id: "testing-debugging",
    title: "Test Design & Debugging",
    titleAr: "تصميم الاختبارات وتحليل الأخطاء",
    description: "Use AI to explore failure cases and test ideas, then inspect the implementation and verify the behavior with appropriate checks.",
    descriptionAr: "استخدام الذكاء الاصطناعي لاستكشاف حالات الفشل وأفكار الاختبار ثم فحص التنفيذ والتحقق من سلوكه بالفحوصات المناسبة.",
    application: "Cryptography Toolkit: round trips, invalid keys, boundaries, and bilingual text cases.",
    applicationAr: "حزمة التشفير: التشفير والفك والمفاتيح غير الصالحة والحالات الحدية والنصوص باللغتين.",
  },
  {
    id: "review-validation",
    title: "Human Review & Validation",
    titleAr: "المراجعة البشرية والتحقق",
    description: "Review generated diffs for logic, consistency, and architectural fit; choose type, build, and test checks that match the changed code.",
    descriptionAr: "مراجعة فروق الكود الناتج من ناحية المنطق والاتساق والتوافق المعماري واختيار فحوصات الأنواع والبناء والاختبار المناسبة للتعديل.",
    application: "Review checkpoints and project-specific validation in the ten-stage workflow.",
    applicationAr: "نقاط مراجعة وفحوصات مناسبة لكل مشروع ضمن سير العمل ذي المراحل العشر.",
  },
  {
    id: "evidence-safety",
    title: "Evidence & Safety Boundaries",
    titleAr: "ضبط الأدلة وحدود الأمان",
    description: "Set boundaries around sensitive data and task scope, and check generated claims against inspected code and recorded results.",
    descriptionAr: "وضع حدود للتعامل مع البيانات الحساسة ونطاق المهمة ومطابقة الادعاءات الناتجة مع الكود المفحوص والنتائج المسجلة.",
    application: "Prompt rules for secret protection, bounded changes, and evidence-based reporting.",
    applicationAr: "قواعد للأوامر تحمي الأسرار وتحدد نطاق التعديل وتربط التقارير بالأدلة.",
  },
];
