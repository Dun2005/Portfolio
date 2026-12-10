"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generateRandomString(length: number) {
  let result = "";
  for (let index = 0; index < length; index += 1) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function EvervaultSpotlight() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle min(165px, 31vw) at ${mouseX}px ${mouseY}px, #000, transparent)`;
  const [randomString, setRandomString] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const field = fieldRef.current;
    const hero = field?.parentElement;
    if (!field || !hero) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let touchTimeout = 0;
    let lastTextureTime = -Infinity;

    const hide = () => {
      window.clearTimeout(touchTimeout);
      setVisible(false);
    };
    const locate = (event: PointerEvent) => {
      const bounds = field.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || x >= bounds.width || y < 0 || y >= bounds.height) {
        hide();
        return;
      }

      mouseX.set(x);
      mouseY.set(y);
      const now = performance.now();
      if (now - lastTextureTime >= 35) {
        const columns = Math.ceil(bounds.width / 6);
        const rows = Math.ceil(bounds.height / 16);
        setRandomString(generateRandomString(columns * rows));
        lastTextureTime = now;
      }
      setVisible(true);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !motionPreference.matches) return;
      window.clearTimeout(touchTimeout);
      locate(event);
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") hide();
    };
    const tap = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !motionPreference.matches) return;
      if (event.target instanceof Element && event.target.closest("a, button")) return;
      window.clearTimeout(touchTimeout);
      locate(event);
      touchTimeout = window.setTimeout(hide, 650);
    };

    hero.addEventListener("pointerenter", move);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointerup", tap, { passive: true });
    hero.addEventListener("pointercancel", hide);
    motionPreference.addEventListener("change", hide);

    return () => {
      window.clearTimeout(touchTimeout);
      hero.removeEventListener("pointerenter", move);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointerup", tap);
      hero.removeEventListener("pointercancel", hide);
      motionPreference.removeEventListener("change", hide);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={fieldRef}
      className="evervault-spotlight group/evervault pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden"
      data-visible={visible}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-[visible=true]/evervault:opacity-100"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        data-evervault-pattern
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-700 opacity-40 dark:opacity-65" />
        <p className="absolute inset-0 font-mono text-xs leading-4 font-bold break-all text-slate-800/65 dark:text-white/75 dark:mix-blend-overlay">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}
