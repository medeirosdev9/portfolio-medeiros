import type { Metadata } from "next";
import { person } from "@/content/site";

// Nome público do site (títulos e Open Graph). Por enquanto é o da pessoa.
export const siteName = person.name;

export const siteTitle = `${siteName} | ${person.role}`;

export const siteDescription = `Portfólio de ${person.name}, desenvolvedor de software: sistemas web, APIs, automações, landing pages e sites institucionais.`;

// O Next mescla a metadata de forma rasa: um `openGraph` definido na página
// substitui o do layout por inteiro. Por isso as páginas repetem esta base.
export const baseOpenGraph = {
  siteName,
  locale: "pt_BR",
  type: "website",
} satisfies Metadata["openGraph"];
