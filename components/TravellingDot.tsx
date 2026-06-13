"use client";

import { useEffect, useRef } from "react";

type Marker = {
  el: HTMLElement;
  size: number;
  color: [number, number, number];
  opacity: number;
};

type Pt = {
  cx: number;
  cy: number;
  size: number;
  color: [number, number, number];
  opacity: number;
  dock: number;
};

type TrailPt = { x: number; y: number; t: number; w: number; col: string };

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export default function TravellingDot() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect reduced-motion: keep static periods, skip the travelling animation.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // ---- Scroll reveals -------------------------------------------------
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    let io: IntersectionObserver | null = null;
    if (!prefersReduced) {
      revealEls.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(26px)";
        // Same custom ease-out token used across the site (Emil — cohesion).
        el.style.transition =
          "opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out)";
        el.style.willChange = "opacity, transform";
      });
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.getAttribute("data-reveal") || "0", 10);
            window.setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, delay);
            io!.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
      );
      revealEls.forEach((el) => io!.observe(el));
    }

    // ---- Permanent chalk marks -----------------------------------------
    // The dot "draws" white chalk at certain stops; once scrolled past, the
    // mark stays for the rest of the session. Runs regardless of motion
    // preference or viewport width (reveal is content, not decoration).
    const chalkEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-chalk]")
    );
    let chalkIO: IntersectionObserver | null = null;
    if (chalkEls.length) {
      chalkIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("chalk-on");
            chalkIO!.unobserve(entry.target);
          });
        },
        { threshold: 0.55 }
      );
      chalkEls.forEach((el) => chalkIO!.observe(el));
    }

    // ---- Travelling period ---------------------------------------------
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-dot-marker]")
    );

    let raf = 0;
    let onResize: (() => void) | null = null;
    let ro: ResizeObserver | null = null;
    let dotMarkers: Marker[] = [];
    let dotPts: Pt[] = [];
    let dotCur:
      | {
          x: number;
          y: number;
          s: number;
          py: number;
          pxx?: number;
        }
      | null = null;
    let trailPts: TrailPt[] = [];

    // Reduced-motion: leave static periods, no animation. The <=900px breakpoint
    // is enforced per-frame (below) so resizing across it works both directions.
    const runAnimation = nodes.length >= 2 && !prefersReduced;

    if (runAnimation) {
      nodes.sort(
        (a, b) =>
          parseInt(a.getAttribute("data-dot-marker")!, 10) -
          parseInt(b.getAttribute("data-dot-marker")!, 10)
      );
      dotMarkers = nodes.map((el) => ({
        el,
        size: parseFloat(el.getAttribute("data-dot-size") || "") || 14,
        color: hexToRgb(el.getAttribute("data-dot-color") || "#44637E"),
        opacity: el.hasAttribute("data-dot-opacity")
          ? parseFloat(el.getAttribute("data-dot-opacity")!)
          : 1,
      }));

      const measureDot = () => {
        if (!dotMarkers.length) return;
        const vh = window.innerHeight;
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - vh
        );
        const pts: Pt[] = dotMarkers.map((m) => {
          // offset chain ignores transforms, so reveal animations don't skew it
          let x = 0,
            y = 0;
          let n: HTMLElement | null = m.el;
          while (n) {
            x += n.offsetLeft;
            y += n.offsetTop;
            n = n.offsetParent as HTMLElement | null;
          }
          const cx = x + m.el.offsetWidth / 2;
          const cy = y + m.el.offsetHeight / 2;
          return {
            cx,
            cy,
            size: m.size,
            color: m.color,
            opacity: m.opacity,
            dock: Math.max(0, Math.min(maxScroll, cy - vh * 0.42)),
          };
        });
        for (let i = 1; i < pts.length; i++) {
          if (pts[i].dock <= pts[i - 1].dock)
            pts[i].dock = pts[i - 1].dock + 2;
        }
        dotPts = pts;
      };

      const dotFrame = () => {
        const dot = dotRef.current;
        const pts = dotPts;
        if (!dot || !pts || pts.length < 2) return;
        // Below ~900px the dot + trail are disabled (static periods via CSS).
        if (window.innerWidth <= 900) {
          dot.style.opacity = "0";
          return;
        }
        const scroll = window.scrollY;
        let i = 0;
        while (i < pts.length - 2 && scroll >= pts[i + 1].dock) i++;
        const a = pts[i],
          b = pts[i + 1];
        let u = (scroll - a.dock) / Math.max(1, b.dock - a.dock);
        u = Math.max(0, Math.min(1, u));
        const e =
          u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        const arc = Math.sin(e * Math.PI) * (i % 2 === 0 ? 1 : -1) * 70;
        const tx = a.cx + (b.cx - a.cx) * e + arc;
        const ty = a.cy + (b.cy - a.cy) * e;
        const ts = a.size + (b.size - a.size) * e;
        const r = Math.round(a.color[0] + (b.color[0] - a.color[0]) * e);
        const g = Math.round(a.color[1] + (b.color[1] - a.color[1]) * e);
        const bl = Math.round(a.color[2] + (b.color[2] - a.color[2]) * e);
        const to = a.opacity + (b.opacity - a.opacity) * e;
        if (!dotCur) dotCur = { x: tx, y: ty, s: ts, py: ty };
        const c = dotCur;
        c.x += (tx - c.x) * 0.16;
        c.y += (ty - c.y) * 0.16;
        c.s += (ts - c.s) * 0.16;
        const vy = c.y - c.py;
        c.py = c.y;
        const stretch = Math.min(1.3, 1 + Math.abs(vy) * 0.006);
        const k = Math.max(0.02, c.s / 100);
        dot.style.transform =
          "translate(" +
          (c.x - window.scrollX - 50) +
          "px," +
          (c.y - scroll - 50) +
          "px) scale(" +
          k / Math.sqrt(stretch) +
          "," +
          k * Math.sqrt(stretch) +
          ")";
        dot.style.background = "rgb(" + r + "," + g + "," + bl + ")";
        dot.style.opacity = String(to);

        // Ink pen trail — a continuous tapered stroke, like an old fountain pen
        const tc = document.getElementById(
          "dot-trail"
        ) as HTMLCanvasElement | null;
        if (tc) {
          const dpr = window.devicePixelRatio || 1;
          const vw = window.innerWidth,
            vph = window.innerHeight;
          if (
            tc.width !== Math.round(vw * dpr) ||
            tc.height !== Math.round(vph * dpr)
          ) {
            tc.width = Math.round(vw * dpr);
            tc.height = Math.round(vph * dpr);
          }
          const trail = trailPts;
          const now = performance.now();
          const vx = c.pxx === undefined ? 0 : c.x - c.pxx;
          c.pxx = c.x;
          const speed = Math.hypot(vx, vy);
          const lastP = trail[trail.length - 1];
          const LIFE = 1300;
          if (
            speed > 1.2 &&
            to > 0.4 &&
            (!lastP || Math.hypot(c.x - lastP.x, c.y - lastP.y) > 3)
          ) {
            const base = Math.min(9, Math.max(3.5, c.s * 0.24));
            trail.push({
              x: c.x,
              y: c.y,
              t: now,
              w: base * Math.max(0.45, 1.35 - speed * 0.02),
              col:
                Math.round(r * 0.45) +
                "," +
                Math.round(g * 0.45) +
                "," +
                Math.round(bl * 0.55),
            });
          }
          while (trail.length && now - trail[0].t > LIFE) trail.shift();
          if (trail.length > 120) trail.splice(0, trail.length - 120);
          const ctx = tc.getContext("2d")!;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, vw, vph);
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          const sx = window.scrollX;
          const sy = scroll;

          // Resolve the live trail into screen-space points with a per-point
          // width and alpha (older points fade out), dropping big scroll jumps.
          type RP = { x: number; y: number; w: number; a: number; col: string };
          const rp: RP[] = [];
          for (let j = 0; j < trail.length; j++) {
            const p = trail[j];
            const f = 1 - (now - p.t) / LIFE;
            if (f <= 0) continue;
            rp.push({
              x: p.x - sx,
              y: p.y - sy,
              w: p.w,
              a: Math.min(1, f * 1.5),
              col: p.col,
            });
          }

          // One pass = one smoothed ink layer. We draw a wide, faint "bleed"
          // (ink feathering into the paper) under a darker, tapered ink body.
          // Quadratic segments through the segment midpoints keep the line
          // continuous and smooth instead of visibly faceted.
          const inkPass = (widthMul: number, alphaMul: number) => {
            for (let j = 1; j < rp.length; j++) {
              const p0 = rp[j - 1];
              const p1 = rp[j];
              if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 90) continue;
              const mx0 = j > 1 ? (rp[j - 2].x + p0.x) / 2 : p0.x;
              const my0 = j > 1 ? (rp[j - 2].y + p0.y) / 2 : p0.y;
              const mx1 = (p0.x + p1.x) / 2;
              const my1 = (p0.y + p1.y) / 2;
              // Tail (low index) thins out like a pen lifting off the paper.
              const taper = j / rp.length;
              ctx.beginPath();
              ctx.moveTo(mx0, my0);
              ctx.quadraticCurveTo(p0.x, p0.y, mx1, my1);
              ctx.lineWidth = Math.max(
                0.5,
                p1.w * widthMul * (0.35 + 0.65 * taper) * (0.45 + 0.55 * p1.a)
              );
              ctx.strokeStyle =
                "rgba(" + p1.col + "," + (alphaMul * p1.a).toFixed(3) + ")";
              ctx.stroke();
            }
          };

          // Soft feathered bleed, then the concentrated ink body on top.
          inkPass(2.2, 0.1);
          inkPass(1.0, 0.96);
        }
      };

      measureDot();
      if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(() => measureDot());
      onResize = () => measureDot();
      window.addEventListener("resize", onResize);
      ro = new ResizeObserver(() => measureDot());
      ro.observe(document.body);
      const loop = () => {
        dotFrame();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      if (io) io.disconnect();
      if (chalkIO) chalkIO.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (onResize) window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <canvas
        id="dot-trail"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 39,
          pointerEvents: "none",
        }}
      />
      <div
        id="travelling-dot"
        ref={dotRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "#44637E",
          zIndex: 40,
          pointerEvents: "none",
          opacity: 0,
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      />
    </>
  );
}
