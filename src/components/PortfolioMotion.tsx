"use client";

import { useEffect } from "react";

const revealSelector = [
  ".obs-section-header",
  ".obs-section-heading",
  ".obs-about-narrative",
  ".obs-about-profile",
  ".obs-firebot-visual",
  ".obs-project-card",
  ".obs-service-card",
  ".obs-card",
  ".obs-ai-capability",
  ".obs-service-banner",
].join(", ");

/** Optional motion only: server-rendered content never depends on an entrance. */
export function PortfolioMotion() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      typeof Element.prototype.animate !== "function"
    ) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const pending = new Set<Element>();
    const active = new Map<Element, Animation>();
    let printing = false;

    const isFilteringCard = (element: Element) => (
      element.matches(".obs-project-card, .obs-certificate-card") &&
      document.activeElement instanceof Element &&
      document.activeElement.closest(".obs-project-controls, .obs-certificate-filters") !== null
    );

    const cancelActive = () => {
      active.forEach((animation) => animation.cancel());
      active.clear();
    };

    const observer = new IntersectionObserver((entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      entering.forEach((entry, index) => {
        const element = entry.target;
        observer.unobserve(element);
        pending.delete(element);
        seen.add(element);

        if (
          preference.matches || printing || document.hidden ||
          !element.isConnected || entry.boundingClientRect.top < 0 ||
          element.contains(document.activeElement) ||
          element.closest("[inert]") || isFilteringCard(element)
        ) return;

        // Individual translate composes with the card's independent hover transform.
        const animation = element.animate(
          { opacity: [0.4, 1], translate: ["0 20px", "0 0"] },
          {
            duration: 640,
            delay: Math.min(index, 3) * 55,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
        active.set(element, animation);
        animation.onfinish = animation.oncancel = () => active.delete(element);
      });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    const register = (element: Element) => {
      if (
        preference.matches || printing || document.hidden ||
        seen.has(element) || pending.has(element) ||
        !element.closest("main") ||
        element.closest(".obs-dialog, .obs-request-workflow, details, [hidden]") ||
        element.parentElement?.closest(revealSelector)
      ) return;

      // Searching/filtering should replace results immediately, without restaging them.
      if (isFilteringCard(element)) {
        seen.add(element);
        return;
      }
      pending.add(element);
      observer.observe(element);
    };

    const discover = (root: Element) => {
      if (preference.matches || printing || document.hidden) return;
      if (root.matches(revealSelector)) register(root);
      root.querySelectorAll(revealSelector).forEach(register);
    };

    const reset = () => {
      observer.disconnect();
      pending.clear();
      cancelActive();
    };

    const syncPreference = () => {
      reset();
      if (!preference.matches && !printing && !document.hidden) discover(document.body);
    };

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      pending.forEach((element) => {
        if (!element.contains(target)) return;
        seen.add(element);
        observer.unobserve(element);
        pending.delete(element);
      });
      active.forEach((animation, element) => {
        if (element.contains(target)) animation.cancel();
      });
    };

    const beforePrint = () => { printing = true; reset(); };
    const afterPrint = () => { printing = false; syncPreference(); };

    // Filter results and client navigation are discovered without scroll handlers.
    const mutations = new MutationObserver((records) => {
      let removed = false;
      records.forEach((record) => {
        if (record.removedNodes.length > 0) removed = true;
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) discover(node);
        });
      });
      if (!removed) return;
      pending.forEach((element) => {
        if (element.isConnected) return;
        observer.unobserve(element);
        pending.delete(element);
      });
      active.forEach((animation, element) => {
        if (!element.isConnected) animation.cancel();
      });
    });

    discover(document.body);
    mutations.observe(document.body, { childList: true, subtree: true });
    preference.addEventListener("change", syncPreference);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("visibilitychange", syncPreference);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);

    return () => {
      mutations.disconnect();
      reset();
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("visibilitychange", syncPreference);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  return null;
}
