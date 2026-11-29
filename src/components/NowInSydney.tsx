"use client";

import { useSyncExternalStore } from "react";

// Re-render every 30 seconds; the server renders nothing so there is no hydration mismatch.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / 30_000);
const getServerSnapshot = () => null;

type Guess = { text: string };

/**
 * A best guess at what Bill is up to, from the time in Sydney.
 * It's a joke, not a calendar: the copy says "probably" on purpose.
 */
function guess(hour: number, day: number): Guess {
  const weekend = day === 0 || day === 6;
  if (hour < 6) return { text: "asleep, unless a scraper broke at 2am" };
  if (hour < 8) return { text: "on coffee number one, reading the overnight price logs" };
  if (weekend && hour < 13) return { text: "on a badminton court somewhere" };
  if (weekend && hour < 18) return { text: "reading The Witcher, or pretending to" };
  if (!weekend && hour < 17) return { text: "in a client workshop at Novigi" };
  if (hour < 19) return { text: "out for a run (winter) or a swim (summer)" };
  if (hour < 23) return { text: "shipping something for Compare Empire" };
  return { text: "telling himself one more game, then bed" };
}

function sydneyParts(now: Date) {
  const fmt = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    weekday: "short",
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const hour24 = Number(
    new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      hourCycle: "h23",
    }).format(now)
  );
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return {
    label: `${parts.weekday} ${parts.hour}:${parts.minute} ${String(parts.dayPeriod).toLowerCase()}`,
    hour: hour24,
    day: days.indexOf(String(parts.weekday)),
  };
}

export function NowInSydney() {
  const tick = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (tick === null) {
    return <div className="h-[3.25rem]" aria-hidden />;
  }

  const { label, hour, day } = sydneyParts(new Date(tick * 30_000));
  const g = guess(hour, day);

  return (
    <div className="inline-block rounded-md border border-dashed border-[var(--border-strong)] px-3.5 py-2.5 text-sm">
      <span className="text-muted">
        <span className="font-mono text-xs text-faint">It&apos;s {label} in Sydney.</span>
        <br />
        Bill is probably <span className="text-foreground">{g.text}</span>.
      </span>
    </div>
  );
}
