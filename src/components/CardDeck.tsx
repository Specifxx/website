"use client";

import { useState } from "react";

type BillCard = {
  name: string;
  cost: number;
  type: string;
  text: string;
  flavor?: string;
  stat: string;
};

// Every card is a true fact. Strategy card games are a hobby, so the facts
// come as a deck.
const DECK: BillCard[] = [
  {
    name: "The Consultant",
    cost: 3,
    type: "Person — Data & AI",
    text: "When a program stalls, put the C-suite and the engineers in one room. Leave with a plan everyone signed.",
    flavor: "Deloitte, then Novigi.",
    stat: "Sr",
  },
  {
    name: "Compare Empire",
    cost: 5,
    type: "Side project — Legendary",
    text: "Every day, read hundreds of stores across 7 regions and show shoppers the cheapest place to buy.",
    flavor: "14 sites, led by RiftCompare.",
    stat: "$4k+",
  },
  {
    name: "Turbulence-Driven Development",
    cost: 1,
    type: "Instant",
    text: "Ship a feature at 40,000 ft. Wi-Fi optional.",
    flavor: "Me + Claude Code, seat by the window.",
    stat: "✈",
  },
  {
    name: "Team of One",
    cost: 2,
    type: "Enchantment",
    text: "You may run fourteen websites for a few dollars a day. Claude Code counts as your engineering team.",
    stat: "1",
  },
  {
    name: "Knicks Fan",
    cost: 0,
    type: "Enchantment — Basketball",
    text: "At the start of every season, believe.",
    flavor: "Try typing “knicks” anywhere on this page.",
    stat: "NY",
  },
  {
    name: "Smash",
    cost: 2,
    type: "Sorcery — Badminton",
    text: "Deal damage to the back line. If your opponent was standing at the net, they have to go and pick it up.",
    flavor: "There's a mini-game for this just over there.",
    stat: "21–19",
  },
  {
    name: "Bookworm",
    cost: 1,
    type: "Person — Reader",
    text: "Currently reading The Witcher. Favourite non-fiction: Emotional Intelligence by Daniel Goleman.",
    stat: "Ch. 1",
  },
  {
    name: "Seasonal Athlete",
    cost: 2,
    type: "Person — Weather-dependent",
    text: "During winter, this card runs. During summer, it swims.",
    stat: "☀/❄",
  },
  {
    name: "UNSW Graduate",
    cost: 3,
    type: "Artifact — Degree",
    text: "Data Science & Software, 2022–2025. Machine learning, software engineering and econometrics.",
    stat: "BSc",
  },
];

function shuffled<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function CardDeck() {
  // Start in deck order so the server and first client render match.
  const [order, setOrder] = useState<BillCard[]>(DECK);
  const [drawn, setDrawn] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = drawn > 0 ? order[drawn - 1] : null;
  const left = order.length - drawn;

  const draw = () => {
    if (left === 0) {
      setOrder(shuffled(DECK));
      setDrawn(0);
      setFlipped(false);
      return;
    }
    if (drawn === 0) setOrder(shuffled(DECK));
    setFlipped(false);
    // Let the card turn face-down before the next one shows.
    window.setTimeout(
      () => {
        setDrawn((d) => d + 1);
        setFlipped(true);
      },
      drawn === 0 ? 0 : 180
    );
  };

  return (
    <div className="flex flex-col items-center gap-16 sm:flex-row sm:items-center sm:justify-center sm:gap-12">
      {/* The pile */}
      <button
        type="button"
        onClick={draw}
        className="group relative h-52 w-36 shrink-0 cursor-pointer sm:h-64 sm:w-44"
        aria-label={left === 0 ? "Shuffle the deck" : "Draw a card"}
      >
        {Array.from({ length: Math.min(4, Math.max(1, left)) }).map((_, i) => (
          <span
            key={i}
            className="absolute inset-0 transition-transform duration-200 group-hover:-translate-y-1"
            style={{ transform: `translate(${i * 3}px, ${-i * 3}px) rotate(${(i - 1.5) * 1.5}deg)` }}
          >
            <CardBack />
          </span>
        ))}
        <span className="absolute -bottom-9 left-1/2 w-max -translate-x-1/2 text-sm font-medium text-accent">
          {left === 0 ? "Out of cards. Shuffle?" : drawn === 0 ? "Draw a card" : `${left} left in the deck`}
        </span>
      </button>

      {/* The drawn card */}
      <div className="flip-card h-[21rem] w-60 max-w-full shrink-0">
        <div className={`flip-inner h-full w-full ${flipped ? "is-flipped" : ""}`}>
          <div className="flip-face">
            <div className="grid h-full w-full place-items-center rounded-lg border border-[var(--border-strong)] p-6 text-center">
              <p className="text-sm text-faint">
                Your card
                <br />
                goes here
              </p>
            </div>
          </div>
          <div className="flip-face flip-back">{current ? <CardFace card={current} /> : null}</div>
        </div>
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <span className="block h-full w-full rounded-lg border border-[#0b4f4a] bg-[#0f766e] p-2 shadow-[var(--shadow)]">
      <span
        className="grid h-full w-full place-items-center rounded-md border border-white/40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent 0 7px, rgba(255,255,255,0.14) 7px 8px), repeating-linear-gradient(-45deg, transparent 0 7px, rgba(255,255,255,0.14) 7px 8px)",
        }}
      >
        <span className="grid h-16 w-16 place-items-center rounded-full border border-white/70 bg-[#0f766e] font-[family-name:var(--font-display)] text-2xl text-white">
          BY
        </span>
      </span>
    </span>
  );
}

function CardFace({ card }: { card: BillCard }) {
  return (
    <div className="flex h-full w-full flex-col rounded-lg border border-[#06302b]/25 bg-[#f6faf8] p-2.5 text-[#06302b] shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2 rounded-sm border border-[#06302b]/40 bg-[#e1eeea] px-2 py-1">
        <span className="font-[family-name:var(--font-display)] text-[0.95rem] font-semibold leading-tight">
          {card.name}
        </span>
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0f766e] font-mono text-xs font-medium text-white">
          {card.cost}
        </span>
      </div>
      <div
        aria-hidden
        className="mt-2 grid h-24 place-items-center rounded-sm border border-[#06302b]/30 font-[family-name:var(--font-display)] text-4xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #f2faf8 0, transparent 60%), repeating-linear-gradient(135deg, #dcebe7 0 6px, #d0e4de 6px 12px)",
        }}
      >
        {card.stat}
      </div>
      <p className="mt-2 rounded-sm border border-[#06302b]/40 bg-[#e1eeea] px-2 py-0.5 text-[0.7rem] font-medium italic">
        {card.type}
      </p>
      <div className="mt-2 flex-1 rounded-sm border border-[#06302b]/30 bg-[#ffffff] px-2.5 py-2 text-[0.8rem] leading-snug">
        <p>{card.text}</p>
        {card.flavor ? (
          <p className="mt-2 font-[family-name:var(--font-display)] text-[0.78rem] italic text-[#42605b]">
            {card.flavor}
          </p>
        ) : null}
      </div>
      <p className="mt-1.5 text-right font-mono text-[0.6rem] text-[#42605b]">billyang.site &middot; 1st edition</p>
    </div>
  );
}
