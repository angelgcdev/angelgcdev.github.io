"use client";

import { animate } from "motion/mini";
import { useEffect } from "react";

const threshold = 0.2;
const offset = {
  up: "translateY(32px)",
  left: "translateX(-32px)",
  right: "translateX(32px)",
  skill: "translateY(24px) scale(.96)",
};

export default function ScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const active = new Map<HTMLElement, ReturnType<typeof animate>>();
    const observer = new IntersectionObserver((entries) => {
      const groups = new Map<Element, number>();
      const skillRows = new Set<number>();
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (entry.intersectionRatio < threshold || !item.hasAttribute("data-pending")) continue;

        observer.unobserve(item);
        delete item.dataset.pending;
        if (item.tagName === "H2") item.dataset.revealed = "";
        const group = item.parentElement!;
        const index = groups.get(group) ?? 0;
        groups.set(group, index + 1);
        const direction = item.dataset.reveal as keyof typeof offset;
        // Grid columns vary with the viewport. Cells on the same row enter together.
        if (direction === "skill") skillRows.add(entry.boundingClientRect.top);
        const step = direction === "skill" ? skillRows.size - 1 : index;
        const delay = Math.min(step, 5) * 0.12;
        const animation = animate(item, {
          opacity: [0, 1],
          transform: [offset[direction], "none"],
        }, { duration: 0.7, delay, ease: "easeOut" });

        active.set(item, animation);
        animation.then(() => active.delete(item));
      }
    }, { threshold });

    // Keep server-rendered content readable before hydration and without JS.
    const pending = Array.from(items).filter((item) =>
      item.getBoundingClientRect().bottom > 0 && !item.matches(":focus-within")
    );
    for (const item of pending) {
      item.dataset.pending = "";
      observer.observe(item);
    }

    function showFocused(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const item = event.target.closest<HTMLElement>("[data-reveal]");
      if (!item) return;
      observer.unobserve(item);
      delete item.dataset.pending;
      active.get(item)?.complete();
    }

    function finish() {
      observer.disconnect();
      for (const item of items) delete item.dataset.pending;
      for (const animation of active.values()) animation.complete();
      document.removeEventListener("focusin", showFocused);
      reduced.removeEventListener("change", finish);
    }

    document.addEventListener("focusin", showFocused);
    reduced.addEventListener("change", finish);
    return finish;
  }, []);

  return null;
}
