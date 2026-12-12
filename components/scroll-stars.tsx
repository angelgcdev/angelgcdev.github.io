"use client";

import { useEffect, useRef } from "react";

const flightDistance = 720;
const starSpacing = 89;
const trajectories = [
  "[--star-x:-48vw] [--star-y:-31svh] [--star-angle:-125deg] sm:[--star-angle:-153deg]",
  "[--star-x:49vw] [--star-y:-14svh] [--star-angle:-31deg] sm:[--star-angle:-12deg]",
  "[--star-x:-27vw] [--star-y:48svh] [--star-angle:105deg] sm:[--star-angle:131deg]",
  "[--star-x:34vw] [--star-y:45svh] [--star-angle:70deg] sm:[--star-angle:41deg]",
  "[--star-x:17vw] [--star-y:-46svh] [--star-angle:-80deg] sm:[--star-angle:-59deg]",
  "hidden sm:block [--star-x:-53vw] [--star-y:15svh] [--star-angle:169deg]",
  "hidden sm:block [--star-x:48vw] [--star-y:26svh] [--star-angle:19deg]",
];

export default function ScrollStars() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stars = layerRef.current?.querySelectorAll("span");
    if (!stars?.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastScrollY = Math.max(0, window.scrollY);
    let distance = 0;
    let frame: number | null = null;

    function renderStars() {
      frame = null;
      stars?.forEach((star, index) => {
        const travel = distance + index * starSpacing;
        const progress = (travel % flightDistance) / flightDistance;
        star.style.setProperty("--star-progress", String(progress));
      });
    }

    function onScroll() {
      const scrollY = Math.max(0, window.scrollY);
      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;
      if (delta <= 0) return;

      distance += delta;
      frame ??= window.requestAnimationFrame(renderStars);
    }

    function stop() {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
    }

    function syncMotionPreference() {
      stop();
      lastScrollY = Math.max(0, window.scrollY);
      if (!reducedMotion.matches) {
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    }

    syncMotionPreference();
    reducedMotion.addEventListener("change", syncMotionPreference);
    return () => {
      stop();
      reducedMotion.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden motion-safe:block">
      {trajectories.map((trajectory) => (
        <span
          key={trajectory}
          className={`scroll-star absolute top-1/2 left-1/2 size-[3px] rounded-full bg-[#e4faff] before:absolute before:top-1/2 before:right-1/2 before:h-0.5 before:w-5 before:origin-right before:-translate-y-1/2 before:rotate-(--star-angle) before:rounded-full before:bg-linear-to-r before:from-transparent before:to-[#75d7ff] ${trajectory}`}
        />
      ))}
    </div>
  );
}
