import { brand } from "@/content/site";

export const hero = {
  description:
    "Transformo ideias em soluções digitais. Desenvolvo sites, sistemas web, APIs e automações sob medida para o seu negócio.",
  location: brand.location,
  // A ação principal é o QuoteButton (orçamento pelo WhatsApp).
  secondaryAction: { label: "Ver projetos", href: "/#projetos" },
} as const;
