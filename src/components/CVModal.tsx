"use client";

import React, { useRef } from "react";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import { 
  X, 
  Printer, 
  Mail, 
  MapPin, 
  Phone
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";

import { useLanguage } from "./LanguageProvider";
import { Button } from "./ui/Button";
import { profileCopy } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  const { isAr } = useLanguage();
  const profile = profileCopy[isAr ? "ar" : "en"];

  const dialogRef = useRef<HTMLDivElement>(null);
  useModalAccessibility(isOpen, onClose, dialogRef);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="obs-modal-overlay fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        ref={dialogRef} role="dialog" aria-modal="true" aria-label={isAr ? "السيرة الذاتية" : "Resume"} tabIndex={-1}
        className="obs-dialog obs-cv-dialog relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#131C31]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
              {isAr ? "السيرة الذاتية" : "RESUME"}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline" dir="ltr">
              Hossam Ahmed · CV
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handlePrint}
              size="compact"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isAr ? "طباعة / حفظ PDF" : "Print / Save PDF"}</span>
            </Button>

            <Button
              onClick={onClose}
              aria-label={isAr ? "إغلاق السيرة الذاتية" : "Close CV modal"}
              variant="ghost"
              size="icon"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="cv-printable-area" className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-white dark:bg-[#0B0F19] text-slate-800 dark:text-slate-200 print:p-0 print:bg-white print:text-black">
          
          {/* Resume Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isAr ? "حسام أحمد عبدالفتاح" : "Hossam Ahmed"}
            </h1>
            <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 font-mono">
              {profile.role}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" /> {isAr ? "القاهرة، مصر" : "Cairo, Egypt"}
              </span>
              <a href="tel:+201286677999" className="flex items-center gap-1 hover:underline text-sky-500 font-medium" dir="ltr">
                <Phone className="w-3.5 h-3.5 shrink-0" /> +20 128 667 7999
              </a>
              <a href="https://wa.me/201286677999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline text-emerald-500 font-medium" dir="ltr">
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" /> WhatsApp
              </a>
              <a href="mailto:Kabtinhosa@yahoo.com" className="flex items-center gap-1 hover:underline text-sky-500" dir="ltr">
                <Mail className="w-3.5 h-3.5 shrink-0" /> Kabtinhosa@yahoo.com
              </a>
              <a href="https://github.com/HossamAhmedSoft" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline text-sky-500" dir="ltr">
                <GithubIcon className="w-3.5 h-3.5 shrink-0" /> github.com/HossamAhmedSoft
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "الملخص المهني" : "Professional Summary"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {profile.summary}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{profile.evidence}</p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "التعليم والمسار الأكاديمي" : "Education & Academic Foundations"}
            </h2>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  <span>{isAr ? "جامعة مصر التكنولوجية الدولية بالقاهرة الجديدة (NCTU)" : "New Cairo Technological University (NCTU)"}</span>
                  <span className="text-xs font-mono text-slate-400 font-normal shrink-0">{isAr ? "2023 - حتى الآن" : "2023 — Present"}</span>
                </div>
                <div className="text-xs text-sky-600 dark:text-sky-400 font-semibold">
                  {isAr ? "تكنولوجيا المعلومات والاتصالات (ICT)" : "Information and Communication Technology (ICT)"}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr
                    ? "التركيز على تطوير البرمجيات، ومعمارية قواعد البيانات، والأنظمة الموزعة، ومنصات تطبيقات الويب الحديثة."
                    : "Focus on software development, database architecture, distributed systems, and modern web application platforms."}
                </p>
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  <span>{isAr ? "الأكاديمية الدولية للحاسبات والذكاء الاصطناعي (MICA)" : "Misr International Academy for Computers & Artificial Intelligence (MICA)"}</span>
                  <span className="text-xs font-mono text-slate-400 font-normal shrink-0">2020 — 2023</span>
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
                  {isAr ? "منهج شامل لمدة 3 سنوات في علوم الحاسب وهندسة البرمجيات" : "Three-Year Comprehensive Computer Science & Software Engineering Curriculum"}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr
                    ? "تأسيس مكثف في Java SE، و C/C++، وبرمجة قواعد بيانات Oracle، وهياكل البيانات والخوارزميات، والروبوتات المدمجة."
                    : "Intensive foundations in Java SE, C/C++, Oracle Database programming, data structures, algorithms, and embedded robotics."}
                </p>
              </div>
            </div>
          </div>

          {/* Experience & Community Involvement */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "الخبرات العملية والمجتمعية" : "Experience & Community Involvement"}
            </h2>
            <div className="space-y-2">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  <span>{isAr ? "أخصائي موارد بشرية بالفريق الأساسي — GDG NCTU" : "Core Team HR Specialist — GDG NCTU"}</span>
                  <span className="text-xs font-mono text-slate-400 font-normal shrink-0">{isAr ? "حرم جامعة NCTU · موسمان متتاليان" : "NCTU Campus · Across two sessions"}</span>
                </div>
                <div className="text-xs text-sky-600 dark:text-sky-400 font-semibold">
                  {isAr ? "لجنة العضوية والمجتمع · العام الأكاديمي 2025–2026" : "Community & Membership Committee · Academic Year 2025–2026"}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? "المساهمة في إدارة عمليات الموارد البشرية والمجتمع في GDG NCTU، ودعم تأهيل الأعضاء والتواصل الداخلي والأنشطة الطلابية على مدار موسمين."
                    : "Contributed to HR and community operations at GDG NCTU, supporting member engagement, communication, and community activities across two sessions."}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">{isAr ? "تأهيل ودمج الأعضاء" : "Member Onboarding & Engagement"}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">{isAr ? "التواصل وتنسيق اللجان" : "Team Communication & Coordination"}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">{isAr ? "متابعة الحضور والمهام" : "Attendance & Task Follow-up"}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">{isAr ? "التقييم وتطوير الأعضاء" : "Feedback & Member Development"}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">{isAr ? "لوائح HR ونظام النقاط" : "HR Rules & Points Systems"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "المهارات والكفاءات التقنية" : "Technical Competencies"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <strong className="text-slate-900 dark:text-white">{isAr ? "لغات البرمجة: " : "Languages: "}</strong>
                Java, SQL, TypeScript, JavaScript, C++, Python, Embedded C
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">{isAr ? "الأنظمة الخلفية والـ APIs: " : "Backend & APIs: "}</strong>
                REST API design, validation, layered application logic, Node.js / WebSockets; {isAr ? "معرفة عملية بـSpring Boot وJPA دون دليل نشر إنتاجي في المجموعة المختارة" : "working knowledge of Spring Boot and JPA; no production deployment established by the selected work"}
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">{isAr ? "قواعد البيانات: " : "Databases: "}</strong>
                Oracle SQL, PostgreSQL / Supabase schema sources, relational modeling, CSV / JSON reporting
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">{isAr ? "الواجهات وإنترنت الأشياء: " : "Frontend & IoT: "}</strong>
                Next.js (App Router), React, Tailwind CSS, Arduino Mega/Uno, ESP32-CAM, Sensor Telemetry, PWM Control
              </div>
              <div className="sm:col-span-2">
                <strong className="text-slate-900 dark:text-white">{isAr ? "الهندسة المدعومة بالذكاء الاصطناعي: " : "AI-Assisted Engineering: "}</strong>
                Cursor, Trae, Google Antigravity, OpenAI Codex (ChatGPT), Claude Code; {isAr
                  ? "تفكيك المهام وصياغة الأوامر، تنسيق وكلاء الذكاء الاصطناعي، تحليل الأخطاء بمساعدة الوكلاء، والمراجعة البشرية"
                  : "Structured Prompt Decomposition, AI Agent Coordination, Agent-Assisted Debugging, Human Verification"}
              </div>
            </div>
          </div>

          {/* Key Featured Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "أبرز المشاريع البرمجية الموثقة" : "Selected Engineering Projects"}
            </h2>
            <div className="space-y-3 text-xs">
              {featuredProjects.filter((project) => project.highlight || project.id === "crypto-desktop-suite").map((project) => {
                const copy = isAr ? project.ar : project;
                return <div key={project.id} className="space-y-1">
                  <h3 className="font-bold text-slate-900 dark:text-white">{copy.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300">{copy.caseStudy.individualContribution}</p>
                  <p className="text-slate-500 dark:text-slate-400">{copy.caseStudy.statusAndLimitations}</p>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-300 underline underline-offset-4 break-all" dir="ltr">{project.githubUrl}</a>
                </div>;
              })}
            </div>
          </div>

          {/* Certifications & Awards */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isAr ? "الشهادات والاعتمادات" : "Certifications & Credentials"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <strong className="text-slate-900 dark:text-white">Microsoft: </strong>
                MTA: Introduction to Programming Using Java (Certiport: <code className="font-mono text-sky-500">PEaA-uSHc</code>)
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">Oracle Academy: </strong>
                Database Programming with SQL (Dec 2022)
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">Oracle Academy: </strong>
                Database Design (Dec 2022) & Database Foundations (Dec 2022)
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white">Oracle Academy: </strong>
                Java Programming (Mar 2023), Fundamentals (2022), Foundations (2022)
              </div>
              <div className="sm:col-span-2">
                <strong className="text-slate-900 dark:text-white">{isAr ? "بطولة الروبوتات: " : "Robotics Competition: "}</strong>
                RoboCup MICA Egypt 2023 — Autonomous Line Follower Robot Participation (May 2023)
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
