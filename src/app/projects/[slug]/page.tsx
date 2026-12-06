"use client";

import React, { use } from "react";
import Link from "next/link";
import { buttonClassName } from "@/components/ui/Button";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { featuredProjects, projectRequestHref } from "@/data/projects";
import { ProjectEvidence } from "@/components/ProjectEvidence";
import { projectExplanations } from "@/data/plain-language";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { 
  ChevronRight, 
  ExternalLink, 
  Lock, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  AlertTriangle, 
  ArrowRight,
  Send
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = use(params);
  const project = featuredProjects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  const pageUrl = `https://hossamahmedwebsite.vercel.app/projects/${slug}`;
  const explanation = projectExplanations[project.id]?.en;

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
        name: "Projects",
        item: "https://hossamahmedwebsite.vercel.app/projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: pageUrl,
      },
    ],
  };

  const softwareSourceCodeSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    codeRepository: project.githubUrl,
    programmingLanguage: project.technologies,
    author: project.author ? {
      "@type": project.author.type,
      name: project.author.name,
      ...(project.author.url ? { url: project.author.url } : {}),
    } : {
      "@type": "Person",
      name: "Hossam Ahmed",
      url: "https://hossamahmedwebsite.vercel.app",
    },
  };

  return (
    <div className="obs-site obs-case-study min-h-screen flex flex-col bg-white dark:bg-[#080B11] text-slate-900 dark:text-white transition-colors duration-200">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={softwareSourceCodeSchema} />

      <SiteNavigation />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Breadcrumb Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-sky-500 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link href="/projects" className="hover:text-sky-500 transition-colors">Projects</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-900 dark:text-white font-semibold truncate max-w-xs">{project.title}</span>
            </nav>
          </div>
        </div>

        {/* Case Study Hero */}
        <header className="py-12 sm:py-16 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B0F19]/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                {project.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {explanation?.title ?? project.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {explanation?.description ?? project.headline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.isPrivateRepo ? (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800">
                  <Lock className="w-4 h-4 text-amber-500" />
                  <span>Private Enterprise Repository (Protected Institutional Schema)</span>
                </div>
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName()}
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Code on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName({ variant: "primary" })}
                >
                  <span>Open Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <Link
                href={projectRequestHref(project)}
                className={buttonClassName()}
              >
                <span>Request a Similar Project</span>
                <Send className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <h2 className="text-base font-semibold">{explanation?.contributionLabel ?? "My Role"}</h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">{explanation?.contribution ?? project.caseStudy.individualContribution}</p>
            </div>
          </div>
        </header>

        {/* Case Study Details Body */}
        <article className="obs-case-story w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 sm:space-y-12">
          
          {/* Screenshot / Visual Banner if available */}
          {project.thumbnailUrl && (
            <figure className="space-y-3">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-900">
              <Image
                src={project.thumbnailUrl}
                alt={project.thumbnailAlt ?? `${project.title} Preview Screenshot`}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1024px"
                className="object-contain bg-slate-950 mx-auto"
              />
              </div>
              <figcaption className="text-sm text-slate-600 dark:text-slate-400">{project.id === "student-care" ? "Illustrated project cover; not an application screenshot." : "Existing project screenshot. This image documents the interface and does not establish a working deployment, test result, or production outcome."}</figcaption>
            </figure>
          )}

          {/* Section 1: Problem Statement */}
          <section className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-sky-500" />
              <span>The Problem</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </section>

          {/* Section 2: Architecture & Technical Implementation */}
          <section className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-indigo-500" />
              <span>Approach &amp; Architecture</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.caseStudy.architecture}
            </p>
          </section>

          {/* Key Features */}
          <section className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <CheckCircle2 className="w-6 h-6 text-sky-500" />
              <span>Key Features</span>
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.caseStudy.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              <span>Evidence &amp; Testing</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.caseStudy.securityAndTesting}
            </p>
          </section>

          <section className="p-5 sm:p-8 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 space-y-3">
            <h2 className="text-lg font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Status &amp; Limitations</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.caseStudy.statusAndLimitations}
            </p>
          </section>

          {project.evidence && <section aria-label="Implementation evidence" className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold">Decisions, Results &amp; Source Artifacts</h2>
            <ProjectEvidence project={project} />
          </section>}

          <details className="obs-disclosure">
            <summary>Tools, technical rationale &amp; challenges</summary>
            <div className="obs-disclosure-content space-y-8">
              <section className="space-y-4">
                <h2 className="text-xl font-bold">Tools &amp; Technology Choices</h2>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{tech}</span>
                  ))}
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.caseStudy.technologyChoices}
                </p>
              </section>
              {project.caseStudy.challengesAndSolutions.length > 0 && (
                <section className="space-y-4">
                  <h2 className="text-xl font-bold flex items-center gap-2.5">
                    <Cpu className="w-6 h-6 text-amber-500 shrink-0" />
                    <span>Technical Challenges &amp; Solutions</span>
                  </h2>
                  {project.caseStudy.challengesAndSolutions.map((item, idx) => (
                    <div key={idx} className="p-5 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.challenge}</h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{item.solution}</p>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </details>

          {/* Next Steps CTA */}
          <div className="p-5 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-500/10 to-indigo-500/10 border border-sky-400/30 text-center space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Have a Similar Project in Mind?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              Tell me what you want to build, who will use it, and when you need it.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href={projectRequestHref(project)}
                className={buttonClassName({ variant: "primary" })}
              >
                <span>Tell Me About Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className={buttonClassName()}
              >
                <span>View Other Projects</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
