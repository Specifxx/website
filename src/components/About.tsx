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

        {/* The numbers, in one plain panel */}
        <Reveal delay={0.1}>
          <div className="rounded-xl border border-[var(--border)] bg-surface p-6 text-sm shadow-[var(--shadow)] sm:p-7">
            <h3 className="text-xl text-foreground">The numbers</h3>
            <dl className="mt-3 divide-y divide-[var(--border)]">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="py-3.5 last:pb-0">
                  <div className="flex items-baseline justify-between gap-6">
                    <dt className="min-w-0 text-muted">{stat.label}</dt>
                    <dd className="shrink-0 font-[family-name:var(--font-display)] text-2xl leading-none text-foreground">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
