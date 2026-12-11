"use client";

import { useEffect, useRef } from "react";

/**
 * Animated network background ("From Learn to Earn").
 *
 * Nodes drift from the start edge to the end edge. Near the start they are
 * pale blue (learning); as they travel they turn orange (earning) and grow,
 * and nearby nodes link with distance-faded lines.
 *
 * Replaces the reference site's particles.js with ~2 KB of dependency-free code:
 *  - node count scales with area and is capped (28 phones … 90 max)
 *  - device pixel ratio capped at 2
 *  - pauses when scrolled away (IntersectionObserver) or the tab is hidden
 *  - one static frame for prefers-reduced-motion
 *  - starts after first paint (requestIdleCallback) so it never delays LCP
 *  - colours read from CSS variables, so it follows the light/dark theme
 *  - gentle pointer attraction on fine pointers only
 *  - a field of small twinkling stars behind the network
 */

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hub: boolean;
};
/** Background star: fixed position, twinkles on its own rhythm. */
type Star = {
  x: number;
  y: number;
  r: number;
  base: number;
  phase: number;
  speed: number;
};

type Props = {
  /** "hero": full energy. "calm": fewer, slower nodes for secondary sections. */
  variant?: "hero" | "calm";
  /** "hero": drawn on the hero colour (white stars). "page": drawn on the page background (theme-aware stars). */
  surface?: "hero" | "page";
  className?: string;
};

const LINK_DISTANCE = 150;

function parseColor(
  value: string,
  fallback: [number, number, number],
): [number, number, number] {
  const v = value.trim();
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3)
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = v.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const [r, g, b] = rgb[1].split(",").map((p) => parseFloat(p));
    if ([r, g, b].every((c) => Number.isFinite(c))) return [r, g, b];
  }
  return fallback;
}

export function NetworkCanvas({
  variant = "hero",
  surface = "hero",
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const calm = variant === "calm";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const rtl = document.documentElement.dir === "rtl";

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let stars: Star[] = [];
    let time = 0;
    let raf = 0;
    let visible = true;
    let started = false;
    let start: [number, number, number] = [214, 228, 255];
    let end: [number, number, number] = [255, 90, 31];
    let starRgb = "255,255,255";
    let starAlpha = 1;
    const pointer = { x: -9999, y: -9999, active: false };

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      const page = surface === "page";
      start = parseColor(
        s.getPropertyValue(page ? "--page-network" : "--network-start"),
        start,
      );
      if (page) {
        starRgb = s.getPropertyValue("--page-star-rgb").trim() || "255,255,255";
        starAlpha =
          Number.parseFloat(s.getPropertyValue("--page-star-alpha")) || 1;
      } else {
        starRgb = "255,255,255";
        starAlpha = 1;
      }
      end = parseColor(s.getPropertyValue("--accent"), end);
    };

    const makeNodes = () => {
      const area = width * height;
      const target = Math.round(area / (calm ? 26000 : 13000));
      const count = Math.max(calm ? 16 : 28, Math.min(calm ? 40 : 90, target));
      if (nodes.length === count) return;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (calm ? 0.06 : 0.12) + Math.random() * (calm ? 0.14 : 0.3),
        vy: (Math.random() - 0.5) * (calm ? 0.12 : 0.25),
        r: 1.3 + Math.random() * 1.7,
        hub: Math.random() < 0.09,
      }));
    };

    const makeStars = () => {
      const count = Math.max(
        40,
        Math.min(
          calm ? 160 : 220,
          Math.round((width * height) / (calm ? 9000 : 6500)),
        ),
      );
      stars = Array.from({ length: count }, () => {
        const big = Math.random() < 0.08;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: big ? 1.3 + Math.random() * 0.7 : 0.5 + Math.random() * 0.8,
          base: big ? 0.95 : 0.4 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeNodes();
      makeStars();
      draw();
    };

    // 0 at the start side → 1 at the end side, eased over the middle of the screen
    const warmth = (x: number) => {
      const p = rtl ? 1 - x / width : x / width;
      const t = (p - 0.35) / 0.5;
      return t < 0 ? 0 : t > 1 ? 1 : t;
    };
    const mix = (t: number) =>
      `${Math.round(start[0] + (end[0] - start[0]) * t)},${Math.round(start[1] + (end[1] - start[1]) * t)},${Math.round(start[2] + (end[2] - start[2]) * t)}`;

    const step = () => {
      const dir = rtl ? -1 : 1;
      for (const n of nodes) {
        n.x += n.vx * dir;
        n.y += n.vy;
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 160 * 160 && d2 > 1) {
            n.x += dx * 0.004;
            n.y += dy * 0.004;
          }
        }
        if (!rtl && n.x > width + 20) {
          n.x = -20;
          n.y = Math.random() * height;
        }
        if (rtl && n.x < -20) {
          n.x = width + 20;
          n.y = Math.random() * height;
        }
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }
    };

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const st of stars) {
        const tw = reduceMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(time * st.speed + st.phase);
        ctx.fillStyle = `rgba(${starRgb},${(st.base * tw * starAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 1;
      const maxAlpha = calm ? 0.28 : 0.42;
      const d2max = LINK_DISTANCE * LINK_DISTANCE;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= d2max) continue;
          const alpha = (1 - Math.sqrt(d2) / LINK_DISTANCE) * maxAlpha;
          ctx.strokeStyle = `rgba(${mix(warmth((a.x + b.x) / 2))},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      for (const n of nodes) {
        const t = warmth(n.x);
        const r = n.r * (n.hub ? 2.1 : 1) * (1 + t * 0.35);
        const c = mix(t);
        ctx.fillStyle = `rgb(${c})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (n.hub && t > 0.6) {
          ctx.fillStyle = `rgba(${c},0.18)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const loop = () => {
      time += 1 / 60;
      step();
      draw();
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (reduceMotion || raf || !visible || document.hidden || !started)
        return;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    readColors();
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else pause();
      },
      { rootMargin: "100px" },
    );
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);

    const themeObserver = new MutationObserver(() => {
      readColors();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const section = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);
    if (finePointer && !reduceMotion && section) {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
    }

    const begin = () => {
      started = true;
      play();
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(begin, { timeout: 1200 })
      : window.setTimeout(begin, 300);

    return () => {
      pause();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      section?.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerleave", onLeave);
    };
  }, [variant, surface]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 block size-full ${className ?? ""}`}
    />
  );
}
