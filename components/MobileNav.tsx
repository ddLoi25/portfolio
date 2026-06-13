"use client";

import { useEffect, useRef, useState } from "react";

const MONO = "'IBM Plex Mono', monospace";

const LINKS: [string, string][] = [
  ["#about", "About"],
  ["#services", "Services"],
  ["#work", "Work"],
  ["#experience", "Experience"],
  ["#contact", "Contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  // Kept mounted through the exit animation, then removed (180ms ≥ 160ms exit).
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      setMounted(true);
    } else if (mounted) {
      closeTimer.current = window.setTimeout(() => setMounted(false), 180);
    }
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, [open, mounted]);

  // Close on Escape and lock body scroll while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="mobile-nav-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "none",
          alignItems: "center",
          gap: 10,
          background: "transparent",
          border: "1px solid #1D1B18",
          color: "#1D1B18",
          fontFamily: MONO,
          fontSize: 11,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        <span className={open ? "burger open" : "burger"} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {open ? "Close" : "Menu"}
      </button>

      {mounted && (
        <>
          <div
            className="mobile-nav-backdrop"
            data-state={open ? "open" : "closed"}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-panel"
            className="mobile-nav-panel"
            data-state={open ? "open" : "closed"}
            aria-label="Primary"
          >
            {LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </>
      )}
    </>
  );
}
