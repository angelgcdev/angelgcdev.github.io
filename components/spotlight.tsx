"use client";

import { useEffect, useRef } from "react";

export default function Spotlight() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = light.current;
    if (!element) return;

    const enabled = window.matchMedia(
      "(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const hide = () => { element.style.opacity = "0"; };
    const move = (event: MouseEvent) => {
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      element.style.opacity = "1";
    };
    const sync = () => {
      hide();
      if (enabled.matches) window.addEventListener("mousemove", move);
      else window.removeEventListener("mousemove", move);
    };

    sync();
    enabled.addEventListener("change", sync);
    document.addEventListener("mouseleave", hide);
    return () => {
      enabled.removeEventListener("change", sync);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      ref={light}
      className="absolute -top-80 -left-80 size-160 bg-[radial-gradient(closest-side,#5eece314,transparent)] opacity-0 transition-opacity duration-200"
    />
  );
}
