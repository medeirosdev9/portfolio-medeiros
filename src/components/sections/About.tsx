import { Cpu, GraduationCap, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { StatementHeading } from "@/components/ui/StatementHeading";
import { type Education, about } from "@/content/about";
import { cn } from "@/lib/cn";
import { contentGrid } from "@/lib/layout";

const educationIcons: Record<Education["icon"], LucideIcon> = {
  "graduation-cap": GraduationCap,
  cpu: Cpu,
};

export function About() {
  return (
    <SectionWrapper id="sobre" aria-labelledby="sobre-titulo">
      <Reveal>
        <StatementHeading id="sobre-titulo" eyebrow="01 — Sobre">
          {about.headline}
          <span className="text-accent">.</span>
        </StatementHeading>
      </Reveal>

      <Reveal delay={0.1} className={`${contentGrid} mt-12 md:mt-20`}>
        <p className="max-w-2xl text-lg leading-body tracking-body text-muted md:col-start-2 md:text-xl">
          {about.description}
        </p>
      </Reveal>

      <Reveal
        delay={0.15}
        className={`${contentGrid} mt-16 border-t border-border pt-8 md:mt-24`}
      >
        <h3 className="text-sm leading-label font-medium text-muted md:pt-1">Formação</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {about.education.map(({ title, detail, status, icon }) => {
            const Icon = educationIcons[icon];

            return (
              <li
                key={title}
                className={cn(
                  "relative border bg-surface p-6",
                  status ? "border-accent/30" : "border-border",
                )}
              >
                <span
                  className={cn(
                    "flex size-11 items-center justify-center border",
                    status
                      ? "border-accent/45 text-accent"
                      : "border-border text-muted",
                  )}
                >
                  <Icon aria-hidden className="size-[22px]" />
                </span>
                {status && (
                  <span className="absolute top-6 right-6 flex items-center gap-2 text-xs leading-label font-medium text-accent">
                    <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                    {status}
                  </span>
                )}
                <p className="mt-8 font-display text-xl leading-heading font-semibold tracking-heading">
                  {title}
                </p>
                <p className="mt-2 text-sm leading-body tracking-body text-muted">
                  {detail}
                </p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </SectionWrapper>
  );
}
