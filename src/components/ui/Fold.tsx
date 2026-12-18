"use client";

import { usePresence } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A list row that opens to its own height and folds away to nothing, fading as
 * it goes (.row-fold in globals.css). Folded, it is off the page: nothing to
 * tab to, nothing read out. `appear` is for a row added while the visitor
 * watches; a row that is there from the first render is simply there.
 */
export default function Fold({
  open,
  ms,
  appear = false,
  className,
  children,
}: {
  open: boolean;
  ms: number;
  appear?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [mounted, on] = usePresence(open, ms, appear);
  if (!mounted) return null;
  return (
    <li
      className={cn("row-fold", className)}
      data-on={on ? "" : undefined}
      style={{ "--fold": `${ms}ms` } as React.CSSProperties}
    >
      <div>{children}</div>
    </li>
  );
}
