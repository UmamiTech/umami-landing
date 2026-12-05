import { N_PATH, U_PATH } from "./BrandIcon";

/**
 * The success moment (craft/motion.md): a ring draws, then the tick or the mark
 * lands. Pure CSS on mount, under 0.7s, and it never holds up the next tap.
 * Mount these only when the visitor has just caused the success.
 */
export function SuccessTick({ className = "size-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle className="sc-ring" cx="12" cy="12" r="10" pathLength={1} transform="rotate(-90 12 12)" />
      <path className="sc-tick" d="M7.5 12.5l3 3 6-6.5" pathLength={1} />
    </svg>
  );
}

/** The one that matters most, a restaurant created: the ring draws round the Umami mark, then the mark lands. */
export function LogoSuccess({ className = "size-16" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 800" fill="none" strokeLinecap="round" aria-hidden="true">
      <circle cx="400" cy="400" r="336" fill="#1a1a1a" />
      <circle className="sc-ring" cx="400" cy="400" r="384" stroke="var(--brand)" strokeWidth={32} pathLength={1} transform="rotate(-90 400 400)" />
      <g transform="translate(400 400) scale(0.72) translate(-400 -400)">
        <g className="um-pop" strokeWidth={58}>
          <path d={U_PATH} stroke="#e87a1e" />
          <path d={N_PATH} stroke="#ffffff" />
        </g>
      </g>
    </svg>
  );
}
