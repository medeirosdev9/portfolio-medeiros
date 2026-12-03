import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectResults as Results } from "@/content/projects";

type ProjectResultsProps = {
  results: Results;
  // Mesmo estilo dos demais títulos da página do projeto.
  headingClassName: string;
  className?: string;
};

// Resultados técnicos medidos no projeto. A nota de rodapé registra a data e
// as fontes: as pontuações valem para aquela medição, não como garantia.
export function ProjectResults({
  results,
  headingClassName,
  className,
}: ProjectResultsProps) {
  return (
    <section aria-labelledby="resultados-titulo" className={className}>
      <Reveal>
        <h2 id="resultados-titulo" className={headingClassName}>
          Resultados do projeto
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-body tracking-body text-muted">
          {results.description}
        </p>
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-12 lg:grid-cols-4 lg:gap-x-10">
        {results.metrics.map((metric, index) => (
          // O valor aparece acima do rótulo, mas a ordem de leitura continua
          // rótulo e valor. O traço laranja no topo marca cada indicador.
          <Reveal
            key={metric.label}
            delay={index * 0.08}
            className="relative flex flex-col-reverse border-t border-border pt-6 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-accent"
          >
            <dt className="mt-3 text-sm leading-label font-medium text-muted">
              {metric.label}
            </dt>
            <dd className="font-display text-5xl leading-title font-bold tracking-title tabular-nums sm:text-6xl">
              {metric.value}
              {metric.outOf && (
                <span className="ml-1 font-sans text-base font-medium tracking-body text-muted">
                  {metric.outOf}
                </span>
              )}
            </dd>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mt-12 md:mt-16">
        <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
          {results.details.map((detail) => (
            <li
              key={detail}
              className="flex items-center gap-3 border-b border-border py-4 leading-body tracking-body text-muted"
            >
              <CircleCheck aria-hidden className="size-4 shrink-0 text-accent" />
              {detail}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-body tracking-body text-muted">
          {results.note}
        </p>
      </Reveal>
    </section>
  );
}
