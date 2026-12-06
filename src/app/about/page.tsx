"use client";

import React from "react";
import Link from "next/link";
import { buttonClassName } from "@/components/ui/Button";
import Image from "next/image";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { 
  ChevronRight, 
  Terminal, 
  ArrowRight
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { profileCopy } from "@/data/profile";
import { EducationSection } from "@/components/EducationSection";
import { AIEngineeringSection } from "@/components/AIEngineeringSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificationsGallery } from "@/components/CertificationsGallery";

const pageUrl = "https://hossamahmedwebsite.vercel.app/about";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://hossamahmedwebsite.vercel.app",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: pageUrl,
    },
  ],
};

export default function AboutPage() {
  const { isAr } = useLanguage();
  const profile = profileCopy[isAr ? "ar" : "en"];
  return (
    <div className="obs-site min-h-screen flex flex-col bg-white dark:bg-[#080B11] text-slate-900 dark:text-white transition-colors duration-200">
      <JsonLd data={breadcrumbSchema} />

      <SiteNavigation />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Breadcrumb Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Link href="/" className="hover:text-sky-500 transition-colors">{isAr ? "الرئيسية" : "Home"}</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 dark:text-white font-semibold">{isAr ? "من أنا" : "About"}</span>
            </nav>
          </div>
        </div>

        {/* Hero Bio Header */}
        <section id="about" className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 text-center md:text-start">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto md:mx-0 rounded-3xl overflow-hidden border-2 border-sky-400/60 shadow-xl shadow-sky-500/15 bg-slate-900">
                <Image
                  src="/assets/profile/hossam-ahmed.jpg"
                  alt="Hossam Ahmed"
                  width={208}
                  height={208}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-center md:text-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
                <Terminal className="w-3.5 h-3.5 text-sky-500" />
                <span>{profile.role}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {isAr ? "حسام أحمد" : "Hossam Ahmed"}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {profile.summary}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{profile.evidence} <Link href="/projects/crypto-desktop-suite" className="text-sky-700 dark:text-sky-300 underline underline-offset-4">{isAr ? "مشروع Java المكتبي" : "Java desktop case study"}</Link></p>

              <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
                <Link
                  href="/services/request"
                  className={buttonClassName({ variant: "primary" })}
                >
                  <span>{isAr ? "طلب خدمة" : "Request a Service"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className={buttonClassName()}
                >
                  <span>{isAr ? "استعراض المشاريع" : "Browse Projects"}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19]/60 py-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <h2 className="text-xl font-bold">{isAr ? "طريقة عملي" : "How I Work"}</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{profile.approach}</p>
            <nav aria-label={isAr ? "أقسام التعريف" : "About sections"} className="flex flex-wrap gap-3">
              {[
                ["experience", isAr ? "الخبرة" : "Experience"],
                ["skills", isAr ? "المهارات" : "Skills"],
                ["education", isAr ? "التعليم" : "Education"],
                ["ai-engineering", isAr ? "استخدام الذكاء الاصطناعي" : "AI-assisted development"],
                ["certifications", isAr ? "الشهادات" : "Credentials"],
              ].map(([id, label]) => <a key={id} href={`#${id}`} className={buttonClassName({ size: "compact" })}>{label}</a>)}
            </nav>
          </div>
        </section>

        <ExperienceSection />
        <SkillsMatrix />
        <EducationSection />
        <AIEngineeringSection />

        {/* Verified Certifications Section */}
        <CertificationsGallery />
      </main>

      <Footer />
    </div>
  );
}
