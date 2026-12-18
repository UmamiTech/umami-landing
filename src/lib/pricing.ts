import { APP_URL } from "./app";

/**
 * The live founding-offer state, read from the app ON THE SERVER.
 *
 * Starter is free for the first 100 restaurants and the app is the only thing
 * that knows how many places are left. The page asks once per revalidation
 * window and every visitor is served that copy: the figure is in the HTML, so
 * it costs the visitor nothing, the layout does not move when it arrives, and
 * the app answers one request every few minutes, not one per page view.
 *
 * FAILS SOFT: any error returns null and the pricing card renders its static
 * "Free forever" form. A marketing page must never show a broken price, or fail
 * to build, because an API call timed out.
 */
export type FoundingState = {
  left: number;
  limit: number;
  open: boolean;
  starterPrice: number;
};

// Short on purpose: the count changes on every signup, and the offer closing is
// the one moment a stale card would be wrong about a price.
export const PRICING_REVALIDATE_SECONDS = 300;

export async function getFoundingOffer(): Promise<FoundingState | null> {
  try {
    const res = await fetch(`${APP_URL}/api/billing/public/pricing`, {
      next: { revalidate: PRICING_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const d = await res.json();
    if (!d || typeof d.foundingSlotsRemaining !== "number") return null;
    return {
      left: d.foundingSlotsRemaining,
      limit: d.foundingMemberLimit ?? 100,
      open: !!d.foundingOfferOpen,
      starterPrice: d.starterMonthlyPrice ?? 99,
    };
  } catch {
    return null;
  }
}
