"use client";

import React, { useState, useId } from "react";
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  MessageSquare, 
  Clock,
  Phone
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";

export function ContactSection() {
  const { t, isAr } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");
  const composerId = useId();

  const email = "Kabtinhosa@yahoo.com";
  const phone = "01286677999";
  const phoneFormatted = "+20 128 667 7999";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyFeedback(isAr ? "تم نسخ البريد الإلكتروني." : "Email copied.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyFeedback(isAr ? "تعذر النسخ. يمكنك تحديد البريد ونسخه يدويًا." : "Copy unavailable. Select and copy the email manually.");
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(true);
      setCopyFeedback(isAr ? "تم نسخ رقم الهاتف." : "Phone number copied.");
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
      setCopyFeedback(isAr ? "تعذر النسخ. يمكنك تحديد الرقم ونسخه يدويًا." : "Copy unavailable. Select and copy the number manually.");
    }
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject || (isAr ? "فرصة هندسية / نقاش تقني" : "Engineering Opportunity / Discussion"))}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="obs-section obs-contact-section py-20 bg-slate-50/50 dark:bg-[#0B0F19]/50 border-t border-slate-200 dark:border-slate-800 text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="obs-section-header max-w-4xl mx-auto text-center space-y-4 mb-12">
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
        </div>

        <div className="obs-contact-grid max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contacts (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            {/* Direct Phone & WhatsApp Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold block">
                  {isAr ? "واتساب والمكالمات الهاتفية" : "WhatsApp & Phone Calls"}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {isAr ? "متاح للتواصل" : "Available"}
                </span>
              </div>
              <div className="wrap-anywhere font-mono text-base font-bold text-slate-900 dark:text-white" dir="ltr">
                {phoneFormatted} <span className="text-xs font-normal text-slate-400 font-mono">({phone})</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`https://wa.me/201286677999`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-500/20"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:+201286677999`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-sky-500 hover:bg-sky-600 transition-colors shadow-sm shadow-sky-500/20"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isAr ? "اتصال هاتفياً" : "Call Now"}</span>
                </a>
                <button
                  onClick={handleCopyPhone}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1"
                  aria-label="Copy phone number"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ" : "Copy")}</span>
                </button>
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
              <div className="flex gap-2 pt-1">
                <a
                  href={`mailto:${email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-sky-500 hover:bg-sky-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{isAr ? "إرسال بريد" : "Send Mail"}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ" : "Copy")}</span>
                </button>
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
                {isAr ? "22 مستودعاً عاماً، تتبعات موثقة، وأكواد مصدرية كاملة." : "22 public repositories, verified commits, and full source code."}
              </p>
            </a>

            {/* Response Time Notice */}
            <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-mono">
              <Clock className="w-4 h-4 text-sky-500 shrink-0" />
              <span>{isAr ? "زمن الاستجابة المعتاد: خلال 24 ساعة" : "Standard response time: Within 24 hours"}</span>
            </div>
            <p role="status" className="text-sm text-slate-700 dark:text-slate-200 empty:hidden">{copyFeedback}</p>
          </div>

          {/* Right Column: Direct Composer (7 cols) */}
          <div className="md:col-span-7">
            <form
              onSubmit={handleSendEmail}
              className="obs-contact-composer p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-500" />
                <span>{isAr ? "محرر الرسائل المباشر" : "Quick Mail Composer"}</span>
              </h3>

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
                  placeholder={isAr ? "اكتب تفاصيل المشروع، التقنيات المطلوبة، أو موضوع النقاش..." : "Describe the opportunity, technical stack, or project discussion..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-500/20 hover:shadow-lg transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAr ? `فتح برنامج البريد والإرسال إلى ${email}` : `Open Mail Client & Send to ${email}`}</span>
              </button>

              <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
                {isAr ? "يفتح تطبيق البريد الافتراضي لديك مع النص المجهز. خصوصية تامة وبدون أي أدوات تتبع." : "Launches your default email application with pre-filled content. Zero third-party trackers."}
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
