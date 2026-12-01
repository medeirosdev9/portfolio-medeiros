import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

type StatementHeadingProps = {
  id: string;
  eyebrow: string;
  children: ReactNode;
};

// Título grande em forma de frase, usado em Sobre e Contato.
export function StatementHeading({
  id,
  eyebrow,
  children,
}: StatementHeadingProps) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-8 max-w-5xl font-display text-4xl leading-heading font-semibold tracking-heading text-balance sm:text-5xl lg:text-7xl"
      >
        {children}
      </h2>
    </>
  );
}
