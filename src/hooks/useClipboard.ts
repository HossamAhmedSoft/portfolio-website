"use client";

import { useEffect, useRef, useState } from "react";

/** One clipboard operation at a time, with feedback that expires after the latest copy. */
export function useClipboard() {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const [value, setValue] = useState("");
  const inFlight = useRef(false);
  const mounted = useRef(true);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copy = async (text: string) => {
    if (inFlight.current) return;
    inFlight.current = true;
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setValue(text);
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(text);
      if (!mounted.current) return;
      setStatus("copied");
      resetTimer.current = setTimeout(() => setStatus("idle"), 2500);
    } catch {
      if (mounted.current) setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  return { copy, status, value };
}
