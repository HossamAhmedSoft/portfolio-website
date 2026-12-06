"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { profileCopy } from "@/data/profile";
import { 
  Mail, 
  ArrowUp, 
  ArrowRight,
  ShieldCheck, 
  Phone
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";
import { Button, buttonClassName } from "./ui/Button";

export function Footer() {
  const { t, isAr } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="obs-footer border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#06080E] text-slate-600 dark:text-slate-400 text-xs py-12 transition-colors text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="obs-footer-invitation">
          <div>
            <p>{isAr ? "نبدأ بخطوة" : "LET’S START A CONVERSATION"}</p>
            <h2>{isAr ? "عندك مشروع في بالك؟" : "What do you want to build?"}</h2>
          </div>
          <Link href="/contact" className={buttonClassName({ variant: "primary" })}>
            <span>{t.nav.contact}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="obs-footer-main grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800/80 items-start">
          
          {/* Brand & Positioning (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <BrandMark className="w-11 h-11 text-sky-500" />
              <div>
                <span className="obs-footer-name font-bold text-slate-900 dark:text-white text-base tracking-tight block">
                  {isAr ? "حسام أحمد" : "Hossam Ahmed"}
                </span>
                <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400">
                  {profileCopy[isAr ? "ar" : "en"].role}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {profileCopy[isAr ? "ar" : "en"].footer}
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <Link href="/projects" className="hover:underline">{isAr ? "مصادر المشاريع وحدود الأدلة موضحة في دراسات الحالة" : "Project sources and evidence limits are listed in each case study"}</Link>
            </div>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.navTitle}
            </h4>
            <div className="obs-footer-links grid grid-cols-2 gap-2 text-xs">
              <Link href="/" className="hover:text-sky-500 transition-colors">{t.nav.overview}</Link>
              <Link href="/services" className="hover:text-sky-500 transition-colors">{t.nav.services || "Services"}</Link>
              <Link href="/services/request" className="hover:text-sky-500 transition-colors text-sky-600 dark:text-sky-400 font-semibold">{t.nav.requestService || "Request Service"}</Link>
              <Link href="/projects" className="hover:text-sky-500 transition-colors">{t.nav.projects}</Link>
              <Link href="/about" className="hover:text-sky-500 transition-colors">{t.nav.about}</Link>
              <Link href="/contact" className="hover:text-sky-500 transition-colors">{t.nav.contact}</Link>
              <Link href="/services/request/status" className="hover:text-sky-500 transition-colors">{isAr ? "متابعة الطلب" : "Track Request"}</Link>
              <Link href="/privacy" className="hover:text-sky-500 transition-colors">{isAr ? "سياسة الخصوصية" : "Privacy Notice"}</Link>
            </div>
          </div>

          {/* Connect & Top Action (3 cols) */}
          <div className="md:col-span-3 space-y-3 md:text-end">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.socialTitle}
            </h4>
            <div className="obs-footer-social flex flex-wrap items-center md:justify-end gap-2">
              <a
                href="https://wa.me/201286677999"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({ size: "icon" })}
                aria-label="Chat on WhatsApp (+201286677999)"
                title="WhatsApp (+201286677999)"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
              </a>
              <a
                href="tel:+201286677999"
                className={buttonClassName({ size: "icon" })}
                aria-label="Call 01286677999"
                title="Call (01286677999)"
              >
                <Phone className="w-4 h-4 text-sky-500" />
              </a>
              <a
                href="https://github.com/HossamAhmedSoft"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({ size: "icon" })}
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:Kabtinhosa@yahoo.com"
                className={buttonClassName({ size: "icon" })}
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <Button
                type="button"
                onClick={scrollToTop}
                size="icon"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
              {isAr ? "القاهرة، مصر · جامعة ICT NCTU · 01286677999" : "Cairo, Egypt · ICT NCTU · 01286677999"}
            </div>
          </div>

        </div>

        {/* Bottom Attribution */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-600 dark:text-slate-400 text-[11px]">
          <div>
            {isAr 
              ? "© 2026 حسام أحمد. مبني بأحدث تقنيات Next.js 16، TypeScript، و Tailwind CSS."
              : "© 2026 Hossam Ahmed. Built with Next.js 16, TypeScript, and Tailwind CSS."}
          </div>
          <div className="font-mono">
            {isAr ? "مشاريع تعليمية ودراسات حالة مع توضيح حدودها" : "Learning projects and case studies, with stated limitations"}
          </div>
        </div>

      </div>
    </footer>
  );
}
