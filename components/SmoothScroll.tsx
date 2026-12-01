"use client";

import { useEffect, ReactNode } from "react";
import Lenis from "lenis";

// Shared instance for programmatic scrolling. Not on `window`: Lenis already owns `window.lenis` for its own metadata.
export let lenis: Lenis | null = null;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      autoRaf: true,
    });

    lenis = instance;

    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);

  return <>{children}</>;
}
