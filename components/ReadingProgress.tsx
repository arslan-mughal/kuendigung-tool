"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lesefortschritt für lange Artikel: schmaler Balken, der oben am Viewport
 * klebt und den Scroll-Fortschritt der Seite zeigt. Rein visuell
 * (aria-hidden), rAF-gedrosselt, ohne Scroll-Listener-Overhead pro Frame.
 */
export default function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-accent-600"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
