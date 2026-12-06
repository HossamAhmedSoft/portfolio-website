"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { Button, buttonClassName } from "./ui/Button";

interface NavbarProps {
  onOpenCV: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ onOpenCV, onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { t, isAr } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLDetailsElement>(null);
  const drawerId = useId();
  useModalAccessibility(mobileMenuOpen, () => setMobileMenuOpen(false), navRef, menuButtonRef);

  const navLinks = [
    { label: t.nav.overview, href: "/" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.aiEngineering, href: "/about#ai-engineering" },
    { label: t.nav.skills, href: "/about#skills" },
    { label: t.nav.experience, href: "/about#experience" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
  ];
  const primaryLinks = navLinks.filter((link) => ["/projects", "/services", "/about", "/contact"].includes(link.href));
  const moreLinks = navLinks.filter((link) => !primaryLinks.includes(link));
  const isCurrentPage = (href: string) => !href.includes("#") && (
    pathname === href || (["/projects", "/services"].includes(href) && pathname.startsWith(`${href}/`))
  );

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

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !moreRef.current?.contains(event.target) && moreRef.current) {
        moreRef.current.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && moreRef.current?.open) {
        moreRef.current.open = false;
        moreRef.current.querySelector("summary")?.focus();
        event.preventDefault();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    if (moreRef.current) moreRef.current.open = false;
  };

  const openOverlay = (open: () => void) => {
    handleNavClick();
    // Let the drawer release focus and inert backgrounds before the next dialog.
    if (mobileMenuOpen) requestAnimationFrame(open);
    else open();
  };

  return (
    <>
      <a className="obs-skip-link" href="#main-content">{isAr ? "انتقل إلى المحتوى" : "Skip to content"}</a>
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
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrentPage(link.href) ? "page" : undefined}
                onClick={handleNavClick}
                className="px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-md transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
            <details ref={moreRef} className="obs-nav-more" onBlur={(event) => {
              if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget.open = false;
              }
            }}>
              <summary>{isAr ? "المزيد" : "More"}<span aria-hidden="true">+</span></summary>
              <div className="obs-nav-more-panel">
                {moreLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={handleNavClick}>{link.label}</Link>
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
            <Button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              size="icon"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
              )}
            </Button>

            {/* Quick Launcher / Command Palette Trigger */}
            <Button
              type="button"
              onClick={() => openOverlay(onOpenPalette)}
              aria-label="Open command palette"
              aria-haspopup="dialog"
              size="compact"
              className="obs-nav-command"
              title={t.nav.quickLauncher}
            >
              <Terminal className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span className="text-[10px] text-slate-400 font-normal">Ctrl+K</span>
            </Button>

            {/* Request Service CTA Button */}
            <Link
              href="/services/request"
              onClick={handleNavClick}
              aria-label={t.nav.requestService || "Request Service"}
              className={buttonClassName({ variant: "primary", size: "compact", className: "obs-nav-request" })}
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span className="obs-nav-request-label">{t.nav.requestService || "Request Service"}</span>
            </Link>

            {/* CV / Resume Button */}
            <Button
              type="button"
              onClick={() => openOverlay(onOpenCV)}
              aria-haspopup="dialog"
              size="compact"
              className="obs-nav-cv"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{t.nav.cv}</span>
            </Button>

            {/* Mobile / Tablet Menu Hamburger */}
            <Button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls={drawerId}
              size="icon"
              className="obs-nav-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-sky-500" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile & Tablet Overlay Drawer Navigation */}
        {mobileMenuOpen && (
          <div id={drawerId} className="obs-nav-drawer xl:hidden absolute top-full left-0 right-0 z-50 overflow-y-auto border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-2xl px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrentPage(link.href) ? "page" : undefined}
                  onClick={handleNavClick}
                  className="w-full text-start px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-sky-500/10 rounded-lg transition-colors block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                href="/services/request"
                onClick={() => setMobileMenuOpen(false)}
                className={buttonClassName({ variant: "primary" })}
              >
                <Send className="w-4 h-4" />
                <span>{t.nav.requestService || "Request a Service"}</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  onClick={() => openOverlay(onOpenCV)}
                  aria-haspopup="dialog"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.nav.cv}</span>
                </Button>
                <Button
                  type="button"
                  onClick={() => openOverlay(onOpenPalette)}
                  aria-haspopup="dialog"
                >
                  <Terminal className="w-4 h-4 text-sky-500" />
                  <span>{t.nav.quickLauncher}</span>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://wa.me/201286677999"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonClassName()}
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-500" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+201286677999"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonClassName()}
                >
                  <Phone className="w-4 h-4 text-sky-500" />
                  <span>01286677999</span>
                </a>
              </div>
              <a href="https://github.com/HossamAhmedSoft" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className={buttonClassName({ className: "w-full" })} aria-label="GitHub Profile"><GithubIcon className="w-4 h-4" /><span>@HossamAhmedSoft</span></a>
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


