"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import { useRouter } from "next/navigation";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";
import { 
  Search, 
  Terminal, 
  Code, 
  FileText, 
  Moon, 
  Sun, 
  Copy, 
  X, 
  Briefcase, 
  Award, 
  GraduationCap, 
  Mail, 
  Zap,
  Bot,
  Phone,
  Send,
  Clock,
  Layers
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useClipboard } from "@/hooks/useClipboard";
import { Button } from "./ui/Button";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCV: () => void;
}

interface CommandAction {
  id: string;
  title: string;
  category: string;
  icon: React.ElementType;
  shortcut?: string;
  run: () => void;
}

export function CommandPalette({ isOpen, onClose, onOpenCV }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const clipboard = useClipboard();
  const { theme, toggleTheme } = useTheme();
  const { t, isAr } = useLanguage();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const resultsId = useId();
  useModalAccessibility(isOpen, onClose, dialogRef, inputRef);

  const goToSection = (id: string) => {
    onClose();
    const section = document.getElementById(id);
    if (section) requestAnimationFrame(() => {
      if (!section.isConnected) return;
      const hadTabIndex = section.hasAttribute("tabindex");
      if (!hadTabIndex) {
        section.tabIndex = -1;
        section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
      }
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: "start" });
    });
    else router.push(`${["ai-engineering", "skills", "experience", "certifications", "education"].includes(id) ? "/about" : "/"}#${id}`);
  };

  const copyFeedback = clipboard.status === "copied"
    ? (isAr ? "تم النسخ للحافظة." : "Copied to clipboard.")
    : clipboard.status === "error"
    ? (isAr ? `تعذر النسخ. انسخ يدويًا: ${clipboard.value}` : `Copy unavailable. Copy manually: ${clipboard.value}`)
    : "";

  const actions: CommandAction[] = [
    {
      id: "nav-services",
      title: "Explore Professional Engineering Services",
      category: t.commandPalette.navGroup,
      icon: Layers,
      run: () => {
        onClose();
        router.push("/services");
      }
    },
    {
      id: "act-request-service",
      title: "Submit a Project / Service Request",
      category: t.commandPalette.actionsGroup,
      icon: Send,
      shortcut: "REQ",
      run: () => {
        onClose();
        router.push("/services/request");
      }
    },
    {
      id: "act-track-request",
      title: "Track Service Request Status",
      category: t.commandPalette.actionsGroup,
      icon: Clock,
      run: () => {
        onClose();
        router.push("/services/request/status");
      }
    },
    {
      id: "nav-projects",
      title: "View Featured Projects",
      category: t.commandPalette.navGroup,
      icon: Code,
      run: () => {
        onClose();
        if (window.location.pathname === "/") {
          goToSection("projects");
        } else {
          router.push("/projects");
        }
      }
    },
    {
      id: "nav-ai-engineering",
      title: "Explore AI-Assisted Engineering & Workflows",
      category: t.commandPalette.navGroup,
      icon: Bot,
      run: () => {
        goToSection("ai-engineering");
      }
    },
    {
      id: "nav-firebot",
      title: "Explore Troy FireBot Case Study",
      category: t.commandPalette.navGroup,
      icon: Zap,
      run: () => {
        goToSection("firebot-case-study");
      }
    },
    {
      id: "nav-skills",
      title: "Inspect Technical Skills Matrix",
      category: t.commandPalette.navGroup,
      icon: Terminal,
      run: () => {
        goToSection("skills");
      }
    },
    {
      id: "nav-experience",
      title: "View GDG NCTU HR Community Experience",
      category: t.commandPalette.navGroup,
      icon: Briefcase,
      run: () => {
        goToSection("experience");
      }
    },
    {
      id: "nav-certs",
      title: "Inspect Verified Certifications & Credentials",
      category: t.commandPalette.navGroup,
      icon: Award,
      run: () => {
        goToSection("certifications");
      }
    },
    {
      id: "nav-education",
      title: "Academic Background & Education",
      category: t.commandPalette.navGroup,
      icon: GraduationCap,
      run: () => {
        goToSection("education");
      }
    },
    {
      id: "nav-contact",
      title: "Contact Hossam Ahmed",
      category: t.commandPalette.navGroup,
      icon: Mail,
      run: () => {
        goToSection("contact");
      }
    },
    {
      id: "act-cv",
      title: t.commandPalette.openCV,
      category: t.commandPalette.actionsGroup,
      icon: FileText,
      shortcut: "CV",
      run: () => {
        onClose();
        requestAnimationFrame(onOpenCV);
      }
    },
    {
      id: "act-whatsapp",
      title: "Chat on WhatsApp (+20 128 667 7999)",
      category: t.commandPalette.actionsGroup,
      icon: WhatsAppIcon,
      shortcut: "WA",
      run: () => {
        window.open("https://wa.me/201286677999", "_blank", "noopener,noreferrer");
        onClose();
      }
    },
    {
      id: "act-call",
      title: "Call Hossam Directly (01286677999 / +20 128 667 7999)",
      category: t.commandPalette.actionsGroup,
      icon: Phone,
      shortcut: "Call",
      run: () => {
        window.location.assign("tel:+201286677999");
        onClose();
      }
    },
    {
      id: "act-copy-phone",
      title: "Copy Phone Number (01286677999)",
      category: t.commandPalette.actionsGroup,
      icon: Copy,
      run: () => {
        void clipboard.copy("01286677999");
      }
    },
    {
      id: "act-theme",
      title: theme === "dark" ? t.commandPalette.toggleThemeLight : t.commandPalette.toggleThemeDark,
      category: t.commandPalette.actionsGroup,
      icon: theme === "dark" ? Sun : Moon,
      shortcut: "Theme",
      run: () => {
        toggleTheme();
        onClose();
      }
    },
    {
      id: "act-email",
      title: t.commandPalette.copyEmail,
      category: t.commandPalette.actionsGroup,
      icon: Copy,
      run: () => {
        void clipboard.copy("Kabtinhosa@yahoo.com");
      }
    },
    {
      id: "link-github",
      title: t.commandPalette.openGitHub,
      category: t.commandPalette.linksGroup,
      icon: GithubIcon,
      shortcut: "GitHub",
      run: () => {
        window.open("https://github.com/HossamAhmedSoft", "_blank", "noopener,noreferrer");
        onClose();
      }
    }
  ];

  const filteredActions = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    resultsRef.current?.querySelector('[data-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, query]);

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!filteredActions.length) return;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setSelectedIndex((prev) => (prev + direction + filteredActions.length) % filteredActions.length);
    } else if (event.key === "Enter" && filteredActions[selectedIndex]) {
      event.preventDefault();
      filteredActions[selectedIndex].run();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="obs-modal-overlay fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
      onKeyDown={(event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <div 
        ref={dialogRef} role="dialog" aria-modal="true" aria-label={t.nav.quickLauncher} tabIndex={-1}
        className="obs-dialog obs-command-dialog w-full max-w-xl bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-[#131C31]">
          <Search className="w-5 h-5 text-sky-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            onKeyDown={handleSearchKeyDown}
            aria-label={t.commandPalette.placeholder}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={resultsId}
            aria-activedescendant={filteredActions[selectedIndex] ? `${resultsId}-${filteredActions[selectedIndex].id}` : undefined}
            placeholder={t.commandPalette.placeholder}
            className="min-w-0 flex-1 bg-transparent text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-200 dark:bg-slate-800 rounded">
            ESC
          </kbd>
          <Button
            type="button"
            aria-label={isAr ? "إغلاق البحث السريع" : "Close quick launcher"}
            onClick={onClose}
            variant="ghost"
            size="icon"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Results List */}
        <div ref={resultsRef} id={resultsId} role="listbox" aria-label={t.nav.quickLauncher} className="min-h-0 max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredActions.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {t.commandPalette.noResults} &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredActions.map((action, idx) => {
              const Icon = action.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  id={`${resultsId}-${action.id}`}
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={-1}
                  data-selected={isSelected}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={action.run}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onFocus={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                    isSelected 
                      ? "bg-sky-500 text-slate-950 font-semibold" 
                      : "hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <span className="min-w-0 flex items-center gap-3 text-start">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-slate-950" : "text-sky-500"}`} />
                    <span className="text-sm">{action.title}</span>
                  </span>

                  <span className="obs-command-meta flex items-center gap-2 shrink-0">
                    {action.shortcut && (
                      <span data-shortcut className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                        isSelected 
                          ? "bg-slate-950/20 text-slate-950" 
                          : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                      }`}>
                        {action.shortcut}
                      </span>
                    )}
                    <span className={`text-[10px] font-mono uppercase tracking-wider ${
                      isSelected ? "text-slate-950/70" : "text-slate-400"
                    }`}>
                      {action.category}
                    </span>
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Bar */}
        <div className="obs-command-footer p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F19] flex flex-wrap gap-3 items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span>{t.commandPalette.hintNavigate}</span>
            <span>{t.commandPalette.hintSelect}</span>
          </div>

          <span role="status" className="basis-full empty:hidden text-slate-700 dark:text-slate-200">{copyFeedback}</span>

          <div className="flex items-center gap-1.5 text-sky-500">
            <Terminal className="w-3.5 h-3.5" />
            <span>Developer Quick Launcher</span>
          </div>
        </div>

      </div>
    </div>
  );
}
