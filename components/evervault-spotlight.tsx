"use client";

import { useEffect, useRef } from "react";

const alphabet = "0123456789ABCDEF";
let seed = 1729;
const texture = Array.from({ length: 34 }, () =>
  Array.from({ length: 60 }, () => {
    seed = (seed * 16807) % 2147483647;
    return alphabet[seed % alphabet.length];
  }).join(""),
).join("\n");

export function EvervaultSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const hero = spotlight?.closest<HTMLElement>(".home-hero");
    if (!spotlight || !hero) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let previousTime = 0;
    let touchTimeout = 0;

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

    function locate(event: PointerEvent) {
      if (!hero || !motion.matches) return;

      const bounds = hero.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "touch") locate(event);
    }

    function tap(event: PointerEvent) {
      if (event.pointerType !== "touch" || !motion.matches) return;
      if (event.target instanceof Element && event.target.closest("a, button")) return;

      hide();
      locate(event);
      touchTimeout = window.setTimeout(hide, 650);
    }

    function leave(event: PointerEvent) {
      if (event.pointerType !== "touch") hide();
    }

    function hide() {
      if (spotlight) delete spotlight.dataset.visible;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(touchTimeout);
      frame = 0;
      previousTime = 0;
    }

    hero.addEventListener("pointerenter", move);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointerup", tap, { passive: true });
    hero.addEventListener("pointercancel", hide);
    motion.addEventListener("change", hide);

    return () => {
      hide();
      hero.removeEventListener("pointerenter", move);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointerup", tap);
      hero.removeEventListener("pointercancel", hide);
      motion.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div className="evervault-spotlight" aria-hidden="true">
      <div ref={spotlightRef} className="evervault-spotlight__light">
        <div className="evervault-spotlight__texture">{texture}</div>
      </div>
    </div>
  );
}
