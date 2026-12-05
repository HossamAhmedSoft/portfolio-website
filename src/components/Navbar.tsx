"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Terminal, 
  FileText, 
  Phone,
  Send
} from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

interface NavbarProps {
  onOpenCV: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ onOpenCV, onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { t, isAr } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerId = useId();
  useModalAccessibility(mobileMenuOpen, () => setMobileMenuOpen(false), navRef, menuButtonRef);

  const navLinks = [
    { label: t.nav.overview, href: "/#hero" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.aiEngineering, href: "/#ai-engineering" },
    { label: t.nav.skills, href: "/#skills" },
    { label: t.nav.experience, href: "/#experience" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
  ];
  const primaryLinks = navLinks.filter((link) => ["/projects", "/services", "/about", "/contact"].includes(link.href));
  const moreLinks = navLinks.filter((link) => !primaryLinks.includes(link));

  // Close mobile menu if viewport resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    setMobileMenuOpen(false);
    e.currentTarget.closest("details")?.removeAttribute("open");
    if (href.startsWith("/#") && typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      const hash = href.replace("/", "");
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ block: "start" });
        }, 10);
      }
    }
  };

  return (
    <>
      <header ref={navRef} role={mobileMenuOpen ? "dialog" : undefined} aria-modal={mobileMenuOpen || undefined} aria-label={mobileMenuOpen ? "Navigation menu" : undefined} tabIndex={-1} className="obs-nav sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
        <div className="obs-nav-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Brand monogram */}
          <Link 
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="obs-nav-brand flex items-center gap-2 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 p-1 min-w-0"
          >
            <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 text-sky-500" />
            <div className="text-start whitespace-nowrap min-w-0">
              <span className="font-bold text-slate-900 dark:text-white tracking-tight text-sm sm:text-base block group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors leading-tight truncate">
                Hossam Ahmed
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 block font-mono leading-tight truncate">
                Software Developer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="obs-nav-links hidden xl:flex items-center gap-1 2xl:gap-1.5" aria-label="Main navigation">
            {primaryLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-md transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <details className="obs-nav-more">
              <summary>{isAr ? "المزيد" : "More"}<span aria-hidden="true">+</span></summary>
              <div className="obs-nav-more-panel">
                {moreLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={(event) => handleNavClick(event, link.href)}>{link.label}</a>
                ))}
                <div className="obs-nav-connect">
                  <a href="https://wa.me/201286677999" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (+201286677999)"><WhatsAppIcon className="w-4 h-4" /><span>WhatsApp</span></a>
                  <a href="tel:+201286677999" aria-label="Call Hossam Ahmed (+201286677999)"><Phone className="w-4 h-4" /><span dir="ltr">01286677999</span></a>
                  <a href="https://github.com/HossamAhmedSoft" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"><GithubIcon className="w-4 h-4" /><span>@HossamAhmedSoft</span></a>
                </div>
              </div>
            </details>
          </nav>

          {/* Action Controls */}
          <div className="obs-nav-actions flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Theme Toggle Button (Dark / Light) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* Quick Launcher / Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="obs-nav-command hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
              title={t.nav.quickLauncher}
            >
              <Terminal className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span className="text-[10px] text-slate-400 font-normal">Ctrl+K</span>
            </button>

            {/* Request Service CTA Button */}
            <Link
              href="/services/request"
              aria-label={t.nav.requestService || "Request Service"}
              className="obs-primary-link obs-nav-request flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-400"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span className="obs-nav-request-label">{t.nav.requestService || "Request Service"}</span>
            </Link>

            {/* CV / Resume Button */}
            <button
              type="button"
              onClick={onOpenCV}
              className="hidden md:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{t.nav.cv}</span>
            </button>

            {/* Mobile / Tablet Menu Hamburger */}
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls={drawerId}
              className="obs-nav-menu xl:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-sky-500" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Overlay Drawer Navigation */}
        {mobileMenuOpen && (
          <div id={drawerId} className="obs-nav-drawer xl:hidden absolute top-full left-0 right-0 z-50 overflow-y-auto border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-2xl px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="w-full text-start px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-sky-500/10 rounded-lg transition-colors block"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                href="/services/request"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-sky-500 hover:bg-sky-600 rounded-lg shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{t.nav.requestService || "Request a Service"}</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCV();
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.nav.cv}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPalette();
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  <Terminal className="w-4 h-4 text-sky-500" />
                  <span>{t.nav.quickLauncher}</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://wa.me/201286677999"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+201286677999"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 rounded-lg"
                >
                  <Phone className="w-4 h-4 text-sky-500" />
                  <span>01286677999</span>
                </a>
              </div>
              <a href="https://github.com/HossamAhmedSoft" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700" aria-label="GitHub Profile"><GithubIcon className="w-4 h-4" /><span>@HossamAhmedSoft</span></a>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs xl:hidden"
          data-modal-backdrop
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}


