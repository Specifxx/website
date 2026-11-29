import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { hobbies } from "@/data/profile";
import { ShuttleRally } from "./ShuttleRally";
import { CardDeck } from "./CardDeck";

export function Hobbies() {
  return (
    <section id="hobbies" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading kicker="off the clock" title="When I'm not at a keyboard" />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <ul className="divide-y divide-dashed divide-[var(--border-strong)] border-y border-dashed border-[var(--border-strong)]">
            {hobbies.map((hobby) => (
              <li key={hobby.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3.5">
                <span className="font-[family-name:var(--font-display)] text-xl text-foreground">
                  {hobby.title}
                </span>
                {hobby.detail ? (
                  <span className="text-sm text-muted">{hobby.detail}</span>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="hand mt-5 -rotate-1 text-2xl text-accent">
            badminton is the big one. have a go &rarr;
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ShuttleRally />
        </Reveal>
      </div>

      <Reveal className="mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl text-foreground sm:text-3xl">I also play strategy card games</h3>
          <p className="mt-2 text-muted">
            So here&apos;s the rest of me as a deck. Every card is true.
          </p>
        </div>
        <div className="mt-10 pb-10">
          <CardDeck />
        </div>
      </Reveal>
    </section>
  );
}
