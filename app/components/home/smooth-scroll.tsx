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
    return () => lenis.destroy();
  }, []);

  return null;
}
