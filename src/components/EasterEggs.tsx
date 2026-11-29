"use client";

import { useEffect, useState } from "react";

const SECRET = "knicks";
const COLORS = ["#006BB6", "#F58426", "#BEC0C2"];

type Piece = { id: string; style: React.CSSProperties };

function makePieces(burst: number): Piece[] {
  return Array.from({ length: 90 }, (_, i) => ({
    id: `${burst}-${i}`,
    style: {
      left: `${Math.random() * 100}vw`,
      background: COLORS[i % COLORS.length],
      borderRadius: i % 3 === 0 ? "50%" : "2px",
      animationDelay: `${Math.random() * 0.6}s`,
      "--drift": `${(Math.random() - 0.5) * 240}px`,
      "--spin": `${360 + Math.random() * 720}deg`,
      "--dur": `${2.2 + Math.random() * 1.6}s`,
    } as React.CSSProperties,
  }));
}

/** Type "knicks" anywhere on the page. That's it. That's the feature. */
export function EasterEggs() {
  const [pieces, setPieces] = useState<Piece[] | null>(null);

  useEffect(() => {
    let typed = "";
    let burst = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed !== SECRET) return;
      typed = "";
      burst += 1;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPieces(reduce ? [] : makePieces(burst));
      clearTimeout(timer);
      timer = setTimeout(() => setPieces(null), 4200);
    };
    window.addEventListener("keydown", onKey);

    console.log(
      "%cHey, you opened the console.%c\nThis site is hand-tuned by Bill (with Claude Code riding shotgun).\nIf you like poking at things, try typing \"knicks\" on the page.",
      "font: 600 16px Georgia, serif; color: #c8401c",
      "font: 13px monospace; color: inherit"
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  if (!pieces) return null;

  return (
    <div aria-live="polite">
      {pieces.map((p) => (
        <span key={p.id} className="confetti-piece" style={p.style} />
      ))}
      <div className="fixed bottom-6 left-1/2 z-[101] w-max max-w-[90vw] -translate-x-1/2 rounded-md border-2 border-[#006BB6] bg-[#F58426] px-5 py-3 text-center font-[family-name:var(--font-display)] text-lg font-semibold text-white shadow-[4px_4px_0_#006BB6]">
        Let&apos;s go Knicks. This is the year. (It&apos;s always the year.)
      </div>
    </div>
  );
}
