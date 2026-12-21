"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface LikeButtonProps {
  contentKey: string;
  label?: string;
}

export function LikeButton({
  contentKey,
  label = "هل أفادك هذا المحتوى؟",
}: LikeButtonProps) {
  const [count, setCount] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  const storageKey = `aq_liked_${contentKey}`;

  useEffect(() => {
    try {
      setLiked(window.localStorage.getItem(storageKey) === "1");
    } catch {
      // Ignore storage restrictions
    }

    let cancelled = false;
    fetch(`/api/likes?key=${encodeURIComponent(contentKey)}`, {
      cache: "no-store",
    })
      .then((res) => res.json())
      .then((json: { count?: number }) => {
        if (!cancelled) {
          setCount(Math.max(0, Number(json.count ?? 0)));
        }
      })
      .catch(() => {
        if (!cancelled) setCount(0);
      });

    return () => {
      cancelled = true;
    };
  }, [contentKey, storageKey]);

  const handleToggle = async () => {
    if (busy) return;
    const nextLiked = !liked;
    const delta = nextLiked ? 1 : -1;

    setBusy(true);
    setLiked(nextLiked);
    setCount((prev) => Math.max(0, (prev ?? 0) + delta));

    try {
      window.localStorage.setItem(storageKey, nextLiked ? "1" : "0");
    } catch {
      // Ignore storage restrictions
    }

    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: contentKey, delta }),
      });
      if (res.ok) {
        const json = (await res.json()) as { count?: number };
        if (typeof json.count === "number") {
          setCount(Math.max(0, json.count));
        }
      }
    } catch {
      // Keep optimistic state on transient error
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="my-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
      <p className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </p>

      <button
        type="button"
        onClick={() => void handleToggle()}
        disabled={busy}
        aria-pressed={liked}
        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer disabled:opacity-70 ${
          liked
            ? "border-rose-500/40 bg-rose-500/10 text-rose-400"
            : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-rose-500/40 hover:text-rose-400"
        }`}
      >
        <Heart
          className={`h-4 w-4 transition-transform duration-150 ${
            liked ? "scale-110 fill-rose-500 text-rose-500" : ""
          }`}
          aria-hidden="true"
        />
        <span>{liked ? "أعجبني" : "أعجبني"}</span>
        <span className="font-mono text-xs opacity-90">
          {count === null ? "…" : count}
        </span>
      </button>
    </div>
  );
}
