"use client";

import { useEffect, useRef } from "react";

interface Hexagon {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  maxOpacity: number;
  drift: number;
  color: string;
  pulsePhase: number;    // for breathing animation
  pulseSpeed: number;
  rotation: number;
  rotationSpeed: number;
  layer: 0 | 1 | 2;     // 0 = background, 1 = mid, 2 = foreground
}

// Brand-aligned color palette
const LAYER_COLORS = [
  ["#818cf8", "#6366f1"],          // background – indigo faint
  ["#4237ff", "#6a5cff", "#4184ff"], // mid – brand primary
  ["#2dd4bf", "#38bdf8"],          // foreground – teal/sky accent
];

function hexPath(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + rotation;
    const px = x + size * Math.cos(angle);
    const py = y + size * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function makeHex(width: number, height: number, fromBottom = false): Hexagon {
  const layer = (Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2) as 0 | 1 | 2;
  const colors = LAYER_COLORS[layer];
  const color = colors[Math.floor(Math.random() * colors.length)];

  // Larger and slightly more visible for mid/foreground
  const sizeRange = layer === 0 ? [3, 7] : layer === 1 ? [6, 13] : [10, 18];
  const size = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);

  const maxOpacity = layer === 0
    ? 0.06 + Math.random() * 0.1
    : layer === 1
    ? 0.12 + Math.random() * 0.15
    : 0.18 + Math.random() * 0.18;

  return {
    x: Math.random() * width,
    y: fromBottom ? height + size + Math.random() * 200 : Math.random() * height,
    size,
    speed: layer === 0 ? 0.1 + Math.random() * 0.2 : layer === 1 ? 0.2 + Math.random() * 0.35 : 0.3 + Math.random() * 0.5,
    opacity: Math.random() * maxOpacity,
    maxOpacity,
    drift: (Math.random() - 0.5) * (layer === 0 ? 0.1 : 0.25),
    color,
    pulsePhase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.003 + Math.random() * 0.006,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.003,
    layer,
  };
}

export function CrystalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let hexagons: Hexagon[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      const area = canvas.width * canvas.height;
      // ~1 hexagon per 25000px² gives a nice density but drastically improves performance
      const count = Math.min(40, Math.max(15, Math.floor(area / 25000)));
      hexagons = Array.from({ length: count }, () => makeHex(canvas.width, canvas.height));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my } = mouseRef.current;

      // Draw layers back to front for depth
      for (const layer of [0, 1, 2] as const) {
        for (const hex of hexagons) {
          if (hex.layer !== layer) continue;

          // Breathing pulse
          hex.pulsePhase += hex.pulseSpeed;
          const pulse = 0.5 + 0.5 * Math.sin(hex.pulsePhase);
          const alpha = hex.maxOpacity * (0.5 + 0.5 * pulse);

          // Mouse proximity glow (only mid + foreground react)
          const dx = hex.x - mx;
          const dy = hex.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const RADIUS = 180;
          let glowBoost = 0;
          if (layer > 0 && dist < RADIUS) {
            glowBoost = (1 - dist / RADIUS) * 0.35;
            // Gentle repulsion
            hex.x += (dx / dist) * 0.4;
            hex.y += (dy / dist) * 0.4;
          }

          // Drift & float
          hex.y -= hex.speed;
          hex.x += hex.drift;
          hex.rotation += hex.rotationSpeed;

          // Wrap / reset
          if (hex.y < -hex.size * 2) {
            Object.assign(hex, makeHex(canvas.width, canvas.height, true));
          }
          if (hex.x < -hex.size * 2) hex.x = canvas.width + hex.size;
          if (hex.x > canvas.width + hex.size * 2) hex.x = -hex.size;

          // ── Draw ──────────────────────────────────────
          ctx.save();
          ctx.globalAlpha = Math.min(1, alpha + glowBoost);

          // Glow shadow for foreground / mouse-hover hexagons
          if (layer === 2 || glowBoost > 0.05) {
            ctx.shadowColor = hex.color;
            ctx.shadowBlur = layer === 2 ? 10 + glowBoost * 20 : glowBoost * 24;
          }

          // Subtle fill (very faint inside)
          hexPath(ctx, hex.x, hex.y, hex.size, hex.rotation);
          ctx.fillStyle = hex.color;
          ctx.globalAlpha = Math.min(1, (alpha + glowBoost) * 0.15);
          ctx.fill();

          // Crisp stroke outline
          hexPath(ctx, hex.x, hex.y, hex.size, hex.rotation);
          ctx.strokeStyle = hex.color;
          ctx.lineWidth = layer === 0 ? 0.6 : layer === 1 ? 0.9 : 1.2;
          ctx.globalAlpha = Math.min(1, alpha + glowBoost);
          ctx.stroke();

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    init();
    draw();

    window.addEventListener("resize", init);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 -z-50 bg-slate-50" />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-40 pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      />
    </>
  );
}
