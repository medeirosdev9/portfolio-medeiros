import { conceptNotice } from "@/content/projects";
import { cn } from "@/lib/cn";

export function ConceptNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "border-l border-accent pl-4 text-sm leading-body tracking-body text-muted",
        className,
      )}
    >
      {conceptNotice}
    </p>
  );
}
