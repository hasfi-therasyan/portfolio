"use client";

import React, { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
}

const COLORS = ["#0E0E10", "#FF4B1F", "#3B5BFF", "#2FBF71"];

export default function Ambient3DScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes: Point3D[] = Array.from({ length: 42 }, (_, i) => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 900 + 100,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.35,
      size: i % 5 === 0 ? 5 : 2.5,
      color: COLORS[i % COLORS.length],
    }));

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY;
    let pulse = 0;
    let rafId = 0;

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onClick = () => {
      pulse = 1;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    const fov = 520;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pulse *= 0.92;

      const rotY = mouseX * 0.25 + scrollY * 0.0004;
      const rotX = mouseY * 0.18;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected: { x: number; y: number; scale: number; color: string; size: number }[] = [];

      for (const n of nodes) {
        n.x += n.vx * (1 + pulse * 4);
        n.y += n.vy * (1 + pulse * 4);
        n.z += n.vz;

        if (n.x > 700 || n.x < -700) n.vx *= -1;
        if (n.y > 500 || n.y < -500) n.vy *= -1;
        if (n.z > 1000 || n.z < 100) n.vz *= -1;

        // 3D rotation
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y1 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX + 350;

        if (z2 <= 10) continue;
        const scale = fov / (fov + z2);
        const px = width / 2 + x1 * scale;
        const py = height / 2 + y1 * scale;

        projected.push({ x: px, y: py, scale, color: n.color, size: n.size });
      }

      // Draw Interstellar Gargantua-style gravitational accretion rings
      ctx.save();
      ctx.translate(width / 2 + mouseX * 28, height / 2 + mouseY * 22);
      ctx.rotate(rotY * 0.35);
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          140 * r + pulse * 30,
          42 * r + pulse * 12,
          0.18,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          r === 1
            ? "rgba(255, 75, 31, 0.22)"
            : "rgba(14, 14, 16, 0.08)";
        ctx.lineWidth = r === 1 ? 1.8 : 1;
        ctx.stroke();
      }
      ctx.restore();

      // Draw connecting 3D threads
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            ctx.strokeStyle = `rgba(14, 14, 16, ${(1 - dist / 160) * 0.16})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw 3D nodes
      for (const p of projected) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(0.65, p.scale * 0.85);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.scale * (1 + pulse * 0.8), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
