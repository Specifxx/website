import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  /** Kept for the callers; no longer rendered. Numbered sections read like a template. */
  index?: string;
  /** Rendered as a scribbled aside next to the title. */
  kicker: string;
  title: string;
  description?: string;
};

export function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <h2 className="text-3xl leading-tight text-foreground sm:text-[2.6rem]">
        {title}
      </h2>
      <p className="hand mt-1 -rotate-1 text-xl text-accent sm:text-2xl">
        {kicker}
      </p>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
