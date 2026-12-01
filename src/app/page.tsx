import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { JsonLd } from "@/components/seo/JsonLd";
import { brand, person, type SocialLink, socialLinks } from "@/content/site";
import { baseOpenGraph, siteDescription, siteTitle } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
};

function profilesOf(owner: SocialLink["owner"]) {
  return socialLinks.flatMap((link) =>
    link.owner === owner && link.url ? [link.url] : [],
  );
}

// Apenas dados públicos: sem telefone, e-mail, endereço ou empregador.
// A Medeiros Dev é uma marca (Brand) da pessoa, e não uma empresa
// (Organization ou LocalBusiness).
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl.href,
  sameAs: profilesOf("person"),
  brand: {
    "@type": "Brand",
    name: brand.name,
    sameAs: profilesOf("brand"),
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Technologies />
      <Services />
      <Contact />
    </>
  );
}
