"use client";

import React from "react";
import { skillCategories } from "@/data/skills";
import { skillExplanations } from "@/data/plain-language";
import { 
  CheckCircle2, 
  Terminal, 
  Layers, 
  Database, 
  Cpu, 
  Wrench, 
  Bot
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function SkillsMatrix() {
  const { t, isAr } = useLanguage();
  const skillCount = skillCategories.reduce((total, category) => total + category.skills.length, 0);

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return Terminal;
      case 1: return Layers;
      case 2: return Database;
      case 3: return Layers;
      case 4: return Cpu;
      case 5: return Wrench;
      case 6: return Bot;
      default: return Wrench;
    }
  };

  const getLocalizedLevel = (level: string) => {
    if (!isAr) return level;
    if (level === "Advanced") return t.skills.levelAdvanced;
    if (level === "Proficient") return t.skills.levelProficient;
    return t.skills.levelFamiliar;
  };

  return (
    <section id="skills" className="obs-section py-20 bg-white dark:bg-[#080B11] text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="obs-section-header max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800 mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
            <span>{t.skills.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.skills.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-2">
            {t.skills.subtitle}
          </p>
        </div>

        <dl className="obs-skills-summary flex flex-wrap gap-x-8 gap-y-3 mb-8">
          <div className="flex items-baseline gap-2">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? "مجالات عمل" : "Areas of work"}</dt>
            <dd className="text-lg font-mono text-slate-900 dark:text-white">{skillCategories.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{isAr ? "تقنيات ومهارات عملية" : "Technologies & practical skills"}</dt>
            <dd className="text-lg font-mono text-slate-900 dark:text-white">{skillCount}</dd>
          </div>
        </dl>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = getCategoryIcon(idx);
            const explanation = skillExplanations[cat.category]?.[isAr ? "ar" : "en"];
            return (
              <div
                key={idx}
                className="obs-card obs-skill-card p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 hover:border-sky-500/50 transition-colors"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-500 dark:text-sky-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {explanation?.title ?? (isAr ? cat.categoryAr : cat.category)}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2">
                      {explanation?.description ?? (isAr ? cat.descriptionAr : cat.description)}
                    </p>
                  </div>
                </div>

                <details className="obs-disclosure">
                  <summary>{isAr ? "الأدوات والمستوى وأمثلة الاستخدام" : "Tools, levels & examples"} ({cat.skills.length})<span className="sr-only"> — {explanation?.title ?? cat.category}</span></summary>
                <div className="obs-disclosure-content space-y-3">
                  <p className="text-sm font-semibold">{isAr ? cat.categoryAr : cat.category}</p>
                  <p className="text-sm leading-relaxed">{isAr ? cat.descriptionAr : cat.description}</p>
                  {cat.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="obs-skill-item p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 space-y-1"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white" dir="ltr">
                          {skill.name}
                        </span>
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-medium shrink-0 ${
                          skill.level === "Advanced" 
                            ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}>
                          {getLocalizedLevel(skill.level)}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 font-mono">
                        {isAr ? `• ${skill.projectEvidenceAr}` : `↳ ${skill.projectEvidence}`}
                      </div>
                    </div>
                  ))}
                </div>
                </details>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
