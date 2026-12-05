"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { projectExplanations } from "@/data/plain-language";
import { 
  ArrowRight, 
  ArrowLeft,
  Terminal, 
  Database, 
  Cpu, 
  Globe,
  FileText,
  Layers,
  ShieldCheck,
  Phone
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";
import { ObsidianSculpture } from "./ObsidianSculpture";

interface HeroProps {
  onOpenCV: () => void;
}

export function Hero({ onOpenCV }: HeroProps) {
  const { t, isAr } = useLanguage();

  const verifiedPillars = [
    { icon: Terminal, label: t.hero.pillars.java.label, desc: t.hero.pillars.java.desc },
    { icon: Database, label: t.hero.pillars.database.label, desc: t.hero.pillars.database.desc },
    { icon: Globe, label: t.hero.pillars.fullstack.label, desc: t.hero.pillars.fullstack.desc },
    { icon: Cpu, label: t.hero.pillars.embedded.label, desc: t.hero.pillars.embedded.desc }
  ];

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const previewProjects = featuredProjects.filter((project) => project.highlight && project.thumbnailUrl).slice(0, 2);

  return (
    <section id="hero" className="obs-hero relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Subtle Geometric Grid */}
      <div className="obs-hero-ambient absolute inset-0 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="obs-hero-grid grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="obs-hero-copy lg:col-span-6 text-start">
            {/* Developer Portrait & Status Badge */}
            <div className="obs-hero-profile flex items-center gap-4 max-w-fit">
              <div className="obs-hero-portrait relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 shrink-0 group">
                <Image 
                  src="/assets/profile/hossam-ahmed.jpg" 
                  alt="Hossam Ahmed" 
                  width={80}
                  height={80}
                  priority
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/20 pointer-events-none" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{t.hero.statusBadge}</span>
                </div>
                <div className="text-xs font-mono text-sky-600 dark:text-sky-400">
                  {isAr ? "مطور برمجيات" : "Software Developer"}
                </div>
              </div>
            </div>

            <h1 className="obs-hero-name text-slate-900 dark:text-white">
              <span className="obs-hero-given">{isAr ? "حسام" : "Hossam"}</span>{" "}
              <span className="obs-hero-family">{isAr ? "أحمد" : "Ahmed"}<span className="obs-hero-period" aria-hidden="true">.</span></span>
            </h1>
            {/* Main Headline */}
            <h2 className="obs-hero-statement text-slate-900 dark:text-white">
              {t.hero.headlineStart}
              <span className="text-sky-600 dark:text-sky-400">
                {t.hero.headlineHighlight}
              </span>
              {t.hero.headlineEnd}
            </h2>

            {/* Position Summary */}
            <p className="obs-hero-summary text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl">
              {t.hero.summary}
            </p>

            {/* Primary Action Buttons */}
            <div className="obs-hero-actions flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="obs-primary-link inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-400"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCV}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700/90 border border-slate-200 dark:border-slate-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <FileText className="w-4 h-4 text-sky-500" />
                <span>{t.hero.viewCV}</span>
              </button>
            </div>

            <div className="obs-hero-contact flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="https://wa.me/201286677999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800/80 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 shadow-sm"
                aria-label="Chat on WhatsApp (+201286677999)"
                title="Chat on WhatsApp (+201286677999)"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
                <span className="font-mono text-xs">WhatsApp</span>
              </a>

              <a
                href="tel:+201286677999"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700/60 border border-slate-200 dark:border-slate-700 transition-all"
                aria-label="Call 01286677999"
                title="Call 01286677999"
              >
                <Phone className="w-4 h-4 text-sky-500" />
                <span className="font-mono text-xs">01286677999</span>
              </a>

              <a
                href="https://github.com/HossamAhmedSoft"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-200 dark:border-slate-800 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
                <span className="hidden sm:inline font-mono text-xs">@HossamAhmedSoft</span>
              </a>
            </div>
          </div>

          <div className="obs-hero-art lg:col-span-6">
            <div className="obs-workbench">
              <div className="obs-workbench-heading">
                <span>{isAr ? "من المشاريع" : "A LOOK AT THE WORK"}</span>
                <span aria-hidden="true">↗</span>
              </div>
              <div className="obs-preview-stack">
                {previewProjects.map((project, index) => {
                  const explanation = projectExplanations[project.id]?.[isAr ? "ar" : "en"];
                  return project.thumbnailUrl ? (
                    <Link key={project.id} href={`/projects/${project.id}`} className={`obs-work-preview ${index === 0 ? "obs-work-preview-main" : "obs-work-preview-secondary"}`}>
                      <div className="obs-work-preview-bar">
                        <span className="obs-preview-dots" aria-hidden="true"><i /><i /><i /></span>
                        <span>{isAr ? "معاينة المشروع" : "PROJECT PREVIEW"}</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </div>
                      <div className="obs-work-preview-image">
                        <Image src={project.thumbnailUrl} alt={project.thumbnailAlt ?? (isAr ? project.ar.title : project.title)} fill sizes="(max-width: 1023px) 90vw, 42vw" priority={index === 0} className="object-cover object-top" />
                      </div>
                      <div className="obs-work-preview-label">
                        <span>{explanation?.title ?? (isAr ? project.ar.title : project.title)}</span>
                        <ArrowIcon className="w-4 h-4 shrink-0" />
                      </div>
                    </Link>
                  ) : null;
                })}
              </div>
              <div className="obs-workbench-symbol" aria-hidden="true"><ObsidianSculpture /></div>
              <p className="obs-workbench-caption">{isAr ? "الفكرة، التنفيذ، والتفاصيل — تحت كل مشروع." : "The idea, the implementation, and the details behind it."}</p>
            </div>
          </div>

            {/* Verified Pillar Cards */}
            <div className="obs-hero-ledger lg:col-span-12 pt-6 border-t border-slate-200 dark:border-slate-800/80">
              <div className="obs-hero-pillars grid grid-cols-2 sm:grid-cols-4 gap-3">
                {verifiedPillars.map((p, idx) => (
                  <div 
                    key={idx}
                    className="obs-hero-pillar py-3 text-start"
                  >
                    <p.icon className="w-5 h-5 text-sky-500 dark:text-sky-400 mb-1.5" />
                    <div className="font-semibold text-xs text-slate-900 dark:text-white leading-tight">
                      {p.label}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight mt-0.5">
                      {p.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          {/* Complete engineering pipeline, retained below the identity and artwork. */}
          <details className="obs-disclosure obs-hero-pipeline lg:col-span-12">
            <summary>{isAr ? "للمهتمين بالتقنية: إزاي بربط أجزاء النظام" : "For technical readers: how I connect the parts"}</summary>
            <div className="obs-disclosure-content">
            <div className="obs-pipeline-panel p-6 border border-slate-200 dark:border-slate-800 relative text-start">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400 mx-2">{t.hero.diagram.title}</span>
                </div>
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-900">
                  {t.hero.diagram.verifiedPipeline}
                </span>
              </div>

              {/* Connected Layers Visualization */}
              <div className="obs-pipeline-layers py-5">
                {/* Layer 1: Embedded Hardware / Edge */}
                <div className="obs-pipeline-layer p-3 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white font-mono">{t.hero.diagram.layer1Title}</span>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0 font-semibold">{t.hero.diagram.layer1Badge}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {t.hero.diagram.layer1Desc}
                    </p>
                  </div>
                </div>

                {/* Connector Arrow */}
                <div className="flex justify-center -my-1 text-sky-600 dark:text-sky-400 font-mono text-xs">
                  ↓ <span className="text-[10px] text-slate-600 dark:text-slate-400 mx-1">{t.hero.diagram.connector1}</span>
                </div>

                {/* Layer 2: Transactional Core & Persistence */}
                <div className="obs-pipeline-layer p-3 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-500 shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white font-mono">{t.hero.diagram.layer2Title}</span>
                      <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 shrink-0 font-semibold">{t.hero.diagram.layer2Badge}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {t.hero.diagram.layer2Desc}
                    </p>
                  </div>
                </div>

                {/* Connector Arrow */}
                <div className="flex justify-center -my-1 text-sky-600 dark:text-sky-400 font-mono text-xs">
                  ↓ <span className="text-[10px] text-slate-600 dark:text-slate-400 mx-1">{t.hero.diagram.connector2}</span>
                </div>

                {/* Layer 3: Presentation & User Control */}
                <div className="obs-pipeline-layer p-3 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white font-mono">{t.hero.diagram.layer3Title}</span>
                      <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 shrink-0 font-semibold">{t.hero.diagram.layer3Badge}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {t.hero.diagram.layer3Desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Verification Note */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3 items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>{t.hero.diagram.reposCount}</span>
                </span>
                <a 
                  href="#firebot-case-study" 
                  className="text-sky-500 hover:text-sky-400 font-medium text-xs hover:underline"
                >
                  {t.hero.diagram.viewSignature}
                </a>
              </div>
            </div>
            </div>
          </details>

        </div>
      </div>
    </section>
  );
}
