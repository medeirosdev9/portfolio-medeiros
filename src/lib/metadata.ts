import type { Metadata } from "next";
import { brand, person } from "@/content/site";

// Nome público do site (títulos e Open Graph): o da marca. A autoria e o
// JSON-LD continuam com a pessoa.
export const siteName = brand.name;

export const siteTitle = `${siteName} | Desenvolvimento de sites e sistemas`;

export const siteDescription = `${person.name}, da ${brand.name}, desenvolve sites, sistemas web, APIs e automações. ${brand.availability}.`;

// O Next mescla a metadata de forma rasa: um `openGraph` definido na página
// substitui o do layout por inteiro. Por isso as páginas repetem esta base.
export const baseOpenGraph = {
  siteName,
  locale: "pt_BR",
  type: "website",
} satisfies Metadata["openGraph"];
