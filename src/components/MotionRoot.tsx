"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Every animation on the site respects the visitor's reduced-motion setting:
 * with it on, things arrive in their finished place instead of travelling there.
 */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  // iPhones only apply :active (the press) while a touch listener exists on the page.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
