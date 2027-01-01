"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GRAVITY = 1500; // px/s²
const HIT_SPEED = -720; // px/s, upward
const SIZE = 54;
const BEST_KEY = "shuttle-rally-best";

type Phase = "ready" | "playing" | "over";

function quip(score: number) {
  if (score === 0) return "Whiffed it. Happens to the best of us.";
  if (score < 5) return "Warm-up rally. Go again?";
  if (score < 15) return "Decent. Social-night standard.";
  if (score < 30) return "Okay, you've played before.";
  return "Fine, you can join our Sunday game.";
}

/** Tap the shuttle to keep it in the air. One small game for a badminton tragic. */
export function ShuttleRally() {
  const boxRef = useRef<HTMLDivElement>(null);
  const shuttleRef = useRef<HTMLButtonElement>(null);
  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, rot: 0 });
  const raf = useRef<number | null>(null);
  const last = useRef<number>(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setBest(Number(localStorage.getItem(BEST_KEY)) || 0);
      } catch {
        // Storage blocked: the best score just won't stick around.
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const paint = useCallback(() => {
    const s = state.current;
    if (shuttleRef.current) {
      shuttleRef.current.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.rot}deg)`;
    }
  }, []);

  const place = useCallback(() => {
    const box = boxRef.current;
    if (!box) return;
    state.current = {
      x: box.clientWidth / 2 - SIZE / 2,
      y: box.clientHeight * 0.3,
      vx: 0,
      vy: 0,
      rot: 0,
    };
    paint();
  }, [paint]);

  const playing = useRef(false);

  useEffect(() => {
    place();
    // Mobile browsers fire resize when the address bar hides; don't reset mid-rally.
    const onResize = () => {
      if (!playing.current) place();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [place]);

  const endGame = useCallback((final: number) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    playing.current = false;
    setPhase("over");
    // Put the shuttle back up for the next serve.
    window.setTimeout(() => {
      if (!playing.current) place();
    }, 700);
    setBest((b) => {
      const next = Math.max(b, final);
      try {
        localStorage.setItem(BEST_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, [place]);

  const scoreRef = useRef(0);
  const tickRef = useRef<(t: number) => void>(() => {});
  const loop = useCallback((t: number) => tickRef.current(t), []);

  const tick = useCallback(
    (t: number) => {
      const box = boxRef.current;
      if (!box) return;
      const dt = Math.min(0.032, (t - last.current) / 1000);
      last.current = t;
      const s = state.current;
      const w = box.clientWidth - SIZE;
      const h = box.clientHeight - SIZE;

      s.vy += GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      // Shuttles point their cork the way they travel.
      s.rot = Math.atan2(s.vy, s.vx) * (180 / Math.PI) - 90;

      if (s.x < 0) {
        s.x = 0;
        s.vx = Math.abs(s.vx) * 0.8;
      } else if (s.x > w) {
        s.x = w;
        s.vx = -Math.abs(s.vx) * 0.8;
      }
      if (s.y < 0) {
        s.y = 0;
        s.vy = Math.abs(s.vy) * 0.3;
      }
      paint();

      if (s.y >= h) {
        s.y = h;
        paint();
        endGame(scoreRef.current);
        return;
      }
      raf.current = requestAnimationFrame(loop);
    },
    [endGame, paint, loop]
  );

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const hit = (e: React.PointerEvent | React.KeyboardEvent) => {
    e.preventDefault();
    const s = state.current;
    if (phase !== "playing") {
      place();
      scoreRef.current = 0;
      setScore(0);
      setPhase("playing");
      playing.current = true;
      last.current = performance.now();
      raf.current = requestAnimationFrame(loop);
    }
    // Where you hit it decides where it goes.
    let offset = (Math.random() - 0.5) * 0.6;
    if ("clientX" in e && shuttleRef.current) {
      const r = shuttleRef.current.getBoundingClientRect();
      offset = ((r.left + r.width / 2 - e.clientX) / (r.width / 2)) * 0.9;
    }
    s.vy = HIT_SPEED * (0.9 + Math.random() * 0.2);
    s.vx = offset * 380 + (Math.random() - 0.5) * 120;
    scoreRef.current += 1;
    setScore(scoreRef.current);
  };

  useEffect(
    () => () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    },
    []
  );

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] shadow-[var(--shadow)] bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-[var(--border)] px-4 py-2.5">
        <p className="font-[family-name:var(--font-display)] text-lg text-foreground">
          Keep the rally going
        </p>
        <p className="whitespace-nowrap font-mono text-xs text-muted">
          {score} hits &middot; best {best}
        </p>
      </div>
      <div
        ref={boxRef}
        className="relative h-72 touch-none select-none overflow-hidden sm:h-80"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "100% 25%, 50% 100%",
        }}
      >
        {/* the net */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3 border-t-2 border-foreground/70"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, var(--border-strong) 0 1px, transparent 1px 6px)",
          }}
        />
        <button
          ref={shuttleRef}
          type="button"
          aria-label="Hit the shuttlecock"
          onPointerDown={hit}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") hit(e);
          }}
          className="absolute left-0 top-0 grid cursor-pointer place-items-center will-change-transform"
          style={{ width: SIZE, height: SIZE }}
        >
          <Shuttlecock />
        </button>

        {phase !== "playing" ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 px-4 text-center">
            <p className="subhead text-xl">
              {phase === "ready" ? "tap the shuttle to serve" : quip(score)}
            </p>
            {phase === "over" ? (
              <p className="mt-1 font-mono text-xs text-muted">
                {score} {score === 1 ? "hit" : "hits"}. Tap the shuttle to go again.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Shuttlecock() {
  return (
    <svg viewBox="0 0 40 40" className="h-full w-full drop-shadow-sm" aria-hidden>
      {/* feathers */}
      <path
        d="M8 4 L32 4 L25 25 L15 25 Z"
        fill="var(--surface)"
        stroke="var(--foreground)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 4 L17.5 25 M20 4 L20 25 M26 4 L22.5 25" stroke="var(--foreground)" strokeWidth="1" opacity="0.55" />
      <path d="M10.5 11 L29.5 11 M12.5 18 L27.5 18" stroke="var(--foreground)" strokeWidth="1" opacity="0.4" />
      {/* band + cork */}
      <rect x="14.5" y="24" width="11" height="4" rx="1" fill="var(--accent)" />
      <path d="M14.5 28 Q20 39 25.5 28 Z" fill="#dfe9e5" stroke="var(--foreground)" strokeWidth="1.6" />
    </svg>
  );
}
