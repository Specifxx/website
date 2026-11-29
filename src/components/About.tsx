import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { about, profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading kicker="the short version" title="A bit about me" />

      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`leading-relaxed ${
                i === 0 ? "text-lg text-foreground" : "text-base text-muted"
              }`}
            >
              {p}
            </p>
          ))}

          <div className="pt-4">
            <p className="text-sm font-medium text-foreground">What I&apos;m good at:</p>
            <ul className="mt-2 space-y-1.5">
              {about.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-muted">
                  <span aria-hidden className="text-accent">
                    &ndash;
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* The numbers, written up like a receipt */}
        <Reveal delay={0.1}>
          <div className="relative rotate-[0.6deg] border border-[var(--border-strong)] bg-surface px-6 pb-6 pt-5 font-mono text-sm shadow-[4px_4px_0_var(--border)]">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-faint">
              Bill Yang &middot; the numbers
            </p>
            <hr aria-hidden className="mt-2 border-0 border-t-2 border-dashed border-[var(--border-strong)]" />
            <dl className="mt-4 mb-4 space-y-3.5">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-baseline gap-2">
                    <dt className="min-w-0 text-muted">{stat.label}</dt>
                    <span
                      aria-hidden
                      className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-[var(--border-strong)]"
                    />
                    <dd className="shrink-0 text-base font-medium text-foreground">
                      {stat.value}
                    </dd>
                  </div>
                  {"links" in stat && stat.links ? (
                    <div className="mt-1 flex flex-wrap gap-3">
                      {stat.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ink-link inline-flex items-center gap-0.5 text-xs text-foreground"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </dl>
            <hr aria-hidden className="mt-3 border-0 border-t-2 border-dashed border-[var(--border-strong)]" />
            <p className="hand mt-2 -rotate-2 text-center text-2xl text-accent">
              not bad for a side project
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
