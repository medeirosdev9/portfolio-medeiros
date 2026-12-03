import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { PhoneFrame } from "@/components/projects/PhoneFrame";
import { StatusBadge } from "@/components/projects/ProjectBadge";
import { ProjectCapture } from "@/components/projects/ProjectCapture";
import { ProjectLink } from "@/components/projects/ProjectLink";
import { ProjectResults } from "@/components/projects/ProjectResults";
import { SitePreview } from "@/components/projects/SitePreview";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  getFrameLabel,
  getNextProject,
  getProject,
  projects,
  projectStatusLabels,
} from "@/content/projects";
import { contentColumns } from "@/lib/layout";
import { baseOpenGraph, siteName } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);

  if (!project) return {};

  const path = `/projetos/${project.slug}`;

  // O título da aba recebe " | <nome>" pelo template do layout.
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      title: `${project.title} | ${siteName}`,
      description: project.summary,
      url: path,
    },
  };
}

const headingStyles =
  "font-display text-2xl leading-heading font-semibold tracking-heading";

const noteStyles =
  "mt-4 max-w-2xl leading-body tracking-body text-muted";
const featureHeadingStyles =
  "mt-8 text-sm leading-label font-medium text-accent";

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="mt-4 border-t border-border">
      {features.map((feature) => (
        <li
          key={feature}
          className="border-b border-border py-4 leading-body tracking-body text-muted"
        >
          {feature}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const frameLabel = getFrameLabel(project);
  const desktopImages = project.gallery.filter(
    (image) => image.device === "desktop",
  );
  const mobileImages = project.gallery.filter(
    (image) => image.device === "mobile",
  );

  return (
    <article>
      <Container className="py-12 md:py-16">
        <Link
          href="/#projetos"
          className="inline-flex items-center gap-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Voltar aos projetos
        </Link>

        <Reveal className="mt-12 md:mt-16">
          <p className="text-sm leading-label font-medium text-accent">
            {project.category}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-title font-bold tracking-title text-balance sm:text-7xl lg:text-8xl">
            {project.title}
          </h1>
          {project.status === "in-development" && (
            <StatusBadge status={project.status} className="mt-8" />
          )}
        </Reveal>

        {/* fade={false}: a capa é o maior elemento da página (LCP). */}
        <Reveal fade={false} delay={0.15} className="mt-12 md:mt-16">
          <BrowserFrame label={frameLabel}>
            <ProjectCapture
              image={project.cover}
              sizes="(min-width: 1152px) 1072px, 100vw"
              fetchPriority="high"
            />
          </BrowserFrame>
        </Reveal>

        <div className={`${contentColumns} mt-16 gap-10 md:mt-24`}>
          <aside className="text-sm leading-label font-medium">
            <dl className="space-y-6">
              <div>
                <dt className="text-muted">Categoria</dt>
                <dd className="mt-1">{project.category}</dd>
              </div>
              <div>
                <dt className="text-muted">Status</dt>
                <dd className="mt-1">{projectStatusLabels[project.status]}</dd>
              </div>
              {project.year && (
                <div>
                  <dt className="text-muted">Ano</dt>
                  <dd className="mt-1">{project.year}</dd>
                </div>
              )}
              {project.technologies && (
                <div>
                  <dt className="text-muted">Tecnologias</dt>
                  <dd className="mt-1">{project.technologies.join(", ")}</dd>
                </div>
              )}
            </dl>
            {project.url && (
              <div className="mt-8">
                <ProjectLink url={project.url} />
              </div>
            )}
          </aside>

          <div className="max-w-2xl space-y-12">
            <section>
              <h2 className={headingStyles}>Contexto</h2>
              <p className="mt-4 text-lg leading-body tracking-body text-muted">
                {project.context}
              </p>
            </section>
            <section>
              <h2 className={headingStyles}>Objetivo</h2>
              <p className="mt-4 text-lg leading-body tracking-body text-muted">
                {project.objective}
              </p>
            </section>
            <section>
              <h2 className={headingStyles}>Principais funcionalidades</h2>
              {project.upcomingFeatures ? (
                <>
                  <h3 className={featureHeadingStyles}>Implementadas</h3>
                  <FeatureList features={project.features} />
                  <h3 className={featureHeadingStyles}>Em desenvolvimento</h3>
                  <FeatureList features={project.upcomingFeatures} />
                </>
              ) : (
                <FeatureList features={project.features} />
              )}
            </section>
          </div>
        </div>

        {project.results && (
          <ProjectResults
            results={project.results}
            headingClassName={headingStyles}
            className="mt-24 md:mt-36"
          />
        )}

        <section aria-labelledby="galeria-titulo" className="mt-24 md:mt-36">
          <h2 id="galeria-titulo" className={headingStyles}>
            Galeria
          </h2>
          {project.galleryNote && (
            <p className={noteStyles}>{project.galleryNote}</p>
          )}
          <div className="mt-8 space-y-8">
            {desktopImages.map((image) => (
              <Reveal key={image.src}>
                <BrowserFrame label={frameLabel}>
                  <ProjectCapture
                    image={image}
                    sizes="(min-width: 1152px) 1072px, 100vw"
                  />
                </BrowserFrame>
              </Reveal>
            ))}
            {project.responsiveNote && (
              <div className="pt-8">
                <h3 className={headingStyles}>Responsividade</h3>
                <p className={noteStyles}>{project.responsiveNote}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 sm:gap-8 md:ml-auto md:w-3/4">
              {mobileImages.map((image) => (
                <Reveal key={image.src}>
                  <PhoneFrame statusBarColor={project.statusBarColor}>
                    <ProjectCapture
                      image={image}
                      sizes="(min-width: 768px) 400px, 50vw"
                    />
                  </PhoneFrame>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {project.hasPreview && project.url && (
          <section
            aria-labelledby="previa-titulo"
            className="mt-24 hidden md:mt-36 md:block"
          >
            <h2 id="previa-titulo" className={headingStyles}>
              Prévia interativa
            </h2>
            <div className="mt-8">
              <SitePreview title={project.title} url={project.url} />
            </div>
          </section>
        )}

        <nav
          aria-label="Navegação entre projetos"
          className="mt-24 flex flex-col gap-10 border-t border-border pt-12 md:mt-36 md:flex-row md:items-end md:justify-between"
        >
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Voltar aos projetos
          </Link>
          <Link
            href={`/projetos/${nextProject.slug}`}
            className="group md:text-right"
          >
            <span className="block text-sm leading-label font-medium text-muted">
              Próximo projeto
            </span>
            <span className="mt-3 inline-flex items-center gap-4 font-display text-3xl leading-heading font-semibold tracking-heading sm:text-4xl">
              {nextProject.title}
              <ArrowRight
                aria-hidden
                className="size-6 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </span>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
