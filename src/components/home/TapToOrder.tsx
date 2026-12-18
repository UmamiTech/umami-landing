"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import Container from "../ui/Container";
import Fold from "../ui/Fold";
import Reveal from "../ui/Reveal";
import Roll from "../ui/Roll";
import { SuccessTick } from "../ui/Success";
import { MENU_DISHES, billFor, dishById, money } from "@/lib/dishes";

/**
 * "Tap a dish": the guest's side of Umami, with a real menu. Tapping a dish adds
 * it; the bill beside it is computed the way the guest's phone shows it (prices
 * include VAT, service charge on the pre-VAT amount). Nothing here talks to a
 * server: it is the page, not the app.
 */
const MAX_QTY = 9;
const START: Record<string, number> = { "classic-tapa": 1, "mango-frappe": 2 };

/**
 * How many of a dish are in the order, on its photo. Each change pops the new
 * count in while the old one shrinks away behind it (.qty-in, .qty-out in globals.css).
 */
function QtyBadge({ qty }: { qty: number }) {
  const [[now, was], set] = useState([qty, 0]);
  if (qty !== now) set([qty, now]);
  useEffect(() => {
    if (!was) return;
    const t = setTimeout(() => set(([n]) => [n, 0]), 250);
    return () => clearTimeout(t);
  }, [now, was]);
  return (
    <>
      {[was, now].map((n, i) =>
        n > 0 ? (
          <span
            key={n}
            className={`${i ? "qty-in" : "qty-out"} absolute right-0 top-0 grid size-8 place-items-center rounded-full bg-brand text-[16px] font-semibold tabular-nums text-foreground`}
          >
            {n}
          </span>
        ) : null,
      )}
    </>
  );
}

export default function TapToOrder() {
  const [cart, setCart] = useState(START);
  const [sent, setSent] = useState(false);

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, q]) => q > 0)
        .map(([id, qty]) => ({ ...dishById(id), qty })),
    [cart],
  );
  const bill = billFor(lines);
  const rows = useMemo(
    () => Object.entries(cart).map(([id, qty]) => ({ ...dishById(id), qty: Math.max(1, qty), open: qty > 0 })),
    [cart],
  );

  const add = (id: string) => {
    setSent(false);
    setCart((c) => ({ ...c, [id]: Math.min(MAX_QTY, (c[id] ?? 0) + 1) }));
  };
  const remove = (id: string) => {
    setSent(false);
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) }));
  };

  return (
    <section id="ordering" data-chapter="white" className="chapter-white relative scroll-mt-20 py-24 md:py-40">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-[40px] md:text-[72px]">Tap a dish. The bill keeps up.</h2>
          <p className="mt-8 max-w-xl text-[18px] leading-[1.5] text-muted md:text-[24px]">
            This is what your guests do at the table, with real dishes and prices from restaurants
            on Umami. No app to download, no waiting for a server.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7 xl:col-span-8">
            {MENU_DISHES.map((d, i) => {
              const qty = cart[d.id] ?? 0;
              return (
                <Reveal
                  as="li"
                  key={d.id}
                  delay={(i % 4) * 0.06}
                  style={{ "--rv-y": "24px" } as React.CSSProperties}
                >
                    <button
                      type="button"
                      onClick={() => add(d.id)}
                      className="group press block w-full text-left"
                      aria-label={`Add ${d.name}, ${money(d.price)}${qty ? `, ${qty} in the order` : ""}`}
                    >
                      <span className="relative block aspect-square">
                        <Image
                          src={d.photo}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 200px, 45vw"
                          className="dish card-zoom object-contain"
                        />
                        <QtyBadge qty={qty} />
                      </span>
                      <span className="mt-2 block text-[16px] font-medium leading-snug">{d.name}</span>
                      <span className="mt-1 flex items-center justify-between text-[16px] text-muted tabular-nums">
                        {money(d.price)}
                        <span className="text-[16px] font-medium text-brand-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          Add
                        </span>
                      </span>
                    </button>
                </Reveal>
              );
            })}
          </ul>

          <div className="lg:col-span-5 xl:col-span-4">
            <div data-ui className="ui-card sticky top-24 overflow-hidden">
              <div className="ui-row flex items-baseline justify-between px-4 py-4">
                <span className="text-[16px] font-semibold">Table 7 · Your order</span>
                <span className="text-[#6b6b6b]">{lines.reduce((s, l) => s + l.qty, 0)} items</span>
              </div>
              <ul className="min-h-[184px] px-4 py-2">
                {/* Every dish that has been in the order keeps its row; at zero the
                    row folds away, still showing the last one it held. */}
                {rows.map((l) => (
                  <Fold key={l.id} open={l.open} ms={300} appear={!(l.id in START)}>
                    <div className="flex items-center gap-4 py-2">
                      <span className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => remove(l.id)}
                          aria-label={`Remove one ${l.name}`}
                          className="press relative grid size-8 place-items-center rounded-lg border border-line text-[16px] leading-none hover:bg-black/5 after:absolute after:-inset-2 after:content-['']"
                        >
                          −
                        </button>
                        <span className="w-6 text-center tabular-nums">{l.qty}</span>
                        <button
                          type="button"
                          onClick={() => add(l.id)}
                          aria-label={`Add one ${l.name}`}
                          className="press relative grid size-8 place-items-center rounded-lg border border-line text-[16px] leading-none hover:bg-black/5 after:absolute after:-inset-2 after:content-['']"
                        >
                          +
                        </button>
                      </span>
                      <span className="flex-1 truncate">{l.name}</span>
                      <span className="tabular-nums">{money(l.price * l.qty)}</span>
                    </div>
                  </Fold>
                ))}
                {lines.length === 0 && (
                  <li className="py-6 text-[#6b6b6b]">Tap a dish to start the order.</li>
                )}
              </ul>
              <dl className="space-y-2 bg-[#f7f7f5] px-4 py-4 tabular-nums">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd><Roll text={money(bill.subtotal, true)} /></dd>
                </div>
                <div className="flex justify-between text-[#6b6b6b]">
                  <dt>VAT included (12%)</dt>
                  <dd><Roll text={money(bill.vat, true)} /></dd>
                </div>
                <div className="flex justify-between">
                  <dt>Service charge (10%)</dt>
                  <dd><Roll text={money(bill.service, true)} /></dd>
                </div>
                <div className="flex justify-between pt-2 text-[16px] font-semibold">
                  <dt>Total</dt>
                  <dd><Roll text={money(bill.total, true)} live /></dd>
                </div>
              </dl>
              <div className="p-4">
                <button
                  type="button"
                  disabled={lines.length === 0}
                  onClick={() => setSent(true)}
                  data-primary=""
                  className="press inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-[16px] font-semibold text-[#121212] hover:bg-[#f08a32] disabled:opacity-50"
                >
                  {sent ? (
                    <>
                      <SuccessTick className="size-6" />
                      Sent to the kitchen
                    </>
                  ) : (
                    "Send to kitchen"
                  )}
                </button>
                <p className="mt-4 min-h-[2.8em] text-[#6b6b6b]" aria-live="polite">
                  {sent
                    ? "On a real table, the ticket is on the kitchen screen now. Scan the code at the top of the page to try it for real."
                    : "Service charge is worked out on the price before VAT, as on a Philippine receipt."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
