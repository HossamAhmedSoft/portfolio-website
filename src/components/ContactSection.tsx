"use client";

import React, { useState, useId } from "react";
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  MessageSquare, 
  Phone
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";
import { useClipboard } from "@/hooks/useClipboard";
import { Button, buttonClassName } from "./ui/Button";

export function ContactSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const { t, isAr } = useLanguage();
  const clipboard = useClipboard();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const composerId = useId();
  const ComposerHeading = isStandalonePage ? "h2" : "h3";

  const email = "Kabtinhosa@yahoo.com";
  const phone = "01286677999";
  const phoneFormatted = "+20 128 667 7999";

  const copied = clipboard.status === "copied" && clipboard.value === email;
  const copiedPhone = clipboard.status === "copied" && clipboard.value === phone;
  const copyFeedback = clipboard.status === "error"
    ? (isAr ? "تعذر النسخ. يمكنك تحديد البيانات ونسخها يدويًا." : "Copy unavailable. Select and copy the contact details manually.")
    : copied ? (isAr ? "تم نسخ البريد الإلكتروني." : "Email copied.")
    : copiedPhone ? (isAr ? "تم نسخ رقم الهاتف." : "Phone number copied.") : "";

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject || (isAr ? "فرصة هندسية / نقاش تقني" : "Engineering Opportunity / Discussion"))}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" aria-label={isStandalonePage ? "Contact options" : undefined} className={`obs-section obs-contact-section ${isStandalonePage ? "obs-section--standalone" : ""} py-20 bg-slate-50/50 dark:bg-[#0B0F19]/50 border-t border-slate-200 dark:border-slate-800 text-start`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!isStandalonePage && <div className="obs-section-header max-w-4xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
            <Mail className="w-3.5 h-3.5 text-sky-500" />
            <span>{t.contact.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.contact.title}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>}

        <div className="obs-contact-grid max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contacts (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            {/* Direct Phone & WhatsApp Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <span className="obs-muted text-xs font-mono uppercase tracking-wider font-bold block">
                  {isAr ? "واتساب والمكالمات الهاتفية" : "WhatsApp & Phone Calls"}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {isAr ? "متاح للتواصل" : "Available"}
                </span>
              </div>
              <div className="wrap-anywhere font-mono text-base font-bold text-slate-900 dark:text-white" dir="ltr">
                {phoneFormatted} <span className="obs-muted text-xs font-normal font-mono">({phone})</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`https://wa.me/201286677999`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName({ variant: "primary", size: "compact", className: "flex-1" })}
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:+201286677999`}
                  className={buttonClassName({ size: "compact", className: "flex-1" })}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isAr ? "اتصال هاتفياً" : "Call Now"}</span>
                </a>
                <Button
                  onClick={() => void clipboard.copy(phone)}
                  disabled={clipboard.status === "copying"}
                  size="compact"
                  aria-label="Copy phone number"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ" : "Copy")}</span>
                </Button>
              </div>
            </div>

            {/* Primary Email Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-bold block">
                {isAr ? "البريد الإلكتروني المباشر" : "Direct Email"}
              </span>
              <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white break-all">
                {email}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`mailto:${email}`}
                  className={buttonClassName({ variant: "primary", size: "compact", className: "flex-1" })}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{isAr ? "إرسال بريد" : "Send Mail"}</span>
                </a>
                <Button
                  onClick={() => void clipboard.copy(email)}
                  disabled={clipboard.status === "copying"}
                  size="compact"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ" : "Copy")}</span>
                </Button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href="https://github.com/HossamAhmedSoft"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm block hover:border-sky-500/60 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-bold">
                  {isAr ? "الملف الشخصي على GitHub" : "GitHub Profile"}
                </span>
                <GithubIcon className="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:text-sky-500 transition-colors" />
              </div>
              <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                @HossamAhmedSoft
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? "تصفح المشاريع العامة وأكوادها المصدرية." : "Browse public projects and source code."}
              </p>
            </a>

            <p role="status" className="text-sm text-slate-700 dark:text-slate-200 empty:hidden">{copyFeedback}</p>
          </div>

          {/* Right Column: Direct Composer (7 cols) */}
          <div className="md:col-span-7">
            <form
              onSubmit={handleSendEmail}
              className="obs-contact-composer p-5 sm:p-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm"
            >
              <ComposerHeading className="text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-500" />
                <span>{isAr ? "اكتب رسالة بريد إلكتروني" : "Write an Email"}</span>
              </ComposerHeading>

              <div className="space-y-1">
                <label htmlFor={`${composerId}-subject`} className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {t.contact.subjectLabel}
                </label>
                <input
                  id={`${composerId}-subject`}
                  name="subject"
                  type="text"
                  placeholder={isAr ? "مثال: فرصة عمل مهندس برمجيات في [الشركة]" : "e.g. Software Developer Role at [Company]"}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor={`${composerId}-message`} className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id={`${composerId}-message`}
                  name="message"
                  rows={4}
                  placeholder={isAr ? "اكتب تفاصيل المشروع أو الفرصة أو سؤالك..." : "Describe your project, opportunity, or question..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAr ? "فتح تطبيق البريد" : "Open Email App"}</span>
              </Button>

              <p className="obs-muted text-[11px] text-center">
                {isAr ? "يفتح تطبيق البريد مع رسالتك المجهزة. راجع الرسالة وأرسلها من هناك." : "Opens your email app with your draft. Review and send it there."}
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
