"use client";

import { useEffect, useRef } from "react";

export function HeroGridSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const hero = spotlight?.closest<HTMLElement>(".home-hero");
    if (!spotlight || !hero) return;

    const canHover = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let previousTime = 0;

    function draw(time: number) {
      if (!spotlight) return;
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 16;
      previousTime = time;

      if (spotlight.dataset.visible !== "true" || Math.hypot(targetX - x, targetY - y) < 0.25) {
        x = targetX;
        y = targetY;
        spotlight.dataset.visible = "true";
        frame = 0;
        previousTime = 0;
      } else {
        const follow = 1 - Math.exp(-elapsed / 42);
        x += (targetX - x) * follow;
        y += (targetY - y) * follow;
        frame = window.requestAnimationFrame(draw);
      }

      spotlight.style.setProperty("--spotlight-x", `${x}px`);
      spotlight.style.setProperty("--spotlight-y", `${y}px`);
    }

    function move(event: PointerEvent) {
      if (!hero || event.pointerType === "touch" || !canHover.matches) return;

      const bounds = hero.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    function hide() {
      if (spotlight) delete spotlight.dataset.visible;
      window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    }

    hero.addEventListener("pointerenter", move);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", hide);
    hero.addEventListener("pointercancel", hide);
    canHover.addEventListener("change", hide);

    return () => {
      hide();
      hero.removeEventListener("pointerenter", move);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", hide);
      hero.removeEventListener("pointercancel", hide);
      canHover.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div className="hero-grid-spotlight" aria-hidden="true">
      <div ref={spotlightRef} className="hero-grid-spotlight__light" />
    </div>
  );
}
