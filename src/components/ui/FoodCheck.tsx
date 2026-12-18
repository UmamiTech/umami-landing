"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { APP_URL } from "@/lib/app";

/**
 * Human check for the free-trial form.
 *
 * The grid and the prompt come from the app (`GET /api/auth/captcha`); the
 * correct answer never leaves that server, so this component only reports which
 * tiles were tapped. Challenges are single-use — bump `refreshKey` after a
 * failed submit to pull a fresh one.
 *
 * The challenge is fetched when the form comes within a screen of the viewport,
 * not on page load: this sits at the bottom of the homepage and of every
 * keyword page, and most visitors never scroll to it. Each of them used to cost
 * the app a request for a puzzle nobody saw (and an early challenge is an older
 * one by the time the form is sent).
 *
 * It guards a form that creates a real restaurant in the production database,
 * which is why the trial form has one and the contact form doesn't.
 */

type Tile = { id: number; emoji: string };
type Challenge = { challengeId: string; prompt: string; tiles: Tile[] };

export type FoodCheckValue = { challengeId: string; selected: number[] };

export default function FoodCheck({
  onChange,
  refreshKey = 0,
}: {
  onChange: (value: FoodCheckValue | null) => void;
  refreshKey?: number;
}) {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    setSelected([]);
    onChange(null);
    try {
      const res = await fetch(`${APP_URL}/api/auth/captcha`);
      if (!res.ok) throw new Error("captcha unavailable");
      const data: Challenge = await res.json();
      setChallenge(data);
      onChange({ challengeId: data.challengeId, selected: [] });
    } catch {
      setChallenge(null);
      setFailed(true);
    } finally {
      setLoading(false);
    }
    // onChange is a setState wrapper from the parent; re-running on its identity
    // would refetch the challenge on every keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!near) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey, near]);

  function toggle(id: number) {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      if (challenge) onChange({ challengeId: challenge.challengeId, selected: next });
      return next;
    });
  }

  return (
    <div ref={rootRef} data-ui className="ui-card p-4">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="text-[16px] font-medium">
          {challenge ? challenge.prompt : "Quick food check"}
        </span>
        <button
          type="button"
          onClick={load}
          className="text-[14px] font-medium text-brand-ink hover:underline"
        >
          Show another
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg bg-black/5"
            />
          ))}
        </div>
      ) : failed ? (
        <p className="py-4 text-center text-[#6b6b6b]">
          Couldn&rsquo;t load the check.{" "}
          <button
            type="button"
            onClick={load}
            className="font-medium text-brand-ink underline"
          >
            Try again
          </button>
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {challenge?.tiles.map((tile) => {
            const isSelected = selected.includes(tile.id);
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => toggle(tile.id)}
                aria-pressed={isSelected}
                className={`press flex aspect-square items-center justify-center rounded-lg text-[24px] ${
                  isSelected
                    ? "bg-[#fdebdc] border-2 border-brand"
                    : "bg-[#f7f7f5] border border-line hover:bg-[#efefec]"
                }`}
              >
                {tile.emoji}
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-2 text-[#6b6b6b]">
        Tap every match, then continue.
      </p>
    </div>
  );
}
