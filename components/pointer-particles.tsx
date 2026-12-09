"use client";

import { useEffect, useRef } from "react";

const spacing = 23;
const lifetime = 620;
const colors = ["#6d77e7", "#577bd2", "#976bc6", "#60839f"];

type WakePoint = { x: number; y: number; time: number; tap: boolean };

export function PointerParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    let points: WakePoint[] = [];
    let animation = 0;
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas || !hero || !context) return;
      width = hero.clientWidth;
      height = hero.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.scale(scale, scale);
      context.lineCap = "round";
    }

    function draw(now: number) {
      if (!context) return;
      animation = 0;
      context.clearRect(0, 0, width, height);
      points = points.filter(({ time }) => now - time < lifetime);
      if (!points.length || motionPreference.matches) return;

      for (let y = spacing / 2, row = 0; y < height; y += spacing, row += 1) {
        for (let x = spacing / 2, column = 0; x < width; x += spacing, column += 1) {
          const seed = ((column * 29 + row * 67) ^ (column * row * 13)) & 255;
          const dotX = x + (seed % 9) - 4;
          const dotY = y + ((seed >> 4) % 9) - 4;
          let strength = 0;
          let angle = 0;

          for (const { x, y, time, tap } of points) {
            const age = Math.max(0, (now - time) / lifetime);
            const radius = tap ? 65 + age * 105 : 116;
            const dx = dotX - x;
            const dy = dotY - y;
            const distance = dx * dx + dy * dy;
            if (distance >= radius * radius) continue;

            const influence = (1 - Math.sqrt(distance) / radius) * (1 - age) ** 1.7;
            if (influence > strength) {
              strength = influence;
              angle = Math.atan2(dy, dx);
            }
          }

          if (strength < 0.025) continue;
          const directionX = Math.cos(angle);
          const directionY = Math.sin(angle);
          const offset = strength * 20;
          const startX = dotX + directionX * offset;
          const startY = dotY + directionY * offset;
          const length = 2 + strength * 9;
          context.strokeStyle = colors[seed % colors.length];
          context.globalAlpha = Math.min(0.85, strength * 1.25);
          context.lineWidth = 1.25 + strength;
          context.beginPath();
          context.moveTo(startX, startY);
          context.lineTo(startX + directionX * length, startY + directionY * length);
          context.stroke();
        }
      }

      animation = window.requestAnimationFrame(draw);
    }

    function addPoint(event: PointerEvent, tap: boolean) {
      if (!hero || motionPreference.matches) return;
      if (event.target instanceof Element && event.target.closest("a, button")) return;

      const bounds = hero.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || x >= width || y < 0 || y >= height) return;

      const previous = points.at(-1);
      if (!tap && previous && Math.hypot(previous.x - x, previous.y - y) < 12) return;
      points = [...points.slice(-13), { x, y, time: performance.now(), tap }];
      if (!animation) animation = window.requestAnimationFrame(draw);
    }

    function trackPointer(event: PointerEvent) {
      if (event.pointerType === "mouse" || event.pointerType === "pen") addPoint(event, false);
    }

    function tapBackground(event: PointerEvent) {
      if (event.pointerType === "touch") addPoint(event, true);
    }

    function clear() {
      if (!context) return;
      window.cancelAnimationFrame(animation);
      animation = 0;
      points = [];
      context.clearRect(0, 0, width, height);
    }

    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(hero);
    hero.addEventListener("pointermove", trackPointer, { passive: true });
    hero.addEventListener("pointerup", tapBackground, { passive: true });
    motionPreference.addEventListener("change", clear);

    return () => {
      clear();
      observer.disconnect();
      hero.removeEventListener("pointermove", trackPointer);
      hero.removeEventListener("pointerup", tapBackground);
      motionPreference.removeEventListener("change", clear);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
