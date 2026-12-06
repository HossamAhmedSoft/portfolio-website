"use client";

import { useEffect, useRef, type RefObject } from "react";

const openDialogs: HTMLElement[] = [];
const inertElements = new Map<HTMLElement, { count: number; previous: boolean }>();
let previousOverflow = "";

/** Keep keyboard and background interaction inside the topmost open overlay. */
export function useModalAccessibility<T extends HTMLElement>(
  isOpen: boolean,
  onClose: () => void,
  dialogRef: RefObject<T | null>,
  initialFocusRef?: RefObject<HTMLElement | null>,
) {
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (openDialogs.length === 0) {
      // Lock the viewport; a scroll container on body breaks sticky navigation.
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
    }
    openDialogs.push(dialog);

    const background: HTMLElement[] = [];
    let branch: HTMLElement = dialog;
    while (branch.parentElement) {
      for (const sibling of Array.from(branch.parentElement.children)) {
        if (sibling === branch || !(sibling instanceof HTMLElement) || sibling.tagName === "SCRIPT" || sibling.hasAttribute("data-modal-backdrop")) continue;
        const state = inertElements.get(sibling) ?? { count: 0, previous: sibling.inert };
        state.count += 1;
        inertElements.set(sibling, state);
        sibling.inert = true;
        background.push(sibling);
      }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }

    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex="-1"])',
    )).filter((element) => element.tabIndex >= 0 && !element.closest("[inert]") && element.getClientRects().length > 0);
    const focusInside = () => (initialFocusRef?.current ?? focusable()[0] ?? dialog).focus({ preventScroll: true });
    const isTopmost = () => openDialogs[openDialogs.length - 1] === dialog;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isTopmost()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeRef.current();
      } else if (event.key === "Tab") {
        const items = focusable();
        const first = items[0];
        const last = items[items.length - 1];
        if (!first) {
          event.preventDefault();
          dialog.focus();
        } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const handleFocus = (event: FocusEvent) => {
      if (isTopmost() && event.target instanceof Node && !dialog.contains(event.target)) focusInside();
    };

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("focusin", handleFocus);
    focusInside();

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("focusin", handleFocus);
      openDialogs.splice(openDialogs.indexOf(dialog), 1);
      for (const element of background) {
        const state = inertElements.get(element);
        if (!state) continue;
        state.count -= 1;
        if (state.count === 0) {
          element.inert = state.previous;
          inertElements.delete(element);
        }
      }
      if (openDialogs.length === 0) document.documentElement.style.overflow = previousOverflow;
      const top = openDialogs[openDialogs.length - 1];
      if (opener?.isConnected && !opener.closest("[inert]") && (!top || top.contains(opener))) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen, dialogRef, initialFocusRef]);
}
