import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { PlaneBubble } from "./PlaneBubble";
import { NowInSydney } from "./NowInSydney";

export function Hero() {
  return (
    <section id="top" className="relative isolate pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden className="hero-wash" />
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <p className="subhead text-3xl sm:text-4xl">Hi, I&apos;m</p>
          <h1 className="mt-1 text-6xl leading-[0.95] sm:text-8xl">
            {profile.name}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground sm:text-xl">
            I&apos;m a Senior Consultant in Data &amp; AI at Novigi in Sydney. I help
            big data and AI programs actually land, which mostly means getting the
            C-suite and the engineers to agree on what &ldquo;done&rdquo; looks like.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            After hours I run{" "}
            <a href="#compare-empire" className="marker text-foreground">
              Compare Empire
            </a>
            : 14 price-comparison sites, $4k+ a month in recurring revenue, one
            person and a lot of Claude Code.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#compare-empire" className="btn-ink group">
              See what I&apos;m building
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-link inline-flex items-center gap-1.5 text-sm font-medium"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-link inline-flex items-center gap-1.5 text-sm font-medium"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="mt-10">
            <NowInSydney />
          </div>
        </div>

        {/* Portrait, with the in-flight photo tucked under it */}
        <div className="relative mx-auto w-full max-w-[18rem] pb-20 sm:max-w-[23rem]">
          <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow)]">
            <Image
              src="/bill-yang.png"
              alt={`Portrait of ${profile.name}`}
              width={400}
              height={400}
              priority
              className="aspect-square w-full object-cover"
            />
          </figure>
          <PlaneBubble />
        </div>
      </div>
    </section>
  );
}
