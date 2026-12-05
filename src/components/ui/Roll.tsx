import { cn } from "@/lib/utils";

const isDigit = (ch: string) => ch >= "0" && ch <= "9";

/**
 * A figure whose digits roll when it changes while the visitor watches: a bill
 * total, a price that follows a switch. The first render is the final value,
 * unanimated. The real text stays in the page (transparent, in flow) for screen
 * readers and copying; the 0-9 strip over it is a CSS pseudo-element (.rn-d in
 * globals.css). Pass the figure already formatted.
 */
export default function Roll({ text, className, live = false }: { text: string; className?: string; live?: boolean }) {
  const chars = Array.from(text);
  let digitsLeft = chars.filter(isDigit).length;
  return (
    <span className={cn("whitespace-nowrap tabular-nums", className)} aria-live={live ? "polite" : undefined}>
      {chars.map((ch, i) => {
        const rank = chars.length - i; // keyed from the right, so 99 to 100 keeps its columns
        if (!isDigit(ch)) return <span key={-rank}>{ch}</span>;
        // Right-most digit first, the next 70ms later; the whole roll stays within 600ms.
        const delay = Math.min(--digitsLeft * 70, 300);
        return (
          <span key={rank} className="rn-d" style={{ "--rn": ch, "--rn-delay": `${delay}ms` } as React.CSSProperties}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}
