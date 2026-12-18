"use client";

import { useInView } from "@/lib/motion";

/**
 * A section part arriving once, as it scrolls into view: it rises a little and
 * settles. Fires when its top is about 88% of the way down the screen.
 * `from="scale"` is for pictures, which settle from a slight enlargement instead.
 *
 * The start states and the transition are in globals.css, keyed on data-reveal;
 * this only marks the moment with data-in. Without script, the <noscript> rule
 * in layout.tsx shows every [data-reveal] in place.
 */
type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "li";
  delay?: number;
  from?: "rise" | "scale" | "fade";
};

export default function Reveal({ as = "div", children, delay = 0, from = "rise", style, ...rest }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      data-reveal={from}
      data-in={inView ? "" : undefined}
      style={delay ? ({ "--rv-delay": `${delay}s`, ...style } as React.CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
