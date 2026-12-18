import { useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * The few things CSS cannot decide alone: when something has scrolled into
 * view, when a thing that left may be taken off the page, and where a thing
 * was before the layout moved it. The motion itself is CSS (globals.css);
 * nothing here runs a frame loop.
 */

// One observer for the whole page.
let io: IntersectionObserver | undefined;
const waiting = new WeakMap<Element, () => void>();

/** True, once and for good, when the element's top is about 88% of the way down the screen. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    io ??= new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          waiting.get(e.target)?.();
          waiting.delete(e.target);
          io?.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    waiting.set(el, () => setInView(true));
    io.observe(el);
    return () => {
      waiting.delete(el);
      io?.unobserve(el);
    };
  }, []);
  return [ref, inView] as const;
}

/**
 * For something that is only on the page while `open`. `mounted` says whether
 * to render it; `on` is the state its CSS transition follows. It mounts off,
 * turns on once the browser has seen it off, and stays mounted for `ms` after
 * turning off, so it has a transition both ways and reopening mid-exit picks
 * it up from where it is. Open on the first render, it is simply there, unless
 * `appear` asks for the entrance.
 */
export function usePresence(open: boolean, ms: number, appear = false) {
  const [mounted, setMounted] = useState(open);
  const [on, setOn] = useState(open && !appear);
  if (open && !mounted) setMounted(true);
  useLayoutEffect(() => {
    if (open) {
      // Commit the off styles first, or there is nothing to transition from.
      if (!on) void document.body.offsetHeight;
      setOn(true);
      return;
    }
    setOn(false);
    const t = setTimeout(() => setMounted(false), ms);
    return () => clearTimeout(t);
    // `on` is read as it stood when `open` changed; it is not a trigger.
  }, [open, ms]);
  return [mounted, on] as const;
}

type Row<T> = { item: T; leaving: boolean; fresh: boolean };

/**
 * A keyed list that keeps each removed item for `ms` longer, marked `leaving`
 * and at the index it had, so its CSS exit can play. `fresh` marks an item that
 * arrived after the first render: only those get an entrance. Pass the same
 * array until the list really changes (state, not a literal).
 */
export function useLingering<T extends { key: string }>(items: T[], ms: number): Row<T>[] {
  const [rows, setRows] = useState<Row<T>[]>(() => items.map((item) => ({ item, leaving: false, fresh: false })));
  const [seen, setSeen] = useState(items);
  if (items !== seen) {
    setSeen(items);
    const keys = new Set(items.map((i) => i.key));
    const was = new Map(rows.map((r) => [r.item.key, r]));
    const next: Row<T>[] = items.map((item) => ({ item, leaving: false, fresh: was.get(item.key)?.fresh ?? true }));
    rows.forEach((r, i) => {
      if (!keys.has(r.item.key)) next.splice(i, 0, r.leaving ? r : { ...r, leaving: true });
    });
    setRows(next);
  }

  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const leaving = new Set(rows.filter((r) => r.leaving).map((r) => r.item.key));
    for (const [key, t] of timers.current) {
      if (leaving.has(key)) continue;
      clearTimeout(t); // it came back
      timers.current.delete(key);
    }
    for (const key of leaving) {
      if (timers.current.has(key)) continue;
      timers.current.set(
        key,
        setTimeout(() => {
          timers.current.delete(key);
          setRows((cur) => cur.filter((r) => !(r.leaving && r.item.key === key)));
        }, ms),
      );
    }
  }, [rows, ms]);
  useEffect(() => {
    const all = timers.current;
    return () => {
      for (const t of all.values()) clearTimeout(t);
      all.clear();
    };
  }, []);
  return rows;
}

/**
 * FLIP. Shows `el` where it was (`from`, applied at once), then hands it to
 * its own CSS transition, which carries it home: to `to`, or to its stylesheet
 * value. That transition must take its duration from var(--flip, ...): setting
 * --flip to 0s is what makes the first step instant, and it leaves any other
 * transition the element is running (a fade, say) alone. Duration and curve
 * live in the stylesheet, so the reduced-motion switch covers this too.
 */
export function flip(el: HTMLElement, from: Record<string, string>, to: Record<string, string> = {}) {
  el.style.setProperty("--flip", "0s");
  for (const k in from) el.style.setProperty(k, from[k]);
  void el.offsetHeight;
  el.style.removeProperty("--flip");
  for (const k in from) el.style.setProperty(k, to[k] ?? "");
}

/**
 * A column of rows whose neighbours slide when one arrives or goes, instead of
 * jumping. Put the ref on the list; each row needs a CSS transition on transform
 * (see flip).
 */
export function useSlidingRows<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const tops = useRef(new Map<Element, number>());
  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const now = new Map<Element, number>();
    // Measured against the list itself, so the page reflowing above it moves nothing.
    for (const row of Array.from(list.children) as HTMLElement[]) now.set(row, row.offsetTop - list.offsetTop);
    for (const [row, top] of now) {
      const was = tops.current.get(row);
      if (was !== undefined && was !== top) flip(row as HTMLElement, { transform: `translateY(${was - top}px)` });
    }
    tops.current = now;
  });
  return ref;
}
