"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "./Navbar";

const CVModal = dynamic(() => import("./CVModal").then((mod) => mod.CVModal), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette").then((mod) => mod.CommandPalette), { ssr: false });

/** The same working navigation actions on every standalone page. */
export function SiteNavigation() {
  const [overlay, setOverlay] = useState<"cv" | "palette" | null>(null);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        if (document.querySelector('[aria-modal="true"]')) return;
        event.preventDefault();
        setOverlay("palette");
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <Navbar onOpenCV={() => setOverlay("cv")} onOpenPalette={() => setOverlay("palette")} />
      {overlay === "cv" && <CVModal isOpen onClose={() => setOverlay(null)} />}
      {overlay === "palette" && (
        <CommandPalette isOpen onClose={() => setOverlay(null)} onOpenCV={() => setOverlay("cv")} />
      )}
    </>
  );
}
