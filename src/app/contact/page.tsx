"use client";

import React from "react";
import Link from "next/link";
import { buttonClassName } from "@/components/ui/Button";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ContactSection } from "@/components/ContactSection";
import { ChevronRight, Send } from "lucide-react";

const pageUrl = "https://hossamahmedwebsite.vercel.app/contact";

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
      name: "Contact",
      item: pageUrl,
    },
  ],
};

export default function ContactPage() {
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
              <span className="text-slate-900 dark:text-white font-semibold">Contact</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="obs-page-intro py-12 sm:py-16 text-center max-w-4xl mx-auto px-4 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Get in Touch
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have a project, job opportunity, or question? Contact me directly below. For a project brief, use the request form.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/services/request"
              className={buttonClassName({ variant: "primary" })}
            >
              <span>Start a Project Request</span>
              <Send className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Reused Accessible Contact Section */}
        <ContactSection isStandalonePage />
      </main>

      <Footer />
    </div>
  );
}
