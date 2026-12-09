"use client";

import { useEffect, useRef } from "react";

const spacing = 7;
const touchDuration = 650;
const palettes = {
  light: ["#4e69e3", "#8661c9", "#ce617a", "#cf8d50"],
  dark: ["#718df7", "#6381dc", "#927bdf", "#a49ae7"],
};

type Point = { x: number; y: number };

function drawRing(
  context: CanvasRenderingContext2D,
  center: Point,
  radius: number,
  opacity: number,
  time: number,
  colors: string[],
) {
  const band = radius * 0.32;
  const extent = radius + band * 2 + 12;
  const startX = Math.floor((center.x - extent) / spacing);
  const endX = Math.ceil((center.x + extent) / spacing);
  const startY = Math.floor((center.y - extent) / spacing);
  const endY = Math.ceil((center.y + extent) / spacing);

  for (let row = startY; row <= endY; row += 1) {
    for (let column = startX; column <= endX; column += 1) {
      const seed = ((column * 73) ^ (row * 151) ^ (column * row * 31)) & 255;
      const x = column * spacing + (seed % 7);
      const y = row * spacing + ((seed >> 3) % 7);
      const dx = x - center.x;
      const dy = y - center.y;
      const distance = Math.hypot(dx, dy);
      if (distance < radius - band * 2 || distance > radius + band * 2) continue;

      const angle = Math.atan2(dy, dx);
      const contour = radius + Math.sin(angle * 3 + time * 1.8) * 6
        + Math.cos(angle * 5 - time * 1.1) * 4;
      const strength = Math.max(0, 1 - Math.abs(distance - contour) / band);
      if (strength === 0) continue;

      const drift = strength * (3 + (seed % 5));
      const dotX = x + Math.cos(angle) * drift;
      const dotY = y + Math.sin(angle) * drift;
      const direction = angle + Math.sin(seed * 2 + time * 1.5) * 0.8;
      const length = 0.6 + strength * (1 + (seed % 5) / 2);
      const hue = (Math.sin(x * 0.012 + y * 0.009 + time * 0.7) + 1) / 2;

      context.globalAlpha = opacity * strength * (0.35 + (seed % 7) / 12);
      context.strokeStyle = colors[Math.floor(hue * (colors.length - 1) + (seed % 3) / 3)];
      context.lineWidth = 0.8 + strength * 0.9;
      context.beginPath();
      context.moveTo(dotX, dotY);
      context.lineTo(dotX + Math.cos(direction) * length, dotY + Math.sin(direction) * length);
      context.stroke();
    }
  }
}

export function PointerParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    let target: Point | undefined;
    let center: Point | undefined;
    let touchStartedAt: number | undefined;
    let opacity = 0;
    let frame = 0;
    let lastFrame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.scale(scale, scale);
      context.lineCap = "round";
    };

    const draw = (now: number) => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      if (reducedMotion.matches || !center) return;

      const elapsed = lastFrame ? Math.min(now - lastFrame, 40) : 16;
      lastFrame = now;
      const tapProgress = touchStartedAt === undefined ? 0 : (now - touchStartedAt) / touchDuration;
      if (tapProgress >= 1) target = undefined;

      const show = target ? 1 - tapProgress : 0;
      opacity += (show - opacity) * (1 - Math.exp(-elapsed / 80));
      if (!target && opacity < 0.01) {
        center = undefined;
        touchStartedAt = undefined;
        lastFrame = 0;
        return;
      }

      if (target) {
        const follow = 1 - Math.exp(-elapsed / 91);
        center.x += (target.x - center.x) * follow;
        center.y += (target.y - center.y) * follow;
      }

      const size = Math.min(93, Math.max(48, width * 0.135));
      const radius = touchStartedAt === undefined ? size : size * (0.52 + Math.min(tapProgress, 1) * 0.8);
      const colors = document.documentElement.classList.contains("dark") ? palettes.dark : palettes.light;
      drawRing(context, center, radius, opacity, now / 1000, colors);
      frame = window.requestAnimationFrame(draw);
    };

    const moveTo = (event: PointerEvent, tap: boolean) => {
      if (reducedMotion.matches) return;
      if (event.target instanceof Element && event.target.closest("a, button")) {
        target = undefined;
        return;
      }

      const bounds = hero.getBoundingClientRect();
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      target = point;
      if (!center || tap) center = { ...point };
      touchStartedAt = tap ? performance.now() : undefined;
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") moveTo(event, false);
    };
    const tapBackground = (event: PointerEvent) => {
      if (event.pointerType === "touch") moveTo(event, true);
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") target = undefined;
    };
    const reset = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      target = undefined;
      center = undefined;
      touchStartedAt = undefined;
      opacity = 0;
      context.clearRect(0, 0, width, height);
    };

    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(hero);
    hero.addEventListener("pointermove", trackPointer, { passive: true });
    hero.addEventListener("pointerup", tapBackground, { passive: true });
    hero.addEventListener("pointerleave", leave);
    window.addEventListener("blur", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      reset();
      observer.disconnect();
      hero.removeEventListener("pointermove", trackPointer);
      hero.removeEventListener("pointerup", tapBackground);
      hero.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
