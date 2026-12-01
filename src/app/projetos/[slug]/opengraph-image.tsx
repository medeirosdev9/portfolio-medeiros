import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { brand, person } from "@/content/site";
import { OgFrame, OgLogo, loadOgFonts, ogColors, ogSize } from "@/lib/og";

// Texto comum aos projetos: com generateImageMetadata, que permitiria um por
// projeto, as imagens deixariam de ser geradas no build. O nome do projeto já
// está no título (og:title).
export const alt = `Projeto do portfólio de ${person.name}, ${brand.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);

  if (!project) notFound();

  return new ImageResponse(
    (
      <OgFrame
        footerStart={<OgLogo height={56} />}
        footerEnd={`${person.name} · ${person.role}`}
      >
        <div style={{ display: "flex", fontSize: 30, color: ogColors.accent }}>
          {project.category}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            maxWidth: 1000,
            fontFamily: "Outfit",
            fontSize: 112,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
          }}
        >
          {project.title}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: loadOgFonts() },
  );
}
