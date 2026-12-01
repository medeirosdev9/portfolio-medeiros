import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { contentGrid } from "@/lib/layout";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(contentGrid, className)}
    >
      <Eyebrow className="self-start md:pt-3">{eyebrow}</Eyebrow>
      <div>
        <h2
          id={id}
          className="font-display text-4xl leading-heading font-semibold tracking-heading text-balance sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-body tracking-body text-muted">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
