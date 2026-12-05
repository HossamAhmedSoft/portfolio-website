"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects, selectedProjectCount, Project } from "@/data/projects";
import { projectExplanations } from "@/data/plain-language";
import { ProjectModal } from "./ProjectModal";
import { 
  ExternalLink, 
  ArrowUpRight, 
  Code,
  Filter,
  Search,
  X,
  RotateCcw,
  Lock
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { useLanguage } from "./LanguageProvider";

export function ProjectsShowcase() {
  const { t, isAr } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedOnly, setSelectedOnly] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const categories = [
    { key: "All", label: t.projects.categories.all },
    { key: "Backend & APIs", label: t.projects.categories.backend },
    { key: "Full-Stack Web", label: t.projects.categories.fullstack },
    { key: "Embedded & IoT", label: t.projects.categories.embedded },
    { key: "Systems & C++", label: t.projects.categories.systems },
    { key: "Cryptography", label: t.projects.categories.crypto },
  ].filter((category) => category.key === "All" || featuredProjects.some((project) => project.category === category.key));

  const getLocalizedCategory = (catKey: string) => {
    const found = categories.find((c) => c.key === catKey);
    return found ? found.label : catKey;
  };

  const getLocalizedStatus = (status: string) => {
    if (!isAr) return status;
    if (status === "Production Ready") return "جاهز للإنتاج";
    if (status === "Verified Prototype") return "نموذج معتمد";
    if (status === "Active Case Study") return "دراسة حالة نشطة";
    if (status === "Engineering Prototype") return "نموذج هندسي";
    if (status === "Educational Tool") return "أداة تعليمية";
    return status;
  };

  const filteredProjects = featuredProjects.filter((p) => {
    if (selectedOnly && !p.highlight) return false;
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCategory;
    const matchesSearch = 
      Object.values(projectExplanations[p.id] ?? {}).some((copy) =>
        `${copy.title} ${copy.description} ${copy.contribution}`.toLowerCase().includes(q)
      ) ||
      p.title.toLowerCase().includes(q) ||
      p.headline.toLowerCase().includes(q) ||
      p.ar.title.toLowerCase().includes(q) ||
      p.ar.headline.toLowerCase().includes(q) ||
      p.technologies.some(tech => tech.toLowerCase().includes(q)) ||
      p.caseStudy.problem.toLowerCase().includes(q) ||
      p.caseStudy.individualContribution.toLowerCase().includes(q) ||
      p.ar.caseStudy.problem.toLowerCase().includes(q) ||
      p.ar.caseStudy.individualContribution.toLowerCase().includes(q) ||
      Boolean(p.highlight?.focus.toLowerCase().includes(q)) ||
      Boolean(p.highlight?.ar.focus.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSelectedOnly(false);
  };

  return (
    <section id="projects" className="obs-projects py-20 bg-white dark:bg-[#080B11] text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="obs-section-heading flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800 mb-3">
              <Code className="w-3.5 h-3.5 text-sky-500" />
              <span>{t.projects.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.projects.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-2">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Results Badge */}
          <div className="font-mono text-xs text-slate-600 dark:text-slate-400 shrink-0" aria-live="polite" aria-atomic="true">
            {t.projects.showing} <strong className="text-sky-600 dark:text-sky-400 font-bold">{filteredProjects.length}</strong> {t.projects.of} {featuredProjects.length} {t.projects.projectsText}
          </div>
        </div>

        {/* Search & Filter Control Bar */}
        <div className="obs-project-controls p-4 rounded bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "مجموعة المشاريع" : "Project collection"}>
              {[false, true].map((onlySelected) => (
                <button
                  key={String(onlySelected)}
                  type="button"
                  aria-pressed={selectedOnly === onlySelected}
                  onClick={() => setSelectedOnly(onlySelected)}
                  className={`px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    selectedOnly === onlySelected
                      ? "bg-sky-500 text-white"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {onlySelected
                    ? `${isAr ? "المشاريع المختارة" : "Selected work"} (${selectedProjectCount})`
                    : `${isAr ? "كل المشاريع" : "All projects"} (${featuredProjects.length})`}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {isAr ? "الفكرة ودوري فيها أولًا، والتفاصيل التقنية متاحة تحت كل مشروع." : "Start with the idea and my role. Open the technical details to learn more."}
            </p>
          </div>
          
          {/* Top Row: Search Input */}
          <div className="relative">
            <Search className={`absolute ${isAr ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-slate-400`} />
            <input 
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              aria-label={t.projects.searchPlaceholder || "Search projects by title, stack, or keywords"}
              className="w-full ps-10 pe-14 py-2.5 rounded-xl text-base bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => { setSearchQuery(""); searchRef.current?.focus(); }}
                aria-label="Clear search input"
                className="absolute end-0.5 top-1/2 -translate-y-1/2 min-w-11 min-h-11 inline-flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-white rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Bottom Row: Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-400 mx-1">
              <Filter className="w-3.5 h-3.5" />
              <span>{t.projects.categoryLabel}</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                aria-pressed={selectedCategory === cat.key}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-sky-500 text-white shadow-sm shadow-sky-500/25"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700/60"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-full bg-sky-500/10 text-sky-500 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.projects.noResultsTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {t.projects.noResultsText}
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.projects.resetButton}</span>
            </button>
          </div>
        ) : (
          <div className="obs-project-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => {
              const pData = isAr ? project.ar : project;
              const explanation = projectExplanations[project.id]?.[isAr ? "ar" : "en"];
              const highlightData = isAr ? project.highlight?.ar : project.highlight;
              return (
                <div
                  key={project.id}
                  id={`project-${project.id}`}
                  data-selected={Boolean(highlightData)}
                  data-featured={project.id === "hr-management-platform"}
                  className="obs-project-card group flex flex-col justify-between rounded bg-slate-50/70 dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800/90 hover:border-sky-500/60 dark:hover:border-sky-500/60 transition-colors duration-300 overflow-hidden"
                >
                  <div className="obs-project-folio" aria-hidden="true">
                    <span>{isAr ? "مشروع" : "PROJECT"} <span className="obs-project-number">{String(featuredProjects.findIndex((item) => item.id === project.id) + 1).padStart(2, "0")}</span></span>
                    <span>{highlightData ? (isAr ? "من الأعمال المختارة" : "SELECTED WORK") : (isAr ? "ملف المشروع" : "PROJECT FILE")}</span>
                  </div>
                  {/* Optional Screenshot Banner */}
                  {project.thumbnailUrl && (
                    <div className="obs-project-mat">
                    <div className="obs-project-image relative aspect-16/9 overflow-hidden bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
                      <Image 
                        src={project.thumbnailUrl} 
                        alt={pData.title}
                        fill
                        sizes={project.id === "hr-management-platform" ? "(max-width: 1023px) 100vw, 60vw" : "(max-width: 767px) 100vw, 50vw"}
                        loading="lazy"
                        className="object-cover object-top group-hover:scale-[1.018] transition-transform duration-300"
                      />
                      <div className={`absolute top-3 ${isAr ? "right-3" : "left-3"} px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/70 text-sky-300 border border-sky-400/30 backdrop-blur-xs z-10`}>
                        {getLocalizedStatus(project.status)}
                      </div>
                    </div>
                    </div>
                  )}

                  {/* Card Content Body */}
                  <div className="obs-project-body p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/80">
                          {getLocalizedCategory(project.category)}
                        </span>
                        {highlightData && (
                          <span className="text-[11px] font-mono text-sky-600 dark:text-sky-300">
                            {isAr ? "مختار" : "Selected"}
                          </span>
                        )}
                        {!project.thumbnailUrl && (
                          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                            {getLocalizedStatus(project.status)}
                          </span>
                        )}
                      </div>

                      <h3 className="obs-project-title text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                        <Link href={`/projects/${project.id}`} className="hover:underline underline-offset-4">
                          {explanation?.title ?? pData.title}
                        </Link>
                      </h3>

                      <p className="obs-project-description text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {explanation?.description ?? pData.headline}
                      </p>

                      <div className="obs-project-contribution py-4 border-y border-slate-200/60 dark:border-slate-800/60 space-y-1">
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{explanation?.contributionLabel ?? t.projects.whatIImplemented}</div>
                        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {explanation?.contribution ?? pData.caseStudy.individualContribution}
                        </p>
                      </div>

                      <details className="obs-disclosure">
                        <summary>{isAr ? "التفاصيل التقنية" : "Technical details"}<span className="sr-only"> — {explanation?.title ?? pData.title}</span></summary>
                        <div className="obs-disclosure-content space-y-4">
                          <p className="text-sm font-semibold">{pData.title}</p>
                          <p className="text-sm leading-relaxed">{pData.headline}</p>
                      {highlightData && (
                        <div className="border-s-2 border-sky-500/50 ps-3 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-sky-600 dark:text-sky-300">
                            {isAr ? "سبب الاختيار" : "Why this project"} · {highlightData.focus}
                          </div>
                          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {highlightData.reason}
                          </p>
                        </div>
                      )}

                      {/* What I Implemented (Factual summary) */}
                      <div className="obs-project-contribution py-4 border-y border-slate-200/60 dark:border-slate-800/60 space-y-1">
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                          {isAr ? "تفاصيل التنفيذ" : "Implementation details"}
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {pData.caseStudy.individualContribution}
                        </p>
                      </div>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1" dir="ltr">
                        {project.technologies.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                        </div>
                      </details>
                    </div>

                    {/* Card Bottom Actions */}
                    <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                      >
                        <span>{t.projects.deepCaseStudy}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.githubUrl && (
                          project.isPrivateRepo ? (
                            <span
                              title={isAr ? "مستودع مؤسسي خاص (متاح عند الطلب)" : "Private Enterprise Repository (Available on request)"}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-help"
                            >
                              <Lock className="w-3 h-3 text-amber-500" />
                              <span>{isAr ? "خاص" : "Private"}</span>
                            </span>
                          ) : (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                              className="gap-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                               <GithubIcon className="w-4 h-4" />
                               <span>GitHub</span>
                            </a>
                          )
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open demo for ${project.title}`}
                            className="gap-1.5 rounded-lg text-xs font-medium text-sky-600 dark:text-sky-300 hover:text-sky-700 dark:hover:text-white transition-colors"
                          >
                             <ExternalLink className="w-4 h-4" />
                             <span>{isAr ? "العرض المباشر" : "Live demo"}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Case Study Deep-Dive Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
