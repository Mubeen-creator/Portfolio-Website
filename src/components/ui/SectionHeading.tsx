import { Reveal, LineReveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "split";
}

/** Editorial section header: index + eyebrow rule, balanced display title, readable description. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "split",
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-5 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-7">
        {(index || eyebrow) && (
          <Reveal className="mb-4 flex items-center gap-3 text-eyebrow" y={10}>
            {index && <span className="text-accent-text">{index}</span>}
            {index && eyebrow && <span className="hairline w-8" />}
            {eyebrow && <span>{eyebrow}</span>}
          </Reveal>
        )}
        <h2 className="text-display text-[clamp(2.25rem,5.2vw,4.5rem)]">
          <LineReveal trigger="view" lines={[title]} />
        </h2>
      </div>
      {description && (
        <Reveal
          as="p"
          delay={0.1}
          className={cn(
            "max-w-md text-[16px] leading-relaxed text-foreground-2 md:col-span-5 md:text-[17px]",
            align === "split" ? "md:justify-self-end md:text-right" : "md:justify-self-start md:text-left",
          )}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
