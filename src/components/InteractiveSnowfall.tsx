"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveSnowfallProps {
  className?: string;
}

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVy: number;
  baseVx: number;
  radius: number;
  alpha: number;
  layer: 0 | 1 | 2; // 0 = far mist, 1 = midground, 2 = foreground bokeh
  swayAmp: number;
  swayFreq: number;
  phase: number;
  spriteIdx: number;
}

/**
 * High-performance interactive canvas snowfall with multi-depth parallax
 * and fluid cursor-reactive wind/repulsion physics.
 */
export function InteractiveSnowfall({ className = "" }: InteractiveSnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    // Pointer state with smoothed velocity
    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastX: -9999,
      lastY: -9999,
    };

    // Pre-render soft radial sprites once for fast blit performance
    const sprites: HTMLCanvasElement[] = [];
    const createSprite = (size: number, blurStop: number) => {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      if (octx) {
        const half = size / 2;
        const grad = octx.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, "rgba(255, 252, 250, 1)");
        grad.addColorStop(blurStop, "rgba(255, 248, 246, 0.72)");
        grad.addColorStop(1, "rgba(255, 248, 246, 0)");
        octx.fillStyle = grad;
        octx.beginPath();
        octx.arc(half, half, half, 0, Math.PI * 2);
        octx.fill();
      }
      return off;
    };

    sprites.push(createSprite(16, 0.45)); // Crisp small flake
    sprites.push(createSprite(24, 0.35)); // Medium soft flake
    sprites.push(createSprite(40, 0.18)); // Foreground bokeh flake

    const flakes: Snowflake[] = [];

    const spawnFlake = (randomY: boolean, layerOverride?: 0 | 1 | 2): Snowflake => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 =
        layerOverride !== undefined
          ? layerOverride
          : roll < 0.56
          ? 0
          : roll < 0.9
          ? 1
          : 2;

      const radius =
        layer === 0
          ? 0.9 + Math.random() * 1.15
          : layer === 1
          ? 2.0 + Math.random() * 1.9
          : 4.2 + Math.random() * 4.4;

      const baseVy =
        layer === 0
          ? 14 + Math.random() * 16
          : layer === 1
          ? 28 + Math.random() * 24
          : 44 + Math.random() * 28;

      const baseVx =
        layer === 0
          ? -6 + Math.random() * 12
          : layer === 1
          ? -12 + Math.random() * 20
          : -16 + Math.random() * 26;

      const alpha =
        layer === 0
          ? 0.25 + Math.random() * 0.35
          : layer === 1
          ? 0.48 + Math.random() * 0.4
          : 0.22 + Math.random() * 0.3;

      return {
        x: Math.random() * Math.max(width, 1),
        y: randomY ? Math.random() * Math.max(height, 1) : -16 - Math.random() * 40,
        vx: baseVx,
        vy: baseVy,
        baseVy,
        baseVx,
        radius,
        alpha,
        layer,
        swayAmp: layer === 0 ? 8 : layer === 1 ? 18 : 26,
        swayFreq: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        spriteIdx: layer,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 320);
      const isSmallScreen = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scaled gently by viewport area & device class for smooth mobile 60fps
      const areaFactor = Math.min(1.15, Math.max(0.45, (width * height) / (1440 * 800)));
      const baseDesktopCount = isSmallScreen ? 95 : 210;
      const targetCount = prefersReducedMotion ? 40 : Math.round(baseDesktopCount * areaFactor);

      flakes.length = 0;
      for (let i = 0; i < targetCount; i++) {
        flakes.push(spawnFlake(true));
      }
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (px >= -40 && px <= rect.width + 40 && py >= -40 && py <= rect.height + 40) {
        if (pointer.active) {
          const dx = px - pointer.lastX;
          const dy = py - pointer.lastY;
          pointer.vx = pointer.vx * 0.55 + Math.max(-45, Math.min(45, dx)) * 0.45;
          pointer.vy = pointer.vy * 0.55 + Math.max(-45, Math.min(45, dy)) * 0.45;
        }
        pointer.x = px;
        pointer.y = py;
        pointer.lastX = px;
        pointer.lastY = py;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const timeSec = now * 0.001;

      // Decay cursor velocity smoothly
      pointer.vx *= 0.91;
      pointer.vy *= 0.91;

      ctx.clearRect(0, 0, width, height);

      const influenceRadius = 155;
      const influenceSq = influenceRadius * influenceRadius;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          // Organic wind turbulence + sinusoidal flutter
          const sway = Math.sin(timeSec * f.swayFreq + f.phase) * f.swayAmp;
          const targetVx = f.baseVx + sway;

          // Smooth recovery toward terminal velocity
          f.vx += (targetVx - f.vx) * 2.4 * dt;
          f.vy += (f.baseVy - f.vy) * 2.0 * dt;

          // Cursor interaction: radial swirl + directional wake
          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < influenceSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / influenceRadius;
              const depthGain = f.layer === 2 ? 1.55 : f.layer === 1 ? 1.05 : 0.6;
              const nx = dx / dist;
              const ny = dy / dist;

              // Repulsion + subtle tangential swirl + cursor wake
              const pushForce = falloff * falloff * 240 * depthGain * dt;
              const swirlForce = falloff * 95 * depthGain * dt;
              const wakeGain = falloff * 14 * depthGain * dt;

              f.vx += nx * pushForce - ny * swirlForce + pointer.vx * wakeGain;
              f.vy += ny * pushForce + nx * swirlForce + pointer.vy * wakeGain;
            }
          }

          f.x += f.vx * dt;
          f.y += f.vy * dt;

          // Wrap horizontally and vertically seamlessly
          if (f.y > height + 20) {
            f.y = -18;
            f.x = Math.random() * width;
            f.vx = f.baseVx;
            f.vy = f.baseVy;
          } else if (f.y < -40) {
            f.y = height + 16;
          }

          if (f.x > width + 24) f.x = -24;
          if (f.x < -24) f.x = width + 24;
        }

        const sprite = sprites[f.spriteIdx];
        const drawSize = f.radius * (f.layer === 2 ? 3.2 : f.layer === 1 ? 2.8 : 2.6);
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - drawSize * 0.5, f.y - drawSize * 0.5, drawSize, drawSize);
      }

      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}

export default InteractiveSnowfall;
