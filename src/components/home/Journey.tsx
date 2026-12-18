"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Container from "../ui/Container";
import Headline from "../ui/Headline";
import Reveal from "../ui/Reveal";
import { billFor, dishById, money } from "@/lib/dishes";
import { usePresence } from "@/lib/motion";

/**
 * One order, four screens: the same Table 7 order seen by the guest, the
 * kitchen, the floor and the cashier. On a large screen the stage holds while
 * the steps scroll through it; on a phone the steps simply stack.
 */
const ORDER = [
  { ...dishById("margherita-pizza"), qty: 1 },
  { ...dishById("bibimbap"), qty: 1 },
  { ...dishById("mango-frappe"), qty: 2 },
];
const BILL = billFor(ORDER);

const STEPS = [
  {
    who: "The guest orders.",
    body: "Table 7 scans the code on the table and orders from their own phone. They can add more all night.",
  },
  {
    who: "The kitchen cooks.",
    body: "The ticket appears on the kitchen screen the moment it is sent. Cooks mark each dish as they go.",
  },
  {
    who: "The floor serves.",
    body: "Servers see what is ready and for which table, so nothing sits under the heat lamp.",
  },
  {
    who: "The cashier closes.",
    body: "The bill is already built from the order. Take payment, the table is free for the next guests.",
  },
];

function GuestScreen() {
  return (
    <div data-ui className="ui-card w-full max-w-sm overflow-hidden">
      <div className="ui-row px-4 py-4">
        <div className="text-[#6b6b6b]">Table 7</div>
        <div className="text-[16px] font-semibold">Your order</div>
      </div>
      <ul className="px-4 py-2">
        {ORDER.map((l) => (
          <li key={l.id} className="ui-row flex items-center gap-4 py-2 last:border-0">
            <Image src={l.photo} alt="" width={40} height={40} className="dish size-10 object-contain" />
            <span className="flex-1">{l.name}</span>
            <span className="tabular-nums text-[#6b6b6b]">{l.qty}×</span>
            <span className="w-16 text-right tabular-nums">{money(l.price * l.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="p-4">
        <div className="flex h-12 items-center justify-center rounded-full bg-[#1f7a46] font-semibold text-white">
          Order sent to the kitchen
        </div>
      </div>
    </div>
  );
}

function KitchenScreen() {
  return (
    <div data-ui className="ui-dark w-full max-w-sm rounded-[16px] bg-kitchen p-4 text-kitchen-ink">
      <div className="mb-4 flex justify-between text-white/60">
        <span>Kitchen</span>
        <span>8:14 pm</span>
      </div>
      <div className="ui-ticket p-4">
        <div className="flex items-center justify-between">
          <span className="text-[16px] font-semibold">Table 7</span>
          <span className="rounded-lg bg-white/12 px-2 py-1 font-medium">Cooking</span>
        </div>
        <ul className="mt-4 space-y-2 text-[16px]">
          <li className="flex items-center justify-between"><span>1× Margherita Pizza</span><span className="text-[14px] text-[#7fd3a0]">Ready</span></li>
          <li className="flex items-center justify-between"><span>1× Bibimbap</span><span className="text-[14px] text-white/60">Cooking</span></li>
          <li className="flex items-center justify-between"><span>2× Mango Frappe</span><span className="text-[14px] text-[#7fd3a0]">Ready</span></li>
        </ul>
      </div>
    </div>
  );
}

function FloorScreen() {
  return (
    <div data-ui className="ui-card w-full max-w-sm overflow-hidden">
      <div className="ui-row flex items-baseline justify-between px-4 py-4">
        <span className="text-[16px] font-semibold">Ready to serve</span>
        <span className="text-[#6b6b6b]">Dining</span>
      </div>
      <ul className="px-4 py-2">
        {ORDER.map((l, i) => (
          <li key={l.id} className="ui-row flex items-center gap-4 py-4 last:border-0">
            <span
              className={`grid size-6 place-items-center rounded-lg ${i < 2 ? "bg-[#1f7a46] text-white" : "border border-line"}`}
              aria-hidden="true"
            >
              {i < 2 ? (
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : null}
            </span>
            <span className="flex-1">{l.qty}× {l.name}</span>
            <span className="text-[#6b6b6b]">Table 7</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CashierScreen() {
  return (
    <div data-ui className="ui-card w-full max-w-sm overflow-hidden">
      <div className="ui-row flex items-baseline justify-between px-4 py-4">
        <span className="text-[16px] font-semibold">Table 7 · Bill</span>
        <span className="text-[#6b6b6b]">Cashier</span>
      </div>
      <dl className="space-y-2 px-4 py-4 tabular-nums">
        {ORDER.map((l) => (
          <div key={l.id} className="flex justify-between">
            <dt>{l.qty}× {l.name}</dt>
            <dd>{money(l.price * l.qty, true)}</dd>
          </div>
        ))}
        <div className="flex justify-between pt-2 text-[#6b6b6b]">
          <dt>VAT included (12%)</dt>
          <dd>{money(BILL.vat, true)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Service charge (10%)</dt>
          <dd>{money(BILL.service, true)}</dd>
        </div>
        <div className="flex justify-between pt-2 text-[16px] font-semibold">
          <dt>Total</dt>
          <dd>{money(BILL.total, true)}</dd>
        </div>
      </dl>
      <div className="flex items-center justify-between bg-[#f7f7f5] px-4 py-4">
        <span className="font-semibold text-[#1f7a46]">Paid by GCash</span>
        <span className="text-[#6b6b6b]">Table 7 is free</span>
      </div>
    </div>
  );
}

const SCREENS = [GuestScreen, KitchenScreen, FloorScreen, CashierScreen];

/**
 * One screen on the stage. It arrives from the side the scroll is coming from
 * and leaves the way the scroll is going (.journey-screen in globals.css). While
 * it leaves it is lifted out of the flow at the spot it held, so the next screen
 * takes the stage at once and a fast scroll is never blocked.
 */
function StageScreen({ open, dir, children }: { open: boolean; dir: number; children: React.ReactNode }) {
  const [mounted, on] = usePresence(open, 200);
  const ref = useRef<HTMLDivElement>(null);
  const top = useRef(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) top.current = el.offsetTop;
    else el.style.top = `${top.current}px`;
  });
  if (!mounted) return null;
  return (
    <div
      ref={ref}
      data-s={on ? "shown" : open ? "enter" : "leave"}
      style={{ "--dir": dir } as React.CSSProperties}
      className="journey-screen flex w-full justify-center"
    >
      {children}
    </div>
  );
}

export default function Journey() {
  const stage = useRef<HTMLDivElement>(null);
  // dir is +1 scrolling down the night, -1 scrolling back up it. A screen leaves
  // the way the scroll is going and the next arrives from the other side, so
  // going back plays the same path in reverse.
  const [[step, dir], setStep] = useState<[number, number]>([0, 1]);
  // How far the stage has scrolled through the screen: 0 as its top reaches the
  // top, 1 as its bottom reaches the bottom. Read at most once a frame.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const el = stage.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      if (travel <= 0) return; // not on show (phones), or nothing to scroll through
      const v = Math.min(1, Math.max(0, -box.top / travel));
      const next = Math.min(3, Math.floor(v * 4));
      setStep((cur) => (next === cur[0] ? cur : [next, next > cur[0] ? 1 : -1]));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="how" data-chapter="paper" className="chapter-paper relative scroll-mt-20 pt-24 md:pt-40">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Headline lines={["One order.", "Four screens."]} className="text-[40px] md:text-[72px] lg:col-span-7" />
          <p className="max-w-xl text-[18px] leading-[1.5] text-muted md:text-[24px] lg:col-span-5">
            Umami gives every part of the restaurant its own screen, and they all see the same order
            at the same time. Follow one table through the night.
          </p>
        </div>
      </Container>

      {/* Large screens: a held stage, about one screen of scroll per step. */}
      <div ref={stage} className="relative hidden h-[230vh] lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <Container>
            <div className="grid grid-cols-12 items-center gap-10">
              <ol className="col-span-6 space-y-8">
                {STEPS.map((s, i) => (
                  <li
                    key={s.who}
                    className="transition-opacity duration-300"
                    style={{ opacity: i === step ? 1 : 0.4 }}
                    aria-current={i === step ? "step" : undefined}
                  >
                    <h3 className="font-display text-[32px] leading-[1.05] tracking-[-0.02em]">{s.who}</h3>
                    <p className="mt-2 max-w-md text-[18px] text-muted">{s.body}</p>
                  </li>
                ))}
              </ol>
              <div className="relative col-span-6 flex min-h-[464px] flex-col items-center justify-center">
                {SCREENS.map((Screen, i) => (
                  <StageScreen key={i} open={i === step} dir={dir}>
                    <Screen />
                  </StageScreen>
                ))}
                <p className="mt-6 text-[16px] text-muted tabular-nums">{step + 1} of 4</p>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Phones and tablets: the same four steps, stacked. */}
      <Container className="pb-24 pt-14 md:pb-40 lg:hidden">
        <ol className="space-y-20">
          {STEPS.map((s, i) => {
            const S = SCREENS[i];
            return (
              <li key={s.who}>
                <Reveal>
                  <h3 className="font-display text-[24px] leading-[1.05] tracking-[-0.02em]">{s.who}</h3>
                  <p className="mt-2 max-w-md text-[18px] text-muted">{s.body}</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-6 flex">
                  <S />
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
