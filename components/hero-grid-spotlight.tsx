"use client";

import { useEffect, useRef } from "react";

export function HeroGridSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const hero = spotlight?.parentElement;
    if (!spotlight || !hero) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const bounds = hero.getBoundingClientRect();
      spotlight.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      spotlight.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
      spotlight.dataset.visible = "true";
    };
    const hide = () => {
      delete spotlight.dataset.visible;
    };

    hero.addEventListener("pointerenter", move);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", hide);
    hero.addEventListener("pointercancel", hide);

    return () => {
      hero.removeEventListener("pointerenter", move);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", hide);
      hero.removeEventListener("pointercancel", hide);
    };
  }, []);

  return <div ref={spotlightRef} className="hero-grid-spotlight" aria-hidden="true" />;
}
