"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

// Eased, slightly slower wheel scrolling for the home page only.
// Touch scrolling stays native, and it's skipped for reduced-motion users.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.85,
      autoRaf: true
    });

    // Stop Lenis before any link or form submit navigates away. stop()
    // (unlike reset()) also makes it ignore further wheel/touch input,
    // so trailing trackpad/mouse-wheel momentum can't re-establish a
    // stale scroll target and fight the next page's scroll-to-top
    // reset. Capture phase runs ahead of next/link and next/form's own
    // click handlers.
    function syncBeforeNavigate(event: Event) {
      const target = event.target as Element | null;
      if (target?.closest("a[href], button[type='submit']")) {
        lenis.stop();
      }
    }
    document.addEventListener("click", syncBeforeNavigate, true);

    return () => {
      document.removeEventListener("click", syncBeforeNavigate, true);
      lenis.destroy();
    };
  }, []);

  return null;
}
