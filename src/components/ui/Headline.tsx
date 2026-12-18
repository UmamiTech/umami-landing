"use client";

import { useInView } from "@/lib/motion";

/**
 * A heading whose lines rise out of their own baselines, one after another.
 * Each line is real text in the markup, so the words are there for search
 * engines, screen readers and a visitor without script from the first paint.
 *
 * `onLoad` (the hero) runs in pure CSS, so it starts on the first frame without
 * waiting for the page's script to load. Otherwise it plays once when scrolled to.
 */
export default function Headline({
  lines,
  as = "h2",
  className,
  onLoad = false,
  delay = 0,
}: {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const Tag = as;
  const [ref, inView] = useInView<HTMLSpanElement>();

  if (onLoad) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="line-mask">
            <span className="rise-line block" style={{ animationDelay: `${delay + i * 0.1}s` }}>
              {line}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {/* The lines start below their masks and rise when data-in lands (globals.css). */}
      <span ref={ref} className="headline-lines block" data-in={inView ? "" : undefined} aria-hidden="true">
        {lines.map((line, i) => (
          <span key={i} className="line-mask">
            <span
              data-reveal="line"
              className="block"
              style={{ "--rv-delay": `${delay + i * 0.08}s` } as React.CSSProperties}
            >
              {line}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
