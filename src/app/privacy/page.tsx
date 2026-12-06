"use client";

import React from "react";
import Link from "next/link";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Footer } from "@/components/Footer";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function PrivacyPage() {
  const { isAr } = useLanguage();
  const sections = isAr ? [
    ["1. نطاق الإشعار والغرض", "يشرح هذا الإشعار التعامل مع طلبات الخدمات وبيانات التواصل: تقييم نطاق المشروع وإعداد عرض ومتابعة الطلب والرد عليك. الموافقة المطلوبة في النموذج تخص هذه الأغراض، ولا تعني قبول المشروع أو الموافقة على رسائل تسويقية."],
    ["2. البيانات التي تقدمها", "يتضمن الطلب الاسم والبريد الإلكتروني والخدمة والعنوان والوصف والإجابات المرتبطة بالخدمة والميزانية والمواعيد والموافقة. قد تضيف المؤسسة والهاتف والمنطقة الزمنية والروابط والملاحظات ومصدر التعرف على الموقع. عند البدء من مشروع بالمجموعة يُرفق معرّفه كمرجع، ويمكنك تعديل الخدمة المختارة."],
    ["3. المسودة المؤقتة", "يحفظ نموذج الطلب إجاباتك في جلسة علامة التبويب في متصفحك لاستعادتها عند إعادة التحميل، متى سمح المتصفح بذلك. لا يحفظ الموافقة أو حقل مكافحة الرسائل الآلية. استخدم «مسح المسودة والبدء من جديد» لإزالتها، خصوصًا على جهاز مشترك. قد يعيد المتصفح الجلسة بعد الإغلاق؛ لذلك لا تعتمد على إغلاقه وحده لمسح المسودة. تُحاول الصفحة إزالة المسودة بعد تأكيد حفظ الطلب."],
    ["4. الحفظ والأمان ومتابعة الحالة", "تُحفظ الطلبات المرسلة في تخزين الخادم المستخدم في بيئة التشغيل. يحفظ النظام رقمًا مرجعيًا وتواريخ وحالة الطلب وبيانات متابعة الإشعارات، وقد يحتفظ بملاحظات مراجعة داخلية. يستخدم النظام حدودًا للطلبات ومعرّفًا مشتقًا بالتجزئة من عنوان الشبكة عند توافره من مصدر موثوق، أو هوية مشتركة عند غيابه، لتقليل الإساءة. لا تعني التجزئة إخفاء الهوية بشكل مضمون. قد تعالج الاستضافة بيانات اتصال وسجلات وفق إعداداتها وسياساتها. تتطلب متابعة الحالة الرقم المرجعي والبريد المستخدم في الطلب؛ احتفظ بهما بشكل خاص. لا يدّعي هذا الإشعار تشفير السجلات من طرف إلى طرف أو أمانًا مطلقًا أو تدقيقًا أمنيًا مستقلًا."],
    ["5. البريد الإلكتروني والخدمات الخارجية", "عند إعداد إشعارات البريد، قد تُرسل تفاصيل من الطلب إلى صاحب الموقع عبر مزود البريد Resend. قبول المزود للرسالة لا يثبت وصولها لصندوق الوارد. تأكيد الحفظ على الموقع هو إيصال الطلب؛ لا يرسل المسار الحالي رسالة تأكيد تلقائية للعميل. عند اختيار البريد أو واتساب للتواصل المباشر، تُطبق سياسات الخدمة التي تستخدمها."],
    ["6. المعلومات الحساسة والسرية", "اكتفِ بملخص غير حساس. لا ترسل كلمات مرور أو مفاتيح وصول أو بيانات دفع أو سجلات شخصية تخص آخرين أو أسرارًا تجارية عبر النموذج. إرسال طلب لا ينشئ اتفاقية سرية. ناقش ترتيبات السرية وطريقة تبادل الملفات قبل مشاركة مواد مقيدة."],
    ["7. الاحتفاظ وطلبات الوصول أو الحذف", "لا يتضمن النظام الحالي جدول حذف تلقائيًا ثابتًا أو خدمة تصدير ذاتية. تواصل لطلب الاطلاع على بيانات طلبك أو تصحيحها أو تصديرها أو حذفها، مع ذكر الرقم المرجعي واستخدام البريد الذي قدمته. قد يلزم التحقق من هويتك ومراجعة الطلب؛ لا يوجد وعد بحذف فوري أو مدة تنفيذ مضمونة. قد تتطلب نسخ البريد أو النسخ الاحتياطية معالجة منفصلة."],
  ] : [
    ["1. Scope and purpose", "This notice explains service inquiries and contact details used to assess project scope, prepare a proposal, manage the inquiry, and reply to you. Required form consent covers these purposes. It does not accept the project or subscribe you to marketing."],
    ["2. Information you provide", "A request includes your name, email, selected service, project title and description, service-specific answers, budget, dates, and consent. Optional information includes your organization, phone or contact handle, timezone, links, notes, and referral source. Starting from a portfolio project attaches that project's identifier as a reference; you can adjust the selected service."],
    ["3. Temporary draft", "When your browser permits it, the request form saves answers in this tab's browser session so they can be restored after a reload. Consent and the anti-spam field are excluded. Use ‘Clear draft & start over’ to remove the draft, especially on a shared device. Browsers may restore sessions after closing, so closing the browser alone is not a reliable deletion method. The page attempts to remove the draft after a confirmed save."],
    ["4. Storage, security, and status lookup", "Submitted requests are kept in the server-side storage used by the deployment. Records include a reference, timestamps, request status, notification state, and potentially internal review notes. Request limits and a hashed network identifier, derived from a trusted address when available or a shared identity otherwise, help reduce abuse. Hashing does not guarantee anonymity. Hosting services may process connection metadata and logs under their settings and policies. Status lookup requires the request reference and the submitted email; keep both private. This notice does not claim end-to-end encryption of stored records, absolute security, or an independent security audit."],
    ["5. Email and external services", "When email notifications are configured, request details may be sent to the site owner through Resend. Provider acceptance does not prove inbox delivery. The on-screen save confirmation is your receipt; the current workflow does not automatically email a confirmation to the client. Direct email and WhatsApp communication is subject to the policies of the service you choose."],
    ["6. Sensitive information and confidentiality", "Provide a non-sensitive summary. Do not submit passwords, access keys, payment details, other people's personal records, or trade secrets through this form. Sending an inquiry does not create a non-disclosure agreement. Discuss confidentiality arrangements and a suitable file-sharing method before sharing restricted material."],
    ["7. Retention and access or deletion requests", "The current system has no fixed automatic deletion schedule or self-service export. Contact the site owner to request access, correction, export, or deletion, quoting your reference and using the email supplied with the request. Identity verification and manual review may be needed; immediate deletion or a guaranteed completion time is not promised. Email copies or backups may require separate handling."],
  ];
  return (
    <div className="obs-site min-h-screen flex flex-col bg-white dark:bg-[#080B11] text-slate-900 dark:text-white transition-colors duration-200">
      <SiteNavigation />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Breadcrumb Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Link href="/" className="hover:text-sky-500 transition-colors">{isAr ? "الرئيسية" : "Home"}</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 dark:text-white font-semibold">{isAr ? "إشعار الخصوصية" : "Privacy Notice"}</span>
            </nav>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-800">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
              <span>{isAr ? "بيانات طلب الخدمة" : "Service Inquiry Data"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              {isAr ? "إشعار الخصوصية" : "Privacy Notice"}
            </h1>
          </div>

          <div className="prose dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {sections.map(([title, body]) => <section key={title} className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
              <p>{body}</p>
            </section>)}
            <p>{isAr ? "للاستفسارات وطلبات البيانات: " : "For privacy questions and data requests: "}<a href="mailto:Kabtinhosa@yahoo.com" className="text-sky-700 dark:text-sky-300 underline underline-offset-4" dir="ltr">Kabtinhosa@yahoo.com</a>.</p>
            <Link href="/services/request" className="text-sky-700 dark:text-sky-300 underline underline-offset-4">{isAr ? "العودة إلى طلب الخدمة" : "Return to the service request form"}</Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
