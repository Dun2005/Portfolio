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
  const [randomString, setRandomString] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = fieldRef.current?.parentElement;
    if (!hero) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let touchTimeout = 0;
    let lastTextureTime = -Infinity;

    const locate = (event: PointerEvent) => {
      const { left, top } = hero.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
      const now = performance.now();
      if (now - lastTextureTime >= 35) {
        setRandomString(generateRandomString(1500));
        lastTextureTime = now;
      }
      setVisible(true);
    };
    const hide = () => {
      window.clearTimeout(touchTimeout);
      setVisible(false);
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

  // CardPattern from Aceternity's Evervault registry, adapted to the homepage
  // background and the existing touch interaction.
  const maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div
      ref={fieldRef}
      className="evervault-spotlight group/evervault pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden"
      data-visible={visible}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-700 opacity-0 backdrop-blur-xl transition-opacity duration-500 group-data-[visible=true]/evervault:opacity-100"
        style={style}
      />
      <motion.div
        className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-data-[visible=true]/evervault:opacity-100"
        style={style}
      >
        <p className="absolute inset-x-0 h-full whitespace-pre-wrap break-words font-mono text-xs font-bold text-white">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}
