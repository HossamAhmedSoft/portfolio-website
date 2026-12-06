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
import { AboutSection } from "@/components/AboutSection";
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
  return (
    <div className="obs-site min-h-screen flex flex-col bg-white dark:bg-[#080B11] text-slate-900 dark:text-white transition-colors duration-200">
      <JsonLd data={breadcrumbSchema} />

      <SiteNavigation />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Breadcrumb Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Link href="/" className="hover:text-sky-500 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 dark:text-white font-semibold">About</span>
            </nav>
          </div>
        </div>

        {/* Hero Bio Header */}
        <section className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <span>Software Developer &amp; Systems Engineer</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Hossam Ahmed
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Software developer specialized in Java backend engineering, Spring Boot REST APIs, relational database architecture (Oracle SQL / PostgreSQL), and embedded IoT systems. Focused on building verifiable, structured, and auditable software solutions.
              </p>

              <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
                <Link
                  href="/services/request"
                  className={buttonClassName({ variant: "primary" })}
                >
                  <span>Request a Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className={buttonClassName()}
                >
                  <span>Browse Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Philosophy Pillars */}
        <section className="py-16 bg-slate-50 dark:bg-[#0B0F19]/60 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Core Engineering Philosophy
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Four pillars guiding every architectural decision and line of code.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-500 font-bold flex items-center justify-center font-mono text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Disciplined Type Safety &amp; Clean Architecture</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Explicit layer boundaries (Controllers, Services, Repositories) and zero type compromises in Java and strict TypeScript.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center font-mono text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Relational Integrity &amp; ACID Guarantees</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Careful 3NF schema modeling, foreign key constraints, and transactional boundaries over unvalidated data stores.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center font-mono text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Empirical Test Verification</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Software is only as good as its tests. Automated unit and regression test coverage before deployment.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold flex items-center justify-center font-mono text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Transparent Engineering Disclosures</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Honest distinction between physically verified production systems, academic prototypes, and experimental simulations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AboutSection />
        <EducationSection />

        <SkillsMatrix />
        <AIEngineeringSection />
        <ExperienceSection />

        {/* Verified Certifications Section */}
        <CertificationsGallery />
      </main>

      <Footer />
    </div>
  );
}
