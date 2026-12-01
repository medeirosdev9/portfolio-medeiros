import { brand } from "@/content/site";

export const hero = {
  description:
    "Desenvolvedor de software com atuação em aplicações web, sistemas completos, APIs e automações. Estudante de Engenharia de Software.",
  location: brand.location,
  primaryAction: { label: "Ver projetos", href: "/#projetos" },
  secondaryAction: { label: "Entrar em contato", href: "/#contato" },
} as const;
