"use client";

import React, { useState, useEffect, useId, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  servicesCatalog, 
  budgetRanges, 
  projectStages, 
  projectPlatforms, 
  priorityLevels 
} from "@/data/services";
import { serviceExplanations } from "@/data/plain-language";
import { featuredProjects, referenceProjectId } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";
import { trackEvent } from "@/lib/analytics";
import { useClipboard } from "@/hooks/useClipboard";
import { Button, buttonClassName } from "./ui/Button";
import { createRequestForm, loadRequestDraft, prepareServiceRequest, removeRequestDraft, saveRequestDraft, selectPrimaryService } from "@/lib/serviceRequestDraft";
import { 
  Check, 
  Copy, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  ShieldCheck, 
  ChevronRight
} from "lucide-react";

// Match the intake contract without importing server-only validation into the browser.
const textFields: Record<string, { max: number; step: number }> = {
  projectTitle: { max: 200, step: 2 }, description: { max: 3000, step: 2 },
  projectGoals: { max: 2000, step: 2 }, targetAudience: { max: 500, step: 2 },
  preferredTechnologies: { max: 300, step: 2 }, referenceUrl: { max: 500, step: 2 },
  clientName: { max: 100, step: 4 }, clientEmail: { max: 150, step: 4 },
  organization: { max: 150, step: 4 }, contactHandle: { max: 100, step: 4 },
  countryOrTimezone: { max: 100, step: 4 }, additionalNotes: { max: 2000, step: 5 },
  referralSource: { max: 100, step: 5 },
};

function validReferenceUrl(value: string): boolean {
  try {
    if (/[\s\\]/.test(value) || !/^https?:\/\//i.test(value)) return false;
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
  } catch { return false; }
}

export function ServiceRequestWorkflow() {
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get("service");
  const validServiceFromUrl = servicesCatalog.some((item) => item.id === serviceFromUrl) ? serviceFromUrl : null;
  const projectFromUrl = searchParams.get("project");
  const validProjectFromUrl = referenceProjectId(projectFromUrl);
  const projectServiceFromUrl = featuredProjects.find((project) => project.id === validProjectFromUrl)?.requestServiceId;
  const initialServiceFromUrl = validServiceFromUrl || projectServiceFromUrl || "website-development";
  const { isAr } = useLanguage();
  const honeypotId = useId();
  const formId = useId();
  const workflowRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formErrorRef = useRef<HTMLDivElement>(null);
  const focusStepRef = useRef(false);
  const submittingRef = useRef(false);
  const clipboard = useClipboard();
  const fieldId = (name: string) => `${formId}-${name}`;

  // Active step (1 to 6)
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState(() => createRequestForm(initialServiceFromUrl, isAr ? "ar" : "en", validProjectFromUrl));
  const [returnToReview, setReturnToReview] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [draftStatus, setDraftStatus] = useState<"empty" | "restored" | "saved" | "invalid" | "unavailable" | "cleared">("empty");
  const draftStorageRef = useRef<Storage | null>(null);
  const draftStoppedRef = useRef(false);
  const initialUrlServiceRef = useRef(validServiceFromUrl);
  const initialUrlProjectRef = useRef(validProjectFromUrl);

  // UI States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uncertainSubmission, setUncertainSubmission] = useState<typeof formData | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    reference: string;
  } | null>(null);
  const copiedRef = clipboard.status === "copied";
  const copyError = clipboard.status === "error"
    ? (isAr ? "تعذر النسخ. يمكنك تحديد الرقم ونسخه يدويًا." : "Copy unavailable. Select and copy the reference manually.")
    : "";
  const [previousUrlService, setPreviousUrlService] = useState(serviceFromUrl);
  const [previousUrlProject, setPreviousUrlProject] = useState(projectFromUrl);

  // A changed, valid URL selection updates only this field, preserving the draft.
  if (previousUrlService !== serviceFromUrl) {
    setPreviousUrlService(serviceFromUrl);
    if (validServiceFromUrl) setFormData((prev) => selectPrimaryService(prev, validServiceFromUrl));
  }
  if (previousUrlProject !== projectFromUrl) {
    setPreviousUrlProject(projectFromUrl);
    if (validProjectFromUrl) {
      setFormData((prev) => ({
        ...(validServiceFromUrl || projectServiceFromUrl ? selectPrimaryService(prev, validServiceFromUrl || projectServiceFromUrl!) : prev),
        referenceProjectId: validProjectFromUrl,
      }));
    }
  }

  useEffect(() => {
    // Storage is only read after hydration; saving waits for the restored state to commit.
    try {
      draftStorageRef.current = window.sessionStorage;
      const draft = loadRequestDraft(draftStorageRef.current, initialUrlServiceRef.current, initialUrlProjectRef.current);
      if (draft.status === "restored") {
        setFormData(draft.form);
        setCurrentStep(draft.step);
      }
      setDraftStatus(draft.status);
    } catch {
      setDraftStatus("unavailable");
    }
    setDraftReady(true);
  }, []);

  useEffect(() => {
    if (!draftReady || submitSuccess || draftStoppedRef.current || !draftStorageRef.current) return;
    const saved = saveRequestDraft(draftStorageRef.current, formData, currentStep, validServiceFromUrl);
    setDraftStatus((status) => saved ? (status === "restored" ? status : "saved") : "unavailable");
  }, [draftReady, formData, currentStep, validServiceFromUrl, submitSuccess]);

  const clearDraft = () => {
    if (submittingRef.current) return;
    const removed = draftStorageRef.current ? removeRequestDraft(draftStorageRef.current) : false;
    // Do not immediately recreate the draft that the user just removed.
    draftStoppedRef.current = true;
    setFormData(createRequestForm(initialServiceFromUrl, isAr ? "ar" : "en", validProjectFromUrl));
    setCurrentStep(1);
    setReturnToReview(false);
    setErrors({});
    setUncertainSubmission(null);
    setDraftStatus(removed ? "cleared" : "unavailable");
    focusStepRef.current = true;
  };

  useEffect(() => {
    if (submitSuccess) successRef.current?.focus();
    else if (focusStepRef.current) {
      workflowRef.current?.querySelector<HTMLElement>('[data-step-content] h2')?.focus();
      focusStepRef.current = false;
    }
  }, [currentStep, submitSuccess]);

  const fieldProps = (name: string) => ({
    id: fieldId(name),
    name,
    ...(textFields[name] ? { maxLength: textFields[name].max } : {}),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? fieldId("validation-errors") : undefined,
  });

  const focusError = (newErrors: Record<string, string>) => {
    requestAnimationFrame(() => document.getElementById(fieldId(Object.keys(newErrors)[0]))?.focus());
  };

  // Find active service metadata
  const selectedService = servicesCatalog.find((s) => s.id === formData.primaryService) || servicesCatalog[0];
  const selectedServiceTitle = serviceExplanations[selectedService.id]?.[isAr ? "ar" : "en"].title ?? (isAr ? selectedService.ar.name : selectedService.name);
  const sourceProject = featuredProjects.find((project) => project.id === formData.referenceProjectId);

  const handleContextualChange = (questionId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      contextualAnswers: {
        ...prev.contextualAnswers,
        [questionId]: value,
      },
    }));
  };

  const handlePlatformToggle = (platformId: string) => {
    setFormData((prev) => {
      const exists = prev.platforms.includes(platformId);
      const updated = exists
        ? prev.platforms.filter((p) => p !== platformId)
        : [...prev.platforms, platformId];
      return { ...prev, platforms: updated };
    });
  };

  // Step Validation
  const getStepErrors = (stepNumber: number): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    for (const [name, { max, step }] of Object.entries(textFields)) {
      const value = formData[name as keyof typeof formData];
      if (step === stepNumber && typeof value === "string" && value.length > max) {
        newErrors[name] = isAr ? `الحد الأقصى ${max} حرفًا.` : `Use no more than ${max} characters.`;
      }
    }

    if (stepNumber === 1) {
      if (!servicesCatalog.some((item) => item.id === formData.primaryService)) {
        newErrors.primaryService = isAr ? "يرجى اختيار الخدمة الأساسية" : "Please select a primary service.";
      }
    }

    if (stepNumber === 2) {
      if (!formData.projectTitle.trim() || formData.projectTitle.trim().length < 3) {
        newErrors.projectTitle = isAr ? "عنوان المشروع يجب أن يكون 3 أحرف على الأقل" : "Project title must be at least 3 characters.";
      }
      if (!formData.description.trim() || formData.description.trim().length < 15) {
        newErrors.description = isAr ? "يرجى كتابة وصف أولي للمشروع (15 حرفاً على الأقل)" : "Please describe your project (at least 15 characters).";
      }
      if (formData.referenceUrl.trim() && !validReferenceUrl(formData.referenceUrl.trim())) {
        newErrors.referenceUrl = isAr ? "اكتب رابطًا صحيحًا يبدأ بـ http:// أو https:// دون بيانات دخول أو مسافات." : "Enter a valid http:// or https:// URL without sign-in details or spaces.";
      }
      if (formData.platforms.length === 0) {
        newErrors.platforms = isAr ? "اختر منصة واحدة على الأقل، أو اختر أخرى إن لم تكن متأكدًا." : "Choose at least one platform, or Other if you are unsure.";
      }
      // Check required contextual questions
      selectedService.contextualQuestions.forEach((q) => {
        const answer = formData.contextualAnswers[q.id] ?? "";
        if (answer.length > 1000) {
          newErrors[`ctx_${q.id}`] = isAr ? "الحد الأقصى 1000 حرف." : "Use no more than 1000 characters.";
        } else if (q.required && !answer.trim()) {
          newErrors[`ctx_${q.id}`] = isAr ? `يرجى الإجابة على: ${q.label}` : `Please answer: ${q.label}`;
        } else if (q.options && formData.contextualAnswers[q.id] && !q.options.includes(formData.contextualAnswers[q.id])) {
          newErrors[`ctx_${q.id}`] = isAr ? "يرجى اختيار إجابة من القائمة." : "Please choose an answer from the list.";
        } else if (q.id === "designReference" && answer.trim() && !answer.trim().split(/[\s,]+/).every(validReferenceUrl)) {
          newErrors[`ctx_${q.id}`] = isAr ? "استخدم روابط http:// أو https:// صحيحة مفصولة بمسافات أو فواصل." : "Use valid http:// or https:// links separated by spaces or commas.";
        }
      });
    }

    if (stepNumber === 3) {
      for (const name of ["startDate", "targetDeadline"] as const) {
        const value = formData[name];
        if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) ||
          new Date(value).toISOString().slice(0, 10) !== value || value < "1900-01-01" || value > "2100-12-31")) {
          newErrors[name] = isAr ? "اختر تاريخًا صحيحًا بين عامي 1900 و2100." : "Choose a valid date between 1900 and 2100.";
        }
      }
      if (formData.startDate && formData.targetDeadline && formData.targetDeadline < formData.startDate) {
        newErrors.targetDeadline = isAr ? "موعد التسليم يجب ألا يسبق تاريخ البدء." : "The deadline must be on or after the start date.";
      }
    }

    if (stepNumber === 4) {
      if (!formData.clientName.trim() || formData.clientName.trim().length < 2) {
        newErrors.clientName = isAr ? "يرجى كتابة اسمك أو اسم المؤسسة" : "Please enter your full name.";
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.clientEmail.trim() || !emailRegex.test(formData.clientEmail.trim()) || /[<>"(),:;\\\[\]]/.test(formData.clientEmail)) {
        newErrors.clientEmail = isAr ? "يرجى كتابة بريد إلكتروني صحيح" : "Please enter a valid email address.";
      }
    }

    if (stepNumber === 5) {
      if (!formData.consentGiven) {
        newErrors.consentGiven = isAr ? "يرجى الموافقة على معالجة البيانات للتواصل" : "Please agree to the consent terms to process your request.";
      }
    }

    return newErrors;
  };

  const handleNext = () => {
    if (submittingRef.current) return;
    const nextErrors = getStepErrors(currentStep);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const nextStep = returnToReview ? 6 : Math.min(currentStep + 1, 6);
      trackEvent("ServiceRequest", "step_advanced", `Step ${currentStep} to ${nextStep}`);
      focusStepRef.current = true;
      setCurrentStep(nextStep);
      setReturnToReview(false);
    } else focusError(nextErrors);
  };

  const handleBack = () => {
    if (submittingRef.current) return;
    setErrors({});
    if (currentStep === 6) setReturnToReview(true);
    focusStepRef.current = true;
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || uncertainSubmission) return;
    if (currentStep < 6) {
      handleNext();
      return;
    }

    // Final comprehensive validation
    for (const step of [1, 2, 3, 4, 5]) {
      const stepErrors = getStepErrors(step);
      if (Object.keys(stepErrors).length) {
        setErrors(stepErrors);
        setReturnToReview(true);
        setCurrentStep(step);
        focusError(stepErrors);
        return;
      }
    }

    submittingRef.current = true;
    const submittedPayload = prepareServiceRequest(formData);
    setIsSubmitting(true);
    setErrors({});

    try {
      trackEvent("ServiceRequest", "submission_attempt", formData.primaryService);

      const res = await fetch("/api/services/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submittedPayload),
      });

      const data = await res.json();

      if (res.ok && data.success && typeof data.reference === "string" && data.reference) {
        draftStoppedRef.current = true;
        if (draftStorageRef.current && !removeRequestDraft(draftStorageRef.current)) setDraftStatus("unavailable");
        trackEvent("ServiceRequest", "submission_success", data.reference);
        setSubmissionResult({
          reference: data.reference,
        });
        setSubmitSuccess(true);
      } else {
        // A server failure or an unexpected success response may follow a save.
        if (res.status >= 500 || res.ok) throw new Error("Submission outcome unknown");
        trackEvent("ServiceRequest", "submission_error", data.error || "Failed");
        setErrors({ form: data.error || "Submission failed. Please try again." });
        requestAnimationFrame(() => formErrorRef.current?.focus());
      }
    } catch {
      setUncertainSubmission(submittedPayload);
      requestAnimationFrame(() => formErrorRef.current?.focus());
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  // SUCCESS VIEW
  if (submitSuccess && submissionResult) {
    return (
      <div className="obs-request-workflow max-w-3xl mx-auto px-4 py-12">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0F172A] border border-emerald-500/30 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-400 text-emerald-500 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold block">
              {isAr ? "تم استلام الطلب" : "Request Received"}
            </span>
            <h2 ref={successRef} tabIndex={-1} className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {isAr ? "شكراً لتواصلك وثقتك المهنية" : "Thank You, Your Request Has Been Logged"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              {isAr ? "تم حفظ طلبك بهذا الرقم المرجعي. الاستلام لا يعني قبول المشروع أو تأكيد موعد البدء. لا تُرسل رسالة تأكيد تلقائية إليك؛ احتفظ بهذا الإيصال للمتابعة." : "Your request was saved with this reference. Receipt does not mean the project is accepted or a start date is confirmed. No automatic confirmation email is sent to you; keep this receipt for follow-up."}
            </p>
            {draftStatus === "unavailable" && (
              <p role="status" className="text-sm text-slate-600 dark:text-slate-300">
                {isAr ? "تعذر الوصول إلى المسودة المؤقتة في هذا المتصفح. أغلق علامة التبويب لإنهاء جلستها." : "This browser could not access the temporary draft. Close this tab to end its session."}
              </p>
            )}
          </div>

          {/* Reference Box */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#080B11] border border-slate-200 dark:border-slate-800 max-w-md mx-auto space-y-2">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 block">
              {isAr ? "الرقم المرجعي الموحد لطلبك:" : "Unique Tracking Reference:"}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-xl sm:text-2xl font-mono font-extrabold text-sky-600 dark:text-sky-400">
                {submissionResult.reference}
              </span>
              <Button
                type="button"
                onClick={() => void clipboard.copy(submissionResult.reference)}
                disabled={clipboard.status === "copying"}
                size="icon"
                title="Copy Reference Code"
                aria-label="Copy Reference Code"
              >
                {copiedRef ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            {copiedRef && (
              <span role="status" className="text-xs text-emerald-500 font-mono block">
                {isAr ? "تم نسخ الرقم المرجعي للحافظة!" : "Copied to clipboard!"}
              </span>
            )}
            <p role="status" className="text-sm text-rose-700 dark:text-rose-300 empty:hidden">{copyError}</p>
          </div>

          {/* Receipt and follow-up: no response-time or notification guarantee. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-start max-w-lg mx-auto pt-2">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="obs-muted text-xs font-mono flex items-center gap-1.5">
                <span>{isAr ? "الخطوة التالية" : "What happens next"}</span>
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white block">
                {isAr ? "تقييم النطاق والتوافر قبل الاتفاق على العرض والجدول. لا يوجد موعد رد مضمون." : "Scope and availability are reviewed before agreeing a proposal and schedule. No response time is guaranteed."}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="obs-muted text-xs font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{isAr ? "متابعة الحالة" : "Request Lookup"}</span>
              </span>
              <Link
                href={`/services/request/status?ref=${encodeURIComponent(submissionResult.reference)}`}
                className="text-xs font-semibold text-sky-500 hover:underline flex items-center gap-1 mt-0.5"
              >
                <span>{isAr ? "فحص حالة الطلب لاحقاً" : "Track status online"}</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
              <p className="text-xs text-slate-600 dark:text-slate-300">{isAr ? "ستحتاج إلى كتابة البريد الإلكتروني الذي أرسلت به الطلب." : "You will need to enter the email used for this request."}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className={buttonClassName({ variant: "primary" })}
            >
              {isAr ? "العودة للرئيسية" : "Return to Homepage"}
            </Link>
            <a
              href={`https://wa.me/201286677999?text=${encodeURIComponent(
                `Hello Hossam, I just submitted project request ${submissionResult.reference} regarding ${formData.projectTitle}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName()}
            >
              {isAr ? "فتح واتساب للمتابعة" : "Open WhatsApp to Follow Up"}
            </a>
          </div>
        </div>
      </div>
    );
  }

  // STEP WIZARD FORM
  const stepTitles = [
    { num: 1, title: isAr ? "اختيار الخدمة" : "Service Type" },
    { num: 2, title: isAr ? "تفاصيل المشروع" : "Project Scope" },
    { num: 3, title: isAr ? "الميزانية والجدول" : "Budget & Timeline" },
    { num: 4, title: isAr ? "بيانات العميل" : "Contact Details" },
    { num: 5, title: isAr ? "الموافقة والملاحظات" : "Notes & Consent" },
    { num: 6, title: isAr ? "المراجعة والإرسال" : "Review & Submit" },
  ];

  const serviceTitle = (id: string) => {
    const service = servicesCatalog.find((item) => item.id === id);
    return serviceExplanations[id]?.[isAr ? "ar" : "en"].title ?? (isAr ? service?.ar.name : service?.name) ?? id;
  };
  const choiceLabel = (choices: { id: string; label: string; labelAr: string }[], value: string) => {
    const choice = choices.find((item) => item.id === value);
    return choice ? (isAr ? choice.labelAr : choice.label) : value;
  };
  const reviewSections: { step: number; title: string; answers: [string, string][] }[] = [
    { step: 1, title: isAr ? "الخدمة" : "Service", answers: [
      [isAr ? "الخدمة الأساسية" : "Primary service", selectedServiceTitle],
      [isAr ? "الخدمة الإضافية" : "Secondary service", formData.secondaryService ? serviceTitle(formData.secondaryService) : ""],
      [isAr ? "المشروع المرجعي" : "Reference project", sourceProject ? (isAr ? sourceProject.ar.title : sourceProject.title) : ""],
    ] },
    { step: 2, title: isAr ? "نطاق المشروع" : "Scope", answers: [
      [isAr ? "عنوان المشروع" : "Project title", formData.projectTitle],
      [isAr ? "وصف المشروع" : "Description", formData.description],
      [isAr ? "الأهداف والميزات" : "Features & goals", formData.projectGoals],
      [isAr ? "الجمهور المستهدف" : "Target audience", formData.targetAudience],
      [isAr ? "مرحلة المشروع" : "Project stage", choiceLabel(projectStages, formData.projectStage)],
      [isAr ? "المنصات" : "Platforms", formData.platforms.map((id) => choiceLabel(projectPlatforms, id)).join(", ") || (isAr ? "غير محدد" : "Not specified")],
      [isAr ? "التقنيات المفضلة" : "Preferred technologies", formData.preferredTechnologies],
      [isAr ? "الرابط المرجعي" : "Reference URL", formData.referenceUrl],
      ...selectedService.contextualQuestions.map((question): [string, string] => [question.label, formData.contextualAnswers[question.id] || ""]),
    ] },
    { step: 3, title: isAr ? "الميزانية والجدول الزمني" : "Budget & schedule", answers: [
      [isAr ? "الميزانية" : "Budget", choiceLabel(budgetRanges, formData.budgetRange)],
      [isAr ? "تاريخ البدء" : "Desired start date", formData.startDate],
      [isAr ? "الموعد النهائي" : "Completion deadline", formData.targetDeadline],
      [isAr ? "مرونة الموعد" : "Deadline flexibility", choiceLabel([
        { id: "flexible", label: "Flexible (Quality prioritized)", labelAr: "مرن (الأولوية للجودة الهندسية)" },
        { id: "moderate", label: "Moderate (Within +/- 2 weeks)", labelAr: "معتدل (ضمن أسبوعين إضافيين)" },
        { id: "strict", label: "Strict / Hard Deadline", labelAr: "صارم (موعد حرج لا يقبل التأخير)" },
      ], formData.deadlineFlexibility)],
      [isAr ? "الأولوية" : "Priority", choiceLabel(priorityLevels, formData.priority)],
    ] },
    { step: 4, title: isAr ? "بيانات التواصل" : "Contact", answers: [
      [isAr ? "الاسم" : "Full name", formData.clientName],
      [isAr ? "البريد الإلكتروني" : "Email", formData.clientEmail],
      [isAr ? "الشركة أو المؤسسة" : "Organization", formData.organization],
      [isAr ? "وسيلة التواصل" : "Preferred communication", choiceLabel([
        { id: "email", label: "Email", labelAr: "البريد الإلكتروني" },
        { id: "whatsapp", label: "WhatsApp", labelAr: "واتساب" },
        { id: "phone", label: "Direct Phone Call", labelAr: "مكالمة هاتفية" },
      ], formData.preferredCommunication)],
      [isAr ? "رقم الهاتف أو الحساب" : "Phone / contact handle", formData.contactHandle],
      [isAr ? "الدولة أو المنطقة الزمنية" : "Country / timezone", formData.countryOrTimezone],
    ] },
    { step: 5, title: isAr ? "الملاحظات والموافقة" : "Notes & consent", answers: [
      [isAr ? "ملاحظات إضافية" : "Additional notes", formData.additionalNotes],
      [isAr ? "اللغة المفضلة" : "Preferred language", formData.preferredLanguage === "ar" ? "العربية (Arabic)" : "English"],
      [isAr ? "مصدر التعرف على الموقع" : "Referral source", formData.referralSource],
      [isAr ? "الموافقة على الخصوصية" : "Privacy consent", formData.consentGiven
        ? (isAr ? "أوافق على معالجة مواصفات المشروع وبيانات التواصل لدراسة هذا الطلب والرد عليه وفق إشعار الخصوصية." : "I consent to processing my project specifications and contact details to evaluate and reply to this request under the Privacy Notice.")
        : (isAr ? "لم يتم منح الموافقة" : "Consent has not been given")],
    ] },
  ];

  const editStep = (step: number) => {
    if (submittingRef.current) return;
    if (currentStep === 6) setReturnToReview(true);
    setErrors({});
    focusStepRef.current = true;
    setCurrentStep(step);
  };

  return (
    <div ref={workflowRef} className="obs-request-workflow max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Progress Stepper Bar */}
      <div className="mb-10">
        <p className="sm:hidden mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300" aria-live="polite" aria-atomic="true">
          {isAr ? `الخطوة ${currentStep} من 6: ${stepTitles[currentStep - 1].title}` : `Step ${currentStep} of 6: ${stepTitles[currentStep - 1].title}`}
        </p>
        <div className="obs-request-stepper grid grid-cols-6 gap-2 sm:gap-3 text-center" aria-label={isAr ? "خطوات الطلب" : "Request steps"}>
          {stepTitles.map((step) => {
            const isActive = currentStep === step.num;
            const isCompleted = currentStep > step.num;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  if (step.num < currentStep) editStep(step.num);
                }}
                aria-label={`${step.num}. ${step.title}`}
                aria-current={isActive ? "step" : undefined}
                disabled={isSubmitting || step.num >= currentStep}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-xl text-xs transition-all ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400 font-bold"
                    : isCompleted
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer"
                    : "text-slate-400 opacity-60 cursor-not-allowed"
                }`}
              >
                <span
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono text-xs sm:text-sm font-bold border ${
                    isActive
                      ? "bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/30"
                      : isCompleted
                      ? "bg-emerald-500 text-white border-emerald-400"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.num}
                </span>
                <span className="hidden sm:inline text-[11px] leading-tight truncate max-w-full">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Progress Fill */}
        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-sky-500 h-full transition-all duration-300 ease-out"
            style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
        <div className="space-y-1 flex-1 min-w-0">
          <p>{isAr ? "يمكن استعادة إجاباتك عند إعادة تحميل علامة التبويب هذه. ستحتاج لتأكيد الموافقة مجددًا قبل الإرسال. تجنب إدخال أسرار أو بيانات حساسة." : "Your answers can be restored when you reload this tab. You must confirm consent again before submitting. Avoid entering secrets or sensitive records."}</p>
          <p role="status" aria-atomic="true">
            {draftStatus === "restored" ? (isAr ? "تمت استعادة المسودة. يرجى تأكيد الموافقة مجدداً قبل الإرسال." : "Draft restored. Confirm privacy consent again before submitting.")
              : draftStatus === "unavailable" ? (isAr ? "التخزين المؤقت غير متاح. يمكنك المتابعة، لكن قد لا تُستعاد إجاباتك عند إعادة التحميل." : "Temporary storage is unavailable. You can continue, but your answers may not survive a reload.")
              : draftStatus === "invalid" ? (isAr ? "تعذر استعادة المسودة القديمة. ابدأ طلباً جديداً." : "The previous draft could not be restored. Start a new request.")
              : draftStatus === "cleared" ? (isAr ? "تم مسح المسودة وبدء طلب جديد." : "Draft cleared. A new request is ready.")
              : draftStatus === "saved" ? (isAr ? "تم حفظ المسودة المؤقتة." : "Temporary draft saved.") : ""}
          </p>
        </div>
        <Button type="button" size="compact" onClick={clearDraft} disabled={!draftReady || isSubmitting}>
          {isAr ? "مسح المسودة والبدء من جديد" : "Clear draft & start over"}
        </Button>
      </div>

      {sourceProject && (
        <aside aria-label={isAr ? "المشروع المرجعي" : "Reference project"} className="mb-6 p-5 rounded-2xl border border-sky-200 dark:border-sky-900 bg-sky-50/40 dark:bg-sky-950/20 space-y-2 text-sm">
          <p className="font-semibold">{isAr ? "المشروع الذي ألهم طلبك: " : "Your source project: "}<Link href={`/projects/${sourceProject.id}`} className="text-sky-700 dark:text-sky-300 underline underline-offset-4">{isAr ? sourceProject.ar.title : sourceProject.title}</Link></p>
          <p>{isAr ? "الخدمة الحالية: " : "Current service: "}{selectedServiceTitle}. {isAr ? "يمكنك تعديل الخدمة في الخطوة الأولى مع الاحتفاظ بهذا المشروع كمرجع." : "You can adjust the service in step 1 while keeping this project as a reference."}</p>
          <a href={sourceProject.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-300 underline underline-offset-4">{isAr ? "مصدر المشروع على GitHub" : "Project source on GitHub"}</a>
        </aside>
      )}

      {/* General Form Error Banner */}
      {errors.form && (
        <div ref={formErrorRef} tabIndex={-1} role="alert" className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 flex items-center gap-3 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errors.form}</span>
        </div>
      )}

      {uncertainSubmission && (
        <div ref={formErrorRef} tabIndex={-1} role="alert" className="mb-6 p-5 rounded-xl border border-amber-400 bg-amber-50 dark:bg-amber-950/40 space-y-3">
          <p className="font-semibold">{isAr ? "لم نتمكن من تأكيد نتيجة الإرسال" : "We could not confirm the submission outcome"}</p>
          <p className="text-sm leading-relaxed">{isAr
            ? `قد يكون طلب «${uncertainSubmission.projectTitle}» وصل بالفعل. بياناتك محفوظة في هذه الصفحة. يُفضّل التواصل للتأكد قبل المحاولة مرة أخرى، لأن الإعادة قد تنشئ طلبًا مكررًا.`
            : `Your request for “${uncertainSubmission.projectTitle}” may already have been received. Your draft is still on this page. Please follow up before retrying; another submission could create a duplicate.`}</p>
          <div className="flex flex-wrap gap-2">
            <a href={`https://wa.me/201286677999?text=${encodeURIComponent(`Hello Hossam, could you confirm whether my project request for ${uncertainSubmission.projectTitle} was received? The submission result was not confirmed.`)}`} target="_blank" rel="noopener noreferrer" className={buttonClassName({ variant: "primary" })}>
              {isAr ? "التأكد عبر واتساب" : "Confirm via WhatsApp"}
            </a>
            <Button onClick={() => setUncertainSubmission(null)}>{isAr ? "فهمت احتمال التكرار — إتاحة إعادة المحاولة" : "I understand the duplicate risk — enable retry"}</Button>
          </div>
        </div>
      )}

      {/* Multi-step Container Card */}
      <form onSubmit={handleSubmit} onChangeCapture={() => { draftStoppedRef.current = false; }} onClickCapture={() => { if (!submitSuccess) draftStoppedRef.current = false; }} inert={!draftReady || isSubmitting || undefined} noValidate aria-busy={!draftReady || isSubmitting} className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
        {Object.keys(errors).some((name) => name !== "form") && <div id={fieldId("validation-errors")} role="alert" className="p-4 rounded-xl border border-rose-300 dark:border-rose-800 text-sm text-rose-700 dark:text-rose-300 space-y-2">
          <p className="font-semibold">{isAr ? "راجع الحقول التالية للمتابعة:" : "Check these fields to continue:"}</p>
          <ul className="space-y-2">
            {Object.entries(errors).filter(([name]) => name !== "form").map(([name, message]) => <li key={name}>
              <a href={`#${fieldId(name)}`} onClick={(event) => { event.preventDefault(); document.getElementById(fieldId(name))?.focus(); }} className="underline underline-offset-4">{message}</a>
            </li>)}
          </ul>
        </div>}
        
        {/* Invisible Honeypot Field */}
        <div style={{ display: "none" }} aria-hidden="true">
          <label htmlFor={honeypotId}>Do not fill this field</label>
          <input
            id={honeypotId}
            type="text"
            name="website_hp"
            value={formData.website_hp}
            onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* ================= STEP 1: SERVICE SELECTION ================= */}
        {currentStep === 1 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 1: اختيار الخدمة الأساسية" : "Step 1: Choose Primary Service"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "اختار أقرب حاجة لفكرتك. مش لازم تعرف أسماء التقنيات." : "Pick the closest match to your idea. You do not need to know the technology names."}
              </p>
            </div>

            {errors.primaryService && (
              <span id={fieldId("primaryService-error")} role="alert" className="text-xs text-rose-500 font-medium block">{errors.primaryService}</span>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {servicesCatalog.map((service) => {
                const isSelected = formData.primaryService === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    id={service.id === servicesCatalog[0].id ? fieldId("primaryService") : undefined}
                    aria-pressed={isSelected}
                    aria-describedby={errors.primaryService ? fieldId("primaryService-error") : undefined}
                    onClick={() => setFormData((draft) => selectPrimaryService(draft, service.id))}
                    className={`p-4 rounded-2xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "border-sky-500 bg-sky-50/50 dark:bg-sky-950/40 ring-2 ring-sky-400/40"
                        : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/40 dark:bg-slate-900/30"
                    }`}
                  >
                    <span className="block">
                      <span className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {serviceExplanations[service.id]?.[isAr ? "ar" : "en"].title ?? (isAr ? service.ar.name : service.name)}
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? "border-sky-500 bg-sky-500 text-white" : "border-slate-400"
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {serviceExplanations[service.id]?.[isAr ? "ar" : "en"].description ?? (isAr ? service.ar.shortDescription : service.shortDescription)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Optional Secondary Service */}
            {selectedService.suitableProjects.length > 0 && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                <h3 className="font-semibold">{isAr ? "أعمال مرتبطة بهذه الخدمة" : "Related work"}</h3>
                <ul className="space-y-2">
                  {selectedService.suitableProjects.map((item) => {
                    const project = featuredProjects.find((entry) => entry.id === item.id);
                    return project ? <li key={project.id}><Link href={`/projects/${project.id}`} className="text-sky-700 dark:text-sky-300 underline underline-offset-4">{isAr ? project.ar.title : project.title}</Link></li> : null;
                  })}
                </ul>
                {selectedService.evidenceNote && <p className="text-slate-600 dark:text-slate-300">{isAr ? selectedService.evidenceNoteAr : selectedService.evidenceNote}</p>}
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <label htmlFor={fieldId("secondaryService")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                {isAr ? "خدمة ثانوية إضافية (اختياري)" : "Secondary Service (Optional Add-on)"}
              </label>
              <select
                {...fieldProps("secondaryService")}
                value={formData.secondaryService}
                onChange={(e) => setFormData({ ...formData, secondaryService: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">{isAr ? "-- لا يوجد / خدمة واحدة فقط --" : "-- None / Single Service Only --"}</option>
                {servicesCatalog
                  .filter((s) => s.id !== formData.primaryService)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {serviceExplanations[s.id]?.[isAr ? "ar" : "en"].title ?? (isAr ? s.ar.name : s.name)}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        )}

        {/* ================= STEP 2: PROJECT DETAILS ================= */}
        {currentStep === 2 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 2: مواصفات وتفاصيل المشروع" : "Step 2: Project Specifications"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "احكي فكرتك، ومين هيستخدمها، وإيه اللي محتاجه يحصل." : "Describe your idea, who will use it, and what you need it to do."}
              </p>
            </div>

            {/* Project Title */}
            <div>
              <label htmlFor={fieldId("projectTitle")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                {isAr ? "عنوان أو اسم المشروع *" : "Project Title or Working Name *"}
              </label>
              <input
                {...fieldProps("projectTitle")}
                type="text"
                required
                placeholder={isAr ? "مثال: نظام إدارة حجوزات العيادات الطبية" : "e.g., Enterprise Logistics Management REST API"}
                value={formData.projectTitle}
                onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  errors.projectTitle ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                }`}
              />
              {errors.projectTitle && (
                <span id={fieldId("projectTitle-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.projectTitle}</span>
              )}
            </div>

            {/* Problem & Description */}
            <div>
              <label htmlFor={fieldId("description")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                {isAr ? "المشكلة المراد حلها أو وصف الفكرة *" : "Problem to Solve or Idea Description *"}
              </label>
              <textarea
                {...fieldProps("description")}
                rows={4}
                required
                placeholder={isAr ? "صف المشكلة التشغيلية أو الفكرة التي ترغب في بنائها..." : "Describe the operational workflow, problem to solve, or system you want to construct..."}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  errors.description ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                }`}
              />
              {errors.description && (
                <span id={fieldId("description-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.description}</span>
              )}
            </div>

            {/* Project Goals & Core Features */}
            <div>
              <label htmlFor={fieldId("projectGoals")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                {isAr ? "الأهداف والميزات الأساسية المتوقعة" : "Expected Key Features & Goals"}
              </label>
              <textarea
                {...fieldProps("projectGoals")}
                rows={3}
                placeholder={isAr ? "مثال: 1. مصادقة آمنة للمستخدمين، 2. توليد تقارير PDF، 3. لوحة تحكم إحصائية" : "e.g., 1. User authentication with roles, 2. Automated PDF invoice generation, 3. Real-time telemetry dashboard"}
                value={formData.projectGoals}
                onChange={(e) => setFormData({ ...formData, projectGoals: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Project Stage & Target Platforms Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("projectStage")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "مرحلة المشروع الحالية" : "Current Project Stage"}
                </label>
                <select
                  {...fieldProps("projectStage")}
                  value={formData.projectStage}
                  onChange={(e) => setFormData({ ...formData, projectStage: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {projectStages.map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {isAr ? stage.labelAr : stage.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={fieldId("targetAudience")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "الجمهور أو المستخدمين المستهدفين" : "Target Audience / Users"}
                </label>
                <input
                  {...fieldProps("targetAudience")}
                  type="text"
                  placeholder={isAr ? "مثال: موظفو الشركة، طلاب الجامعة، عملاء المتجر" : "e.g., Internal company employees, college students, consumers"}
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Target Platforms */}
            <div>
              <p id={fieldId("platforms-label")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                {isAr ? "المنصات المطلوبة" : "Required Target Platforms"}
              </p>
              <div id={fieldId("platforms")} tabIndex={-1} role="group" aria-labelledby={fieldId("platforms-label")} aria-describedby={errors.platforms ? fieldId("platforms-error") : undefined} className="flex flex-wrap gap-2">
                {projectPlatforms.map((p) => {
                  const isChecked = formData.platforms.includes(p.id);
                  return (
                    <Button
                      key={p.id}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => handlePlatformToggle(p.id)}
                      variant="filter"
                      size="compact"
                    >
                      {isChecked && <Check className="w-3 h-3" />}
                      <span>{isAr ? p.labelAr : p.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {errors.platforms && <p id={fieldId("platforms-error")} role="alert" className="text-xs text-rose-500">{errors.platforms}</p>}

            {/* Preferred Technologies & Reference URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("preferredTechnologies")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "التقنيات المفضلة (إن وجدت)" : "Preferred Technologies (if any)"}
                </label>
                <input
                  {...fieldProps("preferredTechnologies")}
                  type="text"
                  placeholder={isAr ? "مثال: Java, Spring Boot, Next.js, Oracle" : "e.g., Java 21, Spring Boot, PostgreSQL, Next.js"}
                  value={formData.preferredTechnologies}
                  onChange={(e) => setFormData({ ...formData, preferredTechnologies: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor={fieldId("referenceUrl")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "رابط مرجعي أو مستودع قائم (اختياري)" : "Reference URL / Repository (Optional)"}
                </label>
                <input
                  {...fieldProps("referenceUrl")}
                  type="url"
                  placeholder="https://example.com or GitHub URL"
                  value={formData.referenceUrl}
                  onChange={(e) => setFormData({ ...formData, referenceUrl: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                    errors.referenceUrl ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                  }`}
                />
                {errors.referenceUrl && (
                  <span id={fieldId("referenceUrl-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.referenceUrl}</span>
                )}
              </div>
            </div>

            {/* Contextual Service-Specific Questions */}
            {selectedService.contextualQuestions.length > 0 && (
              <div className="p-4 rounded-2xl bg-sky-50/40 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/50 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-700 dark:text-sky-300">
                  <ShieldCheck className="w-4 h-4 text-sky-500" />
                  <span>
                    {isAr
                      ? `شوية تفاصيل عن: ${selectedServiceTitle}`
                      : `A Few Details About: ${selectedServiceTitle}`}
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedService.contextualQuestions.map((q) => {
                    const val = formData.contextualAnswers[q.id] || "";
                    const err = errors[`ctx_${q.id}`];

                    return (
                      <div key={q.id}>
                        <label htmlFor={fieldId(`ctx_${q.id}`)} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                          {q.label} {q.required && "*"}
                        </label>
                        {q.type === "select" && q.options ? (
                          <select
                            {...fieldProps(`ctx_${q.id}`)}
                            aria-required={q.required}
                            value={val}
                            onChange={(e) => handleContextualChange(q.id, e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                          >
                            <option value="">{q.placeholder}</option>
                            {q.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt === "I need a recommendation" && isAr ? "أحتاج إلى توصية" : opt}
                              </option>
                            ))}
                          </select>
                        ) : q.type === "textarea" ? (
                          <textarea
                            {...fieldProps(`ctx_${q.id}`)}
                            maxLength={1000}
                            aria-required={q.required}
                            rows={2}
                            placeholder={q.placeholder}
                            value={val}
                            onChange={(e) => handleContextualChange(q.id, e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                        ) : (
                          <input
                            {...fieldProps(`ctx_${q.id}`)}
                            maxLength={1000}
                            aria-required={q.required}
                            type="text"
                            placeholder={q.placeholder}
                            value={val}
                            onChange={(e) => handleContextualChange(q.id, e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                        )}
                        {err && <span id={fieldId(`ctx_${q.id}-error`)} role="alert" className="text-xs text-rose-500 mt-1 block">{err}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 3: BUDGET AND TIMELINE ================= */}
        {currentStep === 3 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 3: الميزانية التقديرية والجدول الزمني" : "Step 3: Budget Range & Timeline"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "خيارات الميزانية هي نقاط توافق أولية وليست عروض أسعار نهائية ملزمة." : "Initial budget brackets assist in architecting the scope and milestones."}
              </p>
            </div>

            {/* Budget Range Radio Grid */}
            <div className="space-y-2">
              <p id={fieldId("budget-label")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                {isAr ? "نطاق الميزانية التقديري" : "Estimated Budget Bracket"}
              </p>
              <div role="group" aria-labelledby={fieldId("budget-label")} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {budgetRanges.map((range) => {
                  const isChecked = formData.budgetRange === range.id;
                  return (
                    <button
                      key={range.id}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => setFormData({ ...formData, budgetRange: range.id })}
                      className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? "border-sky-500 bg-sky-50/60 dark:bg-sky-950/40 ring-1 ring-sky-400"
                          : "border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/20 hover:border-slate-300"
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white">
                        {isAr ? range.labelAr : range.label}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 mx-2 flex items-center justify-center ${
                          isChecked ? "border-sky-500 bg-sky-500 text-white" : "border-slate-400"
                        }`}
                      >
                        {isChecked && <Check className="w-2.5 h-2.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label htmlFor={fieldId("startDate")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "تاريخ البدء المرغوب" : "Desired Start Date"}
                </label>
                <input
                  {...fieldProps("startDate")}
                  type="date"
                  min="1900-01-01"
                  max="2100-12-31"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor={fieldId("targetDeadline")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "الموعد النهائي المستهدف للتسليم" : "Desired Completion Deadline"}
                </label>
                <input
                  {...fieldProps("targetDeadline")}
                  type="date"
                  min={formData.startDate || "1900-01-01"}
                  max="2100-12-31"
                  value={formData.targetDeadline}
                  onChange={(e) => setFormData({ ...formData, targetDeadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Flexibility & Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("deadlineFlexibility")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "مرونة الموعد النهائي" : "Deadline Flexibility"}
                </label>
                <select
                  {...fieldProps("deadlineFlexibility")}
                  value={formData.deadlineFlexibility}
                  onChange={(e) => setFormData({ ...formData, deadlineFlexibility: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="flexible">{isAr ? "مرن (الأولوية للجودة الهندسية)" : "Flexible (Quality prioritized)"}</option>
                  <option value="moderate">{isAr ? "معتدل (ضمن أسبوعين إضافيين)" : "Moderate (Within +/- 2 weeks)"}</option>
                  <option value="strict">{isAr ? "صارم (موعد حرج لا يقبل التأخير)" : "Strict / Hard Deadline"}</option>
                </select>
              </div>

              <div>
                <label htmlFor={fieldId("priority")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "أولوية المراجعة" : "Project Priority"}
                </label>
                <select
                  {...fieldProps("priority")}
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {priorityLevels.map((p) => (
                    <option key={p.id} value={p.id}>
                      {isAr ? p.labelAr : p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Transparent Disclaimer Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">
                {isAr ? "شفافية التسعير والاتفاق:" : "Pricing Policy Transparency:"}
              </span>
              <p>
                {isAr
                  ? "السعر النهائي وجدول التسليم يتم اعتمادهما بعد الاتفاق على المواصفات التقنية الكاملة ونطاق العمل، ولا يتم احتساب أي تكلفة قبل الموافقة الخطية الصريحة."
                  : "Final cost estimation and milestones are confirmed after requirement discovery. No commercial commitment is incurred simply by submitting this request."}
              </p>
            </div>
          </div>
        )}

        {/* ================= STEP 4: CLIENT CONTACT DETAILS ================= */}
        {currentStep === 4 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 4: بيانات التواصل" : "Step 4: Contact Information"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "لن يتم استخدام هذه البيانات سوى للرد على استفسارك ومناقشة متطلبات المشروع." : "Your contact details will only be used to discuss and reply to this inquiry."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("clientName")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "الاسم الكامل *" : "Full Name *"}
                </label>
                <input
                  {...fieldProps("clientName")}
                  autoComplete="name"
                  type="text"
                  required
                  placeholder={isAr ? "الاسم الكامل" : "Your Name"}
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                    errors.clientName ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                  }`}
                />
                {errors.clientName && (
                  <span id={fieldId("clientName-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.clientName}</span>
                )}
              </div>

              <div>
                <label htmlFor={fieldId("clientEmail")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "البريد الإلكتروني *" : "Email Address *"}
                </label>
                <input
                  {...fieldProps("clientEmail")}
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="client@example.com"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                    errors.clientEmail ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                  }`}
                />
                {errors.clientEmail && (
                  <span id={fieldId("clientEmail-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.clientEmail}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("organization")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "الشركة أو المؤسسة (اختياري)" : "Company / Organization (Optional)"}
                </label>
                <input
                  {...fieldProps("organization")}
                  autoComplete="organization"
                  type="text"
                  placeholder={isAr ? "اسم الشركة أو الجامعة" : "Organization or University"}
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor={fieldId("preferredCommunication")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "وسيلة التواصل المفضلة" : "Preferred Communication Method"}
                </label>
                <select
                  {...fieldProps("preferredCommunication")}
                  value={formData.preferredCommunication}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferredCommunication: e.target.value as "email" | "whatsapp" | "phone",
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="email">{isAr ? "البريد الإلكتروني (Email)" : "Email"}</option>
                  <option value="whatsapp">{isAr ? "واتساب (WhatsApp)" : "WhatsApp"}</option>
                  <option value="phone">{isAr ? "مكالمة هاتفية (Phone Call)" : "Direct Phone Call"}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("contactHandle")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "رقم الهاتف أو حساب التواصل (اختياري)" : "Phone / Handle / WhatsApp Number (Optional)"}
                </label>
                <input
                  {...fieldProps("contactHandle")}
                  type="text"
                  placeholder="+20 128 667 7999"
                  value={formData.contactHandle}
                  onChange={(e) => setFormData({ ...formData, contactHandle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor={fieldId("countryOrTimezone")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "الدولة أو المنطقة الزمنية (اختياري)" : "Country or Timezone (Optional)"}
                </label>
                <input
                  {...fieldProps("countryOrTimezone")}
                  type="text"
                  placeholder={isAr ? "مصر (GMT+2)" : "Egypt / GMT+2"}
                  value={formData.countryOrTimezone}
                  onChange={(e) => setFormData({ ...formData, countryOrTimezone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 5: NOTES & CONSENT ================= */}
        {currentStep === 5 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 5: ملاحظات إضافية والموافقة" : "Step 5: Additional Information & Consent"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "أي تفاصيل أخرى أو تفضيلات لغوية ترغب في إضافتها." : "Any final remarks or preferences regarding communication language."}
              </p>
            </div>

            <div>
              <label htmlFor={fieldId("additionalNotes")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                {isAr ? "ملاحظات إضافية" : "Additional Notes or Clarifications"}
              </label>
              <textarea
                {...fieldProps("additionalNotes")}
                rows={3}
                placeholder={isAr ? "أي معلومات أو شروط خاصة ترغب في توضيحها..." : "Add any specific context, hosting restrictions, or questions..."}
                value={formData.additionalNotes}
                onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fieldId("preferredLanguage")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "لغة النقاش المفضلة" : "Preferred Language"}
                </label>
                <select
                  {...fieldProps("preferredLanguage")}
                  value={formData.preferredLanguage}
                  onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value as "en" | "ar" })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="en">English</option>
                  <option value="ar">العربية (Arabic)</option>
                </select>
              </div>

              <div>
                <label htmlFor={fieldId("referralSource")} className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {isAr ? "كيف تعرفت على ملفي الشخصي؟ (اختياري)" : "How did you find my portfolio? (Optional)"}
                </label>
                <input
                  {...fieldProps("referralSource")}
                  type="text"
                  placeholder={isAr ? "GitHub / LinkedIn / توصية شخصية" : "GitHub / LinkedIn / Search / Referral"}
                  value={formData.referralSource}
                  onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Privacy Consent Checkbox */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  {...fieldProps("consentGiven")}
                  type="checkbox"
                  required
                  checked={formData.consentGiven}
                  onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                  className="w-4 h-4 mt-0.5 rounded text-sky-500 border-slate-300 focus:ring-sky-400 cursor-pointer"
                />
                <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr ? (
                    <>
                      أوافق على معالجة البيانات المقدمة لغرض دراسة متطلبات المشروع والتواصل بخصوص هذا الطلب وفقاً لـ{" "}
                      <Link href="/privacy" target="_blank" className="text-sky-500 underline underline-offset-2">
                        إشعار الخصوصية
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      I consent to the collection and processing of my project specifications and contact details solely for evaluating and replying to this request in accordance with the{" "}
                      <Link href="/privacy" target="_blank" className="text-sky-500 underline underline-offset-2">
                        Privacy Notice
                      </Link>
                      .
                    </>
                  )}
                </span>
              </label>
              {errors.consentGiven && (
                <span id={fieldId("consentGiven-error")} role="alert" className="text-xs text-rose-500 mt-1 block">{errors.consentGiven}</span>
              )}
            </div>
          </div>
        )}

        {/* ================= STEP 6: REVIEW AND SUBMIT ================= */}
        {currentStep === 6 && (
          <div data-step-content className="space-y-6">
            <div className="space-y-1">
              <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "الخطوة 6: مراجعة الطلب وتأكيد الإرسال" : "Step 6: Review & Confirm Submission"}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isAr ? "راجع ملخص تفاصيل المشروع قبل الاعتماد النهائي للإرسال." : "Review your intake details. You may return to any step to make modifications."}
              </p>
            </div>

            <div className="space-y-4">
              {reviewSections.map((section) => (
                <section key={section.step} aria-labelledby={fieldId(`review-${section.step}`)} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 id={fieldId(`review-${section.step}`)} className="font-bold text-slate-900 dark:text-white">{section.title}</h3>
                    <Button type="button" size="compact" onClick={() => editStep(section.step)} disabled={isSubmitting} aria-label={isAr ? `تعديل ${section.title}` : `Edit ${section.title}`}>
                      {isAr ? "تعديل" : "Edit"}
                    </Button>
                  </div>
                  <dl className="space-y-3">
                    {section.answers.filter(([, value]) => value.trim()).map(([label, value]) => (
                      <div key={label} className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-1 sm:gap-4">
                        <dt className="text-slate-600 dark:text-slate-400">{label}</dt>
                        <dd className="min-w-0 text-slate-900 dark:text-white whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>

            {/* SLA Notice */}
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {isAr
                  ? "بعد استلام الطلب بنجاح، ستحصل على رقم مرجعي لمتابعته. احتفظ به مع البريد الإلكتروني المستخدم."
                  : "Once your request is received, you will get a tracking reference. Keep it with the email address used for this request."}
              </span>
            </div>
          </div>
        )}

        {/* Action Controls Navigation */}
        <div className="obs-request-actions pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3 items-center justify-between">
          {currentStep > 1 ? (
            <Button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isAr ? "السابق" : "Previous"}</span>
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 6 ? (
            <Button
              key="next-step"
              type="button"
              onClick={(event) => { event.preventDefault(); handleNext(); }}
              variant="primary"
            >
              <span>{returnToReview ? (isAr ? "حفظ والعودة للمراجعة" : "Save & return to review") : (isAr ? "التالي" : "Next Step")}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              key="submit-request"
              type="submit"
              loading={isSubmitting}
              disabled={Boolean(uncertainSubmission)}
              variant="primary"
            >
              {isSubmitting ? (
                <>
                  <span>{isAr ? "جاري المعالجة والإرسال..." : "Submitting Request..."}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{isAr ? "تأكيد إرسال طلب المشروع" : "Confirm & Submit Project Request"}</span>
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
