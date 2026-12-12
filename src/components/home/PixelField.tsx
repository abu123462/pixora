"use client";

import { useEffect, useRef } from "react";

const CELL = 16; // grid pitch in CSS px
const GAP = 4;
const VIOLET = [139, 108, 255];
const ELECTRIC = [46, 139, 255];
const REVEAL_MS = 1800;

/**
 * A grid of pixels that resolves into a violet→blue nebula on load and
 * brightens under the pointer. Drawn on a single canvas, paused when offscreen.
 */
export function PixelField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let visible = true;
    let lastFrame = 0;
    const start = performance.now();
    const pointer = { x: -9999, y: -9999, strength: 0, target: 0 };
    // Per-cell random seed keeps the texture organic rather than banded.
    let seeds = new Float32Array(0);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      seeds = new Float32Array(cols * rows);
      for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    };

    const draw = (now: number) => {
      const t = reduced ? 0 : (now - start) / 1000;
      const reveal = reduced ? 1 : Math.min(1, (now - start) / REVEAL_MS);
      const eased = 1 - Math.pow(1 - reveal, 3);
      pointer.strength += (pointer.target - pointer.strength) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Nebula centre sits right of the headline on wide screens, lower on narrow ones.
      const wide = width > 900;
      const cx = width * (wide ? 0.72 : 0.6) + Math.sin(t * 0.25) * width * 0.03;
      const cy = height * (wide ? 0.46 : 0.62) + Math.cos(t * 0.2) * height * 0.03;
      const radius = Math.max(width, height) * (wide ? 0.5 : 0.6);
      const revealRadius = eased * Math.hypot(width, height);
      const size = CELL - GAP;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL;
        for (let c = 0; c < cols; c++) {
          const x = c * CELL;
          const seed = seeds[r * cols + c];
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.hypot(dx, dy);

          // Reveal sweeps outward from the nebula centre.
          if (dist > revealRadius) {
            ctx.fillStyle = "rgba(236,233,247,0.025)";
            ctx.fillRect(x, y, size, size);
            continue;
          }

          const falloff = Math.max(0, 1 - dist / radius);
          const wave =
            0.5 +
            0.5 * Math.sin(x * 0.012 + t * 0.9 + Math.sin(y * 0.018 - t * 0.6) * 1.6);
          let a = Math.pow(falloff, 1.4) * (0.3 + 0.7 * wave) * (0.45 + seed * 0.55) * 1.15;

          // Fresh pixels flash briefly as the reveal front passes them.
          const front = revealRadius - dist;
          if (reveal < 1 && front < 90) a += (1 - front / 90) * 0.5 * seed;

          if (pointer.strength > 0.01) {
            const pd = Math.hypot(x - pointer.x, y - pointer.y);
            if (pd < 170) a += (1 - pd / 170) ** 2 * 0.9 * pointer.strength;
          }

          a = Math.min(0.95, a);
          if (a < 0.03) {
            ctx.fillStyle = "rgba(236,233,247,0.03)";
          } else {
            const mix = Math.min(1, Math.max(0, 0.5 + (dx / radius) * 0.9 + (dy / radius) * 0.35 + (seed - 0.5) * 0.3));
            const red = VIOLET[0] + (ELECTRIC[0] - VIOLET[0]) * mix;
            const green = VIOLET[1] + (ELECTRIC[1] - VIOLET[1]) * mix;
            const blue = VIOLET[2] + (ELECTRIC[2] - VIOLET[2]) * mix;
            ctx.fillStyle = `rgba(${red | 0},${green | 0},${blue | 0},${a.toFixed(3)})`;
          }
          ctx.fillRect(x, y, size, size);
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - lastFrame < 33) return; // ~30fps is plenty for ambient motion
      lastFrame = now;
      draw(now);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.target =
        pointer.y >= 0 && pointer.y <= rect.height && e.pointerType === "mouse" ? 1 : 0;
      if (reduced) draw(performance.now());
    };
    const onPointerLeave = () => {
      pointer.target = 0;
      if (reduced) {
        pointer.strength = 0;
        draw(performance.now());
      }
    };

    resize();
    draw(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
    });
    io.observe(canvas);
    const onVisibility = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
