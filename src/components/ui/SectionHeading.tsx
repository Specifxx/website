import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  /** Kept for the callers; no longer rendered. Numbered sections read like a template. */
  index?: string;
  /** Rendered as a lighter second line under the title. */
  kicker: string;
  title: string;
  description?: string;
};

export function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <h2 className="text-4xl leading-[1.1] text-foreground sm:text-5xl">
        {title}
      </h2>
      <p className="subhead mt-1.5 text-xl sm:text-2xl">
        {kicker}
      </p>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
