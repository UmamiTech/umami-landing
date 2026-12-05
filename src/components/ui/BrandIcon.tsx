import { cn } from "@/lib/utils";

// The mark's two strokes, the same geometry as public/logos/umami-icon.svg.
export const U_PATH = "M220 140 L220 400 Q220 560 400 560 Q580 560 580 400 L580 140";
export const N_PATH = "M260 660 L260 400 Q260 240 440 240 Q620 240 620 400 L620 660";

/**
 * The Umami "u" on its black tile. The inverted stroke must always be white
 * (brand rule), so on a white page the mark sits on its own dark square, the
 * same way the app icon does. Drawn inline, so it costs no request and its
 * strokes can move: inside a .logo-press link they pull apart under a press.
 */
export default function BrandIcon({ className }: { className?: string }) {
  return (
    <span className={cn("inline-grid shrink-0 place-items-center rounded-[22%] bg-[#1a1a1a]", className)} aria-hidden="true">
      <svg viewBox="0 0 800 800" fill="none" strokeWidth={58} strokeLinecap="round" className="size-[78%]">
        <path className="um-u" d={U_PATH} stroke="#e87a1e" />
        <path className="um-n" d={N_PATH} stroke="#ffffff" />
      </svg>
    </span>
  );
}
