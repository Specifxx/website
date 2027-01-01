import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { applyNoFurther } from "@/data/applyNoFurther";

/** One panel for the newer venture. Compare Empire stays the main feature. */
export function ApplyNoFurther() {
  return (
    <section id="applynofurther" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="grid gap-8 rounded-xl border border-[var(--border)] bg-surface p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <p className="text-sm text-muted">Also building, since {applyNoFurther.since}</p>
            <h3 className="mt-3 flex items-center gap-3 text-3xl text-foreground">
              <span
                aria-hidden
                className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-[#0F766E] font-sans text-sm font-semibold tracking-normal text-white"
              >
                ANF
              </span>
              {applyNoFurther.name}
            </h3>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">
              {applyNoFurther.description}
            </p>
            <a
              href={applyNoFurther.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line group mt-6"
            >
              Visit ApplyNoFurther
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <ul className="divide-y divide-[var(--border)] self-center border-y border-[var(--border)]">
            {applyNoFurther.tools.map((tool) => (
              <li key={tool} className="py-3 text-foreground">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
