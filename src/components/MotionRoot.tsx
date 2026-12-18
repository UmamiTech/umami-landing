"use client";

import { useEffect } from "react";

/**
 * Motion on the site is CSS (globals.css), and so is its reduced-motion switch:
 * with that setting on, things arrive in their finished place instead of
 * travelling there. All this adds is the one listener iPhones need.
 */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  // iPhones only apply :active (the press) while a touch listener exists on the page.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);
  return <>{children}</>;
}
