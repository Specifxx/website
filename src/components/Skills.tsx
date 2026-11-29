import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { skills } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading kicker="the toolbox" title="Tools I actually use" />

      <dl className="max-w-4xl divide-y divide-[var(--border)] border-y border-[var(--border-strong)]">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05}>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-2 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
              <dt className="font-[family-name:var(--font-display)] text-lg text-foreground">
                {group.category}
              </dt>
              <dd className="leading-relaxed text-muted">
                {group.items.map((item, j) => (
                  <span key={item}>
                    <span className="transition-colors hover:text-accent">{item}</span>
                    {j < group.items.length - 1 ? (
                      <>
                        <span aria-hidden className="mx-2 text-faint">
                          /
                        </span>{" "}
                      </>
                    ) : null}
                  </span>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
